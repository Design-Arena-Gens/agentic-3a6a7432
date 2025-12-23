"use client";

import { FormEvent, useState } from "react";

type LaunchState = "idle" | "loading" | "success" | "error";

export function CallLaunchPad() {
  const [status, setStatus] = useState<LaunchState>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      customerNumber: form.get("customerNumber")?.toString() ?? "",
      staffNumber: form.get("staffNumber")?.toString() ?? "",
      restaurantName: form.get("restaurantName")?.toString() ?? "Maison Soleil",
      script: form.get("script")?.toString() ?? ""
    };

    setStatus("loading");
    setMessage(null);

    try {
      const response = await fetch("/api/calls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error ?? "Failed to place call");
      }

      const data = await response.json();
      setStatus("success");
      setMessage(`Call initiated. Twilio SID: ${data.sid}. Status: ${data.status ?? "queued"}`);
      event.currentTarget.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unexpected error");
    }
  };

  return (
    <div className="card">
      <span className="badge">Outbound Automation</span>
      <h3>Launch a Concierge Call</h3>
      <p>Send your AI host to confirm reservations or follow up with high-value guests.</p>
      <form onSubmit={handleSubmit} className="call-launch-pad">
        <label>
          Guest Phone Number
          <input type="tel" name="customerNumber" placeholder="+14155551234" required />
        </label>
        <label>
          Escalation Hotline (optional)
          <input type="tel" name="staffNumber" placeholder="+14155550987" />
        </label>
        <label>
          Restaurant Name
          <input type="text" name="restaurantName" defaultValue="Maison Soleil" />
        </label>
        <label>
          Agent Script
          <textarea
            name="script"
            rows={4}
            defaultValue="Hello! This is Lumi calling from Maison Soleil to confirm your reservation for two this Friday at 7:30 PM. Press 1 to confirm, press 2 to reach our host."
          />
        </label>
        <button className="primary-button" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Calling..." : "Send Call"}
        </button>
        {message ? (
          <div
            style={{
              marginTop: "0.75rem",
              padding: "0.75rem",
              borderRadius: "0.75rem",
              background: status === "success" ? "rgba(34,197,94,0.12)" : "rgba(248,113,113,0.15)",
              color: status === "success" ? "#166534" : "#b91c1c"
            }}
          >
            {message}
          </div>
        ) : null}
      </form>
    </div>
  );
}
