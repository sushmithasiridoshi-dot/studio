
"use client";

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Trophy, 
  Share2, 
  Download, 
  BarChart3, 
  PieChart as PieIcon,
  RefreshCcw,
  Star
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const COLORS = ['#3C1AE5', '#1FA0F5', '#8B5CF6', '#EC4899'];

const pieData = [
  { name: 'David Miller', value: 450 },
  { name: 'Emily Chen', value: 320 },
  { name: 'Sarah Wilson', value: 150 },
  { name: 'Others', value: 80 },
];

export default function ResultsPage() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Election Results</h1>
          <p className="text-muted-foreground">Real-time vote tallies and analytics for active elections.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="glass rounded-xl" onClick={refreshData}>
            <RefreshCcw className={isRefreshing ? "animate-spin" : ""} />
          </Button>
          <Button variant="outline" className="glass rounded-xl gap-2">
            <Download className="w-4 h-4" /> Export Report
          </Button>
          <Button className="rounded-xl gap-2 shadow-xl shadow-primary/20">
            <Share2 className="w-4 h-4" /> Share Live
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <Card className="md:col-span-2 glass p-8 rounded-[3rem] border-white/5 relative overflow-hidden">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-headline font-bold flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              Winning Probability
            </h3>
            <Badge className="bg-green-500/20 text-green-500 border-green-500/20">Accurate Live</Badge>
          </div>
          
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={8}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={1500}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', border: 'none', borderRadius: '1rem', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {pieData.map((d, i) => (
              <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">{d.name}</p>
                <p className="text-xl font-headline font-bold mt-1">{d.value}</p>
                <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${(d.value / 1000) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-8">
          <Card className="bg-gradient-to-br from-primary via-primary/80 to-accent p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-20">
              <Star className="w-24 h-24 rotate-12" />
            </div>
            <div className="relative z-10 space-y-6">
              <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">Leading Candidate</Badge>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl border-2 border-white/20 overflow-hidden shadow-2xl">
                  <img src="https://picsum.photos/seed/winner/400/400" alt="Winner" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-2xl font-headline font-bold">David Miller</h4>
                  <p className="text-sm text-white/70">Computer Science</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span>Confidence Level</span>
                  <span>92%</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-[92%] shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>
                </div>
              </div>
              <p className="text-xs text-white/60 pt-4 leading-relaxed">
                David has consistently maintained a 10%+ lead throughout the election cycle. Predicted winner based on current trajectory.
              </p>
            </div>
          </Card>

          <Card className="glass p-8 rounded-[3rem] border-white/5">
            <h3 className="text-xl font-headline font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Activity Stream
            </h3>
            <div className="space-y-6">
              {[
                { time: "2m ago", text: "New vote recorded from ME branch" },
                { time: "15m ago", text: "Voter verification peak reached" },
                { time: "45m ago", text: "David Miller surged in CS branch" },
                { time: "1h ago", text: "System security audit completed" }
              ].map((act, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0"></div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{act.text}</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
