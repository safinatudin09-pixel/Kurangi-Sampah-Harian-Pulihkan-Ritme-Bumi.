import { COMMUNITY_STORIES, SUSTAINABILITY_BENEFITS } from '../data/campaignData';

export function SustainabilitySection() {
  return (
    <section id="dampak" className="py-20 sm:py-28 bg-[#10221A] text-[#F2F6F3]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#98CBB0] tracking-[0.01em] mb-3">
              Manfaat Keberlanjutan <span aria-hidden="true">·</span> Dampak Terukur
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
              Hidup Berkelanjutan Menguntungkan Bumi, Kesehatan, sekaligus Anggaran Rumah Tangga
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#C5D6CC] tracking-[0.01em]">
              Keberlanjutan bukan sekadar idealisme lingkungan. Saat sampah rumah tangga berkurang,
              biaya belanja menyusut, ruang tinggal menjadi lebih bersih, dan ekosistem lokal
              terbebas dari beban timbunan limbah.
            </p>
          </div>
        </div>

        {/* 3 Numbered Editorial Columns with Hairline Dividers */}
        <div className="mt-14 pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-10">
          {SUSTAINABILITY_BENEFITS.map((benefit) => (
            <article key={benefit.number} className="flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#98CBB0] tracking-[0.01em]">
                  <span className="font-mono-tabular">{benefit.number}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{benefit.domain}</span>
                </p>
                <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                  {benefit.headline}
                </h3>
                <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#C5D6CC] tracking-[0.01em]">
                  {benefit.description}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-white/12">
                <p className="font-mono-tabular text-2xl font-medium text-[#98CBB0]">
                  {benefit.metric}
                </p>
                <p className="mt-1 text-xs text-[#A9BEB2] tracking-[0.01em]">
                  {benefit.metricContext}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Claim-to-Proof Adjacency: Attributable Community Outcomes */}
        <div className="mt-16 pt-12 border-t border-white/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-medium text-[#98CBB0] tracking-[0.01em]">
                Catatan Praktik Warga
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                Perubahan Nyata dari Rumah Tangga &amp; Bengkel Komunitas
              </h3>
            </div>
            <p className="text-xs text-[#A9BEB2] tracking-[0.01em]">
              Dokumentasi dampak jangka menengah di komunitas mitra Indonesia
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {COMMUNITY_STORIES.map((story) => (
              <figure
                key={story.id}
                className="p-6 sm:p-8 rounded-2xl bg-[#162D23] border border-white/10 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <p className="font-mono-tabular text-sm font-medium text-[#98CBB0]">
                    {story.keyMetric} <span aria-hidden="true">·</span> {story.timeframe}
                  </p>
                  <blockquote className="space-y-3 text-sm sm:text-base leading-relaxed text-[#E3ECE7] tracking-[0.01em]">
                    <p>{story.before}</p>
                    <p className="text-white">{story.outcome}</p>
                  </blockquote>
                </div>

                <figcaption className="pt-5 border-t border-white/10 text-sm">
                  <p className="font-semibold text-white">{story.name}</p>
                  <p className="text-xs text-[#A9BEB2] mt-0.5 tracking-[0.01em]">
                    {story.role} <span aria-hidden="true">·</span> {story.location}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
