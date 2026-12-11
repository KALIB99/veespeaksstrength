import { createServerSupabase } from "@/lib/supabase/server";
import CsvExportButton from "@/components/admin/CsvExportButton";
import { updateApplicationStatus } from "@/lib/actions/admin";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminLaunchTeamPage() {
  const supabase = await createServerSupabase();
  let rows: any[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("launch_team_applications")
      .select("*")
      .order("created_at", { ascending: false });
    rows = data ?? [];
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="display text-4xl text-parchment">Launch Team ({rows.length})</h1>
        <CsvExportButton filename="launch-team-applications.csv" rows={rows} />
      </div>

      <div className="space-y-4">
        {rows.map((r) => (
          <div key={r.id} className="border border-parchment/15 bg-ink-soft p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="display text-2xl text-parchment">{r.name}</p>
                <p className="mono text-xs text-ochre/80">
                  {r.email} {r.country ? `· ${r.country}` : ""} {r.instagram ? `· ${r.instagram}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60 mr-2">
                  {r.status} · {formatDate(r.created_at)}
                </span>
                <form action={updateApplicationStatus.bind(null, r.id, "approved")}>
                  <button type="submit" className="mono text-[10px] uppercase tracking-[0.18em] text-bush-sage hover:text-parchment">
                    Approve
                  </button>
                </form>
                <form action={updateApplicationStatus.bind(null, r.id, "declined")}>
                  <button type="submit" className="mono text-[10px] uppercase tracking-[0.18em] text-oxblood hover:text-parchment">
                    Decline
                  </button>
                </form>
              </div>
            </div>
            {r.why_join && <p className="mt-4 text-parchment/80"><strong>Why:</strong> {r.why_join}</p>}
            {r.how_help && <p className="mt-2 text-parchment/80"><strong>How:</strong> {r.how_help}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
