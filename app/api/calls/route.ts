import { NextRequest, NextResponse } from "next/server";
import twilio from "twilio";
import { z } from "zod";

const callSchema = z.object({
  customerNumber: z.string().min(8),
  staffNumber: z.string().min(8).optional(),
  script: z.string().min(20),
  restaurantName: z.string().default("Maison Soleil")
});

const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_CALLER_ID } = process.env;

export async function POST(request: NextRequest) {
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_CALLER_ID) {
    return NextResponse.json(
      { error: "Twilio environment variables missing. Add TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_CALLER_ID." },
      { status: 500 }
    );
  }

  try {
    const payload = callSchema.parse(await request.json());
    const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
    const gatherScript = `
      <Response>
        <Say voice="Polly.Joanna">${payload.script}</Say>
        <Pause length="1"/>
        <Say voice="Polly.Joanna">Please press 1 to confirm or 2 to speak with a host.</Say>
        <Gather timeout="5" numDigits="1" action="${process.env.NEXT_PUBLIC_BASE_URL ?? "https://agentic-3a6a7432.vercel.app"}/api/calls/confirm">
          <Say voice="Polly.Joanna">Waiting for your response.</Say>
        </Gather>
      </Response>
    `.trim();

    const call = await client.calls.create({
      to: payload.customerNumber,
      from: TWILIO_CALLER_ID,
      twiml: gatherScript
    });

    return NextResponse.json({
      sid: call.sid,
      status: call.status,
      createdAt: call.dateCreated
    });
  } catch (error) {
    console.error("[call-initiation]", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.flatten() }, { status: 422 });
    }
    return NextResponse.json({ error: "Unable to place call" }, { status: 500 });
  }
}
