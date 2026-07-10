import { X, Sparkles, Send, Trash2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useStylist } from '../contexts';

export default function StylistDrawer() {
  const { isOpen, setIsOpen, messages, isLoading, sendMessage, clearHistory } = useStylist();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const onClose = () => setIsOpen(false);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    sendMessage(inputValue);
    setInputValue('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Overlay Backdrop */}
      <div 
        className="absolute inset-0 bg-[#121212]/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-[400px] bg-[#FBFBFA] border-l border-[#E3E2E2] flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-[#E3E2E2] bg-white">
            <div className="flex items-center gap-3">
              <div className="bg-gold/10 p-2 rounded-full">
                <Sparkles className="w-5 h-5 text-gold" />
              </div>
              <h2 className="font-serif text-xl text-primary">Personal Stylist</h2>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={clearHistory}
                className="p-2 text-neutral-meta hover:text-error transition-colors outline-none"
                title="Limpar conversa"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button 
                onClick={onClose}
                className="p-2 text-neutral-meta hover:text-primary transition-colors outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#F5F3F3]/50">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div 
                  className={`max-w-[85%] px-4 py-3 text-[13px] font-sans leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-primary text-[#FBFBFA] rounded-l-xl rounded-tr-xl'
                      : 'bg-white text-[#444748] border border-[#E3E2E2] rounded-r-xl rounded-tl-xl'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-neutral-meta mt-1 px-1">
                  {msg.role === 'user' ? 'Você' : 'AG Studio Stylist'}
                </span>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="max-w-[85%] px-4 py-4 bg-white border border-[#E3E2E2] rounded-r-xl rounded-tl-xl flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-gold/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-gold/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-gold/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-[#E3E2E2] bg-white">
            <form onSubmit={handleSubmit} className="flex items-end gap-2">
              <div className="flex-1 bg-[#F5F3F3] border border-[#E3E2E2] focus-within:border-primary transition-colors rounded-lg overflow-hidden flex">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Peça uma sugestão..."
                  className="w-full bg-transparent px-4 py-3 text-[13px] font-sans outline-none resize-none min-h-[44px] max-h-[120px]"
                  rows={1}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e);
                    }
                  }}
                />
              </div>
              <button 
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="bg-primary text-white p-3.5 rounded-lg hover:bg-gold transition-colors disabled:opacity-50 disabled:hover:bg-primary flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <p className="text-[9px] text-center text-neutral-meta mt-3 font-sans">
              O Stylist IA pode cometer erros. Considere verificar informações importantes.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
