import { CallWorkflow } from "@/components/CallWorkflow";
import { CallLaunchPad } from "@/components/CallLaunchPad";
import { IntegrationMap } from "@/components/IntegrationMap";
import { KnowledgeBase } from "@/components/KnowledgeBase";
import { LiveAgentConsole } from "@/components/LiveAgentConsole";
import { MenuPlanner } from "@/components/MenuPlanner";
import { ReservationPulse } from "@/components/ReservationPulse";

const heroMetrics = [
  { label: "Avg response speed", value: "1.2s" },
  { label: "Call deflection", value: "73%" },
  { label: "Reservations saved", value: "128" },
  { label: "CSAT", value: "4.8/5" }
];

const playbooks = [
  {
    title: "Reservation Concierge",
    description: "Real-time booking, waitlist orchestration, and white-glove follow-up.",
    icon: "📞"
  },
  {
    title: "Menu Genius",
    description: "Instantly answer dietary, pairing, and ingredient questions from chef-approved data.",
    icon: "🍷"
  },
  {
    title: "Event Specialist",
    description: "Plans birthdays, corporate dinners, and chef&apos;s table experiences with upsells baked in.",
    icon: "🎉"
  }
];

export default function Home() {
  return (
    <>
      <section className="hero" id="overview">
        <div>
          <h1>Give every caller a Michelin-worthy experience.</h1>
          <p className="hero-subtext">
            ChefCall is your AI maitre d&apos;. It handles reservation demand, answers menu questions, and loops in staff
            only when needed—all with your brand&apos;s hospitality.
          </p>
          <div className="hero-cta">
            <a className="primary-button" href="#live-simulation">
              Try Live Agent
            </a>
            <a className="secondary-button" href="#integrations">
              View Integrations
            </a>
          </div>
        </div>
        <div className="metrics">
          {heroMetrics.map((metric) => (
            <div key={metric.label} className="metric-card">
              <span className="metric-value">{metric.value}</span>
              <span style={{ color: "#475569", fontWeight: 600 }}>{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <span className="badge">Purpose-built Playbooks</span>
        <h2>Agent personalities tuned for fine dining</h2>
        <p className="section-subtitle">
          Switch between call flows instantly—no re-scripting required. Every workflow keeps staff in the loop with
          real-time alerts.
        </p>
        <div className="grid three">
          {playbooks.map((playbook) => (
            <div key={playbook.title} className="card">
              <span style={{ fontSize: "2rem" }}>{playbook.icon}</span>
              <h3>{playbook.title}</h3>
              <p>{playbook.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="grid two">
          <CallWorkflow />
          <ReservationPulse />
        </div>
      </section>

      <section className="section">
        <div className="grid two">
          <MenuPlanner />
          <KnowledgeBase />
        </div>
      </section>

      <section className="section">
        <IntegrationMap />
      </section>

      <section className="section" style={{ background: "rgba(15,23,42,0.95)", color: "white" }}>
        <div className="grid two">
          <LiveAgentConsole />
          <CallLaunchPad />
        </div>
      </section>
    </>
  );
}
