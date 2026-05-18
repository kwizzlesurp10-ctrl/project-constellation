'use client';

import { useState, useMemo } from 'react';
import { Project, ProjectCategory, ProjectStatus, HealthStatus } from '@/types/project';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface ProjectFiltersProps {
  projects: Project[];
  onFilterChange: (filtered: Project[]) => void;

export function ProjectFilters({ projects, onFilterChange }: ProjectFiltersProps) {
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<ProjectCategory[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<ProjectStatus[]>([]);
  const [selectedHealth, setSelectedHealth] = useState<HealthStatus | ''>('');
  const [sortBy, setSortBy] = useState<'mrr' | 'users' | 'updated' | 'name'>('mrr');

  const filteredAndSorted = useMemo(() => {
    let result = [...projects];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    if (selectedStatuses.length > 0) {
      result = result.filter(p => selectedStatuses.includes(p.status));
    }

    if (selectedHealth) {
      result = result.filter(p => p.health === selectedHealth);
    }

    result.sort((a, b) => {
      if (sortBy === 'mrr') return (b.mrr || 0) - (a.mrr || 0);
      if (sortBy === 'users') return (b.users || 0) - (a.users || 0);
      if (sortBy === 'updated') return b.lastUpdated.localeCompare(a.lastUpdated);
      return a.name.localeCompare(b.name);
    });

    return result;
  }, [projects, search, selectedCategories, selectedStatuses, selectedHealth, sortBy]);

  useMemo(() => {
    onFilterChange(filteredAndSorted);
  }, [filteredAndSorted, onFilterChange]);

  const toggleCategory = (cat: ProjectCategory) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const toggleStatus = (status: ProjectStatus) => {
    setSelectedStatuses(prev =>
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <Input
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-md bg-zinc-900 border-zinc-800"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="rounded-md border border-zinc-800 bg-zinc-900 px-3 text-sm py-2"
        >
          <option value="mrr">Sort: MRR ↓</option>
          <option value="users">Sort: Users ↓</option>
          <option value="updated">Sort: Recently Updated</option>
          <option value="name">Sort: Name A-Z</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['Infrastructure', 'Creative', 'Productivity', 'Experiential', 'Business', 'Niche'] as ProjectCategory[]).map(cat => (
          <Badge
            key={cat}
            variant={selectedCategories.includes(cat) ? 'default' : 'outline'}
            className="cursor-pointer"
            onClick={() => toggleCategory(cat)}
          >
            {cat}
          </Badge>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {(['Active', 'In Development', 'Monetized', 'Paused'] as ProjectStatus[]).map(status => (
          <Badge
            key={status}
            variant={selectedStatuses.includes(status) ? 'default' : 'outline'}
            className="cursor-pointer"
            onClick={() => toggleStatus(status)}
          >
            {status}
          </Badge>
        ))}
      </div>
    </div>
  );
}
