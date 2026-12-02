import { ArrowDownRight, MessageSquareText } from 'lucide-react';
import { HERO_IMAGE, HERO_METRICS } from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenChat: () => void;
}

export function HeroSection({ onOpenChat }: HeroSectionProps) {
  return (
    <section id="beranda" className="pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Balanced 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#4B5E52] mb-5">
                Gerakan Hidup Minim Sampah <span aria-hidden="true">·</span> Indonesia
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-semibold leading-[1.08] tracking-tight text-[#132018] text-balance max-w-xl">
                Kurangi Sampah Harian, Pulihkan Ritme Bumi.
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#4B5E52] max-w-[56ch]">
                Satu kebiasaan kecil yang diulang setiap hari jauh lebih berdampak daripada
                kesempurnaan sesaat. Pelajari langkah praktis 5R, ubah barang bekas menjadi
                benda bernilai, dan konsultasikan tantangan harianmu bersama asisten AI.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#165B3D] hover:bg-[#0F462E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165B3D]"
              >
                <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Mulai Konsultasi AI</span>
              </button>

              <a
                href="#edukasi"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#132018] border border-[#DCE4DC] bg-white hover:bg-[#EEF2EE] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165B3D]"
              >
                <span>Jelajahi Panduan 5R</span>
                <ArrowDownRight className="w-4 h-4 text-[#165B3D] shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#DCE4DC] bg-[#EEF2EE]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Meja dapur modern bermandikan cahaya pagi dengan toples kaca isi ulang bahan pangan, tas belanja kain linen, dan sayuran organik segar"
                fallbackTitle="Gaya Hidup Minim Sampah di Rumah"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#10221A]/75 via-[#10221A]/25 to-transparent"
              />
              <p className="absolute bottom-4 left-5 right-5 text-xs sm:text-sm text-[#F2F6F3] font-medium">
                Mulai dari dapur rumah: wadah kaca isi ulang, belanja tanpa plastik, dan kompos organik.
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Impact Strip Below Hero Split */}
        <div className="mt-14 pt-10 border-t border-[#DCE4DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.value} className="flex flex-col gap-2">
              <span className="font-mono-tabular text-2xl sm:text-3xl font-medium tracking-tight text-[#165B3D]">
                {metric.value}
              </span>
              <p className="text-sm leading-relaxed text-[#4B5E52]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
