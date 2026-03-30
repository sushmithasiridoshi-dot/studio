
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Vote, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut, 
  FileText,
  ShieldAlert,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: Vote, label: 'Elections', href: '/dashboard/elections' },
  { icon: BarChart3, label: 'Results', href: '/dashboard/results' },
  { icon: Users, label: 'Candidates', href: '/dashboard/candidates' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      {/* Mobile Toggle */}
      <Button 
        variant="ghost" 
        className="fixed top-4 left-4 z-50 md:hidden glass w-10 h-10 p-0"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X /> : <Menu />}
      </Button>

      <aside className={cn(
        "fixed left-0 top-0 h-full glass border-r border-white/5 transition-all duration-300 z-40 flex flex-col p-6",
        isOpen ? "w-64" : "w-20 -translate-x-full md:translate-x-0"
      )}>
        <div className="flex items-center gap-3 mb-10 overflow-hidden">
          <div className="w-10 h-10 bg-primary rounded-xl shrink-0 flex items-center justify-center shadow-lg shadow-primary/20">
            <Vote className="text-white w-6 h-6" />
          </div>
          {isOpen && <span className="text-xl font-headline font-bold whitespace-nowrap">CampusVote</span>}
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 p-3 rounded-xl transition-all group",
                pathname === item.href 
                  ? "bg-primary text-white shadow-lg shadow-primary/30" 
                  : "hover:bg-white/5 text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-5 h-5 shrink-0 transition-transform group-hover:scale-110", pathname === item.href ? "text-white" : "text-muted-foreground")} />
              {isOpen && <span className="font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          <div className={cn("p-4 rounded-2xl bg-accent/10 border border-accent/20", !isOpen && "hidden")}>
            <div className="flex items-center gap-2 mb-2 text-accent">
              <ShieldAlert className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Security Active</span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-tight">Your session is protected by multi-level JWT verification.</p>
          </div>

          <button className="flex items-center gap-3 p-3 w-full rounded-xl text-red-400 hover:bg-red-400/10 transition-colors group">
            <LogOut className="w-5 h-5 shrink-0 group-hover:-translate-x-1 transition-transform" />
            {isOpen && <span className="font-medium">Sign Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
