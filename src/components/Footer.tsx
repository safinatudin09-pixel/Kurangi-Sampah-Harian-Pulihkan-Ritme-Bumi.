import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onOpenChat: () => void;
}

export function Footer({ onOpenChat }: FooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Masukkan alamat email yang valid.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/pledge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      });
      const data = (await response.json()) as { error?: string; message?: string };
      if (!response.ok) {
        setError(data.error || 'Gagal mendaftarkan email. Coba beberapa saat lagi.');
      } else {
        setSuccessMessage(
          data.message || 'Terima kasih! Panduan 7 Hari Minim Sampah akan dikirim ke emailmu.'
        );
        setName('');
        setEmail('');
      }
    } catch {
      setError('Koneksi terputus. Silakan coba kembali.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-white border-t border-[#DCE4DC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#DCE4DC]">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#beranda"
              className="font-display text-2xl font-semibold tracking-tight text-[#132018]"
            >
              Bumi Niskala
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5E52] max-w-sm">
              Inisiatif edukasi gaya hidup minim sampah, keberlanjutan rumah tangga, dan
              pemanfaatan kreatif barang bekas untuk masyarakat Indonesia.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-[#132018] mb-4">Jelajahi Kampanye</p>
            <ul className="space-y-2.5 text-sm text-[#4B5E52]">
              <li>
                <a href="#edukasi" className="hover:text-[#132018] transition-colors">
                  Panduan 5R &amp; Simulasi
                </a>
              </li>
              <li>
                <a href="#dampak" className="hover:text-[#132018] transition-colors">
                  Manfaat Keberlanjutan
                </a>
              </li>
              <li>
                <a href="#upcycling" className="hover:text-[#132018] transition-colors">
                  Inspirasi Upcycling
                </a>
              </li>
              <li>
                <a href="#produk" className="hover:text-[#132018] transition-colors">
                  Produk Ramah Lingkungan
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenChat}
                  className="hover:text-[#132018] transition-colors cursor-pointer"
                >
                  Konsultasi AI Zero Waste
                </button>
              </li>
            </ul>
          </div>

          {/* Validated Weekly Pledge / Newsletter Form */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#132018]">
              Terima Panduan 7 Hari Minim Sampah
            </p>
            <p className="mt-1.5 text-sm text-[#4B5E52]">
              Satu ringkasan aksi mingguan tanpa spam, berisi tips kompos, resep olah sisa dapur,
              dan ide upcycling baru.
            </p>

            {successMessage ? (
              <div className="mt-4 p-4 rounded-xl bg-[#F2F7F4] border border-[#C6DFCF] flex items-start gap-2.5 text-sm text-[#132018]">
                <CheckCircle2
                  className="w-5 h-5 text-[#165B3D] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{successMessage}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="pledge-name" className="sr-only">
                      Nama panggilan
                    </label>
                    <input
                      id="pledge-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama panggilan (opsional)"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DCE4DC] bg-[#F8FAF8] text-[#132018] focus:bg-white focus:border-[#165B3D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="pledge-email" className="sr-only">
                      Alamat email
                    </label>
                    <input
                      id="pledge-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Alamat email aktif"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DCE4DC] bg-[#F8FAF8] text-[#132018] focus:bg-white focus:border-[#165B3D] focus:outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#991B1B]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#165B3D] hover:bg-[#0F462E] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {submitting ? 'Mendaftarkan...' : 'Dapatkan Panduan Gratis'}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6B7D72]">
          <p>&copy; {new Date().getFullYear()} Bumi Niskala. Gerakan Hidup Minim Sampah Indonesia.</p>
          <p>Kontak kolaborasi komunitas: halo@buminiskala.id</p>
        </div>
      </div>
    </footer>
  );
}
