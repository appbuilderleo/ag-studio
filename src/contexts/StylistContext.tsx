import { createContext, useContext, useState, ReactNode } from 'react';

export interface StylistMessage {
  role: 'user' | 'ai';
  text: string;
}

interface StylistContextType {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  messages: StylistMessage[];
  isLoading: boolean;
  sendMessage: (text: string) => Promise<void>;
  clearHistory: () => void;
}

const StylistContext = createContext<StylistContextType | undefined>(undefined);

export function StylistProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<StylistMessage[]>([
    {
      role: 'ai',
      text: 'Olá! Sou o seu Personal Stylist da AG Studio. O que procura hoje? Posso ajudá-lo(a) a encontrar a peça perfeita.'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Add user message to UI immediately
    const userMsg: StylistMessage = { role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/stylist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: text,
          history: messages // send previous history so AI has context
        })
      });

      if (!response.ok) {
        throw new Error('Falha ao comunicar com o Stylist.');
      }

      const data = await response.json();
      
      const aiMsg: StylistMessage = { role: 'ai', text: data.reply || 'Desculpe, não consegui processar o pedido.' };
      setMessages((prev) => [...prev, aiMsg]);

    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev, 
        { role: 'ai', text: 'Desculpe, ocorreu um erro de conexão. Por favor, tente novamente.' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = () => {
    setMessages([
      {
        role: 'ai',
        text: 'Histórico limpo. Como posso ajudar agora?'
      }
    ]);
  };

  return (
    <StylistContext.Provider value={{
      isOpen,
      setIsOpen,
      messages,
      isLoading,
      sendMessage,
      clearHistory
    }}>
      {children}
    </StylistContext.Provider>
  );
}

export function useStylist() {
  const context = useContext(StylistContext);
  if (context === undefined) {
    throw new Error('useStylist must be used within a StylistProvider');
  }
  return context;
}
