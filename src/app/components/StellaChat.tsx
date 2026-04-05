import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'stella';
  text: string;
}

export default function StellaChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'stella',
      text: "I am Stella. I assist Ian with triage and diagnostic routing. What symptoms is your business experiencing?",
    }
  ]);
  const [inputStr, setInputStr] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputStr.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: inputStr };
    setMessages(prev => [...prev, userMsg]);
    setInputStr('');
    
    // Simple response logic based on methodology
    setTimeout(() => {
      const lowerInput = userMsg.text.toLowerCase();
      let reply = '';

      if (lowerInput.includes('delegat') || lowerInput.includes('team') || lowerInput.includes('hire')) {
        reply = "That sounds like a classic Delegation Deficit. Founders often try to 'trust more' without installing the mechanical architecture needed for their team to operate autonomously. The Governance Playbook in The Library breaks this down.";
      } else if (lowerInput.includes('revenue') || lowerInput.includes('money') || lowerInput.includes('profit')) {
        reply = "Revenue misalignment often masks deeper operational fractures. High revenue but low cash retention is a symptom of process bloat. Have you checked the Revenue Alignment Diagnostic?";
      } else if (lowerInput.includes('overwhelm') || lowerInput.includes('time') || lowerInput.includes('busy')) {
        reply = "You are caught in the Founder's Trap. You are answering every question because you haven't documented the logic trees your team needs to decide without you.";
      } else if (lowerInput.includes('audit') || lowerInput.includes('talk to ian') || lowerInput.includes('meet ian')) {
        reply = "I can arrange a priority Logic Tree Installation audit with Ian. Shall I route you to the contact terminal?";
        setTimeout(() => {
          window.location.href = '/contact';
          setIsOpen(false);
        }, 3000);
      } else {
        reply = "I am mapping your symptoms against the Ubuntu OS matrices, but this requires Ian's direct strategic intervention. Would you like to request a formal audit?";
      }

      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), sender: 'stella', text: reply }]);
    }, 1200);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-bean text-parchment rounded-full flex items-center justify-center shadow-lg hover:bg-cognac transition-colors duration-300 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        aria-label="Open Stella Chat"
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 w-80 md:w-96 bg-parchment border border-bean shadow-2xl rounded-sm flex flex-col h-[500px] max-h-[80vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-bean bg-parchment-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-cognac flex items-center justify-center text-parchment font-display text-sm">S</div>
                <div>
                  <h3 className="font-display text-bean text-lg leading-none">Stella</h3>
                  <p className="font-system text-[0.55rem] uppercase text-bean-muted tracking-widest mt-1">COO · AI Subsystem</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-bean-muted hover:text-cognac transition-colors"
                aria-label="Close Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div 
                    className={`max-w-[85%] p-3 rounded-sm font-body text-sm leading-[1.6] ${
                      msg.sender === 'user' 
                        ? 'bg-bean text-parchment' 
                        : 'bg-parchment-3 text-bean border border-[var(--border)]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-bean bg-parchment-2 flex gap-2">
              <input 
                type="text" 
                value={inputStr}
                onChange={(e) => setInputStr(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Declare your symptom..."
                className="flex-1 bg-parchment border border-bean px-3 py-2 text-sm font-body focus:outline-none focus:border-cognac"
              />
              <button 
                onClick={handleSend}
                disabled={!inputStr.trim()}
                className="bg-cognac text-parchment px-3 py-2 flex items-center justify-center hover:bg-bean transition-colors disabled:opacity-50"
                aria-label="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
