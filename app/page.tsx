'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Users, BarChart3, Rocket } from 'lucide-react';

export default function ConstellationLanding() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-zinc-950/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-cyan-400 via-fuchsia-500 to-violet-500" />
            <div>
              <div className="font-semibold tracking-tighter text-xl">Project Constellation</div>
              <div className="text-[10px] text-zinc-500 -mt-1">v1.0</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/my-projects">
              <Button variant="ghost" className="text-zinc-400 hover:text-white">Dashboard</Button>
            </Link>
            <Link href="/my-projects">
              <Button className="bg-white text-zinc-950 hover:bg-zinc-200">
                Enter Mission Control <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative pt-24 pb-20 px-6">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm mb-6">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Now with SwarmForge Agent Intelligence
          </div>

          <h1 className="text-7xl md:text-8xl font-semibold tracking-tighter leading-none">
            Your projects.<br />One constellation.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-2xl text-zinc-400">
            A beautiful, agent-powered command center for everything you’re building.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/my-projects">
              <Button size="lg" className="h-14 px-10 text-lg bg-white text-zinc-950 hover:bg-zinc-200">
                Launch My Projects <Rocket className="ml-3 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20">
              Watch 47s demo
            </Button>
          </div>
          <p className="mt-4 text-sm text-zinc-500">9 projects • 3 active swarms • Updated moments ago</p>
        </div>
      </div>

      {/* Features */}
      <div className="border-t border-white/10 bg-zinc-900/50 py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <div className="text-cyan-400 text-sm tracking-[3px] font-medium">MISSION CONTROL</div>
            <h2 className="text-5xl font-semibold tracking-tighter mt-2">Everything in one place.<br />Nothing left behind.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Zap className="h-6 w-6" />,
                title: "Agent-Powered Insights",
                desc: "SwarmForge agents watch your projects 24/7 and surface the highest-leverage moves."
              },
              {
                icon: <Users className="h-6 w-6" />,
                title: "Visible Synergies",
                desc: "See how KaleidoBeats, AddictiForge, PrideWave and others can amplify each other."
              },
              {
                icon: <BarChart3 className="h-6 w-6" />,
                title: "Live Metrics & Health",
                desc: "MRR, users, agent calls, and real-time project health at a glance."
              }
            ].map((feature, i) => (
              <div key={i} className="rounded-3xl border border-white/10 bg-zinc-950 p-8">
                <div className="text-cyan-400 mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-semibold tracking-tight mb-3">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Social Proof / Projects Teaser */}
      <div className="py-20 px-6 border-b border-white/10">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-zinc-400 mb-8">Currently powering your active constellation</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-lg text-zinc-300">
            {['SwarmForge', 'KaleidoBeats', 'AddictiForge', 'PrideWave', 'JobPay', 'Memory Garden', 'Local AI Integrations', 'Bridge'].map(name => (
              <span key={name} className="font-medium">{name}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="py-24 text-center px-6">
        <h2 className="text-6xl font-semibold tracking-tighter">Ready to see everything at once?</h2>
        <p className="mt-4 text-xl text-zinc-400">One dashboard. All your momentum. Zero context switching.</p>
        
        <Link href="/my-projects" className="inline-block mt-10">
          <Button size="lg" className="h-16 px-14 text-xl bg-white text-zinc-950 hover:bg-zinc-200">
            Enter the Constellation <ArrowRight className="ml-3 h-6 w-6" />
          </Button>
        </Link>
      </div>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-zinc-500">
        Built with love for indie hackers who ship • Project Constellation v1.0
      </footer>
    </div>
  );
}
