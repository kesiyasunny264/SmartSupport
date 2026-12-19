import type { StatusTone } from '../../types';

interface StatusPillProps {
  label: string;
  tone?: StatusTone;
  withDot?: boolean;
  className?: string;
}

const TONE_CONTAINER_CLASSES: Record<StatusTone, string> = {
  success: 'bg-success-container text-on-success-container',
  warning: 'bg-warning-container text-on-warning-container',
  neutral: 'bg-light-surface-container text-light-on-surface-variant',
  error: 'bg-light-error-container text-light-on-error-container',
};

const TONE_DOT_CLASSES: Record<StatusTone, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  neutral: 'bg-light-outline',
  error: 'bg-light-error',
};

export function StatusPill({
  label,
  tone = 'neutral',
  withDot = false,
  className = '',
}: StatusPillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 whitespace-nowrap shrink-0 ${TONE_CONTAINER_CLASSES[tone]} ${className}`.trim()}
    >
      {withDot && (
        <span
          className={`h-2 w-2 rounded-full ${TONE_DOT_CLASSES[tone]}`}
          aria-hidden="true"
        />
      )}
      <span className="font-label text-label-sm">{label}</span>
    </span>
  );
}
