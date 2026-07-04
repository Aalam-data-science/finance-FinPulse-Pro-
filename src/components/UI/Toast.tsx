/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { CheckCircle, AlertTriangle, Info, X, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'warning' | 'info' | 'error';
  duration?: number;
}

interface ToastProps {
  toasts: ToastMessage[];
  onClose: (id: string) => void;
}

export default function Toast({ toasts, onClose }: ToastProps) {
  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onClose={onClose} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({ toast, onClose }: { toast: ToastMessage; onClose: (id: string) => void; key?: string }) {
  const { id, message, type, duration = 4000 } = toast;

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);
    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  const config = {
    success: {
      bg: 'bg-zinc-950/80 border-emerald-500/30 text-zinc-100',
      icon: <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />,
      accent: 'bg-emerald-500',
    },
    warning: {
      bg: 'bg-zinc-950/80 border-amber-500/30 text-zinc-100',
      icon: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
      accent: 'bg-amber-500',
    },
    info: {
      bg: 'bg-zinc-950/80 border-sky-500/30 text-zinc-100',
      icon: <Info className="w-5 h-5 text-sky-400 shrink-0" />,
      accent: 'bg-sky-500',
    },
    error: {
      bg: 'bg-zinc-950/80 border-rose-500/30 text-zinc-100',
      icon: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
      accent: 'bg-rose-500',
    },
  }[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
      className={`pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-xl border backdrop-blur-md shadow-2xl ${config.bg}`}
    >
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl overflow-hidden">
        <div className={`w-full h-full ${config.accent}`} />
      </div>
      <div className="flex items-center gap-3 pl-1">
        {config.icon}
        <p className="text-sm font-medium font-sans leading-relaxed">{message}</p>
      </div>
      <button
        onClick={() => onClose(id)}
        className="text-zinc-400 hover:text-zinc-200 transition-colors duration-150 p-1 rounded-md hover:bg-zinc-800/40"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
