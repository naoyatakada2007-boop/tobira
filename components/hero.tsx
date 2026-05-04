import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-paper opacity-30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-10 pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 fade-up">
            <div className="inline-flex items-center gap-2 mb-8 text-xs tracking-widest uppercase text-[var(--color-ink-3)]">
              <span className="w-8 h-px bg-[var(--color-ink-3)]" />
              현직 일본 직장인 218명 등록
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-balance mb-8">
              일본 취업의 모든 답을,
              <br />
              <span className="italic text-[var(--color-accent)]">현직 선배</span>에게
              <br />
              <span className="relative">
                30분만에.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 8"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    d="M0 4 Q75 0 150 4 T300 4"
                    stroke="var(--color-warm)"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg text-[var(--color-ink-2)] max-w-2xl leading-relaxed mb-10 text-pretty">
              도쿄·오사카·후쿠오카에서 일하는 한국인 선배와 1대1로 연결됩니다. 이력서, 面接, 비자,
              회사 선택까지 — 세션당 ₩30,000부터.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/mentors"
                className="inline-flex items-center gap-2 bg-[var(--color-ink)] text-[var(--color-paper)] px-6 py-3.5 text-sm font-medium hover:bg-[var(--color-accent)] transition-colors"
              >
                멘토 찾아보기
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/interview"
                className="inline-flex items-center gap-2 border border-[var(--color-ink)] px-6 py-3.5 text-sm font-medium hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] transition-colors"
              >
                AI 모의면접 무료 체험
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="border-l-2 border-[var(--color-warm)] pl-6 py-2">
              <p className="font-display italic text-2xl leading-snug mb-3 text-[var(--color-ink-2)]">
                &ldquo;3개월간 면접 5번 떨어진 후, 멘토 한 분과 한 시간 얘기하고 다음 면접에서
                바로 합격했어요.&rdquo;
              </p>
              <p className="text-sm text-[var(--color-ink-3)]">
                — 김OO, 라인야후 입사 (2025년 4월)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-[var(--color-line)] grid grid-cols-3 gap-4 max-w-2xl">
          <Stat number="218" label="현직 멘토" />
          <Stat number="1,547" label="완료된 세션" />
          <Stat number="4.9 ★" label="평균 평점" />
        </div>
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="font-display text-4xl mb-1">{number}</div>
      <div className="text-xs uppercase tracking-wider text-[var(--color-ink-3)]">{label}</div>
    </div>
  );
}
