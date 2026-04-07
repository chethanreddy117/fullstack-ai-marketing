"server-only";

import { auth } from "@clerk/nextjs/server";
import { db } from "./db";
import {
  Project,
  projectsTable,
  Template,
  templatesTable,
  subscriptionsTable,
  stripeCustomersTable,
} from "./db/schema";
import { eq } from "drizzle-orm";
import Stripe from "stripe";
import stripe from "@/lib/stripe";

const PREMIUM_STATUSES = new Set<Stripe.Subscription.Status>([
  "active",
  "trialing",
]);

export function isPremiumSubscription(
  subscription: Stripe.Subscription | null
): boolean {
  if (!subscription) {
    return false;
  }

  return PREMIUM_STATUSES.has(subscription.status);
}

export async function getProjectsForUser(): Promise<Project[]> {
  // Figure out who the user is
  const { userId } = auth();

  // Verify the user exists
  if (!userId) {
    throw new Error("User not found");
  }

  try {
    // Fetch projects from database
    const projects = await db.query.projectsTable.findMany({
      where: eq(projectsTable.userId, userId),
      orderBy: (projects, { desc }) => [desc(projects.updatedAt)],
    });

    return projects;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

export async function getProject(projectId: string) {
  // Figure out who the user is
  const { userId } = auth();

  // Verify the user exists
  if (!userId) {
    throw new Error("User not found");
  }

  try {
    const project = await db.query.projectsTable.findFirst({
      where: (project, { eq, and }) =>
        and(eq(project.id, projectId), eq(project.userId, userId)),
    });

    return project;
  } catch (error) {
    console.error("Error fetching project:", error);
    return undefined;
  }
}

export async function getProjectForUser(
  projectId: string,
  userId: string
): Promise<Project | undefined> {
  try {
    return await db.query.projectsTable.findFirst({
      where: (project, { eq, and }) =>
        and(eq(project.id, projectId), eq(project.userId, userId)),
    });
  } catch (error) {
    console.error("Error verifying project access:", error);
    return undefined;
  }
}

export async function getTemplatesForUser(): Promise<Template[]> {
  // Figure out who the user is
  const { userId } = auth();

  // Verify the user exists
  if (!userId) {
    throw new Error("User not found");
  }

  try {
    // Fetch templates from database
    const projects = await db.query.templatesTable.findMany({
      where: eq(templatesTable.userId, userId),
      orderBy: (templates, { desc }) => [desc(templates.updatedAt)],
    });

    return projects;
  } catch (error) {
    console.error("Error fetching templates:", error);
    return [];
  }
}

export async function getTemplate(id: string): Promise<Template | undefined> {
  // Figure out who the user is
  const { userId } = auth();

  // Verify the user exists
  if (!userId) {
    throw new Error("User not found");
  }

  try {
    const template = await db.query.templatesTable.findFirst({
      where: (template, { eq, and }) =>
        and(eq(template.id, id), eq(template.userId, userId)),
    });

    return template;
  } catch (error) {
    console.error("Error fetching template:", error);
    return undefined;
  }
}

export async function getTemplateForUser(
  templateId: string,
  userId: string
): Promise<Template | undefined> {
  try {
    return await db.query.templatesTable.findFirst({
      where: (template, { eq, and }) =>
        and(eq(template.id, templateId), eq(template.userId, userId)),
    });
  } catch (error) {
    console.error("Error verifying template access:", error);
    return undefined;
  }
}

export async function getUserSubscription(): Promise<Stripe.Subscription | null> {
  const { userId } = auth();
  if (!userId) {
    throw new Error("User not found");
  }

  try {
    const subscription = await db.query.subscriptionsTable.findFirst({
      where: eq(subscriptionsTable.userId, userId),
    });

    if (subscription) {
      console.log("Found subscription in database for user", userId);
      const stripeSubscription = await stripe.subscriptions.retrieve(
        subscription.stripeSubscriptionId
      );
      return stripeSubscription;
    }

    // FALLBACK: If no record in DB, check Stripe directly
    // This is useful if webhooks failed to reach the local server
    console.log(
      "No subscription record in DB, checking Stripe directly for user",
      userId
    );
    const customer = await db.query.stripeCustomersTable.findFirst({
      where: eq(stripeCustomersTable.userId, userId),
    });

    if (customer) {
      const stripeSubscriptions = await stripe.subscriptions.list({
        customer: customer.stripeCustomerId,
        status: "all",
        limit: 10,
      });

      const matchingSubscription = stripeSubscriptions.data.find((sub) =>
        PREMIUM_STATUSES.has(sub.status)
      );

      if (matchingSubscription) {

        // BACKFILL: Update local DB so future calls are fast
        console.log(`Found active subscription on Stripe. Backfilling DB...`);
        await db
          .insert(subscriptionsTable)
          .values({
            userId: userId,
            stripeSubscriptionId: matchingSubscription.id,
          })
          .onConflictDoNothing();

        return matchingSubscription;
      }
    }

    console.log("No active subscription found for user", userId);
    return null;
  } catch (error) {
    // Subscription state is optional for page rendering, so fail soft here.
    if (
      error instanceof Stripe.errors.StripeError &&
      (error.code === "resource_missing" || error.statusCode === 404)
    ) {
      console.log("Subscription/Customer not found in Stripe.");
      return null;
    }

    console.error("Error fetching subscription details:", error);
    return null;
  }
}

export async function hasPremiumAccess(): Promise<boolean> {
  const { userId } = auth();
  if (!userId) {
    return false;
  }

  try {
    // FIRST: Check local database for cached subscription
    const dbSubscription = await db.query.subscriptionsTable.findFirst({
      where: eq(subscriptionsTable.userId, userId),
    });

    if (dbSubscription) {
      console.log("Found subscription in database for user", userId);
      try {
        const stripeSubscription = await stripe.subscriptions.retrieve(
          dbSubscription.stripeSubscriptionId
        );
        return isPremiumSubscription(stripeSubscription);
      } catch (stripeError) {
        if (
          stripeError instanceof Stripe.errors.StripeError &&
          (stripeError.code === "resource_missing" ||
            stripeError.statusCode === 404)
        ) {
          // Subscription was deleted on Stripe
          return false;
        }
        // Fail open when Stripe has transient issues but local subscription exists.
        console.error(
          "Stripe subscription check failed, using DB fallback.",
          stripeError
        );
        return true;
      }
    }

    // FALLBACK: If no record in DB, check Stripe directly
    // This handles cases where webhooks failed to sync the subscription to our DB
    console.log(
      "No subscription record in DB, checking Stripe directly for user",
      userId
    );
    const customer = await db.query.stripeCustomersTable.findFirst({
      where: eq(stripeCustomersTable.userId, userId),
    });

    if (customer) {
      try {
        const stripeSubscriptions = await stripe.subscriptions.list({
          customer: customer.stripeCustomerId,
          status: "all",
          limit: 10,
        });

        const activeSubscription = stripeSubscriptions.data.find((sub) =>
          PREMIUM_STATUSES.has(sub.status)
        );

        if (activeSubscription) {
          console.log(
            `Found active subscription on Stripe for user ${userId}. Backfilling DB...`
          );
          // BACKFILL: Update local DB so future calls are fast
          await db
            .insert(subscriptionsTable)
            .values({
              userId: userId,
              stripeSubscriptionId: activeSubscription.id,
            })
            .onConflictDoNothing();

          return true;
        }
      } catch (stripeListError) {
        console.error(
          "Error listing subscriptions from Stripe:",
          stripeListError
        );
        // If we can't check Stripe, be conservative and return false
        return false;
      }
    }

    console.log("No active subscription found for user", userId);
    return false;
  } catch (error) {
    console.error("Error checking premium access:", error);
    return false;
  }
}
