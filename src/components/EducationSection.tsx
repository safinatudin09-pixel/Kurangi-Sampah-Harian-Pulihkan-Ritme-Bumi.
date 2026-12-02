import { useMemo, useState } from 'react';
import { Check, MessageSquareText, RotateCcw } from 'lucide-react';
import { DAILY_HABIT_SWAPS, FIVE_R_STEPS } from '../data/campaignData';

interface EducationSectionProps {
  onAskAi: (prompt: string) => void;
}

export function EducationSection({ onAskAi }: EducationSectionProps) {
  const [activeStepId, setActiveStepId] = useState(FIVE_R_STEPS[0].id);
  const [selectedHabits, setSelectedHabits] = useState<string[]>([
    'tumbler',
    'totebag',
    'compost',
  ]);

  const activeStep = useMemo(
    () => FIVE_R_STEPS.find((step) => step.id === activeStepId) ?? FIVE_R_STEPS[0],
    [activeStepId]
  );

  const toggleHabit = (id: string) => {
    setSelectedHabits((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totals = useMemo(() => {
    return DAILY_HABIT_SWAPS.reduce(
      (acc, swap) => {
        if (!selectedHabits.includes(swap.id)) return acc;
        return {
          wasteKg: acc.wasteKg + swap.wasteSavedKgPerMonth,
          plastics: acc.plastics + swap.plasticItemsAvoidedPerMonth,
          co2Kg: acc.co2Kg + swap.co2SavedKgPerMonth,
          rupiah: acc.rupiah + swap.rupiahSavedPerMonth,
        };
      },
      { wasteKg: 0, plastics: 0, co2Kg: 0, rupiah: 0 }
    );
  }, [selectedHabits]);

  const handleAskPersonalizedPlan = () => {
    const chosenLabels = DAILY_HABIT_SWAPS.filter((item) =>
      selectedHabits.includes(item.id)
    ).map((item) => item.label);

    const prompt =
      chosenLabels.length > 0
        ? `Saya ingin rutin menerapkan kebiasaan berikut: ${chosenLabels.join(', ')}. Berikan tips praktis agar saya konsisten melakukannya selama 30 hari pertama.`
        : 'Saya baru mau memulai hidup minim sampah dari nol. Apa 3 kebiasaan paling ringan yang sebaiknya saya mulai minggu ini?';

    onAskAi(prompt);
  };

  return (
    <section id="edukasi" className="py-20 sm:py-28 border-t border-[#DCE4DC] bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#165B3D] mb-3">
            Edukasi Praktis <span aria-hidden="true">·</span> Prinsip 5R Harian
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#132018] text-balance">
            Cara Mengurangi Sampah Harian Tanpa Mengubah Hidup Secara Drastis
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5E52]">
            Gunakan urutan 5R sebagai panduan keputusan setiap hari—mulai dari menolak barang yang
            tidak diperlukan hingga mengembalikan sisa organik ke tanah.
          </p>
        </div>

        {/* Asymmetric 2-Column Layout: 5R Playbook + Interactive Daily Habit Calculator */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (7 cols): Interactive 5R Segmented Guide */}
          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Tahapan prinsip 5R"
              className="flex flex-wrap gap-1.5 p-1.5 bg-[#EEF2EE] rounded-xl"
            >
              {FIVE_R_STEPS.map((step) => {
                const isActive = step.id === activeStep.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStepId(step.id)}
                    className={`flex-1 min-w-[92px] px-3 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#132018] shadow-xs'
                        : 'text-[#4B5E52] hover:text-[#132018]'
                    }`}
                  >
                    <span className="font-mono-tabular text-xs mr-1.5 opacity-70">
                      {step.number}
                    </span>
                    {step.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 p-6 sm:p-8 rounded-2xl border border-[#DCE4DC] bg-[#F8FAF8]">
              <h3 className="font-display text-2xl font-semibold text-[#132018]">
                {activeStep.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#4B5E52]">
                {activeStep.summary}
              </p>

              <div className="mt-7 pt-6 border-t border-[#DCE4DC]">
                <p className="text-sm font-semibold text-[#132018] mb-4">
                  Langkah yang bisa diterapkan hari ini:
                </p>
                <ol className="space-y-3.5">
                  {activeStep.dailyActions.map((action, index) => (
                    <li key={action} className="flex items-start gap-3.5 text-sm sm:text-base text-[#2B3D32]">
                      <span className="font-mono-tabular text-xs font-medium text-[#165B3D] pt-1 shrink-0">
                        0{index + 1}.
                      </span>
                      <span className="leading-relaxed">{action}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-7 pt-6 border-t border-[#DCE4DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#4B5E52]">
                  <span className="font-semibold text-[#132018]">Dampak nyata:</span>{' '}
                  {activeStep.impactNote}
                </p>
                <button
                  type="button"
                  onClick={() => onAskAi(activeStep.aiPrompt)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#165B3D] bg-[#E6F0EB] hover:bg-[#D5E6DD] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Tanya AI soal {activeStep.label}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Interactive Daily Habit Estimator */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl border border-[#DCE4DC] bg-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#132018]">
                  Simulasi Kebiasaan Harian
                </h3>
                <p className="mt-1 text-sm text-[#4B5E52]">
                  Pilih aksi yang ingin kamu mulai untuk melihat estimasi dampak per bulan.
                </p>
              </div>
              {selectedHabits.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedHabits([])}
                  aria-label="Reset pilihan kebiasaan"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5E52] hover:text-[#132018] py-1.5 px-2 rounded-md hover:bg-[#EEF2EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="mt-5 space-y-2.5">
              {DAILY_HABIT_SWAPS.map((swap) => {
                const checked = selectedHabits.includes(swap.id);
                return (
                  <button
                    key={swap.id}
                    type="button"
                    onClick={() => toggleHabit(swap.id)}
                    aria-pressed={checked}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors duration-150 flex items-start gap-3 cursor-pointer ${
                      checked
                        ? 'border-[#165B3D] bg-[#F2F7F4]'
                        : 'border-[#DCE4DC] bg-white hover:bg-[#F8FAF8]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#165B3D] border-[#165B3D] text-white'
                          : 'border-[#B8C7BC] bg-white'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-[#132018]">
                        {swap.label}
                      </span>
                      <span className="block mt-0.5 text-xs text-[#4B5E52] leading-relaxed">
                        {swap.detail}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-[#DCE4DC]">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#4B5E52]">Sampah berkurang</p>
                  <p className="font-mono-tabular text-xl font-semibold text-[#165B3D] mt-0.5">
                    {totals.wasteKg.toFixed(1).replace('.', ',')} kg/bln
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#4B5E52]">Plastik dihindari</p>
                  <p className="font-mono-tabular text-xl font-semibold text-[#132018] mt-0.5">
                    {totals.plastics} item/bln
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#4B5E52]">Emisi CO₂e ditekan</p>
                  <p className="font-mono-tabular text-lg font-medium text-[#132018] mt-0.5">
                    {totals.co2Kg.toFixed(1).replace('.', ',')} kg/bln
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#4B5E52]">Estimasi hemat</p>
                  <p className="font-mono-tabular text-lg font-medium text-[#132018] mt-0.5">
                    Rp {totals.rupiah.toLocaleString('id-ID')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAskPersonalizedPlan}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#165B3D] hover:bg-[#0F462E] rounded-lg transition-colors duration-150 cursor-pointer"
              >
                <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Susun Rencana 30 Hari Bersama AI</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
