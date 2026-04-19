import HookCard from '@/components/HookCard';
import { Hook } from '@/types/hook';
import hooksData from '@/data/hooks.json';

export default function Home() {
  const hooks: Hook[] = hooksData.hooks as Hook[];
  const featuredHooks = hooks.filter(hook => hook.featured);
  const regularHooks = hooks.filter(hook => !hook.featured);

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)', color: 'var(--foreground)' }}>

      {/* Nav */}
      <header style={{ background: 'var(--background)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: 'var(--accent)' }}>
              {/* Anthropic "A" mark */}
              <svg className="w-4 h-4" viewBox="0 0 28 28" fill="white" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 3L2 25h4.5l2.2-5h10.6l2.2 5H26L14 3zm0 7.2l3.5 8.3h-7L14 10.2z" />
              </svg>
            </div>
            <span className="font-semibold text-base tracking-tight" style={{ color: 'var(--foreground)' }}>HookHub</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {['Docs', 'Browse', 'Community'].map(link => (
              <a key={link} href="#" className="nav-link text-sm">
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="hidden md:flex items-center gap-1.5 text-sm transition-colors duration-150"
              style={{ color: 'var(--muted)' }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
              </svg>
              GitHub
            </a>
            <button
              className="text-sm font-medium px-4 py-2 rounded-full text-white transition-all duration-150"
              style={{ background: 'var(--accent)' }}
            >
              Submit Hook
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">

        {/* Hero */}
        <section className="pt-24 pb-20 text-center">
          <div
            className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full mb-8"
            style={{ background: 'var(--muted-bg)', color: 'var(--muted)', border: '1px solid var(--border)' }}
          >
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }}></div>
            Claude Code · Hooks Library
          </div>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6 max-w-3xl mx-auto">
            The community library<br />
            <span style={{ color: 'var(--accent)' }}>for Claude Code hooks</span>
          </h1>

          <p className="text-lg max-w-xl mx-auto mb-10 leading-relaxed" style={{ color: 'var(--muted)' }}>
            Discover, share, and deploy hooks to supercharge your AI development workflow.
          </p>

          <div className="flex items-center justify-center gap-3 mb-16">
            <button
              className="px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-150 hover:opacity-90"
              style={{ background: 'var(--accent)' }}
            >
              Browse Hooks →
            </button>
            <button
              className="px-6 py-3 rounded-full text-sm font-semibold transition-all duration-150 hover:opacity-80"
              style={{ background: 'var(--muted-bg)', color: 'var(--foreground)', border: '1px solid var(--border)' }}
            >
              Submit a Hook
            </button>
          </div>

          <div className="flex items-center justify-center gap-8" style={{ color: 'var(--muted)' }}>
            {[['50+', 'Hooks'], ['1.2k', 'Downloads'], ['200+', 'Contributors']].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold" style={{ color: 'var(--foreground)' }}>{num}</div>
                <div className="text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div style={{ borderTop: '1px solid var(--border)' }} className="mb-16" />

        {/* Featured */}
        {featuredHooks.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-semibold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                Featured
              </h2>
              <a className="text-sm transition-colors duration-150" style={{ color: 'var(--accent)' }} href="#">
                View all →
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {featuredHooks.map((hook) => (
                <HookCard key={hook.id} hook={hook} />
              ))}
            </div>
          </section>
        )}

        {/* All Hooks */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
              All Hooks
            </h2>
            <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'var(--muted-bg)', color: 'var(--muted)' }}>
              {regularHooks.length} hooks
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {regularHooks.map((hook) => (
              <HookCard key={hook.id} hook={hook} />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
          <span className="text-sm" style={{ color: 'var(--muted)' }}>© 2025 HookHub</span>
          <div className="flex items-center gap-5">
            {['Privacy', 'Terms', 'GitHub'].map(link => (
              <a key={link} href="#" className="text-sm" style={{ color: 'var(--muted)' }}>{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
