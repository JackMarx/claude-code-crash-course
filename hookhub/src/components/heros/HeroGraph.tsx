export default function HeroGraph() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Dot grid */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,var(--border)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] opacity-60 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_40%,transparent_100%)]" />
        <div className="absolute -top-32 right-0 w-96 h-96 bg-gradient-to-bl from-[#6a9bcc]/15 to-transparent rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 -left-16 w-80 h-80 bg-gradient-to-tr from-[#d97757]/10 to-transparent rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d97757]/10 border border-[#d97757]/20 mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d97757] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d97757]"></span>
            </span>
            <span className="text-sm font-medium text-[#d97757]">Live Network · 50+ Hooks</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] mb-6 leading-[1.05] tracking-tight animate-slide-up">
            <span className="block">Connect your</span>
            <span className="block mt-2">workflow with</span>
            <span className="block mt-2 bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#d97757] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              living hooks.
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-[var(--slate-light)] mb-10 leading-relaxed animate-slide-up animation-delay-200">
            HookHub is a living graph of Claude Code extensions — each hook a node, every install a new connection in your dev network.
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

        {/* Right Column — Network Graph SVG */}
        <div className="relative hidden lg:flex items-center justify-center" aria-hidden="true">
          <svg width="340" height="340" viewBox="0 0 340 340" fill="none" className="animate-float">
            <defs>
              <linearGradient id="gEdge1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d97757" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#6a9bcc" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="gEdge2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6a9bcc" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#788c5d" stopOpacity="0.3" />
              </linearGradient>
              <radialGradient id="gCenter">
                <stop offset="0%" stopColor="#d97757" stopOpacity="1" />
                <stop offset="100%" stopColor="#c4684a" stopOpacity="1" />
              </radialGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {/* Edges from center (170,170) to outer nodes */}
            <line x1="170" y1="170" x2="170" y2="60" stroke="url(#gEdge1)" strokeWidth="1.5" strokeDasharray="5 4" className="animate-dash" />
            <line x1="170" y1="170" x2="280" y2="110" stroke="url(#gEdge2)" strokeWidth="1.5" strokeDasharray="5 4" className="animate-dash-delayed" />
            <line x1="170" y1="170" x2="300" y2="220" stroke="url(#gEdge1)" strokeWidth="1.5" strokeDasharray="5 4" className="animate-dash" />
            <line x1="170" y1="170" x2="220" y2="300" stroke="url(#gEdge2)" strokeWidth="1.5" strokeDasharray="5 4" className="animate-dash-delayed" />
            <line x1="170" y1="170" x2="90" y2="290" stroke="url(#gEdge1)" strokeWidth="1.5" strokeDasharray="5 4" className="animate-dash" />
            <line x1="170" y1="170" x2="50" y2="210" stroke="url(#gEdge2)" strokeWidth="1.5" strokeDasharray="5 4" className="animate-dash-delayed" />
            <line x1="170" y1="170" x2="70" y2="100" stroke="url(#gEdge1)" strokeWidth="1.5" strokeDasharray="5 4" className="animate-dash" />
            {/* Cross-edges between outer nodes */}
            <line x1="170" y1="60" x2="280" y2="110" stroke="#6a9bcc" strokeWidth="1" strokeDasharray="3 6" opacity="0.3" className="animate-dash-delayed" />
            <line x1="300" y1="220" x2="220" y2="300" stroke="#788c5d" strokeWidth="1" strokeDasharray="3 6" opacity="0.3" className="animate-dash" />
            <line x1="50" y1="210" x2="70" y2="100" stroke="#d97757" strokeWidth="1" strokeDasharray="3 6" opacity="0.3" className="animate-dash-delayed" />

            {/* Center node — HookHub */}
            <circle cx="170" cy="170" r="28" fill="url(#gCenter)" filter="url(#glow)" />
            <circle cx="170" cy="170" r="28" fill="url(#gCenter)" />
            <circle cx="170" cy="170" r="34" fill="none" stroke="#d97757" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" className="animate-spin-slow" />

            {/* Outer nodes */}
            {/* Top */}
            <circle cx="170" cy="60" r="16" fill="#6a9bcc" opacity="0.85" />
            <circle cx="170" cy="60" r="16" fill="none" stroke="#6a9bcc" strokeWidth="1" opacity="0.4" className="animate-ping-slow" />
            {/* Top-right */}
            <circle cx="280" cy="110" r="12" fill="#d97757" opacity="0.75" />
            <circle cx="280" cy="110" r="12" fill="none" stroke="#d97757" strokeWidth="1" opacity="0.3" className="animate-ping-slow animation-delay-500" />
            {/* Right */}
            <circle cx="300" cy="220" r="14" fill="#788c5d" opacity="0.8" />
            <circle cx="300" cy="220" r="14" fill="none" stroke="#788c5d" strokeWidth="1" opacity="0.3" className="animate-ping-slow animation-delay-1000" />
            {/* Bottom-right */}
            <circle cx="220" cy="300" r="10" fill="#6a9bcc" opacity="0.7" />
            <circle cx="220" cy="300" r="10" fill="none" stroke="#6a9bcc" strokeWidth="1" opacity="0.3" className="animate-ping-slow animation-delay-1500" />
            {/* Bottom-left */}
            <circle cx="90" cy="290" r="13" fill="#d97757" opacity="0.7" />
            <circle cx="90" cy="290" r="13" fill="none" stroke="#d97757" strokeWidth="1" opacity="0.3" className="animate-ping-slow animation-delay-2000" />
            {/* Left */}
            <circle cx="50" cy="210" r="11" fill="#788c5d" opacity="0.75" />
            <circle cx="50" cy="210" r="11" fill="none" stroke="#788c5d" strokeWidth="1" opacity="0.3" className="animate-ping-slow animation-delay-1000" />
            {/* Top-left */}
            <circle cx="70" cy="100" r="15" fill="#6a9bcc" opacity="0.8" />
            <circle cx="70" cy="100" r="15" fill="none" stroke="#6a9bcc" strokeWidth="1" opacity="0.3" className="animate-ping-slow animation-delay-500" />
          </svg>
        </div>
      </div>
    </section>
  );
}
