import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ownerSidebar } from "@/components/dashboard/sidebars";

export const Route = createFileRoute("/owner/messages")({
  head: () => ({ meta: [{ title: "Messages — Owner — RentalHub" }] }),
  component: OwnerMessages,
});

const threads = [
  { name: "Jane Doe", last: "Can I pick it up Friday evening?", time: "1h", unread: true },
  { name: "Mark T.", last: "Thanks, everything went great.", time: "2d", unread: false },
  { name: "Lisa C.", last: "Is delivery available?", time: "3d", unread: false },
];

function OwnerMessages() {
  return (
    <DashboardShell title="Messages" sidebar={ownerSidebar} brandHref="/" brandLabel="Owner">
      <div className="rounded-lg hairline bg-card overflow-hidden grid grid-cols-1 md:grid-cols-[280px_1fr] min-h-[520px]">
        <div className="border-r border-border">
          {threads.map((t, i) => (
            <div
              key={i}
              className={`px-4 py-3 border-b border-border ${i === 0 ? "bg-muted/60" : ""}`}
            >
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">{t.name}</div>
                <div className="text-[10px] text-muted-foreground">{t.time}</div>
              </div>
              <div className="text-xs text-muted-foreground truncate mt-0.5">{t.last}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-col">
          <div className="flex-1 p-6 space-y-4">
            <div className="max-w-[70%] text-sm hairline rounded-lg px-3 py-2">
              Can I pick it up Friday evening?
            </div>
            <div className="max-w-[70%] ml-auto text-sm bg-foreground text-background rounded-lg px-3 py-2">
              Sure, 6pm works. I'll send the address.
            </div>
          </div>
          <div className="p-3 border-t border-border flex gap-2">
            <input
              className="flex-1 hairline rounded-md px-3 py-2 text-sm bg-background outline-none"
              placeholder="Reply..."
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
