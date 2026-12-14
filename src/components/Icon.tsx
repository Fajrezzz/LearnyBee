const paths: Record<string, React.ReactNode> = {
  cap: <><path d="M12 3 2 8l10 5 10-5-10-5Z" /><path d="M6 10.5V15c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" /><path d="M22 8v5" /></>,
  store: <><path d="M3 9 4.5 4h15L21 9" /><path d="M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9" /><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /><path d="M9 20v-6h6v6" /></>,
  bot: <><rect x="5" y="8" width="14" height="11" rx="3" /><path d="M12 8V5" /><circle cx="12" cy="3.5" r="1.5" /><path d="M9 13h.01M15 13h.01" /><path d="M9.5 16h5" /><path d="M2 12v3M22 12v3" /></>,
  trophy: <><path d="M8 21h8" /><path d="M12 17v4" /><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 6H4a2 2 0 0 0 2 4h1" /><path d="M17 6h3a2 2 0 0 1-2 4h-1" /></>,
  shield: <><path d="M12 3 4.5 6v5c0 4.7 3.2 8.4 7.5 10 4.3-1.6 7.5-5.3 7.5-10V6L12 3Z" /><path d="m9 12 2 2 4-4.5" /></>,
  chart: <><path d="M4 20V10" /><path d="M10 20V4" /><path d="M16 20v-7" /><path d="M22 20H2" /></>,
  book: <><path d="M12 6.5C10 5 7 5 4 6v13c3-1 6-1 8 .5 2-1.5 5-1.5 8-.5V6c-3-1-6-1-8 .5Z" /><path d="M12 6.5V19.5" /></>,
  quiz: <><rect x="4" y="3" width="16" height="18" rx="3" /><path d="M8 8h8M8 12h5" /><path d="m13.5 16 1.5 1.5 2.5-3" /></>,
  timer: <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5" /><path d="M9 2h6" /><path d="M12 2v3" /></>,
  coin: <><circle cx="12" cy="12" r="9" /><path d="M12 7v10" /><path d="M15 9.5c-.6-1-1.7-1.5-3-1.5-1.8 0-3 1-3 2.2 0 3 6 1.3 6 4.3 0 1.3-1.3 2.5-3 2.5-1.4 0-2.6-.6-3.2-1.6" /></>,
  spark: <path d="M12 2.5 14.2 9 21 11.2 14.2 13.5 12 20l-2.2-6.5L3 11.2 9.8 9 12 2.5Z" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4-4" /></>,
  heart: <path d="M12 20s-7-4.5-9-9C1.5 7.5 4 4.5 7.5 4.5c2 0 3.6 1 4.5 2.5 1-1.5 2.5-2.5 4.5-2.5C20 4.5 22.5 7.5 21 11c-2 4.5-9 9-9 9Z" />,
  target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></>,
  wallet: <><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10h18" /><circle cx="17" cy="14.5" r="1.2" /></>,
  bulb: <><path d="M9 18h6" /><path d="M10 21h4" /><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3Z" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrow: <path d="M4 12h15m-5-5 5 5-5 5" />,
  calendar: <><rect x="4" y="5" width="16" height="16" rx="3" /><path d="M4 9.5h16" /><path d="M8 3v4M16 3v4" /></>,
  game: <><rect x="3" y="7" width="18" height="11" rx="5" /><path d="M8 11v3M6.5 12.5h3" /><circle cx="15.5" cy="12" r=".8" /><circle cx="18" cy="14" r=".8" /></>,
};

export function Icon({ name, size = 22, className }: { name: keyof typeof paths | string; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name] ?? paths.spark}
    </svg>
  );
}
