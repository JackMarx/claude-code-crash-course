export default function HeroDashboard() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_60%,transparent_100%)] opacity-60" />

        {/* Coral glow top-left */}
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] bg-gradient-to-br from-[#d97757]/20 to-transparent rounded-full blur-3xl animate-pulse-slow" />

        {/* Blue glow bottom-right */}
        <div className="absolute -bottom-24 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-[#6a9bcc]/15 to-transparent rounded-full blur-3xl animate-float-delayed" />

        {/* Sage accent mid */}
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-br from-[#788c5d]/10 to-transparent rounded-full blur-2xl animate-float" />

        {/* Scattered dots */}
        <div className="absolute top-16 left-[12%] w-2 h-2 bg-[#d97757] rounded-full animate-ping-slow opacity-50" />
        <div className="absolute top-1/3 left-[8%] w-1.5 h-1.5 bg-[#6a9bcc] rounded-full animate-ping-slow animation-delay-1000 opacity-40" />
        <div className="absolute bottom-24 left-[18%] w-2 h-2 bg-[#788c5d] rounded-full animate-bounce-slow animation-delay-500 opacity-40" />

        {/* Decorative SVG lines */}
        <svg
          className="absolute bottom-0 left-0 w-1/3 h-auto opacity-15"
          viewBox="0 0 300 200"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 180 Q80 100 160 140 T280 80"
            stroke="url(#dashGrad1)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            className="animate-dash"
          />
          <path
            d="M0 120 Q60 60 140 100 T300 40"
            stroke="url(#dashGrad2)"
            strokeWidth="1"
            strokeDasharray="4 6"
            className="animate-dash-delayed"
          />
          <defs>
            <linearGradient id="dashGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d97757" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#6a9bcc" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="dashGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6a9bcc" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#788c5d" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main content grid */}
      <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left column — copy */}
        <div>

          {/* 1. Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#d97757]/25 bg-[#d97757]/8 mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d97757] opacity-70" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d97757]" />
            </span>
            <span className="text-sm font-semibold tracking-wide text-[#d97757]">
              Beta · Join the Community
            </span>
          </div>

          {/* 2. Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-tight text-[var(--foreground)] mb-6 animate-slide-up">
            <span className="block">Your hooks.</span>
            <span className="block mt-2">One place to</span>
            <span className="block mt-2">
              <span className="bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#d97757] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                discover &amp; ship
              </span>
              <span className="text-[var(--foreground)]"> faster.</span>
            </span>
          </h1>

          {/* 3. Description */}
          <p className="text-lg md:text-xl text-[var(--slate-light)] mb-10 leading-relaxed max-w-lg animate-slide-up animation-delay-200">
            Browse a curated marketplace of Claude Code hooks — organised by category, rated by the community, and ready to drop into your workflow in seconds.
          </p>

          {/* 4. CTA Buttons */}
          <div className="flex flex-wrap gap-4 animate-slide-up animation-delay-400">
            {/* Primary */}
            <button
              className="group relative px-7 py-3.5 bg-[#d97757] text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_36px_rgba(217,119,87,0.45)] hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#d97757] focus:ring-offset-2 focus:ring-offset-[var(--background)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Browse Hooks
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#c4684a] to-[#e08860] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            {/* Secondary */}
            <button
              className="group px-7 py-3.5 border-2 border-[var(--border)] hover:border-[#d97757]/40 text-[var(--foreground)] font-semibold rounded-xl transition-all duration-300 hover:bg-[#d97757]/5 focus:outline-none focus:ring-2 focus:ring-[#d97757]/60 focus:ring-offset-2 focus:ring-offset-[var(--background)]"
            >
              <span className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-[#d97757]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Submit a Hook
              </span>
            </button>
          </div>

          {/* 5. Stats bar */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-[var(--border)] animate-fade-in animation-delay-600">
            <div>
              <p className="text-3xl font-bold text-[var(--foreground)]">50+</p>
              <p className="text-sm text-[var(--slate-light)] mt-0.5">Hooks Available</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[var(--foreground)]">1.2k</p>
              <p className="text-sm text-[var(--slate-light)] mt-0.5">Downloads</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[var(--foreground)]">200+</p>
              <p className="text-sm text-[var(--slate-light)] mt-0.5">Contributors</p>
            </div>
          </div>
        </div>

        {/* Right column — mini app dashboard */}
        <div className="relative hidden lg:flex items-center justify-center">

          {/* Glow behind the card */}
          <div
            className="absolute inset-10 bg-gradient-to-br from-[#d97757]/25 via-[#6a9bcc]/10 to-[#788c5d]/15 rounded-3xl blur-3xl animate-pulse-slow pointer-events-none"
            aria-hidden="true"
          />

          {/* App window card */}
          <div className="relative w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--background)] shadow-2xl shadow-black/10 animate-float overflow-hidden">

            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border)] bg-[var(--background)]">
              {/* Traffic-light dots */}
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" aria-hidden="true" />
              <div className="flex-1 mx-4">
                <div className="h-5 rounded-md bg-[var(--border)] flex items-center justify-center">
                  <span className="text-[10px] text-[var(--slate-light)] font-mono tracking-wide">hookhub.dev/browse</span>
                </div>
              </div>
            </div>

            {/* App body: sidebar + content */}
            <div className="flex" style={{ minHeight: '280px' }}>

              {/* Sidebar */}
              <aside className="w-36 shrink-0 border-r border-[var(--border)] py-3 flex flex-col gap-0.5">
                <p className="px-3 pb-2 text-[9px] font-semibold uppercase tracking-widest text-[var(--slate-light)]">
                  Categories
                </p>

                {/* Active item */}
                <button className="flex items-center gap-2 px-3 py-2 mx-1 rounded-lg bg-[#d97757]/10 text-[#d97757] text-xs font-semibold text-left w-[calc(100%-8px)]">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Testing
                </button>

                {[
                  {
                    label: 'Notifications',
                    icon: (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    ),
                  },
                  {
                    label: 'CI/CD',
                    icon: (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    ),
                  },
                  {
                    label: 'Git Hooks',
                    icon: (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    ),
                  },
                ].map(({ label, icon }) => (
                  <button
                    key={label}
                    className="flex items-center gap-2 px-3 py-2 mx-1 rounded-lg text-[var(--slate-light)] hover:text-[var(--foreground)] text-xs font-medium text-left w-[calc(100%-8px)] transition-colors"
                  >
                    <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      {icon}
                    </svg>
                    {label}
                  </button>
                ))}

                <div className="mt-auto px-3 pt-3 pb-1 border-t border-[var(--border)]">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-[#788c5d] animate-pulse-slow" aria-hidden="true" />
                    <span className="text-[9px] text-[var(--slate-light)]">50 hooks</span>
                  </div>
                </div>
              </aside>

              {/* Main content */}
              <main className="flex-1 p-3 flex flex-col gap-3 overflow-hidden">
                {/* Search bar mock */}
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)]">
                  <svg className="w-3 h-3 text-[var(--slate-light)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span className="text-[10px] text-[var(--slate-light)]">Search testing hooks…</span>
                </div>

                {/* Hook card 1 */}
                <div className="rounded-xl border border-[var(--border)] p-3 bg-[var(--background)] hover:border-[#d97757]/30 transition-colors">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#d97757]/15 flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4 text-[#d97757]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[var(--foreground)] leading-none">auto-test-runner</p>
                        <p className="text-[9px] text-[var(--slate-light)] mt-0.5">by @testcraft</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-[#d97757]/10 text-[#d97757]">
                      PostToolUse
                    </span>
                  </div>
                  <p className="text-[10px] text-[var(--slate-light)] leading-relaxed mb-2">
                    Runs your test suite automatically after every file edit — zero config required.
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[9px] text-[var(--slate-light)]">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                      4.9
                    </span>
                    <span className="text-[9px] text-[var(--slate-light)]">↓ 312</span>
                    <div className="ml-auto w-4 h-4 rounded-md bg-[#6a9bcc]/20 flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 text-[#6a9bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Hook card 2 */}
                <div className="rounded-xl border border-[var(--border)] p-3 bg-[var(--background)] hover:border-[#6a9bcc]/30 transition-colors">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#6a9bcc]/15 flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4 text-[#6a9bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[var(--foreground)] leading-none">coverage-badge</p>
                        <p className="text-[9px] text-[var(--slate-light)] mt-0.5">by @devops_hq</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-[#6a9bcc]/10 text-[#6a9bcc]">
                      PreCommit
                    </span>
                  </div>
                  <p className="text-[10px] text-[var(--slate-light)] leading-relaxed mb-2">
                    Generates an up-to-date coverage badge and injects it into your README before every commit.
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[9px] text-[var(--slate-light)]">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                      4.7
                    </span>
                    <span className="text-[9px] text-[var(--slate-light)]">↓ 189</span>
                    <div className="ml-auto w-4 h-4 rounded-md bg-[#6a9bcc]/20 flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 text-[#6a9bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Muted "load more" row */}
                <div className="flex items-center justify-center gap-1.5 py-1">
                  <div className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
                  <span className="text-[9px] text-[var(--slate-light)]">48 more hooks</span>
                  <div className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
                </div>
              </main>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
