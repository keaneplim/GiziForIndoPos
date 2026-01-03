import { ChevronLeft, RefreshCw, CheckCircle2, Truck } from "lucide-react";
import Link from "next/link";
import { getAssessments } from "@/lib/db";
import SimulateDeliveryButton from "@/components/SimulateDeliveryButton";

export default async function RecordsPage() {
  const assessments = await getAssessments();
  const sortedAssessments = [...assessments].reverse();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
          <ChevronLeft size={20} />
          Back to Dashboard
        </Link>
        <h1 className="text-xl font-bold text-slate-900 text-center flex-1 pr-20">All Patient Records</h1>
      </div>
      
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Patient Info</th>
                <th className="px-6 py-4">Parent</th>
                <th className="px-6 py-4">Health Status</th>
                <th className="px-6 py-4">Logistics</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedAssessments.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-slate-400">
                    {record.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{record.childName}</div>
                    <div className="text-xs text-slate-500">{record.ageMonths} months | {record.heightCm} cm</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {record.parentName}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      record.status === "STUNTED" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {record.logisticsStatus === "DELIVERED" ? (
                        <CheckCircle2 size={16} className="text-green-500" />
                      ) : record.logisticsStatus === "Preparing" ? (
                        <Truck size={16} className="text-amber-500 animate-pulse" />
                      ) : (
                        <RefreshCw size={16} className="text-slate-300" />
                      )}
                      <span className={`text-sm font-medium ${
                        record.logisticsStatus === "DELIVERED" ? "text-green-600" : 
                        record.logisticsStatus === "Preparing" ? "text-amber-600" : "text-slate-400"
                      }`}>
                        {record.logisticsStatus || "None"}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {record.status === "STUNTED" && record.logisticsStatus !== "DELIVERED" && (
                      <SimulateDeliveryButton requestId={record.id} />
                    )}
                  </td>
                </tr>
              ))}
              {sortedAssessments.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
