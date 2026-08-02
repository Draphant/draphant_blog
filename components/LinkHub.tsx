import { LINK_GROUPS } from "@/lib/links";

const ACCENT: Record<string, string> = {
  teal: "var(--color-teal)",
  gold: "var(--color-gold)",
  blue: "var(--color-blue)",
  purple: "var(--color-purple)",
  orange: "var(--color-cat-food)",
  green: "var(--color-cat-exp)",
};

export default function LinkHub() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {LINK_GROUPS.map((group) => {
        const accent = ACCENT[group.accent] ?? "var(--color-teal)";
        return (
          <section key={group.id} className="card p-5">
            <div className="flex items-start gap-2.5 mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[18px] shrink-0"
                style={{ background: `color-mix(in srgb, ${accent} 16%, white)` }}
              >
                {group.emoji}
              </div>
              <div>
                <h3 className="text-[15px] font-extrabold" style={{ color: accent }}>
                  {group.title}
                </h3>
                {group.note && (
                  <p className="text-[11.5px] text-[var(--color-muted)] leading-snug">
                    {group.note}
                  </p>
                )}
              </div>
            </div>
            <ul className="flex flex-col gap-1.5">
              {group.items.map((item) => (
                <li key={item.url}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-[var(--color-surface-2)] transition-colors group"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: accent }}
                    />
                    <span className="text-[13.5px] font-semibold group-hover:text-[var(--color-teal-deep)]">
                      {item.name}
                    </span>
                    {item.badge && <span className="badge">{item.badge}</span>}
                    {item.desc && (
                      <span className="text-[11.5px] text-[var(--color-muted)] ml-auto text-right hidden sm:block truncate max-w-[45%]">
                        {item.desc}
                      </span>
                    )}
                    <span className="text-[var(--color-muted)] text-[12px] ml-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
