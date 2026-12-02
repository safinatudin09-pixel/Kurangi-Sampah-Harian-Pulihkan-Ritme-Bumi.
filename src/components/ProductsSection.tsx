import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageSquareText, ShoppingBag, X } from 'lucide-react';
import {
  ECO_PRODUCTS,
  type EcoProduct,
  type ProductCategory,
} from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

interface ProductsSectionProps {
  onAskAi: (prompt: string) => void;
}

const PRODUCT_FILTERS: { id: ProductCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Produk' },
  { id: 'dapur', label: 'Dapur & Belanja' },
  { id: 'perawatan', label: 'Perawatan Diri' },
  { id: 'kompos', label: 'Kompos Rumah' },
];

function ProductIllustration({
  type,
}: {
  type: NonNullable<EcoProduct['illustrationType']>;
}) {
  return (
    <div className="w-full aspect-[4/3] bg-[#EEF2EE] border-b border-[#DCE4DC] flex items-center justify-center p-8">
      {type === 'cotton-tote' && (
        <svg viewBox="0 0 260 160" className="w-full h-full max-w-[220px]" aria-hidden="true">
          <path d="M96 54 C96 24 164 24 164 54" fill="none" stroke="#165B3D" strokeWidth="2.5" />
          <rect x="64" y="54" width="132" height="86" rx="6" fill="#F8FAF8" stroke="#165B3D" strokeWidth="2" />
          <line x1="108" y1="54" x2="108" y2="140" stroke="#165B3D" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="152" y1="54" x2="152" y2="140" stroke="#165B3D" strokeWidth="1.2" strokeDasharray="4 4" />
          <rect x="74" y="68" width="24" height="58" rx="3" fill="#E6F0EB" />
          <rect x="118" y="68" width="24" height="58" rx="3" fill="#DCE4DC" />
          <rect x="162" y="68" width="24" height="58" rx="3" fill="#E6F0EB" />
          <text x="82" y="154" fill="#4B5E52" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            KANVAS 14 OZ · 6 SEKAT
          </text>
        </svg>
      )}
      {type === 'takakura-composter' && (
        <svg viewBox="0 0 260 160" className="w-full h-full max-w-[220px]" aria-hidden="true">
          <rect x="66" y="34" width="128" height="16" rx="4" fill="#E6F0EB" stroke="#165B3D" strokeWidth="1.8" />
          <path d="M74 50 L186 50 L176 134 L84 134 Z" fill="#F8FAF8" stroke="#165B3D" strokeWidth="1.8" />
          <line x1="88" y1="74" x2="172" y2="74" stroke="#165B3D" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="92" y1="98" x2="168" y2="98" stroke="#165B3D" strokeWidth="1.2" strokeDasharray="4 3" />
          <circle cx="110" cy="86" r="4" fill="#165B3D" fillOpacity="0.35" />
          <circle cx="130" cy="86" r="4" fill="#165B3D" fillOpacity="0.35" />
          <circle cx="150" cy="86" r="4" fill="#165B3D" fillOpacity="0.35" />
          <text x="80" y="152" fill="#4B5E52" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            AEROBIK 18L · TANPA BAU
          </text>
        </svg>
      )}
    </div>
  );
}

export function ProductsSection({ onAskAi }: ProductsSectionProps) {
  const [filter, setFilter] = useState<ProductCategory>('semua');
  const [selectedProduct, setSelectedProduct] = useState<EcoProduct | null>(null);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<{ referenceId: string; message: string } | null>(
    null
  );

  const visibleProducts = useMemo(() => {
    if (filter === 'semua') return ECO_PRODUCTS;
    return ECO_PRODUCTS.filter((item) => item.category === filter);
  }, [filter]);

  const openOrderModal = (product: EcoProduct) => {
    setSelectedProduct(product);
    setFullName('');
    setContact('');
    setQuantity('1');
    setNotes('');
    setErrorMsg('');
    setConfirmation(null);
  };

  const handleSubmitInquiry = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    setErrorMsg('');
    if (fullName.trim().length < 2) {
      setErrorMsg('Masukkan nama lengkap minimal 2 karakter.');
      return;
    }
    if (contact.trim().length < 5) {
      setErrorMsg('Masukkan email atau nomor WhatsApp yang aktif.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: selectedProduct.name,
          fullName: fullName.trim(),
          contact: contact.trim(),
          quantity: Number(quantity) || 1,
          notes: notes.trim(),
        }),
      });
      const data = (await response.json()) as {
        error?: string;
        referenceId?: string;
        message?: string;
      };
      if (!response.ok) {
        setErrorMsg(data.error || 'Gagal mencatat pesanan. Silakan coba kembali.');
      } else {
        setConfirmation({
          referenceId: data.referenceId || 'BN-OK',
          message: data.message || 'Permintaan kamu telah kami terima.',
        });
      }
    } catch {
      setErrorMsg('Koneksi terputus. Periksa jaringan dan coba kembali.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="produk" className="py-20 sm:py-28 bg-white border-t border-[#DCE4DC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#165B3D] mb-3">
              Kurasi Produk Ramah Lingkungan <span aria-hidden="true">·</span> Mitra Lokal
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#132018] text-balance">
              Perlengkapan Harian Tahan Lama untuk Menggantikan Plastik Sekali Pakai
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5E52]">
              Setiap produk dipilih berdasarkan keawetan material, kemudahan perbaikan atau
              pengomposan di akhir masa pakai, serta dukungan terhadap perajin lokal Indonesia.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori produk ramah lingkungan"
            className="flex flex-wrap gap-1.5 p-1.5 bg-[#EEF2EE] rounded-xl self-start lg:self-end"
          >
            {PRODUCT_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#132018] shadow-xs'
                      : 'text-[#4B5E52] hover:text-[#132018]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="rounded-2xl border border-[#DCE4DC] bg-[#F8FAF8] overflow-hidden flex flex-col justify-between"
            >
              <div>
                {product.image ? (
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF2EE] border-b border-[#DCE4DC]">
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt ?? product.name}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  product.illustrationType && (
                    <ProductIllustration type={product.illustrationType} />
                  )
                )}

                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs text-[#4B5E52]">
                      <span>{product.categoryLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{product.lifespan}</span>
                    </p>
                    <p className="font-mono-tabular text-lg font-semibold text-[#165B3D]">
                      {product.price}
                    </p>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#132018] leading-snug">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#4B5E52]">
                    {product.description}
                  </p>

                  <p className="mt-4 text-xs text-[#2B3D32]">
                    <span className="font-semibold text-[#132018]">Material:</span>{' '}
                    {product.material}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-[#DCE4DC] space-y-2 text-xs sm:text-sm text-[#4B5E52]">
                    {product.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span className="text-[#165B3D] font-semibold" aria-hidden="true">
                          –
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openOrderModal(product)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#165B3D] hover:bg-[#0F462E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Pesan / Info Mitra</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAskAi(
                      `Apakah ${product.name} cocok untuk pemula zero waste, dan bagaimana cara merawatnya agar awet bertahun-tahun?`
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#132018] border border-[#DCE4DC] bg-white hover:bg-[#EEF2EE] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageSquareText className="w-4 h-4 text-[#165B3D] shrink-0" aria-hidden="true" />
                  <span>Tanya AI</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Validated Product Inquiry Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#10221A]/60 backdrop-blur-xs"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white border border-[#DCE4DC] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#4B5E52]">
                  {selectedProduct.categoryLabel} <span aria-hidden="true">·</span>{' '}
                  <span className="font-mono-tabular">{selectedProduct.price}</span>
                </p>
                <h3
                  id="product-modal-title"
                  className="mt-1.5 font-display text-2xl font-semibold text-[#132018]"
                >
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Tutup formulir pemesanan"
                className="w-10 h-10 rounded-lg border border-[#DCE4DC] flex items-center justify-center text-[#4B5E52] hover:text-[#132018] hover:bg-[#EEF2EE] shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {confirmation ? (
              <div className="mt-6 p-5 rounded-xl bg-[#F2F7F4] border border-[#C6DFCF]">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#165B3D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#132018]">
                      Permintaan Tercatat ({confirmation.referenceId})
                    </p>
                    <p className="mt-1.5 text-sm text-[#2B3D32] leading-relaxed">
                      {confirmation.message}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="mt-5 w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#165B3D] hover:bg-[#0F462E] rounded-lg transition-colors cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="mt-6 space-y-4" noValidate>
                <p className="text-sm text-[#4B5E52] leading-relaxed">
                  {selectedProduct.replaces}. Isi data di bawah untuk pemesanan langsung atau
                  pengadaan komunitas bebas kemasan plastik.
                </p>

                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-medium text-[#132018] mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Contoh: Rina Kartika"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DCE4DC] bg-[#F8FAF8] text-[#132018] focus:bg-white focus:outline-none focus:border-[#165B3D]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-sm font-medium text-[#132018] mb-1.5"
                    >
                      Email atau WhatsApp
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="nama@email.com / 0812..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DCE4DC] bg-[#F8FAF8] text-[#132018] focus:bg-white focus:outline-none focus:border-[#165B3D]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-qty"
                      className="block text-sm font-medium text-[#132018] mb-1.5"
                    >
                      Jumlah
                    </label>
                    <input
                      id="inquiry-qty"
                      type="number"
                      min={1}
                      max={100}
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono-tabular rounded-lg border border-[#DCE4DC] bg-[#F8FAF8] text-[#132018] focus:bg-white focus:outline-none focus:border-[#165B3D]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="block text-sm font-medium text-[#132018] mb-1.5"
                  >
                    Catatan Pengiriman / Komunitas (Opsional)
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Kirim ke Jakarta Selatan tanpa bubble wrap"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DCE4DC] bg-[#F8FAF8] text-[#132018] focus:bg-white focus:outline-none focus:border-[#165B3D]"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="px-4 py-2.5 text-sm font-semibold text-[#4B5E52] hover:text-[#132018] rounded-lg hover:bg-[#EEF2EE] transition-colors cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#165B3D] hover:bg-[#0F462E] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {submitting ? 'Mengirim...' : 'Kirim Permintaan'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
