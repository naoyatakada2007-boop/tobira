import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-paper-2)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-8 flex items-center justify-center bg-[var(--color-ink)] text-[var(--color-paper)] font-display text-base">
                扉
              </span>
              <span className="font-display text-lg tracking-wide">TOBIRA</span>
            </div>
            <p className="text-sm text-[var(--color-ink-3)] leading-relaxed">
              한국에서 일본 취업으로<br />가는 문.
            </p>
          </div>

          <FooterColumn
            title="서비스"
            links={[
              { label: "멘토 찾기", href: "/mentors" },
              { label: "AI 면접 연습", href: "/interview" },
              { label: "AI 이력서 변환", href: "/resume" },
              { label: "비자 가이드", href: "/visa" },
            ]}
          />
          <FooterColumn
            title="회사"
            links={[
              { label: "소개", href: "/about" },
              { label: "멘토 되기", href: "/become-mentor" },
              { label: "블로그", href: "/blog" },
              { label: "문의", href: "/contact" },
            ]}
          />
          <FooterColumn
            title="이용약관"
            links={[
              { label: "이용약관", href: "/terms" },
              { label: "개인정보처리방침", href: "/privacy" },
              { label: "특정상거래법", href: "/legal" },
              { label: "환불 정책", href: "/refund" },
            ]}
          />
        </div>

        <div className="pt-8 border-t border-[var(--color-line)] flex flex-col md:flex-row justify-between gap-4 text-xs text-[var(--color-ink-4)]">
          <p>© 2026 TOBIRA. All rights reserved.</p>
          <p className="font-mono">한국 → 일본 커리어 멘토링 플랫폼</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-xs uppercase tracking-widest text-[var(--color-ink-3)] mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-[var(--color-ink-2)] hover:text-[var(--color-ink)] transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
