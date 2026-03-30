
"use client";

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Vote as VoteIcon, 
  Plus, 
  TrendingUp, 
  ShieldCheck,
  MoreVertical,
  Activity,
  Zap,
  BarChart2
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { analyzeElectionTrends, AdminElectionTrendAnalyzerOutput } from '@/ai/flows/admin-election-trend-analyzer';

const data = [
  { name: "CS", votes: 450 },
  { name: "EE", votes: 320 },
  { name: "ME", votes: 280 },
  { name: "CE", votes: 190 },
];

export default function AdminDashboard() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<AdminElectionTrendAnalyzerOutput | null>(null);

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeElectionTrends({
        electionId: 'e1',
        candidateManifestos: [
          { candidateName: 'David Miller', manifesto: 'Better labs and GPU access.' },
          { candidateName: 'Emily Chen', manifesto: 'Mental health and industry partnerships.' }
        ],
        voterPatterns: 'High engagement among 2nd year students, low engagement in Mechanical branch.',
        realtimePollingData: 'CS at 45%, EE at 32%'
      });
      setAiResult(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Admin Control Center</h1>
          <p className="text-muted-foreground">Monitor and manage the entire campus election lifecycle.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="glass rounded-xl gap-2">
            <Activity className="w-4 h-4" /> System Logs
          </Button>
          <Button className="rounded-xl gap-2 shadow-xl shadow-primary/20">
            <Plus className="w-4 h-4" /> Create Election
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {[
          { icon: Users, label: "Total Students", val: "14,502", trend: "+12%" },
          { icon: VoteIcon, label: "Votes Cast", val: "8,245", trend: "+65%" },
          { icon: TrendingUp, label: "Turnout Rate", val: "56.8%", trend: "+5%" },
          { icon: ShieldCheck, label: "System Health", val: "Optimal", trend: "0ms lag" }
        ].map((stat, i) => (
          <Card key={i} className="glass p-6 rounded-[2rem] border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <stat.icon className="w-5 h-5" />
              </div>
              <Badge variant="outline" className="text-[10px] text-green-500 border-green-500/20">{stat.trend}</Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              <p className="text-2xl font-headline font-bold">{stat.val}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 glass p-8 rounded-[2rem] border-white/5">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-headline font-bold flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-accent" />
              Branch Participation
            </h3>
            <Badge className="glass bg-white/5">Live Updates</Badge>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'currentColor', opacity: 0.5}} />
                <YAxis hide />
                <Bar dataKey="votes" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="glass p-8 rounded-[2rem] border-white/5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Zap className="w-24 h-24" />
          </div>
          <div className="space-y-6 relative z-10">
            <Badge className="bg-accent/20 text-accent border-accent/30">Gemini AI Engine</Badge>
            <h3 className="text-2xl font-headline font-bold">Predictive Trend Analyzer</h3>
            <p className="text-sm text-muted-foreground">Leverage AI to analyze voter sentiment and manifesto impact.</p>
            
            {aiResult ? (
              <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2 scrollbar-hide">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-[10px] uppercase font-bold text-accent mb-2">Insights</p>
                  <p className="text-xs leading-relaxed">{aiResult.predictiveInsights}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-[10px] uppercase font-bold text-primary mb-2">Risks</p>
                  <ul className="text-xs list-disc pl-4 space-y-1">
                    {aiResult.riskFactors.map((r, i) => <li key={i}>{r}</li>)}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center space-y-4 bg-white/5 rounded-2xl border-2 border-dashed border-white/10">
                <Activity className="w-8 h-8 text-muted-foreground mx-auto animate-pulse" />
                <p className="text-xs text-muted-foreground">No analysis currently active</p>
              </div>
            )}
          </div>
          <Button 
            onClick={runAnalysis} 
            disabled={isAnalyzing}
            className="w-full h-12 rounded-xl mt-6 font-bold shadow-xl shadow-accent/20 bg-accent hover:bg-accent/80"
          >
            {isAnalyzing ? "Processing..." : "Run AI Trend Analysis"}
          </Button>
        </Card>
      </div>

      <Card className="glass p-8 rounded-[2rem] border-white/5">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-headline font-bold">Recent Registrations</h3>
          <Button variant="ghost" className="text-primary font-bold text-xs">View All</Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-muted-foreground">Student Name</TableHead>
              <TableHead className="text-muted-foreground">Branch</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground">Registration ID</TableHead>
              <TableHead className="text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              { name: "Jessica Smith", branch: "CS", status: "Verified", id: "CS-0291" },
              { name: "Mark Wilson", branch: "EE", status: "Verified", id: "EE-1102" },
              { name: "Emily Davis", branch: "ME", status: "Pending", id: "ME-4493" },
              { name: "Robert Brown", branch: "CE", status: "Verified", id: "CE-0091" },
            ].map((s, i) => (
              <TableRow key={i} className="border-white/5 hover:bg-white/5 transition-colors">
                <TableCell className="font-medium">{s.name}</TableCell>
                <TableCell>{s.branch}</TableCell>
                <TableCell>
                  <Badge variant={s.status === 'Verified' ? 'default' : 'outline'} className={s.status === 'Verified' ? 'bg-green-500/20 text-green-500' : 'text-orange-400 border-orange-400/20'}>
                    {s.status}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-xs">{s.id}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="w-8 h-8"><MoreVertical className="w-4 h-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
