import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Terminal, Loader2, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Bonjour ! Je suis l'assistant IA de Yao Dominique. Je connais tout de ses compétences, de ses projets et de son parcours. Posez-moi vos questions !",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    "Quelles sont ses compétences n8n / IA ?",
    "Son expérience chez KYA-Energy-Group ?",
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
          text: "Mince ! Je rencontre une petite difficulté à me connecter au serveur. Vous pouvez utiliser le formulaire de contact ou m'écrire par email directement.",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-chat-assistant" className="fixed bottom-6 right-6 z-40 font-sans">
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
            className="flex items-center space-x-2.5 px-4.5 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/20 cursor-pointer"
          >
            <Sparkles size={18} className="animate-pulse" />
            <span className="text-sm font-semibold tracking-tight">Discuter avec mon IA</span>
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
            className="w-[340px] sm:w-[380px] h-[500px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Panel Header */}
            <div className="px-5 py-4 bg-zinc-900 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                  <Terminal size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-tight">Dominique Assistant</h4>
                  <div className="flex items-center space-x-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-mono text-zinc-400">Agent IA en ligne</span>
                  </div>
                </div>
              </div>
              <button
                id="close-chat-btn"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Message Body Container */}
            <div
              id="chat-messages"
              ref={scrollRef}
              className="flex-grow p-4 overflow-y-auto space-y-3.5 bg-zinc-50 dark:bg-zinc-900/10"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed whitespace-pre-line shadow-sm ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Loader indicator while fetching */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 text-zinc-500 rounded-bl-none flex items-center space-x-2">
                    <Loader2 size={12} className="animate-spin text-blue-600" />
                    <span className="text-[10px] font-mono">L'IA réfléchit...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Suggested Questions (Sticky Above input box) */}
            <div className="px-3.5 py-2.5 border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex flex-wrap gap-1.5">
              {suggestedQuestions.map((q, i) => (
                <button
                  id={`suggested-question-${i}`}
                  key={i}
                  disabled={isLoading}
                  onClick={() => handleSendMessage(q)}
                  className="px-2.5 py-1 rounded-md bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-850 text-[10px] font-medium text-zinc-600 dark:text-zinc-300 transition-all text-left truncate max-w-full cursor-pointer disabled:opacity-50"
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
              className="p-3 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800 flex items-center space-x-2"
            >
              <input
                id="chat-input-text"
                type="text"
                disabled={isLoading}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Posez votre question sur Dominique..."
                className="flex-grow px-3 py-2 rounded-xl text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
              />
              <button
                id="submit-chat-btn"
                type="submit"
                disabled={!inputText.trim() || isLoading}
                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 dark:disabled:text-zinc-600 transition-colors cursor-pointer"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
