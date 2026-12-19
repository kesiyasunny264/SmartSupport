import type { ButtonHTMLAttributes } from 'react';

interface ActionChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  mono?: boolean;
  active?: boolean;
}

export function ActionChip({
  label,
  mono = false,
  active = false,
  type = 'button',
  className = '',
  ...rest
}: ActionChipProps) {
  const baseClass = active
    ? 'bg-light-primary text-light-on-primary border border-transparent'
    : 'border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:border-light-primary hover:bg-light-secondary-container';

  return (
    <button
      type={type}
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${baseClass} ${className}`.trim()}
      {...rest}
    >
      <span className={mono ? 'font-mono text-mono-sm' : 'font-label text-label-md'}>
        {label}
      </span>
    </button>
  );
}
