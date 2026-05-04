"use client";

import { useState, useMemo } from "react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { MentorCard } from "@/components/mentor-card";
import { mentors } from "@/lib/mentors";

const cities = ["전체", "도쿄", "오사카", "후쿠오카", "교토", "나고야"] as const;
const industries = [
  "전체",
  "IT",
  "디자인",
  "마케팅",
  "호텔",
  "무역",
  "게임",
  "제조",
  "금융",
  "교육",
] as const;
const jlptLevels = ["전체", "N1", "N2", "N3"] as const;

export default function MentorsPage() {
  const [city, setCity] = useState<(typeof cities)[number]>("전체");
  const [industry, setIndustry] = useState<(typeof industries)[number]>("전체");
  const [jlpt, setJlpt] = useState<(typeof jlptLevels)[number]>("전체");

  const filtered = useMemo(() => {
    return mentors.filter((m) => {
      if (city !== "전체" && m.city !== city) return false;
      if (industry !== "전체" && m.industry !== industry) return false;
      if (jlpt !== "전체" && m.jlpt !== jlpt) return false;
      return true;
    });
  }, [city, industry, jlpt]);

  return (
    <>
      <Nav />
      <main>
        <section className="border-b border-[var(--color-line)]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
            <p className="text-xs tracking-widest uppercase text-[var(--color-warm)] mb-4">
              멘토 검색
            </p>
            <h1 className="font-display text-5xl lg:text-6xl leading-tight tracking-tight mb-6">
              현직 일본 직장인<br />
              <span className="italic">218명</span>과 1대1 매칭
            </h1>
            <p className="text-lg text-[var(--color-ink-2)] max-w-2xl leading-relaxed">
              모든 멘토는 일본 재류카드와 회사 명함으로 신원이 검증되었습니다.
              필터로 나에게 맞는 선배를 찾아보세요.
            </p>
          </div>
        </section>

        <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-2)]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10 py-6 flex flex-wrap items-center gap-6">
            <FilterGroup label="지역" value={city} options={cities} onChange={setCity} />
            <FilterGroup
              label="업계"
              value={industry}
              options={industries}
              onChange={setIndustry}
            />
            <FilterGroup
              label="JLPT"
              value={jlpt}
              options={jlptLevels}
              onChange={setJlpt}
            />
            <div className="ml-auto text-sm text-[var(--color-ink-3)]">
              {filtered.length}명의 멘토
            </div>
          </div>
        </section>

        <section>
          <div className="max-w-6xl mx-auto px-6 lg:px-10 py-12 lg:py-16">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-display italic text-2xl text-[var(--color-ink-3)] mb-4">
                  조건에 맞는 멘토가 없어요.
                </p>
                <p className="text-[var(--color-ink-3)]">필터를 조정해 보세요.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((mentor) => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function FilterGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs uppercase tracking-wider text-[var(--color-ink-3)]">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="text-sm bg-[var(--color-paper)] border border-[var(--color-line)] px-3 py-1.5 hover:border-[var(--color-ink)] transition-colors cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
