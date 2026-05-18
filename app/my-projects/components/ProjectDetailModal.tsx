'use client';

import { Project } from '@/types/project';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rocket, ExternalLink, Zap } from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onAmplify?: (project: Project) => void;

export function ProjectDetailModal({ project, onClose, onAmplify }: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <Dialog open={!!project} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl bg-zinc-950 border-zinc-800 text-white">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-3xl">{project.name}</DialogTitle>
            <div className="flex items-center gap-2">
              <Badge>{project.status}</Badge>
              <div className={`h-3 w-3 rounded-full ${
                project.health === 'green' ? 'bg-emerald-500' : 
                project.health === 'amber' ? 'bg-amber-500' : 'bg-red-500'
              }`} />
            </div>
          </div>
          <p className="text-lg text-zinc-400">{project.tagline}</p>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div>
            <h4 className="mb-2 text-sm uppercase tracking-widest text-zinc-500">Description</h4>
            <p className="text-zinc-300">{project.description}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.mrr && <Metric label="MRR" value={`$${project.mrr.toLocaleString()}`} />}
            {project.users && <Metric label="Users" value={project.users} />}
            {project.agentCallsToday && <Metric label="Agent Calls Today" value={project.agentCallsToday} />}
            <Metric label="Last Updated" value={project.lastUpdated} />
          </div>

          <div>
            <h4 className="mb-2 text-sm uppercase tracking-widest text-zinc-500">Synergies in Constellation</h4>
            <div className="flex flex-wrap gap-2">
              {project.synergies.map((s, i) => (
                <Badge key={i} variant="secondary" className="bg-zinc-900">{s}</Badge>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-fuchsia-400" />
              <span className="font-medium">Agent Insights</span>
            </div>
            <p className="text-sm text-zinc-400">
              {project.lastAgentInsight || "Run Project Intelligence Agent for latest insights, synergy recommendations, and next actions."}
            </p>
            <Button 
              size="sm" 
              variant="outline" 
              className="mt-3"
              onClick={() => onAmplify?.(project)}
            >
              Run SwarmForge Analysis
            </Button>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800">
          {project.githubUrl && (
            <Button variant="outline" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                View on GitHub <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
          {project.launchUrl && (
            <Button onClick={() => window.open(project.launchUrl, '_blank')}>
              <Rocket className="mr-2 h-4 w-4" /> Launch Project
            </Button>
          )}
          <Button variant="secondary" onClick={onClose}>Close</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
      <div className="text-xs uppercase tracking-widest text-zinc-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
    </div>
  );
}
