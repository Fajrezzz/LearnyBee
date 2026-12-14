'use client';

import { useState, useTransition } from 'react';
import { toggleIdeaFavorite } from '@/lib/actions/umkm';

export function FavoriteButton({ ideaId, initial }: { ideaId: string; initial: boolean }) {
  const [on, setOn] = useState(initial);
  const [, start] = useTransition();
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => {
        const next = !on;
        setOn(next);
        start(() => toggleIdeaFavorite(ideaId, next));
      }}
      className="rounded-full border-2 border-purple/15 px-4 py-2 text-sm font-bold hover:bg-lavender-soft"
    >
      {on ? '❤️ Tersimpan' : '🤍 Simpan favorit'}
    </button>
  );
}
