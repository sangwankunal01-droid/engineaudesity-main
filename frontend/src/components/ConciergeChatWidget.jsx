import React, { useEffect, useRef, useState } from 'react';
import { useAtelier } from '../context/AtelierContext';
import { velocitySound } from '../utils/soundEngine';

function buildConciergeReply(msg, carsCount) {
  const q = msg.toLowerCase();
  if (q.includes('fast') || q.includes('sprint') || q.includes('accel') || q.includes('0-100')) {
    return 'The quickest allocation in the atelier is the Lamborghini Revuelto V12 HPEV, rocketing from 0-100 km/h in 2.5s with 1,015 HP, followed closely by the McLaren 750S (2.8s) and Ferrari 296 GTB (2.9s).';
  }
  if (q.includes('ferrari') && q.includes('porsche')) {
    return 'Comparing titan engineering: The Ferrari 296 GTB Assetto Fiorano combines a 120° V6 Twin-Turbo + E-Motor (830 HP, 0-100 in 2.9s, ₹ 5.40 Cr). In contrast, the Porsche 911 GT3 RS Weissach is a naturally aspirated 4.0L flat-six (525 HP, 0-100 in 3.2s, ₹ 4.85 Cr) equipped with active DRS aero generating 860 kg of downforce.';
  }
  if (q.includes('book') || q.includes('drive') || q.includes('test')) {
    return 'You can schedule a private white-glove test drive session at our Mumbai BKC, Delhi Aerocity, Bengaluru Lavelle, or Dubai DIFC suites. Each session includes complimentary Mercedes-Maybach chauffeur dispatch to your residence or private aviation hangar.';
  }
  if (q.includes('finance') || q.includes('emi') || q.includes('tax') || q.includes('rate')) {
    return 'Atelier capital facilities are structured through our sovereign finance consortium at a privileged 8.50%–8.75% prime interest rate with flexible 24 to 60 month tenures.';
  }
  if (q.includes('trade') || q.includes('sell') || q.includes('exchange')) {
    return 'Our Chief Atelier Valuer provides discreet, transparent appraisals for existing hypercars against any new allocation in our fleet. Use the Trade-In Intake protocol in the top ribbon to submit your provenance documentation.';
  }
  return `Our atelier holds ${carsCount} verified allocations spanning Ferrari, Porsche, Lamborghini, McLaren, Aston Martin, Rolls-Royce, Maserati, and Bentley. How may I assist your portfolio today?`;
}

export default function ConciergeChatWidget() {
  const { cars, conciergeChatOpen, setConciergeChatOpen } = useAtelier();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      title: 'Welcome to Velocity Motors Atelier.',
      text: 'I am your private AI concierge. Ask me regarding circuit telemetry, zero-to-hundred sprint benchmarks, private test drives at our Mumbai BKC / Lavelle Road suites, or bespoke financing terms.',
    },
  ]);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, conciergeChatOpen]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { sender: 'client', text: trimmed }]);

    setTimeout(() => {
      const reply = buildConciergeReply(trimmed, cars.length);
      setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
    }, 280);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
    setInput('');
  };

  return (
    <>
      <div className="fixed bottom-6 left-6 z-40">
        <button
          type="button"
          onClick={() => {
            velocitySound.playClick();
            setConciergeChatOpen((prev) => !prev);
          }}
          title="Open AI Atelier Concierge"
          className="p-3 sm:px-4 sm:py-3 rounded-full bg-surface-container-high border border-primary/40 text-primary shadow-2xl hover:scale-105 transition-all flex items-center gap-2 gold-glow"
        >
          <span className="material-symbols-outlined text-2xl">support_agent</span>
          <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider text-on-surface">
            Concierge AI
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </button>
      </div>

      {conciergeChatOpen && (
        <div className="fixed bottom-20 left-6 z-50 w-96 max-w-[calc(100vw-3rem)] bg-surface-container-lowest rounded-xl border border-primary/30 shadow-2xl flex flex-col overflow-hidden gold-glow-lg">
          <div className="p-space-md bg-surface-container-low border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-lg">support_agent</span>
              </div>
              <div>
                <span className="text-xs uppercase font-bold text-on-surface block leading-tight">
                  Velocity Concierge AI
                </span>
                <span className="text-[10px] text-emerald-400 font-mono">
                  Live Telemetry &amp; Atelier Advisor
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setConciergeChatOpen(false)}
              className="p-1 text-outline hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          </div>

          <div
            ref={scrollRef}
            className="p-space-md h-80 overflow-y-auto flex flex-col gap-2.5 text-xs"
          >
            {messages.map((m, idx) =>
              m.sender === 'client' ? (
                <div
                  key={idx}
                  className="p-space-sm rounded-DEFAULT bg-primary/10 text-on-surface border border-primary/20 self-end ml-8 text-right"
                >
                  <p className="font-bold text-primary text-[10px] mb-0.5">Sovereign Patron</p>
                  <p>{m.text}</p>
                </div>
              ) : (
                <div
                  key={idx}
                  className="p-space-sm rounded-DEFAULT bg-surface-container text-on-surface border border-white/5 mr-8 leading-relaxed"
                >
                  <p className="font-bold text-primary text-[10px] mb-0.5">
                    {m.title || 'Velocity Concierge AI'}
                  </p>
                  <p className="text-on-surface-variant">{m.text}</p>
                </div>
              )
            )}

            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => sendMessage('Which car has the fastest 0-100 sprint?')}
                className="text-[10px] px-2 py-1 bg-surface-container-high rounded text-on-surface hover:text-primary border border-white/5 transition-colors"
              >
                ⚡ Fastest sprint
              </button>
              <button
                type="button"
                onClick={() => sendMessage('Compare Ferrari 296 GTB vs Porsche GT3 RS')}
                className="text-[10px] px-2 py-1 bg-surface-container-high rounded text-on-surface hover:text-primary border border-white/5 transition-colors"
              >
                🏎️ Ferrari vs Porsche
              </button>
              <button
                type="button"
                onClick={() => sendMessage('How do I book a private VIP test drive?')}
                className="text-[10px] px-2 py-1 bg-surface-container-high rounded text-on-surface hover:text-primary border border-white/5 transition-colors"
              >
                📅 Book test drive
              </button>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-2 bg-surface-container-low border-t border-white/10 flex items-center gap-1.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your Atelier concierge..."
              className="flex-1 bg-surface-container text-xs px-3 py-2 rounded-DEFAULT text-on-surface placeholder:text-outline focus:outline-none focus:border-primary border border-white/5"
            />
            <button
              type="submit"
              className="p-2 rounded-DEFAULT bg-primary text-on-primary hover:bg-primary-fixed transition-colors"
            >
              <span className="material-symbols-outlined text-base block">send</span>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
