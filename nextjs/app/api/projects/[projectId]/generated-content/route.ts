import { db } from "@/server/db";
import { generatedContentTable, projectsTable } from "@/server/db/schema";
import { getProjectForUser } from "@/server/queries";
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { generateText } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { z } from "zod";
import { auth } from "@clerk/nextjs/server";

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

async function ensureProjectAccess(projectId: string, userId: string) {
  const project = await getProjectForUser(projectId, userId);
  if (!project) {
    return null;
  }

  return project;
}

// !!VERY IMPORTANT!!
export const maxDuration = 60; // seconds

export async function GET(
  _request: NextRequest,
  { params }: { params: { projectId: string } }
) {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const project = await ensureProjectAccess(params.projectId, userId);
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const generatedContent = await db
      .select()
      .from(generatedContentTable)
      .where(eq(generatedContentTable.projectId, params.projectId))
      .orderBy(generatedContentTable.order);

    return NextResponse.json(generatedContent);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch generated content" },
      { status: 500 }
    );
  }
}

export async function POST(
  _request: Request,
  { params }: { params: { projectId: string } }
) {
  try {
    const projectId = params.projectId;
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const project = await ensureProjectAccess(projectId, userId);

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const projectWithRelations = await db.query.projectsTable.findFirst({
      where: eq(projectsTable.id, projectId),
      with: {
        assets: true,
        prompts: true,
      },
    });

    if (!projectWithRelations) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const { assets, prompts } = projectWithRelations;

    const contentFromAssets = assets.map((asset) => asset.content).join("\n\n");

    // OpenRouter model IDs — fallback from quality to cost-efficient
    const models = [
      "anthropic/claude-3.5-haiku",
      "openai/gpt-4o-mini",
    ];

    const generatedContentPromises = prompts.map(async (prompt) => {
      let text = "";
      let success = false;

      for (const model of models) {
        try {
          const response = await generateText({
            model: openrouter(model),
            system: "You are a content generation assistant",
            prompt: `
            Use the following prompt and summary to generate new content:
            ** PROMPT:
            ${prompt.prompt}
            ---------------------
            ** SUMMARY:
            ${contentFromAssets}
            `,
          });

          text = response.text;
          success = true;
          console.log(`Generated content using ${model}`);
          break;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
          console.error(`Failed to generate content using ${model}`, error);

          // Check if error is retryable
          if (
            error.statusCode === 503 ||
            error.statusCode === 429 ||
            error.message.includes("overloaded")
          ) {
            continue;
          } else {
            throw error;
          }
        }
      }

      if (!success) {
        throw new Error("Failed to generate content");
      }

      const [insertedContent] = await db
        .insert(generatedContentTable)
        .values({
          projectId,
          name: prompt.name,
          result: text,
          order: prompt.order,
        })
        .returning();

      return insertedContent;
    });

    const insertedContentList = await Promise.all(generatedContentPromises);

    return NextResponse.json(insertedContentList, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to generate content" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { projectId: string } }
) {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const project = await ensureProjectAccess(params.projectId, userId);
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    await db.transaction(async (tx) => {
      await tx
        .delete(generatedContentTable)
        .where(eq(generatedContentTable.projectId, params.projectId));
    });

    return NextResponse.json(
      { message: "Generated content deleted" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete generated content" },
      { status: 500 }
    );
  }
}

const updateGeneratedContentSchema = z.object({
  id: z.string().uuid(),
  result: z.string().min(1, "Result is required"),
});

export async function PATCH(request: Request) {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parseResults = updateGeneratedContentSchema.safeParse(body);
    if (!parseResults.success) {
      return NextResponse.json({ error: parseResults.error }, { status: 400 });
    }

    const { id, result } = parseResults.data;

    const project = await db.query.generatedContentTable.findFirst({
      where: eq(generatedContentTable.id, id),
    });

    if (!project) {
      return NextResponse.json(
        { error: "Generated content not found" },
        { status: 404 }
      );
    }

    const owningProject = await ensureProjectAccess(project.projectId, userId);
    if (!owningProject) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const updatedContent = await db
      .update(generatedContentTable)
      .set({ result })
      .where(eq(generatedContentTable.id, id))
      .returning();

    if (updatedContent.length === 0) {
      return NextResponse.json(
        { error: "Generated content not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedContent[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to update generated content" },
      { status: 500 }
    );
  }
}
