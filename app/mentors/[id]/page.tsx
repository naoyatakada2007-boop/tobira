import { notFound } from "next/navigation";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { getMentorById, mentors, formatKRW } from "@/lib/mentors";

export function generateStaticParams() {
  return mentors.map((m) => ({ id: m.id }));
}

export default async function MentorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mentor = getMentorById(id);

  if (!mentor) notFound();

  const accentMap = {
    blue: { bg: "var(--color-accent-soft)", text: "var(--color-accent)" },
    warm: { bg: "var(--color-warm-soft)", text: "var(--color-warm)" },
    ink: { bg: "var(--color-paper-3)", text: "var(--color-ink)" },
  };
  const accent = accentMap[mentor.accentColor];

  return (
    <>
      <Nav />
      <main>
        <div className="max-w-5xl mx-auto px-6 lg:px-10 pt-8">
          <Link
            href="/mentors"
            className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-3)] hover:text-[var(--color-ink)] transition-colors"
          >
            <span aria-hidden>←</span> 멘토 목록으로
          </Link>
        </div>

        <section className="max-w-5xl mx-auto px-6 lg:px-10 py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              <div className="flex gap-6 items-center mb-10">
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-display"
                  style={{ background: accent.bg, color: accent.text }}
                >
                  {mentor.initial}
                </div>
                <div>
                  <h1 className="font-display text-4xl lg:text-5xl mb-2">{mentor.name}</h1>
                  <p className="text-lg text-[var(--color-ink-2)]">
                    {mentor.role} · {mentor.company}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--color-line)] border border-[var(--color-line)] mb-10">
                <Stat label="지역" value={mentor.city} />
                <Stat label="경력" value={`${mentor.yearsInJapan}년차`} />
                <Stat label="비자" value={mentor.visa} />
                <Stat label="JLPT" value={mentor.jlpt} />
              </div>

              <div className="prose prose-lg max-w-none mb-10">
                <h2 className="font-display text-3xl mb-4">소개</h2>
                <p className="text-[var(--color-ink-2)] leading-relaxed text-pretty">
                  {mentor.bio}
                </p>
              </div>

              <div className="mb-10">
                <h2 className="font-display text-3xl mb-4">상담 가능 주제</h2>
                <div className="flex flex-wrap gap-2">
                  {mentor.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-4 py-2 border border-[var(--color-line)] text-[var(--color-ink-2)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-3xl mb-4">최근 후기</h2>
                <div className="space-y-6">
                  <Review
                    rating={5}
                    text="이력서를 일본식으로 어떻게 다시 써야 하는지 구체적으로 알려주셨어요. 한 시간이 너무 짧게 느껴질 정도로 알찬 시간이었습니다."
                    author="익명 · 2025년 4월"
                  />
                  <Review
                    rating={5}
                    text="技人国 비자 신청에서 막혔던 부분을 정확히 짚어주셨어요. 본인이 직접 겪은 경험이라 신뢰가 갔습니다."
                    author="익명 · 2025년 3월"
                  />
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 border border-[var(--color-ink)] p-8 bg-[var(--color-paper)]">
                <p className="text-sm text-[var(--color-ink-3)] mb-2">세션 가격</p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-display text-4xl">{formatKRW(mentor.rate)}</span>
                  <span className="text-[var(--color-ink-3)]">/30분</span>
                </div>
                <p className="text-sm text-[var(--color-ink-3)] mb-8">
                  60분 세션: {formatKRW(mentor.rate * 1.8)}
                </p>

                <div className="space-y-3 mb-8 pb-8 border-b border-[var(--color-line)]">
                  <Detail label="평점" value={`★ ${mentor.rating} (${mentor.reviewCount}개 후기)`} />
                  <Detail label="응답 시간" value="평균 4시간 이내" />
                  <Detail label="언어" value="한국어 · 日本語" />
                </div>

                <button className="w-full bg-[var(--color-ink)] text-[var(--color-paper)] py-3.5 mb-3 font-medium hover:bg-[var(--color-accent)] transition-colors">
                  세션 예약하기
                </button>
                <button className="w-full border border-[var(--color-ink)] py-3.5 text-sm hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] transition-colors">
                  먼저 메시지 보내기
                </button>

                <p className="text-xs text-[var(--color-ink-3)] mt-6 leading-relaxed">
                  결제 후 24시간 전까지 무료 취소 가능합니다.
                  세션이 만족스럽지 않으셨다면 100% 환불해 드려요.
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-[var(--color-paper)] p-5">
      <div className="text-xs uppercase tracking-wider text-[var(--color-ink-3)] mb-1">{label}</div>
      <div className="font-display text-xl">{value}</div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-[var(--color-ink-3)]">{label}</span>
      <span className="text-[var(--color-ink-2)] font-medium">{value}</span>
    </div>
  );
}

function Review({ rating, text, author }: { rating: number; text: string; author: string }) {
  return (
    <div className="border-l-2 border-[var(--color-warm)] pl-5 py-1">
      <div className="text-[var(--color-warm)] mb-2 text-sm">{"★".repeat(rating)}</div>
      <p className="font-display italic text-lg leading-relaxed mb-2 text-[var(--color-ink-2)]">
        &ldquo;{text}&rdquo;
      </p>
      <p className="text-sm text-[var(--color-ink-3)]">— {author}</p>
    </div>
  );
}
