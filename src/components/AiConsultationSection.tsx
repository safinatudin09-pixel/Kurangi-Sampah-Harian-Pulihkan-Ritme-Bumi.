import { ArrowUpRight, MessageSquareText } from 'lucide-react';
import { AI_QUICK_PROMPTS } from '../data/campaignData';

interface AiConsultationSectionProps {
  onOpenChat: () => void;
  onAskAi: (prompt: string) => void;
}

export function AiConsultationSection({
  onOpenChat,
  onAskAi,
}: AiConsultationSectionProps) {
  return (
    <section
      id="konsultasi-ai"
      className="py-20 sm:py-28 bg-[#F8FAF8] border-t border-[#DCE4DC]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="rounded-2xl border border-[#DCE4DC] bg-white p-7 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#165B3D] mb-3">
                Asisten AI <span aria-hidden="true">·</span> Konsultasi Zero Waste Lifestyle
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#132018] text-balance">
                Punya Barang Bekas atau Tantangan Sampah Spesifik di Rumah?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5E52]">
                Konsultasikan langsung dengan Niskala, asisten AI Zero Waste kami. Dapatkan saran
                pengolahan sampah dapur, ide upcycling sesuai bahan yang ada di rumah, hingga
                rencana transisi minim sampah yang realistis.
              </p>

              <button
                type="button"
                onClick={onOpenChat}
                className="mt-8 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#165B3D] hover:bg-[#0F462E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Buka Chatbot Konsultasi AI</span>
              </button>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#4B5E52] mb-4">
                Atau mulai langsung dari topik yang paling sering ditanyakan:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {AI_QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => onAskAi(item.question)}
                    className="group text-left p-5 rounded-xl border border-[#DCE4DC] bg-[#F8FAF8] hover:border-[#165B3D] hover:bg-[#F2F7F4] transition-colors duration-150 flex flex-col justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-semibold text-[#132018]">
                          {item.title}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#165B3D] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4B5E52]">
                        {item.question}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
