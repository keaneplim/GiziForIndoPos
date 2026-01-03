import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  console.log("[MOCK LOGISTICS] Received request:", body);

  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 800));

  return NextResponse.json({
    status: "success",
    message: "Request received. Logistics preparing shipment.",
    tracking_id: `LOG-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}`
  }, { status: 201 });
}
