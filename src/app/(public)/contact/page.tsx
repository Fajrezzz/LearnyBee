import type { Metadata } from 'next';
import { Card, Notice } from '@/components/ui';
import { ContactForm } from './ContactForm';

export const metadata: Metadata = {
  title: 'Kontak — LearnyBee',
  description: 'Hubungi tim LearnyBee melalui formulir kontak.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <span className="chip">Kontak</span>
      <h1 className="mt-4 font-serif text-4xl font-bold">Hubungi Kami</h1>
      <p className="muted mt-3 max-w-2xl">
        Ada pertanyaan, masukan, atau ingin bekerja sama? Kirim pesan melalui formulir di bawah — tim kami akan
        meresponsnya.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Card>
            <h2 className="font-serif text-xl font-bold">Informasi Kontak</h2>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-xl">✉️</span>
                <div>
                  <p className="text-xs font-bold uppercase text-body/60">Email</p>
                  <a href="mailto:hello@learnybee.example" className="font-semibold text-purple hover:underline">
                    hello@learnybee.example
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl">📍</span>
                <div>
                  <p className="text-xs font-bold uppercase text-body/60">Alamat</p>
                  <p className="font-semibold">Jl. Pendidikan No. 123, Kota Bandar Lampung, Lampung, Indonesia</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl">🕘</span>
                <div>
                  <p className="text-xs font-bold uppercase text-body/60">Jam Operasional</p>
                  <p className="font-semibold">Senin–Jumat, 09.00–17.00 WIB</p>
                </div>
              </li>
            </ul>
            <div className="mt-5">
              <Notice>
                ℹ️ Email dan alamat di atas adalah <strong>contoh untuk tugas akademik</strong>.
              </Notice>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card>
            <h2 className="font-serif text-xl font-bold">Formulir Pesan</h2>
            <div className="mt-4">
              <ContactForm />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
