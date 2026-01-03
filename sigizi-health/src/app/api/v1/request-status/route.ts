import { NextResponse } from "next/server";
import { updateAssessmentStatus } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { request_id, current_status } = body;

    console.log(`[HEALTH SYSTEM] Received status update for ${request_id}: ${current_status}`);

    if (!request_id || !current_status) {
      return NextResponse.json({ status: "error", message: "Missing required fields" }, { status: 400 });
    }

    const success = await updateAssessmentStatus(request_id, current_status);

    if (success) {
      // Note: revalidatePath doesn't work inside API routes in the same way it does in Server Actions 
      // for the current user's session without a refresh, but it's good practice.
      // In a real app, you might use WebSockets or Polling.
      return NextResponse.json({ status: "success", message: "Health record updated." }, { status: 200 });
    } else {
      return NextResponse.json({ status: "error", message: "Request ID not found." }, { status: 404 });
    }
  } catch (error) {
    return NextResponse.json({ status: "error", message: "Invalid payload" }, { status: 400 });
  }
}
