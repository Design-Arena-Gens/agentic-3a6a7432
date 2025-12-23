import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const digits = formData.get("Digits");
    let message = "Thanks for connecting with Maison Soleil. We'll follow up shortly.";

    if (digits === "1") {
      message = "Wonderful! Your reservation is confirmed. We will send a text with the details shortly.";
    } else if (digits === "2") {
      message = "Please hold while I connect you with our on-site host.";
    }

    const response = `
      <Response>
        <Say voice="Polly.Joanna">${message}</Say>
        <Hangup/>
      </Response>
    `.trim();

    return new NextResponse(response, {
      status: 200,
      headers: { "Content-Type": "text/xml" }
    });
  } catch (error) {
    console.error("[call-confirm]", error);
    return NextResponse.json({ error: "Failed to process confirmation" }, { status: 500 });
  }
}
