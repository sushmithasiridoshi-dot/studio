
import { Sidebar } from '@/components/dashboard/sidebar';
import { UserNav } from '@/components/dashboard/user-nav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#1A161E]">
      <Sidebar />
      <main className="flex-1 md:pl-64 flex flex-col">
        <header className="h-20 glass border-b border-white/5 px-8 flex justify-between items-center sticky top-0 z-30">
          <h2 className="text-xl font-headline font-bold">Dashboard</h2>
          <UserNav />
        </header>
        <div className="p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
