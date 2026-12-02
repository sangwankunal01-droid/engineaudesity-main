import React from 'react';
import { useAtelier } from '../context/AtelierContext';

export default function Toast() {
  const { toast } = useAtelier();

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 px-space-lg py-space-sm rounded-DEFAULT bg-surface-container-highest text-on-surface text-xs font-semibold flex items-center gap-space-sm shadow-2xl border border-primary/30 gold-glow ${
        toast.visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
      }`}
    >
      <span className="material-symbols-outlined text-primary text-lg">{toast.icon}</span>
      <span>{toast.message}</span>
    </div>
  );
}
