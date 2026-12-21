import Link from "next/link";

export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
      <span
        className="grid h-9 w-9 place-items-center rounded-xl text-white"
        style={{ background: "linear-gradient(135deg,#3b82ff,#1747d6)", boxShadow: "0 8px 22px -4px rgba(37,99,255,.7)" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="2" width="12" height="20" rx="3" /><path d="M10 18h4" />
        </svg>
      </span>
      <span>Code<span className="glow-text">Num</span></span>
    </Link>
  );
}
