'use server';

import { createClient } from '@/lib/supabase/server';

// Ekstraksi teks dari file PDF/TXT yang diunggah pengguna (server-side).
// PDF dipakai untuk mengambil teksnya; file gambar hasil scan tidak dapat dibaca
// (butuh OCR) — kami sampaikan secara jujur di antarmuka.

export async function extractTextAction(formData: FormData): Promise<{ text: string; error: string | null }> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { text: '', error: 'Sesi berakhir. Silakan masuk kembali.' };

  const file = formData.get('file') as File | null;
  if (!file) return { text: '', error: 'Pilih file terlebih dahulu.' };
  if (file.size > 2 * 1024 * 1024) return { text: '', error: 'Ukuran file maksimal 2 MB.' };

  const name = file.name.toLowerCase();
  try {
    if (name.endsWith('.txt') || name.endsWith('.md')) {
      const text = await file.text();
      if (!text.trim()) return { text: '', error: 'File teks kosong.' };
      return { text: text.slice(0, 40000), error: null };
    }
    if (name.endsWith('.pdf')) {
      const buf = Buffer.from(await file.arrayBuffer());
      // pdf-parse dijalankan dinamis agar tidak membebani bundel client.
      const pdfParse = (await import('pdf-parse')).default;
      const data = await pdfParse(buf);
      const text = (data.text ?? '').trim();
      if (!text) {
        return {
          text: '',
          error:
            'Tidak ada teks yang bisa diekstrak dari PDF ini. PDF berupa hasil scan/gambar memerlukan OCR yang belum didukung — salin-tempel teksnya secara manual.',
        };
      }
      return { text: text.slice(0, 40000), error: null };
    }
    return { text: '', error: 'Format file belum didukung. Gunakan PDF, TXT, atau MD.' };
  } catch {
    return { text: '', error: 'Gagal membaca file. Pastikan file tidak rusak, lalu coba lagi.' };
  }
}
