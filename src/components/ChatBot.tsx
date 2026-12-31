import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { certifications, otherCertifications, personalInfo, projects } from '../data';

/** Affiche le gras, les puces et les liens des réponses. */
function rich(text: string) {
  const clean = text.replace(/^#{1,6}\s+/gm, '').replace(/^(\s*)[*-]\s+/gm, '$1• ');
  return clean.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:[^)\s]+\)|https?:\/\/[^\s)*]+[^\s)*.,;:!?])/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((.+)\)$/);
    const url = link?.[2] ?? (/^https?:/.test(part) ? part : null);
    if (url) return <a key={i} href={url} target="_blank" rel="noreferrer" className="link break-words">{link?.[1] ?? part}</a>;
    return part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part;
  });
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `Bonjour ! Je suis l'assistant IA de Yao Dominique. Je peux vous parler de ses ${projects.length} projets, de ses ${certifications.length + otherCertifications.length} certifications et de son parcours. Que voulez-vous savoir ?`,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    "Quels agents IA a-t-il créés ?",
    "Combien de certifications a-t-il ?",
    "Où télécharger son CV ?",
    "Comment le contacter directement ?"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({
            role: m.role,
            text: m.text
          }))
        })
      });

      const data = await response.json();
      
      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.text || "Désolé, je n'ai pas pu répondre à votre question. Veuillez réessayer.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'model',
          text: `Je n'arrive pas à joindre le serveur. Réessayez dans un instant, ou écrivez à ${personalInfo.email}.`,
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-chat-assistant" className="fixed bottom-5 right-5 z-40 font-sans">
      {/* Closed Button Trigger */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            id="chat-toggle-btn"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="btn btn-primary shadow-lg shadow-black/25 max-md:size-14 max-md:rounded-full max-md:px-0"
          >
            <MessageCircle size={20} />
            <span className="max-md:sr-only">Discuter avec mon IA</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chat-panel"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 150 }}
            className="w-[min(400px,calc(100vw-3rem))] h-[min(560px,calc(100dvh-7rem))] rounded-xl border border-line bg-surface shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Panel Header */}
            <div className="px-5 py-3 bg-royal text-white flex items-center justify-between">
              <h2 className="flex items-center gap-3 text-lg font-semibold"><img src="/images/logo.webp" alt="" width={36} height={36} className="size-9 rounded-full" />Assistant de Dominique</h2>
              <button
                id="close-chat-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Fermer la discussion"
                className="grid size-11 place-items-center rounded-md text-ice hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Message Body Container */}
            <div
              id="chat-messages"
              ref={scrollRef}
              className="flex-grow p-4 overflow-y-auto space-y-3 bg-canvas"
              aria-live="polite"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`px-3.5 py-2.5 rounded-xl max-w-[85%] text-[.9375rem] leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-royal text-white'
                        : 'bg-surface border border-line'
                    }`}
                  >
                    {msg.role === 'model' ? rich(msg.text) : msg.text}
                  </div>
                </div>
              ))}

              {/* Loader indicator while fetching */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="px-3.5 py-2.5 rounded-xl bg-surface border border-line text-muted flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin" />
                    <span className="text-sm">Réponse en cours…</span>
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Suggested Questions (Sticky Above input box) */}
            <div className="px-3 py-2.5 border-t border-line flex flex-wrap gap-1.5">
              {suggestedQuestions.map((q, i) => (
                <button
                  id={`suggested-question-${i}`}
                  key={i}
                  disabled={isLoading}
                  onClick={() => handleSendMessage(q)}
                  className="px-2.5 py-1.5 rounded-md bg-sunken text-[.8125rem] font-medium text-left hover:text-link disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Submission Footer Form */}
            <form
              id="ai-chat-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 border-t border-line flex items-center gap-2"
            >
              <input
                id="chat-input-text"
                type="text"
                disabled={isLoading}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Votre question"
                aria-label="Votre question"
                className="field min-w-0 flex-1"
              />
              <button
                id="submit-chat-btn"
                type="submit"
                disabled={!inputText.trim() || isLoading}
                aria-label="Envoyer"
                className="btn btn-primary w-11 shrink-0 px-0"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
