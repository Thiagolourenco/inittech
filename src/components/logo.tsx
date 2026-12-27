import { company } from "@/config/company";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="16" fill="#2f4fe0" />
        <rect x="17" y="27" width="10" height="22" rx="3" fill="#fff" />
        <circle cx="22" cy="17" r="5.5" fill="#6ee7c8" />
        <path d="M34 27h13M40.5 27v22" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">{company.name}</span>
    </span>
  );
}
