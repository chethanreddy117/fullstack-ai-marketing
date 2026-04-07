"use client";

import { Project } from "@/server/db/schema";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getTimeDifference } from "@/utils/timeUtils";
import { FileIcon, Sparkles, Text, Plus, ArrowRight } from "lucide-react";

type ProjectStatus = {
  fileCount: number;
  promptCount: number;
  hasGeneratedContent: boolean;
};

interface ProjectListProps {
  projects: Project[];
}

function ProjectList({ projects }: ProjectListProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [projectStatuses, setProjectStatuses] = useState<
    Record<string, ProjectStatus>
  >({});

  useEffect(() => {
    const fetchProjectStatuses = async () => {
      setIsLoading(true);
      const statuses: Record<string, ProjectStatus> = {};

      const fetchStatus = async (projectId: string) => {
        const [fileCount, promptCount, hasGeneratedContent] = await Promise.all([
          fetchAssetCount(projectId),
          fetchPromptCount(projectId),
          checkGeneratedContentStatus(projectId),
        ]);
        statuses[projectId] = { fileCount, promptCount, hasGeneratedContent };
      };

      await Promise.all(projects.map((project) => fetchStatus(project.id)));
      setProjectStatuses(statuses);
      setIsLoading(false);
    };

    fetchProjectStatuses();
  }, [projects]);

  const fetchAssetCount = async (projectId: string) => {
    try {
      const res = await fetch(`/api/projects/${projectId}/assets`);
      const data = await res.json();
      return data.length;
    } catch {
      return 0;
    }
  };

  const fetchPromptCount = async (projectId: string) => {
    try {
      const res = await fetch(`/api/projects/${projectId}/prompts`);
      const data = await res.json();
      return data.length;
    } catch {
      return 0;
    }
  };

  const checkGeneratedContentStatus = async (projectId: string) => {
    try {
      const res = await fetch(`/api/projects/${projectId}/generated-content`);
      const data = await res.json();
      return data.length > 0;
    } catch {
      return false;
    }
  };

  return (
    <div className="grid gap-5 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          status={projectStatuses[project.id]}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
}

function ProjectCard({
  project,
  status,
  isLoading,
}: {
  project: Project;
  status?: ProjectStatus;
  isLoading: boolean;
}) {
  const completionPct = status
    ? Math.round(
        ((status.fileCount > 0 ? 1 : 0) +
          (status.promptCount > 0 ? 1 : 0) +
          (status.hasGeneratedContent ? 1 : 0)) /
          3 *
          100
      )
    : 0;

  return (
    <Link href={`/project/${project.id}`}>
      <div
        className="group relative glass-card rounded-2xl p-5 cursor-pointer h-full"
        style={{ minHeight: "200px" }}
      >
        {/* Top: title + timestamp */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold text-base truncate mb-1">
              {project.title}
            </h3>
            <p className="text-[#8B95A8] text-xs">
              Updated {getTimeDifference(project.updatedAt)}
            </p>
          </div>
          <div
            className="ml-3 flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
            style={{
              background: "rgba(108,99,255,0.15)",
              border: "1px solid rgba(108,99,255,0.3)",
            }}
          >
            <ArrowRight className="w-3.5 h-3.5 text-[#A89CFF]" />
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[#8B95A8] text-xs font-medium">Progress</span>
            <span
              className="text-xs font-semibold"
              style={{ color: completionPct === 100 ? "#6C63FF" : "#8B95A8" }}
            >
              {isLoading ? "..." : `${completionPct}%`}
            </span>
          </div>
          <div
            className="w-full h-1.5 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: isLoading ? "0%" : `${completionPct}%`,
                background:
                  completionPct === 100
                    ? "linear-gradient(90deg, #6C63FF, #00D4FF)"
                    : "linear-gradient(90deg, #6C63FF, #9B59FF)",
                boxShadow:
                  completionPct > 0
                    ? "0 0 8px rgba(108,99,255,0.5)"
                    : "none",
              }}
            />
          </div>
        </div>

        {/* Status pills */}
        <div className="flex flex-wrap gap-2">
          <StatusPill
            icon={FileIcon}
            label={isLoading ? "..." : `${status?.fileCount ?? 0} files`}
            active={!!status?.fileCount && status.fileCount > 0}
            color="#6C63FF"
          />
          <StatusPill
            icon={Text}
            label={isLoading ? "..." : `${status?.promptCount ?? 0} prompts`}
            active={!!status?.promptCount && status.promptCount > 0}
            color="#00D4FF"
          />
          <StatusPill
            icon={Sparkles}
            label="Generated"
            active={!!status?.hasGeneratedContent}
            color="#9B59FF"
          />
        </div>
      </div>
    </Link>
  );
}

function StatusPill({
  icon: Icon,
  label,
  active,
  color,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  active: boolean;
  color: string;
}) {
  return (
    <div
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200"
      style={{
        background: active ? `${color}18` : "rgba(255,255,255,0.04)",
        border: `1px solid ${active ? `${color}40` : "rgba(255,255,255,0.07)"}`,
        color: active ? color : "#4A5568",
      }}
    >
      <Icon className="w-3 h-3 flex-shrink-0" style={{ color: active ? color : "#4A5568" }} />
      <span>{label}</span>
    </div>
  );
}

export default ProjectList;
