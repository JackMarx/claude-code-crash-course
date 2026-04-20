export default function HeroNeon() {
  // Hexagon geometry helpers
  // Center of the SVG viewport: 200, 200
  // Each hex has a flat-top orientation, radius 52px
  // Honeycomb: 1 center hex + 6 surrounding hexes
  // Hex center coordinates (flat-top, spacing ~90px)
  const R = 52; // outer radius
  const r = R * Math.sqrt(3) / 2; // inner radius (apothem)

  // flat-top hexagon points relative to (cx, cy)
  const hexPoints = (cx: number, cy: number, radius: number): string => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 180) * (60 * i); // flat-top: starts at 0deg
      pts.push(`${cx + radius * Math.cos(angle)},${cy + radius * Math.sin(angle)}`);
    }
    return pts.join(" ");
  };

  // Center hex
  const cx = 200;
  const cy = 200;
  // 6 surrounding hex centers: flat-top honeycomb layout
  // Each neighbor is spaced 2*r horizontally or r+R vertically
  const hexW = 2 * r;   // ~90px width between flat-top hex centers in same row
  const hexH = 1.5 * R; // ~78px vertical spacing between rows
  const neighbors = [
    { x: cx + hexW,       y: cy },          // right
    { x: cx + hexW / 2,  y: cy - hexH },   // top-right
    { x: cx - hexW / 2,  y: cy - hexH },   // top-left
    { x: cx - hexW,       y: cy },          // left
    { x: cx - hexW / 2,  y: cy + hexH },   // bottom-left
    { x: cx + hexW / 2,  y: cy + hexH },   // bottom-right
  ];

  // Surrounding hex styles: alternate coral outline, blue fill, sage outline
  const neighborStyles = [
    { type: "coral-outline", delay: "" },
    { type: "blue-fill",     delay: "animation-delay-400" },
    { type: "sage-outline",  delay: "animation-delay-1000" },
    { type: "coral-outline", delay: "animation-delay-600" },
    { type: "blue-fill",     delay: "animation-delay-1500" },
    { type: "sage-outline",  delay: "animation-delay-2000" },
  ];

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* ── Background: layered gradient orbs ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Strong coral orb — top right */}
        <div
          className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full blur-3xl animate-pulse-slow"
          style={{ background: "radial-gradient(circle, rgba(217,119,87,0.35) 0%, rgba(217,119,87,0.06) 70%)" }}
        />
        {/* Blue orb — bottom left */}
        <div
          className="absolute -bottom-24 -left-24 w-[440px] h-[440px] rounded-full blur-3xl animate-float"
          style={{ background: "radial-gradient(circle, rgba(106,155,204,0.28) 0%, transparent 70%)" }}
        />
        {/* Sage orb — mid center */}
        <div
          className="absolute top-1/2 left-1/3 w-72 h-72 rounded-full blur-2xl animate-float-delayed"
          style={{ background: "radial-gradient(circle, rgba(120,140,93,0.22) 0%, transparent 70%)" }}
        />
        {/* Extra coral pulse — lower right */}
        <div
          className="absolute bottom-10 right-10 w-56 h-56 rounded-full blur-2xl animate-pulse-slow animation-delay-1000"
          style={{ background: "radial-gradient(circle, rgba(217,119,87,0.20) 0%, transparent 70%)" }}
        />

        {/* Neon grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(217,119,87,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(106,155,204,0.07) 1px, transparent 1px)",
            backgroundSize: "3.5rem 3.5rem",
            maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, #000 30%, transparent 100%)",
          }}
        />

        {/* Floating neon particles */}
        <div className="absolute top-[18%] left-[8%] w-2 h-2 rounded-full bg-[#d97757] opacity-70 animate-ping-slow" style={{ boxShadow: "0 0 8px 3px rgba(217,119,87,0.7)" }} />
        <div className="absolute top-[35%] left-[20%] w-1.5 h-1.5 rounded-full bg-[#6a9bcc] opacity-60 animate-ping-slow animation-delay-1000" style={{ boxShadow: "0 0 8px 3px rgba(106,155,204,0.6)" }} />
        <div className="absolute bottom-[25%] left-[12%] w-2 h-2 rounded-full bg-[#788c5d] opacity-60 animate-ping-slow animation-delay-2000" style={{ boxShadow: "0 0 8px 3px rgba(120,140,93,0.6)" }} />
        <div className="absolute top-[12%] right-[42%] w-1.5 h-1.5 rounded-full bg-[#d97757] opacity-50 animate-bounce-slow animation-delay-500" style={{ boxShadow: "0 0 6px 2px rgba(217,119,87,0.5)" }} />
      </div>

      {/* ── Main content grid ── */}
      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* ── Left column ── */}
        <div>
          {/* 1 · Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#d97757]/40 bg-[#d97757]/10 mb-8 animate-fade-in"
               style={{ boxShadow: "0 0 18px rgba(217,119,87,0.25), inset 0 0 8px rgba(217,119,87,0.08)" }}>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d97757] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#d97757]" style={{ boxShadow: "0 0 6px rgba(217,119,87,0.9)" }} />
            </span>
            <span className="text-sm font-semibold tracking-wide text-[#d97757]">
              Powered by Claude · AI-Native Hooks
            </span>
          </div>

          {/* 2 · Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] mb-6 leading-[1.08] tracking-tight animate-slide-up">
            <span className="block">Automate. Extend.</span>
            <span className="block mt-2">Ship faster with</span>
            <span className="relative mt-2 inline-block">
              <span
                className="bg-gradient-to-r from-[#d97757] via-[#e8956e] to-[#d97757] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient"
                style={{ textShadow: "none", filter: "drop-shadow(0 0 18px rgba(217,119,87,0.55))" }}
              >
                neon-powered hooks
              </span>
            </span>
          </h1>

          {/* 3 · Description */}
          <p className="text-lg md:text-xl text-[var(--slate-light)] mb-10 leading-relaxed animate-slide-up animation-delay-200">
            Discover community-crafted Claude Code hooks that wire your workflow with glowing precision. Install in seconds, extend infinitely.
          </p>

          {/* 4 · CTA Buttons */}
          <div className="flex flex-wrap gap-4 animate-slide-up animation-delay-400">
            {/* Primary */}
            <button
              className="group relative px-8 py-4 bg-[#d97757] text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-[#d97757] focus:ring-offset-2"
              style={{ boxShadow: "0 0 28px rgba(217,119,87,0.45), 0 2px 12px rgba(217,119,87,0.3)" }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Browse Hooks
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              {/* hover glow layer */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#c4684a] to-[#e8956e] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            {/* Secondary */}
            <button
              className="group px-8 py-4 border border-[var(--border)] hover:border-[#d97757]/60 text-[var(--foreground)] font-semibold rounded-xl transition-all duration-300 hover:bg-[#d97757]/5 hover:shadow-[0_0_18px_rgba(217,119,87,0.22)] focus:outline-none focus:ring-2 focus:ring-[#d97757] focus:ring-offset-2"
            >
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Submit a Hook
              </span>
            </button>
          </div>

          {/* 5 · Stats bar */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-[var(--border)] animate-fade-in animation-delay-600">
            <div>
              <div
                className="text-3xl font-bold text-[var(--foreground)]"
                style={{ textShadow: "0 0 14px rgba(217,119,87,0.45)" }}
              >
                50+
              </div>
              <div className="text-sm text-[var(--slate-light)] mt-0.5">Hooks Available</div>
            </div>
            <div>
              <div
                className="text-3xl font-bold text-[var(--foreground)]"
                style={{ textShadow: "0 0 14px rgba(106,155,204,0.45)" }}
              >
                1.2k
              </div>
              <div className="text-sm text-[var(--slate-light)] mt-0.5">Downloads</div>
            </div>
            <div>
              <div
                className="text-3xl font-bold text-[var(--foreground)]"
                style={{ textShadow: "0 0 14px rgba(120,140,93,0.45)" }}
              >
                200+
              </div>
              <div className="text-sm text-[var(--slate-light)] mt-0.5">Contributors</div>
            </div>
          </div>
        </div>

        {/* ── Right column: Hexagonal honeycomb SVG ── */}
        <div className="relative hidden lg:flex items-center justify-center">
          {/* Ambient glow behind the SVG */}
          <div
            className="absolute w-72 h-72 rounded-full blur-3xl animate-pulse-slow pointer-events-none"
            aria-hidden="true"
            style={{ background: "radial-gradient(circle, rgba(217,119,87,0.28) 0%, rgba(106,155,204,0.14) 50%, transparent 70%)" }}
          />

          <svg
            viewBox="60 60 280 280"
            width="420"
            height="420"
            aria-hidden="true"
            className="relative z-10 animate-float"
            style={{ filter: "drop-shadow(0 0 2px rgba(217,119,87,0.15))" }}
          >
            <defs>
              {/* Center coral gradient */}
              <radialGradient id="neon-coral-fill" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e8956e" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#d97757" stopOpacity="0.75" />
              </radialGradient>

              {/* Blue fill gradient */}
              <radialGradient id="neon-blue-fill" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#8ab8e0" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#6a9bcc" stopOpacity="0.6" />
              </radialGradient>

              {/* Glow filter for center hex */}
              <filter id="glow-coral" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Glow filter for blue-fill hexes */}
              <filter id="glow-blue" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Soft glow filter for outlines */}
              <filter id="glow-outline" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* ── Surrounding hexes ── */}
            {neighbors.map((n, i) => {
              const style = neighborStyles[i];
              if (style.type === "blue-fill") {
                return (
                  <polygon
                    key={i}
                    points={hexPoints(n.x, n.y, R - 2)}
                    fill="url(#neon-blue-fill)"
                    stroke="#6a9bcc"
                    strokeWidth="1.5"
                    filter="url(#glow-blue)"
                    className={`animate-pulse-slow ${style.delay}`}
                  />
                );
              }
              if (style.type === "coral-outline") {
                return (
                  <polygon
                    key={i}
                    points={hexPoints(n.x, n.y, R - 2)}
                    fill="none"
                    stroke="#d97757"
                    strokeWidth="2"
                    filter="url(#glow-outline)"
                    className={`animate-pulse-slow ${style.delay}`}
                  />
                );
              }
              // sage-outline
              return (
                <polygon
                  key={i}
                  points={hexPoints(n.x, n.y, R - 2)}
                  fill="none"
                  stroke="#788c5d"
                  strokeWidth="1.5"
                  strokeDasharray="6 3"
                  filter="url(#glow-outline)"
                  className={`animate-pulse-slow ${style.delay}`}
                />
              );
            })}

            {/* ── Center hex: coral gradient + strong glow ── */}
            <polygon
              points={hexPoints(cx, cy, R - 1)}
              fill="url(#neon-coral-fill)"
              stroke="#e8956e"
              strokeWidth="2"
              filter="url(#glow-coral)"
              className="animate-pulse-slow animation-delay-200"
            />

            {/* Inner accent ring on center hex */}
            <polygon
              points={hexPoints(cx, cy, R * 0.55)}
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1"
              className="animate-pulse-slow animation-delay-500"
            />

            {/* Hook icon in center hex */}
            <g transform={`translate(${cx - 13}, ${cy - 13})`}>
              <path
                d="M20.5 2C19.1 2 18 3.1 18 4.5c0 1.2.8 2.3 2 2.5V10c0 3.3-2.7 6-6 6s-6-2.7-6-6V3h2l-3-3-3 3h2v7c0 4.4 3.6 8 8 8s8-3.6 8-8V7c1.2-.3 2-1.3 2-2.5C22 3.1 21 2 20.5 2z"
                fill="white"
                fillOpacity="0.92"
                stroke="none"
              />
            </g>

            {/* Connector lines between center and neighbors */}
            {neighbors.map((n, i) => (
              <line
                key={`line-${i}`}
                x1={cx}
                y1={cy}
                x2={n.x}
                y2={n.y}
                stroke={
                  neighborStyles[i].type === "blue-fill"
                    ? "rgba(106,155,204,0.25)"
                    : neighborStyles[i].type === "coral-outline"
                    ? "rgba(217,119,87,0.25)"
                    : "rgba(120,140,93,0.20)"
                }
                strokeWidth="1"
                strokeDasharray="4 4"
                className="animate-dash"
              />
            ))}

            {/* Small glow dots at neighbor centers */}
            {neighbors.map((n, i) => {
              const color =
                neighborStyles[i].type === "blue-fill"
                  ? "#6a9bcc"
                  : neighborStyles[i].type === "coral-outline"
                  ? "#d97757"
                  : "#788c5d";
              return (
                <circle
                  key={`dot-${i}`}
                  cx={n.x}
                  cy={n.y}
                  r={3}
                  fill={color}
                  fillOpacity="0.8"
                  className={`animate-ping-slow ${neighborStyles[i].delay}`}
                />
              );
            })}
          </svg>

          {/* Corner accent labels */}
          <div
            className="absolute top-6 right-8 text-xs font-mono text-[#d97757] opacity-60 animate-fade-in animation-delay-1000 pointer-events-none"
            aria-hidden="true"
            style={{ textShadow: "0 0 8px rgba(217,119,87,0.7)" }}
          >
            HOOK_NODE_01
          </div>
          <div
            className="absolute bottom-6 left-8 text-xs font-mono text-[#6a9bcc] opacity-60 animate-fade-in animation-delay-1500 pointer-events-none"
            aria-hidden="true"
            style={{ textShadow: "0 0 8px rgba(106,155,204,0.7)" }}
          >
            SYS::ACTIVE
          </div>
        </div>
      </div>
    </section>
  );
}
