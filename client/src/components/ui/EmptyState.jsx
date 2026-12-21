// EmptyState — quiet placeholder for lists with no data yet.
// Never fabricates content; states exactly what will appear and why.
import { cn } from '../../utils/helpers';

export default function EmptyState({ title, description, action, className, icon }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-paper/60 px-8 py-16 text-center',
        className,
      )}
    >
      {icon ? (
        <div className="w-14 h-14 rounded-xl mb-4 bg-sage-soft border border-sage/20 flex items-center justify-center">
          {icon}
        </div>
      ) : null}
      {title ? (
        <p className="text-lg font-medium text-ink leading-tight">{title}</p>
      ) : null}
      {description ? (
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
      {action ? (
        <div className="mt-6">{action}</div>
      ) : null}
    </div>
  );
}