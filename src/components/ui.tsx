'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { forwardRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';

/* ---------------- Buttons ---------------- */
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'honey' | 'ghost' | 'danger';
  loading?: boolean;
  size?: 'sm' | 'md';
};

export const Button = forwardRef<HTMLButtonElement, BtnProps>(function Button(
  { variant = 'primary', loading, size = 'md', className, children, disabled, ...rest },
  ref
) {
  const styles = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    honey: 'btn-honey',
    ghost: 'btn-ghost',
    danger: 'btn bg-red-600 text-white hover:bg-red-700',
  }[variant];
  return (
    <button
      ref={ref}
      className={cn(styles, size === 'sm' && '!px-4 !py-2 text-xs', className)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />
      )}
      {children}
    </button>
  );
});

export function LinkButton({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
}: {
  href: string;
  variant?: 'primary' | 'secondary' | 'honey' | 'ghost';
  size?: 'sm' | 'md';
  className?: string;
  children: React.ReactNode;
}) {
  const styles = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    honey: 'btn-honey',
    ghost: 'btn-ghost',
  }[variant];
  return (
    <Link href={href} className={cn(styles, size === 'sm' && '!px-4 !py-2 text-xs', className)}>
      {children}
    </Link>
  );
}

/* ---------------- Form fields ---------------- */
export function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string | null;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-semibold text-purple-dark">{label}</span>
      {children}
      {hint && !error && <span className="block text-xs text-body/60">{hint}</span>}
      {error && (
        <span role="alert" className="block text-xs font-semibold text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input(
  { className, ...rest },
  ref
) {
  return <input ref={ref} className={cn('input', className)} {...rest} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className, ...rest }, ref) {
    return <textarea ref={ref} className={cn('input min-h-28', className)} {...rest} />;
  }
);

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(function Select(
  { className, children, ...rest },
  ref
) {
  return (
    <select ref={ref} className={cn('input appearance-none', className)} {...rest}>
      {children}
    </select>
  );
});

/* ---------------- Surfaces ---------------- */
export function Card({
  className,
  children,
  hover,
}: {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}) {
  return (
    <div className={cn('card p-6', hover && 'transition-all duration-200 hover:-translate-y-1 hover:shadow-card', className)}>
      {children}
    </div>
  );
}

export function Badge({
  children,
  tone = 'lavender',
  className,
}: {
  children: React.ReactNode;
  tone?: 'lavender' | 'honey' | 'green' | 'red' | 'outline' | 'purple';
  className?: string;
}) {
  const styles = {
    lavender: 'bg-lavender text-purple-dark',
    honey: 'bg-honey text-purple-dark',
    green: 'bg-green-100 text-green-800',
    red: 'bg-red-100 text-red-700',
    outline: 'border border-purple/20 text-purple-dark',
    purple: 'bg-purple text-white',
  }[tone];
  return <span className={cn('inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold', styles, className)}>{children}</span>;
}

export function Progress({ value, max = 100, className, label }: { value: number; max?: number; className?: string; label?: string }) {
  const v = Math.max(0, Math.min(max, value));
  return (
    <div>
      {label && <p className="mb-1 text-xs font-semibold text-purple-dark">{label}</p>}
      <div className={cn('h-2.5 w-full overflow-hidden rounded-full bg-lavender', className)} role="progressbar" aria-valuenow={v} aria-valuemax={max} aria-label={label}>
        <div className="h-full rounded-full bg-purple transition-all duration-500" style={{ width: `${(v / max) * 100}%` }} />
      </div>
    </div>
  );
}

export function Stat({ label, value, icon, hint }: { label: string; value: string | number; icon?: string; hint?: string }) {
  return (
    <Card className="flex items-start gap-4">
      {icon && (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lavender text-lg" aria-hidden>
          {icon}
        </div>
      )}
      <div>
        <p className="muted">{label}</p>
        <p className="font-serif text-2xl font-bold text-purple-dark">{value}</p>
        {hint && <p className="mt-0.5 text-xs text-body/60">{hint}</p>}
      </div>
    </Card>
  );
}

export function EmptyState({ title, note, action }: { title: string; note?: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-card border-2 border-dashed border-purple/15 bg-lavender-soft p-10 text-center">
      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl shadow-soft">🐝</div>
      <h3 className="text-lg font-bold">{title}</h3>
      {note && <p className="muted mx-auto mt-1 max-w-md">{note}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Spinner({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-10" role="status">
      <span className="h-6 w-6 animate-spin rounded-full border-[3px] border-purple/25 border-t-purple" aria-hidden />
      <span className="muted">{label ?? 'Memuat…'}</span>
    </div>
  );
}

export function PageHeader({
  kicker,
  title,
  desc,
  actions,
}: {
  kicker?: string;
  title: string;
  desc?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {kicker && <p className="chip mb-3">{kicker}</p>}
        <h1 className="font-serif text-3xl font-bold sm:text-4xl">{title}</h1>
        {desc && <p className="muted mt-2 max-w-2xl">{desc}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

export function Notice({ children, tone = 'info', className }: { children: React.ReactNode; tone?: 'info' | 'warn' | 'success'; className?: string }) {
  const styles = {
    info: 'border-purple/20 bg-lavender-soft text-purple-dark',
    warn: 'border-honey-deep/40 bg-honey/25 text-purple-dark',
    success: 'border-green-200 bg-green-50 text-green-900',
  }[tone];
  return <div className={cn('rounded-2xl border-2 px-4 py-3 text-sm', styles, className)}>{children}</div>;
}
