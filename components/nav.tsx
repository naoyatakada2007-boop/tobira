import Link from "next/link";

export function Nav() {
  return (
    <nav className="border-b border-[var(--color-line)] bg-[var(--color-paper)]/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="relative w-9 h-9 flex items-center justify-center bg-[var(--color-ink)] text-[var(--color-paper)] font-display text-lg leading-none transition-transform group-hover:scale-95">
            扉
          </span>
          <span className="font-display text-xl tracking-wide">TOBIRA</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-[var(--color-ink-3)]">
          <Link href="/mentors" className="hover:text-[var(--color-ink)] transition-colors">
            멘토 찾기
          </Link>
          <Link href="/interview" className="hover:text-[var(--color-ink)] transition-colors">
            AI 면접 연습
          </Link>
          <Link href="/#pricing" className="hover:text-[var(--color-ink)] transition-colors">
            가격
          </Link>
          <Link href="/#mentor-apply" className="hover:text-[var(--color-ink)] transition-colors">
            멘토 되기
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:inline-block text-sm text-[var(--color-ink-3)] hover:text-[var(--color-ink)] transition-colors"
          >
            로그인
          </Link>
          <Link
            href="/signup"
            className="text-sm bg-[var(--color-ink)] text-[var(--color-paper)] px-4 py-2 hover:bg-[var(--color-ink-2)] transition-colors"
          >
            무료 가입
          </Link>
        </div>
      </div>
    </nav>
  );
}
