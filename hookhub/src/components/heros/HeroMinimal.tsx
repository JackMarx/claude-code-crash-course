export default function HeroMinimal() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-gradient-to-br from-[#d97757]/20 to-[#6a9bcc]/10 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d97757]/10 border border-[#d97757]/20 mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d97757] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d97757]"></span>
            </span>
            <span className="text-sm font-medium text-[#d97757]">New · Hooks Marketplace</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] mb-6 leading-[1.05] tracking-tight animate-slide-up">
            <span className="block">The hook library</span>
            <span className="block mt-2">built for</span>
            <span className="block mt-2 bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#d97757] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              modern devs.
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-[var(--slate-light)] mb-10 leading-relaxed animate-slide-up animation-delay-200">
            Browse, install, and share community-crafted Claude Code hooks. Extend your AI workflow in minutes, not hours.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 animate-slide-up animation-delay-400">
            <button className="group relative px-8 py-4 bg-[#d97757] text-white font-semibold rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(217,119,87,0.4)] hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#d97757] focus:ring-offset-2">
              <span className="relative z-10 flex items-center gap-2">
                Browse Hooks
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#c4684a] to-[#d97757] opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button className="group px-8 py-4 border-2 border-[var(--border)] hover:border-[#d97757]/50 text-[var(--foreground)] font-semibold rounded-2xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(217,119,87,0.15)] hover:bg-[#d97757]/5 focus:outline-none focus:ring-2 focus:ring-[#d97757] focus:ring-offset-2">
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Submit a Hook
              </span>
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-[var(--border)] animate-fade-in animation-delay-600">
            <div>
              <div className="text-3xl font-bold text-[var(--foreground)]">50+</div>
              <div className="text-sm text-[var(--slate-light)]">Hooks Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[var(--foreground)]">1.2k</div>
              <div className="text-sm text-[var(--slate-light)]">Downloads</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[var(--foreground)]">200+</div>
              <div className="text-sm text-[var(--slate-light)]">Contributors</div>
            </div>
          </div>
        </div>

        {/* Right Column — Stacked Hook Cards */}
        <div className="relative hidden lg:flex items-center justify-center" aria-hidden="true">
          <div className="relative w-80 h-80">
            {/* Card 3 — back */}
            <div className="absolute inset-0 flex items-center justify-center" style={{ transform: 'rotate(6deg) translateY(16px)' }}>
              <div className="w-72 bg-[var(--background)] border border-[var(--border)] rounded-2xl p-5 shadow-lg opacity-50">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-sm font-mono font-semibold text-[var(--foreground)]">use-git-notify</div>
                    <div className="text-xs text-[var(--slate-light)] mt-1">Post Slack alerts on git push</div>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#788c5d]/15 text-[#788c5d] font-medium">Git</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--slate-light)]">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  <span>312 downloads</span>
                </div>
              </div>
            </div>

            {/* Card 2 — middle */}
            <div className="absolute inset-0 flex items-center justify-center animate-float-delayed" style={{ transform: 'rotate(-3deg) translateY(8px)' }}>
              <div className="w-72 bg-[var(--background)] border border-[var(--border)] rounded-2xl p-5 shadow-xl opacity-80">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-sm font-mono font-semibold text-[var(--foreground)]">auto-test-runner</div>
                    <div className="text-xs text-[var(--slate-light)] mt-1">Run tests before every commit</div>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#6a9bcc]/15 text-[#6a9bcc] font-medium">Testing</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--slate-light)]">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  <span>891 downloads</span>
                </div>
              </div>
            </div>

            {/* Card 1 — front */}
            <div className="absolute inset-0 flex items-center justify-center animate-float">
              <div className="w-72 bg-[var(--background)] border border-[#d97757]/30 rounded-2xl p-5 shadow-2xl shadow-[#d97757]/10">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-sm font-mono font-semibold text-[var(--foreground)]">smart-notify</div>
                    <div className="text-xs text-[var(--slate-light)] mt-1">Desktop alerts for long AI tasks</div>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#d97757]/15 text-[#d97757] font-medium">Notify</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--slate-light)]">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  <span>1.1k downloads</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
