import { auth } from "@/auth";
import { handleSignOut } from "@/app/auth-actions";
import { Activity, LayoutDashboard, PlusCircle, ClipboardList, LogOut, User as UserIcon } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  
  // Extra safety: Middleware handles this, but good to have double check
  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200 p-6 flex flex-col gap-8">
        <div className="flex items-center gap-2 text-blue-600">
          <Activity size={32} />
          <span className="text-xl font-bold tracking-tight">SiGizi Health</span>
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          <Link href="/" className="flex items-center gap-3 px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg font-medium">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link href="/assessment" className="flex items-center gap-3 px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
            <PlusCircle size={20} />
            New Assessment
          </Link>
          <Link href="/records" className="flex items-center gap-3 px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
            <ClipboardList size={20} />
            Records
          </Link>
        </nav>

        {/* User Profile Section */}
        <div className="border-t border-slate-100 pt-6 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <UserIcon size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">{session.user.name}</p>
              <p className="text-xs text-slate-500 truncate">{session.user.email}</p>
            </div>
          </div>
          
          <form action={handleSignOut}>
            <button className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium">
              <LogOut size={18} />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 bg-slate-50/50">
        {children}
      </main>
    </div>
  );
}
