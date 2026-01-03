"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, Mail, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      toast.success("Reset link sent!", {
        description: `Check ${email} for instructions.`
      });
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="bg-green-100 p-4 rounded-full text-green-600">
            <CheckCircle2 size={48} />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">Check Your Email</h2>
          <p className="text-slate-500">We have sent a password reset link to <span className="font-semibold text-slate-900">{email}</span>.</p>
        </div>
        <Link 
          href="/login" 
          className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
        >
          <ChevronLeft size={20} />
          Back to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">Forgot Password?</h2>
        <p className="text-slate-500">Enter your email to reset your password</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-2.5 text-slate-400" size={20} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="doctor@sigizi.com"
              required
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          Send Reset Link
          <ArrowRight size={20} />
        </button>
      </form>

      <div className="text-center">
        <Link href="/login" className="text-sm text-slate-500 hover:text-slate-800 transition-colors flex items-center justify-center gap-1">
          <ChevronLeft size={16} />
          Back to Login
        </Link>
      </div>
    </div>
  );
}
