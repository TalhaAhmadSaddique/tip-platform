import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw } from 'lucide-react';
import Topbar from '../../layouts/Topbar';
import aiData from '../../data/aiResponses.json';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const SUGGESTED_QUERIES = [
  'Tell me about APT28',
  'What is Lazarus Group?',
  'How to check IOCs?',
  'What are current CVEs?',
  'Dark web alerts today',
  'Threat forecast this month',
  'Explain MITRE ATT&CK',
  'Latest ransomware activity',
];

function getResponse(query: string): string {
  const lower = query.toLowerCase();
  for (const item of aiData.responses) {
    if (item.keywords.some((k) => lower.includes(k))) {
      return item.answer;
    }
  }
  return aiData.defaultResponse;
}

function formatMarkdown(text: string) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/\n- /g, '<br/>• ')
    .replace(/\n(\d+)\. /g, '<br/>$1. ');
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'assistant',
      content: 'Hello, Analyst. I am your **TIP AI Assistant**, powered by threat intelligence data from MISP, OpenCTI, VirusTotal, and internal feeds.\n\nI can help you with:\n- Threat actor profiles and TTPs\n- IOC analysis and enrichment\n- CVE vulnerability intelligence\n- Dark web monitoring alerts\n- Threat forecasting and predictions\n\nWhat would you like to know?',
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: messages.length,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(text);
      const botMsg: Message = {
        id: messages.length + 1,
        role: 'assistant',
        content: response,
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="AI Assistant" subtitle="Threat intelligence queries powered by GPT-4o + TI feeds" />

      <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 64px)' }}>
        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'assistant' ? 'bg-cyan-500/20 border border-cyan-500/30' : 'bg-[#1e2a40] border border-[#2a3a55]'
                }`}>
                  {msg.role === 'assistant' ? (
                    <Bot className="w-4 h-4 text-cyan-400" />
                  ) : (
                    <User className="w-4 h-4 text-slate-400" />
                  )}
                </div>

                {/* Bubble */}
                <div className={`max-w-2xl ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'assistant'
                      ? 'bg-[#0d1426] border border-[#1e2a40] text-slate-300 rounded-tl-sm'
                      : 'bg-cyan-500/20 border border-cyan-500/30 text-cyan-100 rounded-tr-sm'
                  }`}
                    dangerouslySetInnerHTML={{ __html: formatMarkdown(msg.content) }}
                  />
                  <span className="text-slate-600 text-[10px] px-1">{msg.timestamp}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-cyan-500/20 border border-cyan-500/30 shrink-0">
                  <Bot className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-[#0d1426] border border-[#1e2a40]">
                  <div className="flex gap-1 items-center h-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-[#1e2a40] p-4 bg-[#0a0e1a]">
            <div className="flex gap-3">
              <textarea
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about threat actors, IOCs, CVEs, dark web alerts..."
                className="input-dark flex-1 resize-none leading-6 py-2.5 max-h-32"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping}
                className="btn-primary px-4 self-end disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-slate-600 text-xs mt-2 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Connected to: MISP · OpenCTI · VirusTotal · NVD · Internal TI Feeds
            </p>
          </div>
        </div>

        {/* Sidebar: Suggestions */}
        <div className="w-64 border-l border-[#1e2a40] bg-[#0a0e1a] p-4 flex flex-col gap-4 overflow-y-auto hidden lg:flex">
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Suggested Queries
            </p>
            <div className="space-y-1.5">
              {SUGGESTED_QUERIES.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-[#1e2a40] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto">
            <button
              onClick={() => setMessages([{
                id: 0, role: 'assistant',
                content: 'Chat cleared. How can I help you with threat intelligence today?',
                timestamp: new Date().toLocaleTimeString(),
              }])}
              className="w-full flex items-center justify-center gap-2 btn-ghost text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Clear Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
