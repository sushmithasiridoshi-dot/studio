
"use client";

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Vote, 
  Calendar, 
  Clock, 
  UserCheck, 
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { MOCK_CANDIDATES, MOCK_ELECTIONS } from '@/lib/mock-data';

export default function StudentDashboard() {
  const [hasVoted, setHasVoted] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Student Portal</h1>
          <p className="text-muted-foreground">Welcome back, Alex. Your voice matters.</p>
        </div>
        <div className="flex gap-3">
          <Badge variant="outline" className="glass py-2 px-4 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            System Secure
          </Badge>
          <Badge variant="secondary" className="py-2 px-4 rounded-xl flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Voter ID: #VX-2904
          </Badge>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 glass p-8 rounded-[2rem] border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="space-y-4">
              <Badge className="bg-primary/20 text-primary border-primary/30">Ongoing Election</Badge>
              <h2 className="text-3xl font-headline font-bold">CS Branch Leader Election 2024</h2>
              <p className="text-muted-foreground max-w-md">Cast your vote for the next leader of the Computer Science branch. Voting ends in 12 hours.</p>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="text-xs font-bold">March 22, 2024</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-accent" />
                  <span className="text-xs font-bold text-accent">Ending at 20:00</span>
                </div>
              </div>
            </div>
            <div className="mt-10">
              <Button size="lg" className="rounded-xl px-8 shadow-xl shadow-primary/20 group">
                Proceed to Vote <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </Card>

        <Card className="glass p-8 rounded-[2rem] border-white/5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-headline font-bold">Voting Progress</h3>
            <p className="text-sm text-muted-foreground">Branch participation is currently at 65%.</p>
          </div>
          <div className="space-y-4 pt-6">
            <div className="flex justify-between text-xs font-bold">
              <span>Participation Rate</span>
              <span className="text-accent">65%</span>
            </div>
            <Progress value={65} className="h-2 bg-white/5" />
            <p className="text-[10px] text-muted-foreground italic text-center">342 votes remaining to reach goal</p>
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="md:col-span-3 space-y-6">
          <h3 className="text-xl font-headline font-bold">Candidates</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {MOCK_CANDIDATES.filter(c => c.position === 'BRANCH_LEADER').map((c) => (
              <Card key={c.id} className="glass p-6 rounded-[2rem] border-white/5 hover:-translate-y-1 transition-all group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-primary/50 transition-colors">
                    <img src={c.imageUrl} alt={c.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{c.name}</h4>
                    <p className="text-xs text-muted-foreground">{c.branch}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-6 bg-white/5 p-4 rounded-xl italic">
                  "{c.manifesto}"
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 rounded-xl glass text-xs font-bold">View Manifesto</Button>
                  <Button className="flex-1 rounded-xl shadow-lg shadow-primary/10 text-xs font-bold">Select</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-headline font-bold">Your Status</h3>
          <Card className="glass p-6 rounded-[2rem] border-white/5 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Branch Voting</span>
              {hasVoted ? (
                <Badge className="bg-green-500/20 text-green-500 border-green-500/30">Completed</Badge>
              ) : (
                <Badge variant="outline" className="border-accent text-accent">Pending</Badge>
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">College Level</span>
              <Badge variant="secondary" className="bg-white/5 text-muted-foreground">Locked</Badge>
            </div>
            <div className="pt-4 border-t border-white/5">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/10">
                <UserCheck className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <p className="text-[10px] uppercase font-bold text-primary tracking-widest">Eligibility</p>
                  <p className="text-xs font-medium">Verified for CS Branch</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-primary to-accent p-6 rounded-[2rem] text-white shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-bold">Live Stats</span>
            </div>
            <p className="text-2xl font-headline font-bold mb-1">1,240</p>
            <p className="text-xs text-white/70">Total votes cast across all branches today.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
