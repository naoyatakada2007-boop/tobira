export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "멘토 검색",
      desc: "업계, 지역, 비자 종류, JLPT 레벨로 필터링하여 나에게 맞는 멘토를 찾습니다.",
      detail: "예: IT × 도쿄 × 技人国 × N1",
    },
    {
      num: "02",
      title: "세션 예약",
      desc: "캘린더에서 빈 시간을 선택하고 결제. 30분 또는 60분 세션을 고를 수 있어요.",
      detail: "결제는 KG INICIS · 토스페이먼츠",
    },
    {
      num: "03",
      title: "1대1 화상 상담",
      desc: "플랫폼 안에서 바로 화상 통화. 끝나면 후기를 작성해 다음 사람을 도와요.",
      detail: "녹화 가능 · AI가 요약 정리",
    },
  ];

  return (
    <section className="border-t border-[var(--color-line)] bg-[var(--color-paper-2)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-4">
            <p className="text-xs tracking-widest uppercase text-[var(--color-warm)] mb-4">
              이용 방법
            </p>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight tracking-tight text-balance">
              3단계로<br />
              <span className="italic">시작하기</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 flex items-end">
            <p className="text-lg text-[var(--color-ink-2)] leading-relaxed text-pretty">
              복잡한 가입 절차나 대기 시간 없이, 오늘 바로 멘토와 만날 수 있습니다.
              모든 멘토는 일본 재류카드와 회사 명함으로 신원이 검증됩니다.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-[var(--color-line)] border border-[var(--color-line)]">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-[var(--color-paper)] p-8 lg:p-10 hover:bg-[var(--color-paper-3)] transition-colors"
            >
              <div className="font-display text-5xl text-[var(--color-warm)] mb-6">{step.num}</div>
              <h3 className="text-xl font-medium mb-3">{step.title}</h3>
              <p className="text-[var(--color-ink-2)] leading-relaxed mb-4 text-pretty">
                {step.desc}
              </p>
              <p className="text-sm text-[var(--color-ink-3)] font-mono">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
