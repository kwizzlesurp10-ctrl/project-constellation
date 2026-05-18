'use client';

import { useState } from 'react';
import { ProjectCard } from './components/ProjectCard';
import { ProjectFilters } from './components/ProjectFilters';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { initialProjects } from './lib/projects';
import { Project } from '@/types/project';

export default function MyProjectsDashboard() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleAmplify = (project: Project) => {
    alert(`SwarmForge agent triggered for ${project.name}\n\n(Connect your real agent endpoint here)`);
    // TODO: Call your SwarmForge / MCP endpoint
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-400 to-fuchsia-500" />
            <h1 className="text-6xl font-semibold tracking-tighter">My Projects</h1>
          </div>
          <p className="text-2xl text-zinc-400">Project Constellation • Mission Control</p>
        </div>

        <ProjectFilters projects={initialProjects} onFilterChange={setProjects} />

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onView={setSelectedProject}
              onLaunch={(p) => window.open(p.launchUrl || p.githubUrl, '_blank')}
              onAmplify={handleAmplify}
            />
          ))}
        </div>
      </div>

      <ProjectDetailModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
        onAmplify={handleAmplify}
      />
    </div>
  );
}
