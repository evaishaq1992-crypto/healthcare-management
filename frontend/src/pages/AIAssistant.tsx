import { useState } from 'react';
import { Bot, Send, Loader2, Sparkles } from 'lucide-react';

const suggestions = [
  'What is diabetes?',
  'Explain blood pressure',
  'Why do I get headaches?',
  'Summarize: HbA1c 7.2%, fasting glucose 130',
  'How to book an appointment?'
];

type ChatMessage = {
  role: 'ai' | 'user';
  text: string;
  source?: string;
};

export default function AIAssistant() {
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [chat, setChat] = useState<ChatMessage[]>([{
    role: 'ai',
    text: 'Hello! Ask me about a medical symptom, condition, lab result, or procedure. I can explain general information, but I cannot diagnose or prescribe.\n\nFor personal symptoms or emergencies, consult a qualified healthcare professional.',
    source: 'Local Assistant'
  }]);

  const send = async (text?: string) => {
    const q = (text || msg).trim();
    if (!q || loading) return;
    setChat(c => [...c, { role: 'user', text: q }]);
    setMsg(''); setLoading(true);
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer demo' },
        body: JSON.stringify({ message: q }),
      });
      const data = await res.json();
      setChat(c => [...c, {
        role: 'ai',
        text: data.reply + (data.disclaimer ? '\n\n' + data.disclaimer : ''),
        source: data.source
      }]);
    } catch {
      setChat(c => [...c, { role: 'ai', text: '⚠️ Backend not reachable. Run: cd backend && npm run dev', source: 'Local' }]);
    }
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[85vh]">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-600 flex items-center justify-center shadow-lg">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-slate-800 text-lg">AI Healthcare Assistant</h2>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-blue-500" /> AI healthcare assistant · Informational only
            </p>
          </div>
        </div>
        <span className="text-xs bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full font-semibold flex items-center gap-1">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Online
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50">
        {chat.map((c, i) => (
          <div key={i} className={'flex ' + (c.role === 'user' ? 'justify-end' : 'justify-start')}>
            <div className={'max-w-2xl px-4 py-3 rounded-2xl text-sm whitespace-pre-line shadow-sm ' +
              (c.role === 'user' ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm')}>
              {c.text}
              {c.source && c.role === 'ai' && (
                <p className="text-[10px] text-slate-400 mt-2 border-t border-slate-100 pt-1.5">Source: {c.source}</p>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-bl-sm text-slate-500 flex items-center gap-2 text-sm shadow-sm">
              <Loader2 className="w-4 h-4 animate-spin text-blue-500" /> Assistant is thinking...
            </div>
          </div>
        )}
      </div>

      {chat.length <= 1 && (
        <div className="px-5 py-3 border-t border-slate-100 bg-white">
          <p className="text-xs text-slate-400 mb-2 font-semibold uppercase tracking-wider">Quick Questions</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s, i) => (
              <button key={i} onClick={() => send(s)}
                className="text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 px-3 py-1.5 rounded-full transition-all border border-slate-200 hover:border-blue-300">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 border-t border-slate-100 bg-white flex gap-2">
        <input value={msg} onChange={(e) => setMsg(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Ask about symptoms, reports, procedures..."
          className="flex-1 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <button onClick={() => send()} disabled={loading}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 text-white px-5 rounded-xl font-semibold transition-all shadow-lg shadow-blue-500/30">
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}