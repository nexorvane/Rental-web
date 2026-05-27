import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { userSidebar } from "@/components/dashboard/sidebars";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/messages")({
  head: () => ({ meta: [{ title: "Messages — RentalHub" }] }),
  component: Messages,
});

const threads = [
  { id: "1", name: "Alex Morgan", last: "Sure, pickup at 5pm works.", time: "2h", unread: true },
  { id: "2", name: "Priya Shah", last: "Thanks for the booking!", time: "1d", unread: false },
  { id: "3", name: "Daniel Reyes", last: "I'll send the keys details.", time: "3d", unread: false },
];

function Messages() {
  const [active, setActive] = useState(threads[0].id);
  return (
    <DashboardShell title="Messages" sidebar={userSidebar} brandHref="/" brandLabel="Renter">
      <div className="rounded-lg hairline bg-card overflow-hidden grid grid-cols-1 md:grid-cols-[280px_1fr] min-h-[520px]">
        <div className="border-r border-border">
          {threads.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`w-full text-left px-4 py-3 border-b border-border ${active === t.id ? "bg-muted/60" : "hover:bg-muted/40"}`}
            >
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">{t.name}</div>
                <div className="text-[10px] text-muted-foreground">{t.time}</div>
              </div>
              <div className="text-xs text-muted-foreground truncate mt-0.5">{t.last}</div>
            </button>
          ))}
        </div>
        <div className="flex flex-col">
          <div className="flex-1 p-6 space-y-4">
            <Bubble side="left" text="Hey! Is the camera still available next weekend?" />
            <Bubble side="right" text="Yes, fully available. Pickup or delivery?" />
            <Bubble side="left" text="Pickup works. Around 5pm?" />
            <Bubble side="right" text="Sure, pickup at 5pm works." />
          </div>
          <div className="p-3 border-t border-border flex gap-2">
            <input
              className="flex-1 hairline rounded-md px-3 py-2 text-sm bg-background outline-none"
              placeholder="Write a message"
            />
            <button className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground">
              Send
            </button>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function Bubble({ side, text }: { side: "left" | "right"; text: string }) {
  return (
    <div
      className={`max-w-[70%] text-sm ${side === "right" ? "ml-auto bg-foreground text-background rounded-lg px-3 py-2" : "hairline rounded-lg px-3 py-2"}`}
    >
      {text}
    </div>
  );
}
