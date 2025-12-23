import { callWorkflow } from "@/lib/seedData";
import { CallWorkflowStep } from "@/types/call";
import { clsx } from "clsx";

const stageColors: Record<CallWorkflowStep["stage"], string> = {
  greeting: "#bfdbfe",
  intent_collection: "#c4b5fd",
  availability_check: "#fed7aa",
  confirmation: "#a7f3d0",
  fallback: "#fca5a5",
  follow_up: "#fef08a"
};

export function CallWorkflow() {
  return (
    <div id="call-workflows" className="card">
      <span className="badge">Call Flow Intelligence</span>
      <h3>Reservation & Hotline Workflow</h3>
      <p>
        Every call is orchestrated through deterministic scenes. The agent adapts tone, pace, and menus based on
        caller sentiment, past visits, and live seat inventory.
      </p>
      <div className="call-flow-steps">
        {callWorkflow.map((step) => (
          <div key={step.stage} className="call-flow-step">
            <strong className="stage-title">
              <span
                className="stage-dot"
                style={{
                  display: "inline-block",
                  width: 12,
                  height: 12,
                  borderRadius: "9999px",
                  backgroundColor: stageColors[step.stage]
                }}
              />
              {step.title}
            </strong>
            <span className={clsx("stage-label")}>{step.stage.replace("_", " ")}</span>
            <p>{step.description}</p>
            {step.escalation ? <small style={{ color: "#ef4444" }}>{step.escalation}</small> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
