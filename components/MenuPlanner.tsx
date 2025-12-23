import { menuItems } from "@/lib/seedData";

export function MenuPlanner() {
  return (
    <div className="card">
      <span className="badge">Menu Intel</span>
      <h3>Smart Menu Awareness</h3>
      <p>
        The agent presents dishes dynamically. It highlights chef specials, filters by dietary needs, and alerts staff
        when inventory dips below par levels.
      </p>
      <div className="grid two">
        {menuItems.map((item) => (
          <article key={item.id} className="integration-card" style={{ borderColor: "rgba(59,130,246,0.2)" }}>
            <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong>{item.name}</strong>
              <span style={{ fontWeight: 600 }}>${item.price.toFixed(0)}</span>
            </header>
            <p style={{ margin: "0.4rem 0", color: "#475569" }}>{item.description}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "0.2rem 0.6rem",
                    borderRadius: "999px",
                    fontSize: "0.75rem",
                    background: "rgba(14,116,144,0.12)",
                    color: "#0f172a"
                  }}
                >
                  {tag}
                </span>
              ))}
              <span
                style={{
                  marginLeft: "auto",
                  fontSize: "0.75rem",
                  padding: "0.2rem 0.6rem",
                  borderRadius: "999px",
                  background: "rgba(30,64,175,0.12)",
                  color: "#1e3a8a"
                }}
              >
                {item.availability}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
