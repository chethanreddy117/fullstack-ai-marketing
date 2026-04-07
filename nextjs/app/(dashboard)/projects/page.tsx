import ProjectList from "@/components/ProjectList";
import SubscriptionMessage from "@/components/SubscriptionMessage";
import { Button } from "@/components/ui/button";
import { createProject } from "@/server/mutation";
import { getProjectsForUser, hasPremiumAccess } from "@/server/queries";
import { Plus } from "lucide-react";
import React from "react";

export default async function ProjectsPage() {
  const projects = await getProjectsForUser();
  const isSubscribed = await hasPremiumAccess();

  return (
    <div className="w-full">
      {!isSubscribed && <SubscriptionMessage />}
      <div className="max-w-screen-2xl mx-auto p-4 sm:p-6 md:p-8 lg:p-12 mt-2 space-y-6 sm:space-y-8 lg:space-y-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6">
          <div className="space-y-2 sm:space-y-4 mb-4 sm:mb-0">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              My Projects
            </h1>
            <p className="text-sm sm:text-base text-[#8B95A8]">
              Manage your Marketing projects effectively using AI
            </p>
          </div>
          <form action={createProject} className="w-full sm:w-auto">
            <Button
              className="btn-neon rounded-2xl text-base w-full sm:w-auto px-5 py-2.5 flex items-center gap-1"
            >
              <Plus className="w-4 h-4" strokeWidth={3} />
              <span>New Project</span>
            </Button>
          </form>
        </div>
        <ProjectList projects={projects} />
      </div>
    </div>
  );

}
