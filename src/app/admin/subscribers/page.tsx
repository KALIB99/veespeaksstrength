import { createServerSupabase } from "@/lib/supabase/server";
import CsvExportButton from "@/components/admin/CsvExportButton";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminSubscribersPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const supabase = await createServerSupabase();
  let rows: any[] = [];

  if (supabase) {
    let query = supabase.from("subscribers").select("*").order("created_at", { ascending: false });
    if (q) query = query.ilike("email", `%${q}%`);
    const { data } = await query;
    rows = data ?? [];
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="display text-4xl text-parchment">Grace Circle ({rows.length})</h1>
        <CsvExportButton filename="grace-circle-subscribers.csv" rows={rows} />
      </div>

      <form className="mb-6 flex gap-3 max-w-md">
        <input
          name="q"
          defaultValue={q ?? ""}
          placeholder="Search email…"
          className="flex-1 bg-transparent border-b border-parchment/30 focus:border-ochre py-2 text-parchment outline-none"
        />
        <button type="submit" className="btn btn-ghost">Search</button>
      </form>

      <div className="overflow-x-auto border border-parchment/15">
        <table className="w-full text-left text-sm">
          <thead className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60 border-b border-parchment/15">
            <tr>
              <th className="p-4">Email</th>
              <th className="p-4">Source</th>
              <th className="p-4">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-parchment/10">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="p-4">{r.email}</td>
                <td className="p-4 mono text-xs text-ochre/80">{r.source}</td>
                <td className="p-4 text-parchment/60">{formatDate(r.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
