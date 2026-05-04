import Link from "next/link";
import { Mentor, formatKRW } from "@/lib/mentors";

const accentMap = {
  blue: { bg: "var(--color-accent-soft)", text: "var(--color-accent)" },
  warm: { bg: "var(--color-warm-soft)", text: "var(--color-warm)" },
  ink: { bg: "var(--color-paper-3)", text: "var(--color-ink)" },
};

export function MentorCard({ mentor }: { mentor: Mentor }) {
  const accent = accentMap[mentor.accentColor];

  return (
    <Link
      href={`/mentors/${mentor.id}`}
      className="group block bg-[var(--color-paper)] border border-[var(--color-line)] p-6 hover:border-[var(--color-ink)] transition-colors"
    >
      <div className="flex gap-4 items-start mb-5">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-base font-medium shrink-0"
          style={{ background: accent.bg, color: accent.text }}
        >
          {mentor.initial}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-[15px] mb-0.5">{mentor.name}</h3>
          <p className="text-sm text-[var(--color-ink-3)] truncate">
            {mentor.role} · {mentor.company}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        <Tag>{mentor.city}</Tag>
        <Tag>{mentor.yearsInJapan}년차</Tag>
        <Tag>{mentor.visa}</Tag>
        <Tag>JLPT {mentor.jlpt}</Tag>
      </div>

      <div className="flex items-end justify-between pt-4 border-t border-[var(--color-line)]">
        <div>
          <span className="font-display text-xl">{formatKRW(mentor.rate)}</span>
          <span className="text-xs text-[var(--color-ink-3)] ml-1">/30분</span>
        </div>
        <span className="text-xs text-[var(--color-ink-3)]">
          ★ {mentor.rating} ({mentor.reviewCount})
        </span>
      </div>
    </Link>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] px-2 py-1 bg-[var(--color-paper-2)] text-[var(--color-ink-2)] border border-[var(--color-line)]">
      {children}
    </span>
  );
}
