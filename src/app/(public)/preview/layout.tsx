import { Notice } from '@/components/ui';

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-8">
        <Notice tone="warn">
          ⚠️ <strong>Contoh Tampilan (Demo)</strong> — halaman preview menampilkan data ilustrasi untuk memperlihatkan fitur
          LearnyBee. Data di sini BUKAN data akun sungguhan. Untuk mencoba fitur dengan data asli, silakan{' '}
          <a href="/register" className="font-bold text-purple underline">
            daftar akun gratis
          </a>
          .
        </Notice>
      </div>
      {children}
    </div>
  );
}
