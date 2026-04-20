export default function HeroTerminal() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-48 -right-48 w-[500px] h-[500px] bg-gradient-to-br from-[#d97757]/20 to-[#6a9bcc]/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#788c5d]/10 to-transparent rounded-full blur-3xl animate-float" />
        {/* Scanline overlay */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.015)_2px,rgba(0,0,0,0.015)_4px)]" />
        {/* Dot grid */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,var(--border)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_70%_60%_at_80%_50%,#000_50%,transparent_100%)]" />
      </div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d97757]/10 border border-[#d97757]/20 mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d97757] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d97757]"></span>
            </span>
            <span className="text-sm font-medium text-[#d97757]">Open Source · Community Driven</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] mb-6 leading-[1.05] tracking-tight animate-slide-up">
            <span className="block">Automate your</span>
            <span className="block mt-2">Claude Code with</span>
            <span className="block mt-2 bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#d97757] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              one-line hooks.
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-[var(--slate-light)] mb-10 leading-relaxed animate-slide-up animation-delay-200">
            Install battle-tested community hooks in seconds. Automate testing, notifications, and CI pipelines without leaving your terminal.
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

        {/* Right Column — Terminal Window */}
        <div className="relative hidden lg:flex items-center justify-center" aria-hidden="true">
          <div className="relative animate-float">
            {/* Glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-[#d97757]/20 to-[#6a9bcc]/10 rounded-3xl blur-2xl" />
            {/* Terminal card */}
            <div className="relative w-[420px] bg-[#0d1117] border border-[#30363d] rounded-2xl overflow-hidden shadow-2xl">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border-b border-[#30363d]">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-xs text-[#8b949e] font-mono">terminal — zsh</span>
              </div>
              {/* Terminal body */}
              <div className="p-5 font-mono text-sm space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[#788c5d]">~</span>
                  <span className="text-[#8b949e]">$</span>
                  <span className="text-[#e6edf3]">npx hookhub install auto-test</span>
                </div>
                <div className="text-[#6a9bcc] pl-4">✓ Fetching auto-test@2.1.0...</div>
                <div className="text-[#6a9bcc] pl-4">✓ Writing .claude/hooks/pre-commit.sh</div>
                <div className="text-[#788c5d] pl-4">Hook installed successfully!</div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-[#788c5d]">~</span>
                  <span className="text-[#8b949e]">$</span>
                  <span className="text-[#e6edf3]">npx hookhub install smart-notify</span>
                </div>
                <div className="text-[#6a9bcc] pl-4">✓ Fetching smart-notify@1.4.2...</div>
                <div className="text-[#6a9bcc] pl-4">✓ Writing .claude/hooks/post-run.sh</div>
                <div className="text-[#788c5d] pl-4">Hook installed successfully!</div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-[#788c5d]">~</span>
                  <span className="text-[#8b949e]">$</span>
                  <span className="text-[#e6edf3]">npx hookhub list</span>
                </div>
                <div className="text-[#8b949e] pl-4">Installed hooks (2):</div>
                <div className="pl-4">
                  <span className="text-[#d97757]">●</span>
                  <span className="text-[#e6edf3] ml-2">auto-test</span>
                  <span className="text-[#8b949e] ml-2">pre-commit</span>
                </div>
                <div className="pl-4">
                  <span className="text-[#d97757]">●</span>
                  <span className="text-[#e6edf3] ml-2">smart-notify</span>
                  <span className="text-[#8b949e] ml-2">post-run</span>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-[#788c5d]">~</span>
                  <span className="text-[#8b949e]">$</span>
                  <span className="inline-block w-2 h-4 bg-[#d97757] animate-pulse-slow" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
