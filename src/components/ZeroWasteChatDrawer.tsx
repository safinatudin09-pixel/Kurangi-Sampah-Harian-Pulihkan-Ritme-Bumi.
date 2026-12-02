import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { AlertCircle, RotateCcw, Send, X } from 'lucide-react';
import { AI_QUICK_PROMPTS } from '../data/campaignData';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface ZeroWasteChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pendingPrompt: string | null;
  onConsumePendingPrompt: () => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Halo! Saya Niskala, konsultan AI Zero Waste Lifestyle. Tanyakan cara mengurangi sampah harian, pengolahan kompos dapur, pengganti produk plastik, atau ide upcycling dari barang bekas yang ada di rumahmu.',
};

function renderInlineFormatting(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#132018]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedReply({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-2 text-sm leading-relaxed">
      {lines.map((rawLine, index) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={index} className="h-1" />;
        }

        if (/^-{3,}$/.test(line) || /^\*{3,}$/.test(line)) {
          return <hr key={index} className="my-2 border-[#DCE4DC]" />;
        }

        const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
        if (headingMatch) {
          return (
            <p key={index} className="font-semibold text-[#132018] pt-1">
              {renderInlineFormatting(headingMatch[1])}
            </p>
          );
        }

        if (line.startsWith('- ') || line.startsWith('* ')) {
          return (
            <div key={index} className="flex items-start gap-2">
              <span className="text-[#165B3D] font-semibold shrink-0" aria-hidden="true">
                –
              </span>
              <span>{renderInlineFormatting(line.slice(2))}</span>
            </div>
          );
        }

        const numberedMatch = line.match(/^(\d+\.)\s+(.*)$/);
        if (numberedMatch) {
          return (
            <div key={index} className="flex items-start gap-2">
              <span className="font-mono-tabular text-xs font-medium text-[#165B3D] pt-0.5 shrink-0">
                {numberedMatch[1]}
              </span>
              <span>{renderInlineFormatting(numberedMatch[2])}</span>
            </div>
          );
        }

        return <p key={index}>{renderInlineFormatting(line)}</p>;
      })}
    </div>
  );
}

function createSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `bn-${crypto.randomUUID()}`;
  }
  return `bn-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ZeroWasteChatDrawer({
  isOpen,
  onClose,
  pendingPrompt,
  onConsumePendingPrompt,
}: ZeroWasteChatDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const isSendingRef = useRef(false);

  const sendMessage = async (textToSend: string, currentHistory: ChatMessage[]) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSendingRef.current) return;

    isSendingRef.current = true;
    setErrorMessage(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...currentHistory, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((msg) => msg.id !== 'welcome')
        .map((msg) => ({ role: msg.role, text: msg.text }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          message: trimmed,
          messages: apiMessages,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        setErrorMessage(
          data.error || 'Tidak dapat memproses pertanyaan saat ini. Silakan coba lagi.'
        );
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `model-${Date.now()}`,
            role: 'model',
            text: data.reply!,
          },
        ]);
      }
    } catch {
      setErrorMessage('Koneksi ke server konsultasi AI terputus. Periksa jaringan dan coba lagi.');
    } finally {
      setIsLoading(false);
      isSendingRef.current = false;
    }
  };

  useEffect(() => {
    if (isOpen && pendingPrompt) {
      const prompt = pendingPrompt;
      onConsumePendingPrompt();
      void sendMessage(prompt, messages);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, pendingPrompt]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, errorMessage]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input, messages);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input, messages);
    }
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setSessionId(createSessionId());
    setErrorMessage(null);
    setInput('');
  };

  const hasUserMessages = messages.some((m) => m.role === 'user');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#10221A]/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-[#F8FAF8] border-l border-[#DCE4DC] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#DCE4DC] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2
              id="chat-drawer-title"
              className="font-display text-lg font-semibold text-[#132018]"
            >
              Konsultasi AI Zero Waste
            </h2>
            <p className="text-xs text-[#4B5E52]">
              Niskala <span aria-hidden="true">·</span> Panduan minim sampah &amp; upcycling
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasUserMessages && (
              <button
                type="button"
                onClick={handleReset}
                aria-label="Mulai percakapan baru"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4B5E52] hover:text-[#132018] hover:bg-[#EEF2EE] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela konsultasi AI"
              className="w-10 h-10 rounded-lg border border-[#DCE4DC] flex items-center justify-center text-[#4B5E52] hover:text-[#132018] hover:bg-[#EEF2EE] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Message List */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <span className="text-[11px] font-medium text-[#4B5E52] mb-1 px-1">
                  {isUser ? 'Kamu' : 'Niskala AI'}
                </span>
                <div
                  className={`max-w-[90%] rounded-2xl px-4 py-3.5 ${
                    isUser
                      ? 'bg-[#165B3D] text-white text-sm leading-relaxed'
                      : 'bg-white border border-[#DCE4DC] text-[#2B3D32]'
                  }`}
                >
                  {isUser ? msg.text : <FormattedReply text={msg.text} />}
                </div>
              </div>
            );
          })}

          {!hasUserMessages && !isLoading && (
            <div className="pt-2">
              <p className="text-xs font-medium text-[#4B5E52] mb-2.5">
                Contoh pertanyaan cepat:
              </p>
              <div className="space-y-2">
                {AI_QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => void sendMessage(item.question, messages)}
                    className="w-full text-left px-4 py-3 rounded-xl border border-[#DCE4DC] bg-white hover:border-[#165B3D] hover:bg-[#F2F7F4] transition-colors text-xs sm:text-sm text-[#132018] cursor-pointer"
                  >
                    {item.question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isLoading && (
            <div className="flex flex-col items-start">
              <span className="text-[11px] font-medium text-[#4B5E52] mb-1 px-1">
                Niskala AI
              </span>
              <div className="rounded-2xl px-4 py-3.5 bg-white border border-[#DCE4DC] text-sm text-[#4B5E52]">
                Menyusun saran praktis untukmu...
              </div>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B] flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-2">
                <p>{errorMessage}</p>
              </div>
            </div>
          )}
        </div>

        {/* Input Composer */}
        <form
          onSubmit={handleSubmit}
          className="p-4 sm:p-5 bg-white border-t border-[#DCE4DC] shrink-0"
        >
          <div className="flex items-end gap-2.5">
            <label htmlFor="chat-input" className="sr-only">
              Tulis pertanyaan seputar gaya hidup minim sampah
            </label>
            <textarea
              ref={inputRef}
              id="chat-input"
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              placeholder="Tanyakan soal kompos, barang bekas, atau tips minim sampah..."
              className="flex-1 resize-none rounded-xl border border-[#DCE4DC] bg-[#F8FAF8] px-3.5 py-2.5 text-sm text-[#132018] placeholder:text-[#6B7D72] focus:bg-white focus:border-[#165B3D] focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || input.trim().length === 0}
              aria-label="Kirim pertanyaan"
              className="h-11 px-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#165B3D] hover:bg-[#0F462E] disabled:opacity-45 text-white text-sm font-semibold transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Kirim</span>
            </button>
          </div>
          <p className="mt-2 text-[11px] text-[#6B7D72]">
            Tekan Enter untuk mengirim, Shift + Enter untuk baris baru.
          </p>
        </form>
      </div>
    </div>
  );
}
