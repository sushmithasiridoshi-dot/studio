
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Shield, Vote, BarChart3, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Vote className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-headline font-bold tracking-tight">CampusVote <span className="text-primary">Pro</span></span>
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
          <Link href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">How it Works</Link>
          <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">Sign In</Link>
          <Button asChild className="rounded-full px-6 shadow-xl shadow-primary/20">
            <Link href="/login">Get Started</Link>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Level 1 & 2 Elections Now Open
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">
              Secure. Transparent. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Campus Voting</span> Redefined.
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Empower your student voice with CampusVote Pro. A multi-level, high-security election platform designed for the modern campus.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full px-8 h-14 text-lg font-semibold group shadow-2xl shadow-primary/30">
                Start Voting <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-lg font-semibold glass">
                View Results
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground font-medium">
                Joined by <span className="text-foreground font-bold">2,500+</span> active students
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10 glass p-8 rounded-[2.5rem] shadow-2xl animate-in fade-in slide-in-from-bottom-10 duration-1000">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-headline font-bold text-xl">Active Election</h3>
                  <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">Live</span>
                </div>
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <Card key={i} className="p-4 bg-background/40 border-white/5 hover:bg-background/60 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center font-bold">
                          {i === 1 ? 'DM' : 'EC'}
                        </div>
                        <div className="flex-1">
                          <p className="font-bold">{i === 1 ? 'David Miller' : 'Emily Chen'}</p>
                          <p className="text-xs text-muted-foreground">Branch Leader Candidate</p>
                        </div>
                        <div className="text-right">
                          <p className="font-headline font-bold text-primary">{i === 1 ? '45%' : '32%'}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
                <Button className="w-full h-12 rounded-xl">Secure Vote Cast</Button>
              </div>
            </div>
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-3xl backdrop-blur-3xl -z-10 animate-bounce duration-[5000ms]"></div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary/20 rounded-full backdrop-blur-3xl -z-10 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-headline font-bold">Built for Campus Democracy</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Modern features that ensure every vote is counted fairly and securely.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Military Grade Security", desc: "JWT Authentication and end-to-end encrypted vote casting." },
              { icon: BarChart3, title: "Real-time Analytics", desc: "Interactive dashboards with live updates and vote breakdowns." },
              { icon: Users, title: "Two-Level System", desc: "Structured hierarchical voting from branches to college president." },
              { icon: CheckCircle2, title: "One Person One Vote", desc: "Strict integrity checks to prevent duplicate voting automatically." },
              { icon: Vote, title: "Glassmorphism UI", desc: "A premium, modern interface that makes voting a delight." },
              { icon: BarChart3, title: "AI Insights", desc: "Predictive trends and manifesto summaries powered by Gemini AI." }
            ].map((f, i) => (
              <Card key={i} className="p-8 glass hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
                  <f.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto glass p-12 rounded-[3rem] bg-primary overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px] -mr-48 -mt-48"></div>
          <div className="grid md:grid-cols-4 gap-12 text-center relative z-10">
            {[
              { label: "Active Students", val: "15k+" },
              { label: "Total Elections", val: "450" },
              { label: "Success Rate", val: "99.9%" },
              { label: "Secure Votes", val: "1.2M" }
            ].map((s, i) => (
              <div key={i} className="space-y-2">
                <p className="text-4xl font-headline font-bold text-white">{s.val}</p>
                <p className="text-primary-foreground/70 text-sm font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Vote className="text-primary w-6 h-6" />
            <span className="text-xl font-headline font-bold">CampusVote <span className="text-primary">Pro</span></span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 CampusVote Pro. Built for institutional excellence.</p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
