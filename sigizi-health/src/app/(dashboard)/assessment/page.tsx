"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ChevronLeft, Save, AlertTriangle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const assessmentSchema = z.object({
  childName: z.string().min(2, "Name is too short"),
  parentName: z.string().min(2, "Name is too short"),
  ageMonths: z.number().min(0).max(60),
  heightCm: z.number().min(30).max(150),
  weightKg: z.number().min(1).max(50),
  address: z.string().min(5, "Address is required for delivery"),
  districtId: z.string().min(1, "District ID is required"),
});

type AssessmentForm = z.infer<typeof assessmentSchema>;

export default function AssessmentPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [diagnosis, setDiagnosis] = useState<{ status: "NORMAL" | "STUNTED"; message: string } | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<AssessmentForm>({
    resolver: zodResolver(assessmentSchema),
    defaultValues: {
      ageMonths: 12,
      heightCm: 75,
      weightKg: 9,
      districtId: "DST-001",
    },
  });

  // Watch height and age to show real-time diagnosis preview
  const watchAge = watch("ageMonths");
  const watchHeight = watch("heightCm");

  const calculateStatus = (age: number, height: number) => {
    // Simplified Stunting Logic: Height-for-age
    // Placeholder formula: Expected height = (Age * 0.6) + 65
    const expectedHeight = (age * 0.6) + 65;
    if (height < expectedHeight) {
      return { 
        status: "STUNTED" as const, 
        message: "Child height is below standard for this age. Intervention required." 
      };
    }
    return { 
      status: "NORMAL" as const, 
      message: "Child growth is within normal parameters." 
    };
  };

  const currentDiagnosis = calculateStatus(watchAge, watchHeight);

  const onSubmit = async (data: AssessmentForm) => {
    setIsSubmitting(true);
    
    try {
      const { submitAssessment } = await import("@/app/actions");
      const result = await submitAssessment(data);
      
      if (result.success) {
        if (result.status === "STUNTED") {
          toast.success("Assessment Saved!", {
            description: "Status: STUNTED - Aid request sent to Logistics.",
            duration: 5000,
          });
        } else {
          toast.success("Assessment Saved!", {
            description: "Status: NORMAL - Child growth is healthy.",
          });
        }
        router.push("/");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to save assessment", {
        description: "Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
        <ChevronLeft size={20} />
        Back to Dashboard
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 bg-slate-50/50">
          <h1 className="text-2xl font-bold text-slate-900">New Clinical Assessment</h1>
          <p className="text-slate-500">Record child growth data to determine nutritional status.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">
          {/* Diagnosis Preview Card */}
          <div className={`p-6 rounded-xl border flex items-start gap-4 transition-colors ${
            currentDiagnosis.status === "STUNTED" 
              ? "bg-red-50 border-red-100 text-red-800" 
              : "bg-green-50 border-green-100 text-green-800"
          }`}>
            {currentDiagnosis.status === "STUNTED" ? <AlertTriangle className="mt-1" /> : <CheckCircle2 className="mt-1" />}
            <div>
              <p className="font-bold text-lg">Preliminary Diagnosis: {currentDiagnosis.status}</p>
              <p className="text-sm opacity-90">{currentDiagnosis.message}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Child Name</label>
              <input
                {...register("childName")}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Full name of child"
              />
              {errors.childName && <p className="text-xs text-red-500">{errors.childName.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Parent/Guardian Name</label>
              <input
                {...register("parentName")}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Full name of parent"
              />
              {errors.parentName && <p className="text-xs text-red-500">{errors.parentName.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Age (Months)</label>
              <input
                type="number"
                {...register("ageMonths", { valueAsNumber: true })}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Height (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  {...register("heightCm", { valueAsNumber: true })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  {...register("weightKg", { valueAsNumber: true })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-semibold text-slate-700">Delivery Address</label>
              <textarea
                {...register("address")}
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Complete address for aid delivery..."
              />
              {errors.address && <p className="text-xs text-red-500">{errors.address.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">District ID</label>
              <select
                {...register("districtId")}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              >
                <option value="DST-001">West Jakarta (DST-001)</option>
                <option value="DST-002">Central Jakarta (DST-002)</option>
                <option value="DST-003">South Jakarta (DST-003)</option>
              </select>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end gap-4">
            <Link href="/" className="px-6 py-2 rounded-lg border border-slate-200 font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              <Save size={18} />
              {isSubmitting ? "Saving..." : "Save Assessment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
