export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}

export function money(n: number): string {
  return 'Rp' + new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(n || 0);
}

export function today(): string {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}

export function dateOffset(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}

/** Consecutive-day streak ending today or yesterday. */
export function streakFromDays(days: string[]): number {
  const set = new Set(days);
  let chain = 0;
  let offset = set.has(today()) ? 0 : -1;
  if (!set.has(dateOffset(offset))) return 0;
  while (set.has(dateOffset(offset - chain))) chain++;
  return chain;
}

export function fmtClock(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function pct(n: number): string {
  return `${Math.round(n)}%`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function passwordIssue(pw: string): string | null {
  if (pw.length < 8) return 'Kata sandi minimal 8 karakter.';
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) return 'Kata sandi harus mengandung huruf dan angka.';
  return null;
}

export function levelIcon(level: string): string {
  return { SD: '✎', SMP: '∑', SMA: '⌘', 'Persiapan UTBK': '◎', Mahasiswa: '♧' }[level] ?? '✦';
}
