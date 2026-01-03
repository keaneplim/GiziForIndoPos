import { ArrowRight, Users, AlertCircle, CheckCircle, Package } from "lucide-react";
import Link from "next/link";
import { getAssessments } from "@/lib/db";

export default async function Home() {
  const assessments = await getAssessments();
  
  const totalAssessed = assessments.length;
  const stuntedCount = assessments.filter(a => a.status === "STUNTED").length;
  const deliveredCount = assessments.filter(a => a.logisticsStatus === "DELIVERED").length;
  const preparingCount = assessments.filter(a => a.logisticsStatus === "Preparing").length;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500">Welcome back, Health Officer. Here's a summary of today's activity.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Assessed" 
          value={totalAssessed.toString()} 
          icon={<Users className="text-blue-600" />} 
          description="Children recorded"
        />
        <StatCard 
          title="Stunting Detected" 
          value={stuntedCount.toString()} 
          icon={<AlertCircle className="text-red-600" />} 
          description="Immediate aid requested"
          highlight="bg-red-50 border-red-100"
        />
        <StatCard 
          title="Aid Delivered" 
          value={deliveredCount.toString()} 
          icon={<CheckCircle className="text-green-600" />} 
          description="Confirmed by Logistics"
        />
        <StatCard 
          title="In Preparation" 
          value={preparingCount.toString()} 
          icon={<Package className="text-amber-600" />} 
          description="Awaiting driver"
        />
      </div>

      {/* Action Section */}
      <div className="bg-blue-600 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-blue-100">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Start New Clinical Assessment</h2>
          <p className="text-blue-100 opacity-90">Quickly input child measurements to check nutritional status.</p>
        </div>
        <Link href="/assessment" className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-50 transition-colors whitespace-nowrap">
          New Assessment
          <ArrowRight size={20} />
        </Link>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Recent Assessments</h3>
          <Link href="/records" className="text-sm text-blue-600 font-medium hover:underline">View all</Link>
        </div>
        
        {assessments.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            <p>No recent assessments to show. Start by clicking "New Assessment".</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
                <tr>
                  <th className="px-6 py-4">Child Name</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Logistics</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {assessments.slice(-5).reverse().map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900">{record.childName}</div>
                      <div className="text-xs text-slate-400">Age: {record.ageMonths}m | H: {record.heightCm}cm</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        record.status === "STUNTED" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-medium ${
                        record.logisticsStatus === "DELIVERED" ? "text-green-600" : 
                        record.logisticsStatus === "Preparing" ? "text-amber-600" : "text-slate-400"
                      }`}>
                        {record.logisticsStatus || "N/A"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {new Date(record.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, description, highlight = "bg-white border-slate-200" }: {
  title: string;
  value: string;
  icon: React.ReactNode;
  description: string;
  highlight?: string;
}) {
  return (
    <div className={`${highlight} border p-6 rounded-xl shadow-sm transition-transform hover:scale-[1.02]`}>
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 rounded-lg bg-white shadow-sm border border-slate-100">
          {icon}
        </div>
      </div>
      <div>
        <h4 className="text-slate-500 text-sm font-medium">{title}</h4>
        <div className="text-3xl font-bold text-slate-900 mt-1">{value}</div>
        <p className="text-xs text-slate-400 mt-2">{description}</p>
      </div>
    </div>
  );
}
