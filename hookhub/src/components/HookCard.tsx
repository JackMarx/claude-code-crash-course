import { Hook, HookCategory } from '@/types/hook';

interface HookCardProps {
  hook: Hook;
}

const categoryLabels: Record<string, string> = {
  [HookCategory.MONITORING]: 'Monitoring',
  [HookCategory.SECURITY]: 'Security',
  [HookCategory.WORKFLOW]: 'Workflow',
  [HookCategory.TESTING]: 'Testing',
  [HookCategory.INTEGRATION]: 'Integration',
  [HookCategory.UTILITY]: 'Utility',
  [HookCategory.LEARNING]: 'Learning',
  [HookCategory.TEAM]: 'Team',
};

const languageDot: Record<string, string> = {
  'Python': '#F5C842',
  'JavaScript': '#F7DF1E',
  'TypeScript': '#3178C6',
  'PHP': '#777BB4',
  'Go': '#00ADD8',
};

export default function HookCard({ hook }: HookCardProps) {
  return (
    <div
      className="group rounded-xl p-5 flex flex-col gap-4 transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold leading-snug" style={{ color: 'var(--foreground)' }}>
          {hook.name}
        </h3>
        {hook.featured && (
          <span
            className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(212,120,92,0.12)', color: 'var(--accent)' }}
          >
            Featured
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed line-clamp-2" style={{ color: 'var(--muted)' }}>
        {hook.description}
      </p>

      {/* Meta row */}
      <div className="flex items-center gap-3 flex-wrap">
        <span
          className="text-xs font-medium px-2.5 py-1 rounded-full"
          style={{ background: 'var(--muted-bg)', color: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          {categoryLabels[hook.category] ?? hook.category}
        </span>

        <div className="flex items-center gap-1.5">
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: languageDot[hook.language] ?? '#9E9A94' }}
          />
          <span className="text-xs" style={{ color: 'var(--muted)' }}>{hook.language}</span>
        </div>
      </div>

      {/* Hook types */}
      {hook.hookTypes.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {hook.hookTypes.map((type) => (
            <span
              key={type}
              className="text-xs font-mono px-2 py-0.5 rounded"
              style={{ background: 'var(--muted-bg)', color: 'var(--muted)' }}
            >
              {type}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-1" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: 'var(--muted)' }}>{hook.author}</span>
          {hook.stars && (
            <div className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" style={{ color: 'var(--muted)' }}>
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs" style={{ color: 'var(--muted)' }}>{hook.stars}</span>
            </div>
          )}
        </div>

        <a
          href={hook.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium transition-colors duration-150"
          style={{ color: 'var(--accent)' }}
        >
          View on GitHub →
        </a>
      </div>
    </div>
  );
}
