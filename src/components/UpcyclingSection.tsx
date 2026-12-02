import { useMemo, useState } from 'react';
import { ArrowUpRight, MessageSquareText, X } from 'lucide-react';
import {
  UPCYCLING_PROJECTS,
  type UpcyclingCategory,
  type UpcyclingProject,
} from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

interface UpcyclingSectionProps {
  onAskAi: (prompt: string) => void;
}

const CATEGORIES: { id: UpcyclingCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Material' },
  { id: 'kaca', label: 'Kaca & Kaleng' },
  { id: 'tekstil', label: 'Tekstil & Pakaian' },
  { id: 'kayu', label: 'Kayu & Karton' },
];

function CraftDiagram({ type }: { type: NonNullable<UpcyclingProject['diagramType']> }) {
  return (
    <div className="w-full aspect-[4/3] bg-[#EEF2EE] border-b border-[#DCE4DC] flex items-center justify-center p-8">
      {type === 'tin-organizer' && (
        <svg viewBox="0 0 260 160" className="w-full h-full max-w-[220px]" aria-hidden="true">
          <rect x="28" y="128" width="204" height="10" rx="3" fill="#165B3D" fillOpacity="0.18" stroke="#165B3D" strokeWidth="1.5" />
          <rect x="44" y="54" width="46" height="74" rx="4" fill="#F8FAF8" stroke="#165B3D" strokeWidth="1.5" />
          <line x1="44" y1="74" x2="90" y2="74" stroke="#165B3D" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="44" y1="108" x2="90" y2="108" stroke="#165B3D" strokeWidth="1" strokeDasharray="3 3" />
          <rect x="104" y="34" width="52" height="94" rx="4" fill="#E6F0EB" stroke="#165B3D" strokeWidth="1.5" />
          <line x1="118" y1="18" x2="124" y2="34" stroke="#132018" strokeWidth="2" strokeLinecap="round" />
          <line x1="142" y1="14" x2="136" y2="34" stroke="#165B3D" strokeWidth="2" strokeLinecap="round" />
          <rect x="170" y="72" width="46" height="56" rx="4" fill="#F8FAF8" stroke="#165B3D" strokeWidth="1.5" />
          <path d="M180 72 L180 56 C180 50 206 50 206 56 L206 72" fill="none" stroke="#4B5E52" strokeWidth="1.5" />
        </svg>
      )}
      {type === 'cardboard-lamp' && (
        <svg viewBox="0 0 260 160" className="w-full h-full max-w-[220px]" aria-hidden="true">
          <rect x="36" y="42" width="188" height="84" rx="6" fill="#F8FAF8" stroke="#165B3D" strokeWidth="1.5" />
          <line x1="102" y1="42" x2="102" y2="126" stroke="#165B3D" strokeWidth="1.5" />
          <line x1="164" y1="42" x2="164" y2="126" stroke="#165B3D" strokeWidth="1.5" />
          <line x1="102" y1="84" x2="224" y2="84" stroke="#165B3D" strokeWidth="1.5" />
          <rect x="46" y="52" width="46" height="64" rx="3" fill="#E6F0EB" />
          <rect x="112" y="52" width="42" height="22" rx="3" fill="#DCE4DC" />
          <rect x="174" y="94" width="40" height="22" rx="3" fill="#E6F0EB" />
          <text x="36" y="29" fill="#4B5E52" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            DOUBLE-WALL 28 × 18 CM
          </text>
        </svg>
      )}
      {type === 'tshirt-yarn' && (
        <svg viewBox="0 0 260 160" className="w-full h-full max-w-[220px]" aria-hidden="true">
          <circle cx="130" cy="80" r="54" fill="#F8FAF8" stroke="#165B3D" strokeWidth="1.5" />
          <circle cx="130" cy="80" r="42" fill="none" stroke="#165B3D" strokeWidth="1.5" strokeDasharray="6 4" />
          <circle cx="130" cy="80" r="30" fill="#E6F0EB" stroke="#165B3D" strokeWidth="1.5" />
          <circle cx="130" cy="80" r="18" fill="none" stroke="#165B3D" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="130" cy="80" r="6" fill="#165B3D" />
          <path d="M184 80 C206 80 210 112 230 112" fill="none" stroke="#165B3D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

export function UpcyclingSection({ onAskAi }: UpcyclingSectionProps) {
  const [activeCategory, setActiveCategory] = useState<UpcyclingCategory>('semua');
  const [selectedProject, setSelectedProject] = useState<UpcyclingProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'semua') return UPCYCLING_PROJECTS;
    return UPCYCLING_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="upcycling" className="py-20 sm:py-28 bg-[#F8FAF8] border-t border-[#DCE4DC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#165B3D] mb-3">
              Inspirasi Upcycling <span aria-hidden="true">·</span> Pemanfaatan Barang Bekas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#132018] text-balance">
              Ubah Material Bekas Menjadi Benda Fungsional Bernilai Tinggi
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5E52]">
              Alih-alih langsung membuang botol kaca, denim usang, atau peti kayu, simak panduan
              langkah demi langkah untuk memberinya fungsi baru di rumah.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter kategori material upcycling"
            className="flex flex-wrap gap-1.5 p-1.5 bg-[#EEF2EE] rounded-xl self-start lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#132018] shadow-xs'
                      : 'text-[#4B5E52] hover:text-[#132018]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const isHeroFeature = activeCategory === 'semua' && index === 0;
            return (
              <article
                key={project.id}
                className={`group rounded-2xl border border-[#DCE4DC] bg-white overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#9EB5A6] ${
                  isHeroFeature ? 'md:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                <div className={isHeroFeature ? 'lg:col-span-7 h-full' : ''}>
                  {project.image ? (
                    <div
                      className={`w-full overflow-hidden bg-[#EEF2EE] ${
                        isHeroFeature ? 'aspect-[4/3] lg:aspect-auto lg:h-full' : 'aspect-[4/3]'
                      }`}
                    >
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    project.diagramType && <CraftDiagram type={project.diagramType} />
                  )}
                </div>

                <div
                  className={`p-6 flex flex-col justify-between gap-5 ${
                    isHeroFeature ? 'lg:col-span-5 sm:p-7' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs text-[#4B5E52]">
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{project.difficulty}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono-tabular">{project.duration}</span>
                    </p>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-[#132018] leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5E52]">
                      {project.summary}
                    </p>

                    <p className="mt-4 text-xs text-[#4B5E52]">
                      <span className="font-semibold text-[#132018]">Bahan utama:</span>{' '}
                      {project.sourceMaterial}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EEF2EE] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#165B3D] hover:text-[#0F462E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Lihat Panduan Lengkap</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Step-by-Step Upcycling Guide Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="upcycle-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#10221A]/60 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white border border-[#DCE4DC] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#4B5E52]">
                  <span>{selectedProject.categoryLabel}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{selectedProject.difficulty}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono-tabular">{selectedProject.duration}</span>
                </p>
                <h3
                  id="upcycle-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-[#132018]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup panduan"
                className="w-10 h-10 rounded-lg border border-[#DCE4DC] flex items-center justify-center text-[#4B5E52] hover:text-[#132018] hover:bg-[#EEF2EE] shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedProject.image && (
              <div className="mt-5 aspect-[16/9] rounded-xl overflow-hidden border border-[#DCE4DC] bg-[#EEF2EE]">
                <ResilientImage
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt ?? selectedProject.title}
                  fallbackTitle={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#4B5E52]">
              {selectedProject.summary}
            </p>

            <div className="mt-6 pt-6 border-t border-[#DCE4DC]">
              <h4 className="text-sm font-semibold text-[#132018]">Alat &amp; Bahan yang Dibutuhkan</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#2B3D32]">
                {selectedProject.tools.map((tool) => (
                  <li key={tool} className="flex items-start gap-2.5">
                    <span className="text-[#165B3D] font-semibold" aria-hidden="true">
                      –
                    </span>
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-6 border-t border-[#DCE4DC]">
              <h4 className="text-sm font-semibold text-[#132018]">Langkah Pengerjaan</h4>
              <ol className="mt-3 space-y-3 text-sm text-[#2B3D32]">
                {selectedProject.steps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="font-mono-tabular text-xs font-medium text-[#165B3D] pt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DCE4DC] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const prompt = selectedProject.aiPrompt;
                  setSelectedProject(null);
                  onAskAi(prompt);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#165B3D] hover:bg-[#0F462E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Minta Variasi Proyek ke AI</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-3 text-sm font-semibold text-[#4B5E52] hover:text-[#132018] rounded-lg hover:bg-[#EEF2EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
