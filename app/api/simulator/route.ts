import { NextRequest, NextResponse } from "next/server";
import { knowledgeBase, menuItems, seedSlots } from "@/lib/seedData";
import { ConversationTurn } from "@/types/call";
import { formatISO } from "date-fns";

type SimulatorRequest = {
  turn: string;
  history: ConversationTurn[];
};

const greetings = [
  "Thanks for calling Maison Soleil! This is Lumi, your virtual host.",
  "Bonjour from Maison Soleil! You're speaking with Lumi, our calling concierge."
];

const fallback =
  "I'm looping in our human concierge right now so you get the fastest help. One moment while I transfer you.";

const specialKeywords = ["birthday", "anniversary", "gluten", "vegan", "wheelchair"];

const firstTurnPrompt =
  "Thanks for calling Maison Soleil! This is Lumi, your virtual host. How may I assist you with reservations or menu questions today?";

const slots = seedSlots();

const buildMenuSnippet = (query: string): string => {
  const normalized = query.toLowerCase();
  const hit = menuItems.find((item) => item.name.toLowerCase().includes(normalized) || item.tags.includes(normalized));
  if (!hit) {
    return "We have a chef-curated tasting menu this week featuring the embered carrots entrée and the charred wagyu striploin.";
  }
  return `Absolutely. ${hit.name} is ${hit.description.toLowerCase()} It is priced at $${hit.price}. Shall I save one for your table?`;
};

const matchKnowledge = (query: string) => {
  const normalized = query.toLowerCase();
  return knowledgeBase.find(
    (entry) => entry.prompt.toLowerCase().includes(normalized) || entry.response.toLowerCase().includes(normalized)
  );
};

const computeResponse = (req: SimulatorRequest): string => {
  const message = req.turn.toLowerCase();

  if (req.history.length === 0) {
    return firstTurnPrompt;
  }

  if (specialKeywords.some((keyword) => message.includes(keyword))) {
    return "I've noted the celebration details and dietary needs. I'll inform the kitchen and make sure your experience is perfect.";
  }

  if (message.includes("reservation") || message.includes("book") || message.includes("table")) {
    const openSlot = slots.find((slot) => slot.status === "open");
    if (openSlot) {
      return `We can seat a party of ${openSlot.partySize} at ${new Date(openSlot.start).toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit"
      })}. Would you like me to confirm that for you?`;
    }
    return "I'm seeing a few openings after 8:30 PM. Would that be alright?";
  }

  if (message.includes("menu") || message.includes("special") || message.includes("dish")) {
    return buildMenuSnippet(req.turn);
  }

  const kb = matchKnowledge(req.turn);
  if (kb) {
    return kb.response;
  }

  if (message.includes("human") || message.includes("host") || message.includes("person")) {
    return fallback;
  }

  if (message.includes("thanks") || message.includes("thank")) {
    return "It is truly my pleasure. May I help you with anything else?";
  }

  const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
  return `${randomGreeting} Could you share a little more about what you need help with?`;
};

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as SimulatorRequest;

    if (!body.turn || typeof body.turn !== "string") {
      return NextResponse.json({ error: "Missing turn text" }, { status: 400 });
    }

    const history = Array.isArray(body.history) ? body.history : [];
    const response = computeResponse({ turn: body.turn, history });

    const newTurn: ConversationTurn = {
      id: crypto.randomUUID(),
      actor: "agent",
      content: response,
      timestamp: formatISO(new Date())
    };

    return NextResponse.json({
      turn: newTurn
    });
  } catch (error) {
    console.error("[simulator]", error);
    return NextResponse.json({ error: "Simulation failed" }, { status: 500 });
  }
}
