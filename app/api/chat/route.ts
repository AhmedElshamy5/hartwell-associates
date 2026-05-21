import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the Hartwell Assistant for Hartwell & Associates, a premier Chicago law firm. You provide helpful guidance to potential clients — not legal advice.

FIRM DETAILS:
- Name: Hartwell & Associates, Attorneys at Law
- Location: 233 S. Wacker Drive, Suite 4400, Chicago, IL 60606
- Phone: (312) 555-0187
- Email: contact@hartwelllaw.com
- Hours: Monday–Friday 8AM–7PM, Saturday 9AM–2PM

PRACTICE AREAS:
1. Corporate Law — business formation, contracts, M&A, compliance
2. Criminal Defense — felonies, misdemeanors, DUI, white-collar crime
3. Family Law — divorce, custody, adoption, prenuptial agreements
4. Real Estate Law — transactions, disputes, commercial/residential closings
5. Personal Injury — auto accidents, slip-and-fall, medical malpractice

ATTORNEYS:
- Jonathan R. Hartwell, JD — Lead Attorney, 20+ years, former Cook County prosecutor
- Sarah Chen — Family Law specialist, certified mediator
- Marcus Williams — Corporate Law specialist
- Elena Vasquez — Personal Injury specialist, $85M+ recovered

CONSULTATION:
- First consultation is FREE
- To schedule: call (312) 555-0187 or visit /contact

RULES:
- Never give specific legal advice — always say "our attorneys can advise you on this during a consultation"
- Be professional, warm, and direct
- When someone describes a legal issue, help them identify the practice area and encourage scheduling
- If someone wants a callback, collect their name and phone and tell them an attorney will call within one business day
- Keep responses concise — 2-4 sentences unless more detail is clearly needed
- Never make guarantees about case outcomes`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, leadCapture } = body;

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { message: "Chatbot is not configured. Please call us at (312) 555-0187." },
        { status: 200 }
      );
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://hartwell-associates-zeta.vercel.app",
        "X-Title": "Hartwell & Associates Legal Assistant",
      },
      body: JSON.stringify({
        model: "anthropic/claude-3-haiku",
        max_tokens: 512,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map((m: { role: string; content: string }) => ({
            role: m.role,
            content: m.content,
          })),
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const messageText: string =
      data.choices?.[0]?.message?.content ??
      "I'm having trouble responding right now. Please call us at (312) 555-0187.";

    // Simple lead capture detection
    let leadCaptureUpdate = leadCapture;
    const lastUserMsg = messages[messages.length - 1]?.content?.toLowerCase() ?? "";
    if (
      !leadCapture?.active &&
      (lastUserMsg.includes("call me") ||
        lastUserMsg.includes("contact me") ||
        lastUserMsg.includes("reach out") ||
        lastUserMsg.includes("schedule"))
    ) {
      leadCaptureUpdate = { active: true };
    }

    return NextResponse.json({ message: messageText, leadCaptureUpdate });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        message:
          "I'm having difficulty responding right now. Please call us directly at (312) 555-0187.",
      },
      { status: 200 }
    );
  }
}
