"use client";

import { useActionState } from "react";
import { registerUser } from "@/app/auth-actions";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

export default function RegisterPage() {
  const [errorMessage, dispatch, isPending] = useActionState(registerUser, undefined);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">Create Account</h2>
        <p className="text-slate-500">Join the Posyandu digital network</p>
      </div>

      <form action={dispatch} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Dr. Budi Santoso"
            required
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="doctor@sigizi.com"
            required
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a strong password"
            required
            minLength={6}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <p className="text-xs text-slate-400">Must be at least 6 characters long.</p>
        </div>

        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600">
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isPending ? <Loader2 className="animate-spin" size={20} /> : "Create Account"}
          {!isPending && <ArrowRight size={20} />}
        </button>
      </form>

      <div className="text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-600 font-semibold hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
}
