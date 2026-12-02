import { useState } from 'react';
import { MessageSquareText } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EducationSection } from './components/EducationSection';
import { SustainabilitySection } from './components/SustainabilitySection';
import { UpcyclingSection } from './components/UpcyclingSection';
import { ProductsSection } from './components/ProductsSection';
import { AiConsultationSection } from './components/AiConsultationSection';
import { Footer } from './components/Footer';
import { ZeroWasteChatDrawer } from './components/ZeroWasteChatDrawer';

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  const handleOpenChat = () => {
    setChatOpen(true);
  };

  const handleAskAi = (prompt: string) => {
    setPendingPrompt(prompt);
    setChatOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF8] text-[#132018]">
      <Navbar onOpenChat={handleOpenChat} />

      <main className="flex-1">
        <HeroSection onOpenChat={handleOpenChat} />
        <EducationSection onAskAi={handleAskAi} />
        <SustainabilitySection />
        <UpcyclingSection onAskAi={handleAskAi} />
        <ProductsSection onAskAi={handleAskAi} />
        <AiConsultationSection onOpenChat={handleOpenChat} onAskAi={handleAskAi} />
      </main>

      <Footer onOpenChat={handleOpenChat} />

      {/* Compact Floating AI Consultation Trigger (hidden while drawer open) */}
      {!chatOpen && (
        <button
          type="button"
          onClick={handleOpenChat}
          aria-label="Buka konsultasi AI Zero Waste"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#165B3D] hover:bg-[#0F462E] rounded-full shadow-md transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165B3D]"
        >
          <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Tanya AI Zero Waste</span>
          <span className="sm:hidden">AI</span>
        </button>
      )}

      <ZeroWasteChatDrawer
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        pendingPrompt={pendingPrompt}
        onConsumePendingPrompt={() => setPendingPrompt(null)}
      />
    </div>
  );
}
