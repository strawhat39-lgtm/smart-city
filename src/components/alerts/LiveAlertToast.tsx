import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, X } from 'lucide-react';
import { Alert } from '@/src/types';

export function LiveAlertToast({ latestAlert }: { latestAlert: Alert | null }) {
  const [visibleAlert, setVisibleAlert] = useState<Alert | null>(null);

  useEffect(() => {
    if (latestAlert && !latestAlert.read) {
      setVisibleAlert(latestAlert);
      const timer = setTimeout(() => setVisibleAlert(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [latestAlert]);

  return (
    <div className="fixed top-20 right-6 z-[9999] pointer-events-none">
      <AnimatePresence>
        {visibleAlert && (
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className="pointer-events-auto bg-black/80 backdrop-blur-xl border-l-4 border-red-500 p-4 rounded-lg shadow-[0_0_30px_rgba(239,68,68,0.3)] flex items-start gap-3 w-80"
          >
            <div className="bg-red-500/20 p-2 rounded-full shrink-0">
              <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
            </div>
            <div className="flex-1">
              <h4 className="text-red-400 font-bold text-sm uppercase tracking-wider">Critical Trigger</h4>
              <p className="text-white text-sm mt-1 leading-snug">{visibleAlert.message}</p>
              <span className="text-xs text-white/40 mt-2 block">Just now</span>
            </div>
            <button onClick={() => setVisibleAlert(null)} className="text-white/50 hover:text-white shrink-0">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
