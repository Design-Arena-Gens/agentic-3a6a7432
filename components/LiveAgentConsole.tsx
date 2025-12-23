"use client";

import { useState } from "react";
import useSWRMutation from "swr/mutation";
import { ConversationTurn } from "@/types/call";
import { format } from "date-fns";

type SimulatorPayload = {
  turn: string;
  history: ConversationTurn[];
};

async function sendMessage(url: string, { arg }: { arg: SimulatorPayload }) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(arg)
  });

  if (!response.ok) {
    throw new Error("Failed to reach simulator");
  }

  return (await response.json()) as { turn: ConversationTurn };
}

export function LiveAgentConsole() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<ConversationTurn[]>([
    {
      id: crypto.randomUUID(),
      actor: "system",
      content: "Connected to Lumi · Maison Soleil Virtual Host",
      timestamp: new Date().toISOString()
    }
  ]);

  const { trigger, isMutating } = useSWRMutation("/api/simulator", sendMessage);

  const handleSend = async () => {
    if (!input.trim()) return;
    const guestTurn: ConversationTurn = {
      id: crypto.randomUUID(),
      actor: "guest",
      content: input.trim(),
      timestamp: new Date().toISOString()
    };
    setHistory((prev) => [...prev, guestTurn]);
    setInput("");

    try {
      const result = await trigger({ turn: guestTurn.content, history: [...history, guestTurn] });
      setHistory((prev) => [...prev, result.turn]);
    } catch (error) {
      console.error(error);
      setHistory((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          actor: "system",
          content: "Unable to reach the simulator. Please try again.",
          timestamp: new Date().toISOString()
        }
      ]);
    }
  };

  const handleReset = () => {
    setHistory([
      {
        id: crypto.randomUUID(),
        actor: "system",
        content: "Session reset. Connected to Lumi · Maison Soleil Virtual Host",
        timestamp: new Date().toISOString()
      }
    ]);
  };

  return (
    <div id="live-simulation" className="card">
      <span className="badge">Live Simulation</span>
      <h3>Test the Voice Assistant</h3>
      <p>Prototype new scripts before taking them live on the phone lines.</p>
      <div className="live-console">
        <div className="conversation-log">
          {history.map((turn) => (
            <div key={turn.id} className={`conversation-entry ${turn.actor === "system" ? "system" : ""}`}>
              <strong style={{ display: "block", marginBottom: "0.2rem" }}>
                {turn.actor === "agent" ? "Lumi (Agent)" : turn.actor === "guest" ? "Guest" : "System"}
              </strong>
              <span style={{ whiteSpace: "pre-wrap" }}>{turn.content}</span>
              <small style={{ display: "block", marginTop: "0.4rem", color: "#64748b" }}>
                {format(new Date(turn.timestamp), "h:mm:ss a")}
              </small>
            </div>
          ))}
        </div>
        <textarea
          aria-label="Type a guest message"
          placeholder="Ask about reservations, dietary notes, or request a human..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
          <button className="secondary-button" onClick={handleReset} type="button" disabled={isMutating}>
            Reset Session
          </button>
          <button className="primary-button" onClick={handleSend} type="button" disabled={isMutating}>
            {isMutating ? "Thinking..." : "Send to Agent"}
          </button>
        </div>
      </div>
    </div>
  );
}
