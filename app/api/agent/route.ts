import { NextResponse } from "next/server";
import { runAgent } from "@/lib/agent";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const agentResponse = await runAgent(payload);

    return NextResponse.json(agentResponse);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected agent failure.";
    return NextResponse.json({ message, actions: [], followUp: null }, { status: 400 });
  }
}
