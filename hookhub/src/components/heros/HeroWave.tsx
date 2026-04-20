export default function HeroWave() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-64 bg-gradient-to-b from-[#d97757]/10 to-transparent blur-3xl animate-pulse-slow" />
        {/* Sine wave SVG */}
        <svg className="absolute bottom-0 left-0 w-full h-48 opacity-10" viewBox="0 0 1200 200" fill="none" preserveAspectRatio="none">
          <path d="M0 100 Q150 40 300 100 T600 100 T900 100 T1200 100" stroke="#d97757" strokeWidth="2" fill="none" className="animate-dash" />
          <path d="M0 120 Q150 60 300 120 T600 120 T900 120 T1200 120" stroke="#6a9bcc" strokeWidth="1.5" fill="none" className="animate-dash-delayed" />
          <path d="M0 140 Q150 80 300 140 T600 140 T900 140 T1200 140" stroke="#788c5d" strokeWidth="1" fill="none" className="animate-dash" />
        </svg>
        {/* Floating particles */}
        <div className="absolute top-24 left-[10%] w-2 h-2 rounded-full bg-[#d97757] animate-ping-slow opacity-50" />
        <div className="absolute top-48 right-[15%] w-1.5 h-1.5 rounded-full bg-[#6a9bcc] animate-ping-slow animation-delay-1000 opacity-40" />
        <div className="absolute bottom-24 left-[20%] w-2 h-2 rounded-full bg-[#788c5d] animate-ping-slow animation-delay-2000 opacity-40" />
      </div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d97757]/10 border border-[#d97757]/20 mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d97757] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d97757]"></span>
            </span>
            <span className="text-sm font-medium text-[#d97757]">Real-time · Hook Events</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] mb-6 leading-[1.05] tracking-tight animate-slide-up">
            <span className="block">Every action</span>
            <span className="block mt-2">sends a</span>
            <span className="block mt-2 bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#d97757] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              powerful signal.
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-[var(--slate-light)] mb-10 leading-relaxed animate-slide-up animation-delay-200">
            Hook into every Claude Code event — before, during, and after. Trigger notifications, tests, and deployments the moment AI takes action.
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

        {/* Right Column — Broadcast / Signal Rings */}
        <div className="relative hidden lg:flex items-center justify-center" aria-hidden="true">
          <div className="relative w-80 h-80">
            {/* Ripple rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-80 h-80 rounded-full border border-[#d97757]/20 animate-ping-slow" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-56 h-56 rounded-full border border-[#d97757]/30 animate-ping-slow animation-delay-500" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-36 h-36 rounded-full border border-[#d97757]/40 animate-ping-slow animation-delay-1000" />
            </div>

            {/* Static background rings for depth */}
            <div className="absolute inset-4 rounded-full border border-dashed border-[var(--border)] opacity-40" />
            <div className="absolute inset-16 rounded-full border border-[var(--border)] opacity-30" />

            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-[#d97757]/20 rounded-full blur-xl animate-pulse-slow" />
                <div className="relative w-20 h-20 bg-gradient-to-br from-[#d97757] to-[#c4684a] rounded-full flex items-center justify-center shadow-2xl shadow-[#d97757]/40">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Floating icon badges at compass points */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 animate-float">
              <div className="w-12 h-12 bg-[var(--background)] border border-[var(--border)] rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-[#6a9bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 animate-float-delayed">
              <div className="w-12 h-12 bg-[var(--background)] border border-[var(--border)] rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-[#788c5d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="absolute right-0 top-1/2 translate-x-2 -translate-y-1/2 animate-float">
              <div className="w-12 h-12 bg-[var(--background)] border border-[var(--border)] rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-[#d97757]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <div className="absolute left-0 top-1/2 -translate-x-2 -translate-y-1/2 animate-float-delayed">
              <div className="w-12 h-12 bg-[var(--background)] border border-[var(--border)] rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-[#6a9bcc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
