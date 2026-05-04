import Link from "next/link";

export function AIFeatures() {
  const features = [
    {
      label: "01 — 면접",
      title: "AI 모의면접",
      desc: "일본 기업 특유의 자기 PR, 지원동기, ガクチカ를 음성으로 연습. 경어 사용까지 피드백.",
      sample: '"私の強みは粘り強さです..."',
    },
    {
      label: "02 — 이력서",
      title: "AI 이력서 변환",
      desc: "한국 자기소개서를 업로드하면 일본식 職務経歴書로 자동 변환. 업계별 톤도 조정합니다.",
      sample: "자기소개서 → 職務経歴書",
    },
    {
      label: "03 — 비자",
      title: "AI 비자 가이드",
      desc: "입관청 최신 정보 기반. 技人国, 高度専門職 등 비자 종류별 맞춤 체크리스트.",
      sample: "技人国 신청 — 7단계 진행 중",
    },
  ];

  return (
    <section className="border-t border-[var(--color-line)] bg-[var(--color-ink)] text-[var(--color-paper)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-widest uppercase text-[var(--color-warm)] mb-4">
              AI 기능
            </p>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight tracking-tight text-balance mb-6">
              멘토를 만나기 전에,<br />
              <span className="italic">AI로 준비.</span>
            </h2>
            <p className="text-lg text-[var(--color-paper)]/70 leading-relaxed text-pretty">
              한국식 자기소개서를 일본식으로 변환하고, 일본 면접을 시뮬레이션합니다.
              멘토 세션 시간을 더 가치있게 사용할 수 있어요.
            </p>
            <Link
              href="/interview"
              className="inline-flex items-center gap-2 mt-8 text-sm border-b border-[var(--color-paper)] pb-1 hover:gap-3 transition-all"
            >
              지금 무료로 체험하기 <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="lg:col-span-7 grid gap-px bg-[var(--color-paper)]/15">
            {features.map((f) => (
              <div key={f.label} className="bg-[var(--color-ink)] p-8 lg:p-10">
                <div className="flex items-baseline gap-6 mb-3">
                  <span className="font-mono text-xs text-[var(--color-warm)] tracking-wider">
                    {f.label}
                  </span>
                  <h3 className="text-2xl font-display tracking-tight">{f.title}</h3>
                </div>
                <p className="text-[var(--color-paper)]/70 leading-relaxed mb-4 text-pretty max-w-2xl">
                  {f.desc}
                </p>
                <code className="inline-block font-mono text-xs text-[var(--color-paper)]/50 border-l-2 border-[var(--color-warm)] pl-3">
                  {f.sample}
                </code>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
