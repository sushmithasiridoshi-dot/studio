
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Vote, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('STUDENT');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth
    setTimeout(() => {
      setIsLoading(false);
      if (email.toLowerCase().includes('admin')) {
        router.push('/dashboard/admin');
      } else if (email.toLowerCase().includes('leader')) {
        router.push('/dashboard/leader');
      } else {
        router.push('/dashboard/student');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-blob"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>

      <div className="w-full max-w-md relative z-10">
        <Link href="/" className="flex items-center gap-2 justify-center mb-10 group">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40 group-hover:scale-110 transition-transform">
            <Vote className="text-white w-7 h-7" />
          </div>
          <h1 className="text-3xl font-headline font-bold">CampusVote <span className="text-primary">Pro</span></h1>
        </Link>

        <Card className="glass p-8 rounded-[2rem] border-white/5 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-headline font-bold">Welcome Back</h2>
            <p className="text-sm text-muted-foreground">Securely access your voting portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold px-1">Institutional Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="name@college.edu" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 bg-white/5 border-white/10 rounded-xl focus:ring-primary/50" 
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between px-1">
                <Label htmlFor="pass" className="text-sm font-semibold">Security Pin</Label>
                <Link href="#" className="text-xs text-primary font-bold hover:underline">Forgot Pin?</Link>
              </div>
              <Input 
                id="pass" 
                type="password" 
                placeholder="••••••••" 
                required 
                className="h-12 bg-white/5 border-white/10 rounded-xl focus:ring-primary/50" 
              />
            </div>

            <div className="pt-2">
              <Button 
                type="submit" 
                size="lg" 
                disabled={isLoading}
                className="w-full h-12 rounded-xl text-lg font-bold shadow-xl shadow-primary/20 group"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : <>Sign In <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></>}
              </Button>
            </div>
          </form>

          <div className="flex items-center gap-2 justify-center text-[10px] text-muted-foreground font-bold uppercase tracking-widest bg-background/40 py-2 rounded-full border border-white/5">
            <ShieldCheck className="w-3 h-3 text-primary" />
            Military-Grade JWT Encryption
          </div>
        </Card>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Don't have access? <Link href="#" className="text-primary font-bold hover:underline">Contact Administrator</Link>
        </p>
      </div>
    </div>
  );
}
