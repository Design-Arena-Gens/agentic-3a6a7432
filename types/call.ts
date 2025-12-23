export type CallStage =
  | "greeting"
  | "intent_collection"
  | "availability_check"
  | "confirmation"
  | "fallback"
  | "follow_up";

export type CallWorkflowStep = {
  stage: CallStage;
  title: string;
  description: string;
  escalation?: string;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  tags: string[];
  availability: "always" | "weekend" | "seasonal";
};

export type ReservationSlot = {
  id: string;
  start: string;
  end: string;
  partySize: number;
  status: "open" | "held" | "confirmed";
};

export type AgentKnowledgeBaseEntry = {
  category: "menu" | "policy" | "faq" | "operations";
  prompt: string;
  response: string;
  confidence: "high" | "medium" | "low";
};

export type ConversationTurn = {
  id: string;
  actor: "guest" | "agent" | "system";
  content: string;
  timestamp: string;
};
