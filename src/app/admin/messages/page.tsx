import { createServerSupabase } from "@/lib/supabase/server";
import CsvExportButton from "@/components/admin/CsvExportButton";
import { markMessageRead } from "@/lib/actions/admin";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const supabase = await createServerSupabase();
  let rows: any[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    rows = data ?? [];
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="display text-4xl text-parchment">Messages ({rows.length})</h1>
        <CsvExportButton filename="contact-messages.csv" rows={rows} />
      </div>

      <div className="space-y-4">
        {rows.map((r) => (
          <div
            key={r.id}
            className={`border p-6 ${r.is_read ? "border-parchment/15 bg-ink/60" : "border-ochre/50 bg-ink-soft"}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="display text-2xl text-parchment">{r.subject || "(No subject)"}</p>
                <p className="mono text-xs text-ochre/80">
                  {r.name} · {r.email} · {formatDate(r.created_at)}
                </p>
              </div>
              <form action={markMessageRead.bind(null, r.id, !r.is_read)}>
                <button type="submit" className="mono text-[10px] uppercase tracking-[0.2em] text-ochre hover:text-parchment">
                  {r.is_read ? "Mark unread" : "Mark read"}
                </button>
              </form>
            </div>
            <p className="mt-4 text-parchment/85 whitespace-pre-wrap">{r.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
