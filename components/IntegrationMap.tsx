const integrations = [
  {
    name: "Twilio Voice & SMS",
    description: "Secure carrier-grade calling with programmable IVR, conference, and branded caller ID.",
    status: "Connected"
  },
  {
    name: "Resy Bidirectional Sync",
    description: "Two-way inventory sync keeps your book accurate and prevents overbooking.",
    status: "Connected"
  },
  {
    name: "Toast POS",
    description: "Pull visit history, dietary flags, and spend data to tailor the agent tone and offers.",
    status: "Syncing"
  },
  {
    name: "HubSpot CRM",
    description: "Automatically tag callers, log transcripts, and trigger post-visit automations.",
    status: "Connected"
  }
];

export function IntegrationMap() {
  return (
    <div id="integrations" className="card">
      <span className="badge">Integrations</span>
      <h3>Plugs Into Your Stack</h3>
      <p>ChefCall was built to slot into your hospitality tools without the gobbledygook.</p>
      <div className="integrations-grid">
        {integrations.map((integration) => (
          <div key={integration.name} className="integration-card">
            <strong>{integration.name}</strong>
            <p style={{ margin: 0 }}>{integration.description}</p>
            <span
              style={{
                marginTop: "auto",
                fontSize: "0.8rem",
                fontWeight: 600,
                color: integration.status === "Connected" ? "#22c55e" : "#f59e0b"
              }}
            >
              {integration.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
