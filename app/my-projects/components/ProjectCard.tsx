'use client';

import { Project } from '@/types/project';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Rocket, BarChart3, Users, Zap } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onView: (project: Project) => void;
  onLaunch: (project: Project) => void;
  onAmplify: (project: Project) => void;

export function ProjectCard({ project, onView, onLaunch, onAmplify }: ProjectCardProps) {
  const healthColor = {
    green: 'bg-emerald-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
  }[project.health];

  return (
    <Card className="group relative overflow-hidden border-zinc-800 bg-zinc-950 transition-all hover:border-cyan-500/50 hover:shadow-[0_0_25px_-5px_rgb(103,232,249,0.1)]">
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-cyan-400 to-fuchsia-500" />

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white">{project.name}</h3>
            <p className="text-sm text-zinc-400">{project.tagline}</p>
          </div>
          <div className={`h-3 w-3 rounded-full ${healthColor} ring-2 ring-offset-2 ring-offset-zinc-950 ring-zinc-800`} />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="border-zinc-700 text-zinc-300">{project.category}</Badge>
          <Badge variant="outline" className="border-zinc-700 text-zinc-300">{project.status}</Badge>
        </div>

        <div className="grid grid-cols-3 gap-4 text-sm">
          {project.mrr && (
            <div className="flex items-center gap-2 text-emerald-400">
              <BarChart3 className="h-4 w-4" />
              <span>${project.mrr.toLocaleString()} MRR</span>
            </div>
          )}
          {project.users && (
            <div className="flex items-center gap-2 text-cyan-400">
              <Users className="h-4 w-4" />
              <span>{project.users} users</span>
            </div>
          )}
          {project.agentCallsToday && (
            <div className="flex items-center gap-2 text-fuchsia-400">
              <Zap className="h-4 w-4" />
              <span>{project.agentCallsToday} calls</span>
            </div>
          )}
        </div>

        {project.synergies.length > 0 && (
          <div>
            <p className="mb-1.5 text-xs uppercase tracking-[2px] text-zinc-500">Synergies</p>
            <div className="flex flex-wrap gap-1.5">
              {project.synergies.slice(0, 3).map((synergy, i) => (
                <Badge key={i} variant="secondary" className="bg-zinc-900 text-xs text-zinc-400">
                  {synergy}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button 
            onClick={() => onView(project)} 
            variant="outline" 
            className="flex-1 border-zinc-700 hover:bg-zinc-900"
          >
            View Details
          </Button>
          <Button 
            onClick={() => onLaunch(project)} 
            className="flex-1 bg-white text-zinc-950 hover:bg-zinc-200"
          >
            <Rocket className="mr-2 h-4 w-4" /> Launch
          </Button>
          <Button 
            onClick={() => onAmplify(project)} 
            variant="secondary"
            className="bg-zinc-900 hover:bg-zinc-800"
          >
            <Zap className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
