"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function SimulateDeliveryButton({ requestId }: { requestId: string }) {
  const router = useRouter();

  const handleSimulate = async () => {
    try {
      const res = await fetch('/api/v1/request-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          request_id: requestId,
          current_status: 'DELIVERED',
          timestamp: new Date().toISOString()
        })
      });

      if (res.ok) {
        toast.success("Delivery Simulated", {
          description: "Status updated to DELIVERED"
        });
        router.refresh();
      } else {
        toast.error("Simulation Failed");
      }
    } catch (error) {
      toast.error("Network Error");
    }
  };

  return (
    <button 
      onClick={handleSimulate}
      className="text-xs bg-slate-100 hover:bg-blue-100 hover:text-blue-700 text-slate-600 px-3 py-1 rounded border border-slate-200 transition-colors"
    >
      Simulate Delivery
    </button>
  );
}
