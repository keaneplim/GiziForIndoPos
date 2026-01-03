import { Activity } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
      <div className="mb-8 flex flex-col items-center gap-2">
        <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 text-blue-600">
          <Activity size={40} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">SiGizi Health</h1>
        <p className="text-slate-500">Stunting Detection & Intervention System</p>
      </div>
      
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        {children}
      </div>

      <div className="mt-8 text-center text-sm text-slate-400">
        &copy; 2026 SiGizi Health System. Secure Access.
      </div>
    </div>
  );
}
