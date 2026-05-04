import Link from "next/link";
import { mentors } from "@/lib/mentors";
import { MentorCard } from "./mentor-card";

export function FeaturedMentors() {
  const featured = mentors.slice(0, 4);

  return (
    <section className="border-t border-[var(--color-line)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="flex items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs tracking-widest uppercase text-[var(--color-warm)] mb-4">
              추천 멘토
            </p>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight tracking-tight text-balance">
              오늘 만날 수 있는<br />
              <span className="italic">선배들</span>
            </h2>
          </div>
          <Link
            href="/mentors"
            className="hidden sm:inline-flex items-center gap-2 text-sm border-b border-[var(--color-ink)] pb-1 hover:gap-3 transition-all"
          >
            전체 멘토 보기 <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featured.map((mentor) => (
            <MentorCard key={mentor.id} mentor={mentor} />
          ))}
        </div>
      </div>
    </section>
  );
}
