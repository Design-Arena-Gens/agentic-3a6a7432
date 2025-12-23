import { knowledgeBase } from "@/lib/seedData";

export function KnowledgeBase() {
  const badgeColor: Record<string, string> = {
    menu: "#bfdbfe",
    policy: "#fde68a",
    faq: "#c4b5fd",
    operations: "#fca5a5"
  };

  return (
    <div id="training" className="card">
      <span className="badge">Agent Training</span>
      <h3>Curated Knowledge Packs</h3>
      <p>The agent learns from concise, operationally-safe documents with human-approved responses.</p>
      <div className="agent-training">
        {knowledgeBase.map((entry) => (
          <div key={entry.prompt} className="training-card">
            <span
              style={{
                alignSelf: "flex-start",
                fontSize: "0.8rem",
                padding: "0.25rem 0.75rem",
                borderRadius: "999px",
                background: badgeColor[entry.category],
                fontWeight: 600,
                textTransform: "capitalize"
              }}
            >
              {entry.category}
            </span>
            <strong>{entry.prompt}</strong>
            <p style={{ margin: 0 }}>{entry.response}</p>
            <small style={{ color: "#64748b", fontWeight: 600 }}>
              Confidence: {entry.confidence.toUpperCase()}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}
