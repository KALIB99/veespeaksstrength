import Link from "next/link";
import { signOutAdmin } from "@/lib/actions/admin";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/posts", label: "Posts" },
  { href: "/admin/subscribers", label: "Grace Circle" },
  { href: "/admin/launch-team", label: "Launch Team" },
  { href: "/admin/messages", label: "Messages" }
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-parchment/15 pb-5 mb-10">
        <div className="flex flex-wrap items-center gap-6">
          <span className="mono text-[11px] uppercase tracking-[0.26em] text-ochre">Admin</span>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="mono text-[11px] uppercase tracking-[0.18em] text-parchment/75 hover:text-ochre"
            >
              {l.label}
            </Link>
          ))}
        </div>
        <form action={signOutAdmin}>
          <button type="submit" className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60 hover:text-ochre">
            Sign out
          </button>
        </form>
      </div>
      {children}
    </div>
  );
}
