"use server";

import { saveAssessment, AssessmentRecord } from "@/lib/db";
import { v4 as uuidv4 } from "uuid";
import { revalidatePath } from "next/cache";

export async function submitAssessment(formData: any) {
  const id = `req-${uuidv4().slice(0, 8)}`;
  
  // 1. Calculate Status
  const expectedHeight = (formData.ageMonths * 0.6) + 65;
  const status = formData.heightCm < expectedHeight ? "STUNTED" : "NORMAL";
  
  const record: AssessmentRecord = {
    ...formData,
    id,
    status,
    createdAt: new Date().toISOString(),
    logisticsStatus: status === "STUNTED" ? "SENDING_REQUEST" : "NONE",
  };

  // 2. Save to local DB
  await saveAssessment(record);

  // 3. If Stunted, trigger Logistics API (PRD 4.1)
  if (status === "STUNTED") {
    try {
      // In a real app, this would be an absolute URL to Khal's system
      // Here we use our mock endpoint
      const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/mock/logistics/intervention-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          request_id: id,
          recipient_name: formData.parentName,
          child_name: formData.childName,
          address: formData.address,
          district_id: formData.districtId,
          recommended_item: "MILK-GROW-A",
          urgency: "HIGH",
        }),
      });

      if (response.ok) {
        const result = await response.json();
        // Update record with tracking info
        const { updateAssessmentStatus } = await import("@/lib/db");
        await updateAssessmentStatus(id, "Preparing");
        // We could also save the tracking_id here if we update the DB schema
      }
    } catch (error) {
      console.error("Failed to call logistics API:", error);
    }
  }

  revalidatePath("/");
  return { success: true, id, status };
}
