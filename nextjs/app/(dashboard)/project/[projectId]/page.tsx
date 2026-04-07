import ProjectDetailView from "@/components/project-detail/ProjectDetailView";
import SubscriptionMessage from "@/components/SubscriptionMessage";
import { getProject, hasPremiumAccess } from "@/server/queries";
import { notFound } from "next/navigation";
import React from "react";

interface ProjectPageProps {
  params: {
    projectId: string;
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params.projectId);
  const isSubscribed = await hasPremiumAccess();

  if (!project) {
    notFound();
  }

  return (
    <div className="p-2 sm:p-4 md:p-6 lg:p-8 mt-2">
      {!isSubscribed && <SubscriptionMessage />}
      <ProjectDetailView project={project} />
    </div>
  );
}
