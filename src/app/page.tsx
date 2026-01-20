"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const X = () => {
  const projects = useQuery(api.projects.get);
  const createProject = useMutation(api.projects.create);

  const handleCreateProject = () => {
    try {
      createProject({ name: "alo" });
      toast.success("project created successfully");
    } catch (error) {
      toast.error("something went wrong with ");
    }
  };

  return (
    <>
      <Button
        onClick={handleCreateProject}
        className="text-black"
      >
        Add new
      </Button>
      <ul className="flex flex-col">
        {projects?.map((project) => (
          <li key={project._creationTime}>
            {project.name}: owner id is {project.ownerId}
          </li>
        ))}
      </ul>
    </>
  );
};

export default X;
