import Link from "next/link";

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-[var(--color-line)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-xs tracking-widest uppercase text-[var(--color-warm)] mb-4">요금제</p>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight tracking-tight text-balance mb-6">
            필요한 만큼만,<br />
            <span className="italic">부담 없이.</span>
          </h2>
          <p className="text-lg text-[var(--color-ink-2)] leading-relaxed text-pretty">
            먼저 무료로 둘러보고, 마음에 드는 멘토를 찾으면 그때 결제하세요.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <PlanCard
            name="단발 세션"
            price="₩30,000"
            unit="부터"
            features={[
              "멘토가 정한 가격대로 결제",
              "30분 또는 60분 선택",
              "AI 모의면접 무료 3회",
              "세션 후 후기 작성 가능",
            ]}
            cta={{ label: "멘토 찾기", href: "/mentors", primary: false }}
          />
          <PlanCard
            name="프리미엄"
            price="₩9,900"
            unit="/월"
            badge="추천"
            features={[
              "AI 기능 모두 무제한",
              "멘토 세션 10% 상시 할인",
              "우선 예약 + 메시지 무제한",
              "월 1회 그룹 웨비나 무료",
            ]}
            cta={{ label: "7일 무료 체험", href: "/signup?plan=premium", primary: true }}
          />
        </div>
      </div>
    </section>
  );
}

function PlanCard({
  name,
  price,
  unit,
  features,
  cta,
  badge,
}: {
  name: string;
  price: string;
  unit: string;
  features: string[];
  cta: { label: string; href: string; primary: boolean };
  badge?: string;
}) {
  return (
    <div
      className={`relative p-8 lg:p-10 bg-[var(--color-paper)] ${
        badge
          ? "border-2 border-[var(--color-ink)]"
          : "border border-[var(--color-line)]"
      }`}
    >
      {badge && (
        <span className="absolute -top-3 left-8 bg-[var(--color-warm)] text-[var(--color-paper)] text-xs px-3 py-1 tracking-wider uppercase">
          {badge}
        </span>
      )}

      <p className="text-sm text-[var(--color-ink-3)] uppercase tracking-wider mb-3">{name}</p>
      <div className="flex items-baseline gap-2 mb-8">
        <span className="font-display text-5xl">{price}</span>
        <span className="text-[var(--color-ink-3)]">{unit}</span>
      </div>

      <ul className="space-y-3 mb-10">
        {features.map((f) => (
          <li key={f} className="flex gap-3 text-[var(--color-ink-2)]">
            <span className="text-[var(--color-warm)] font-medium shrink-0">→</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <Link
        href={cta.href}
        className={`block text-center py-3.5 text-sm font-medium transition-colors ${
          cta.primary
            ? "bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)]"
            : "border border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
        }`}
      >
        {cta.label}
      </Link>
    </div>
  );
}
