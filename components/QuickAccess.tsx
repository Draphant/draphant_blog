import { QUICK_LINKS } from "@/lib/links";

export default function QuickAccess() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-2.5 px-1">
        <span className="text-[13px] font-bold">⚡ 빠른 접근</span>
        <span className="text-[11px] text-[var(--color-muted)]">
          매일 쓰는 링크 모음
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {QUICK_LINKS.map((q) => (
          <a
            key={q.name}
            href={q.url}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-link group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[20px] leading-none">{q.emoji}</span>
              {q.badge && <span className="badge">{q.badge}</span>}
            </div>
            <span className="text-[13px] font-bold mt-1.5 group-hover:text-[var(--color-teal-deep)]">
              {q.name}
            </span>
            {q.desc && (
              <span className="text-[11px] text-[var(--color-muted)] leading-snug">
                {q.desc}
              </span>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
