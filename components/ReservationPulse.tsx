import { seedSlots } from "@/lib/seedData";
import { ReservationSlot } from "@/types/call";
import { format } from "date-fns";

const statusStyles: Record<ReservationSlot["status"], { label: string; color: string }> = {
  open: { label: "Open", color: "#22c55e" },
  held: { label: "Held", color: "#f59e0b" },
  confirmed: { label: "Confirmed", color: "#2563eb" }
};

export function ReservationPulse() {
  const slots = seedSlots();

  return (
    <div className="card">
      <span className="badge">Live Inventory</span>
      <h3>Seat Availability Snapshot</h3>
      <p>The calling agent syncs with your reservation book every 60 seconds to prevent double-bookings.</p>
      <div className="grid two">
        {slots.map((slot) => {
          const meta = statusStyles[slot.status];
          return (
            <div key={slot.id} className="integration-card" style={{ gap: "0.35rem" }}>
              <strong style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>{format(new Date(slot.start), "eee · MMM d")}</span>
                <span
                  style={{
                    padding: "0.2rem 0.65rem",
                    borderRadius: "999px",
                    background: meta.color,
                    color: "white",
                    fontSize: "0.75rem"
                  }}
                >
                  {meta.label}
                </span>
              </strong>
              <span style={{ color: "#334155", fontWeight: 600 }}>
                {format(new Date(slot.start), "h:mm a")} - {format(new Date(slot.end), "h:mm a")}
              </span>
              <span style={{ color: "#475569" }}>Party size: {slot.partySize}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
