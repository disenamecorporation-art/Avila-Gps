import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert } from 'lucide-react';
import { LOGO_SRC } from '../data/constants';

interface NoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NoticeModal: React.FC<NoticeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A1F4D]/75 backdrop-blur-md"
          />

          {/* Popup Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }}
            className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-white/80 overflow-hidden my-auto"
          >
            {/* Top Header */}
            <div className="bg-gradient-to-r from-[#033CA0] via-[#0A2A6B] to-[#0A1F4D] px-6 py-5 text-white flex items-center justify-between gap-4 relative">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5 text-[#6CC24A]" />
                </div>
                <div>
                  <h2 id="notice-modal-title" className="text-lg sm:text-xl font-medium tracking-tight">
                    Aviso Importante
                  </h2>
                  <p className="text-xs font-normal text-sky-100/90">
                    Comunicado Oficial · 20/12/2026
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                aria-label="Cerrar aviso"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex justify-center">
                <img
                  src={LOGO_SRC}
                  alt="Ávila GPS"
                  className="h-11 w-auto object-contain"
                />
              </div>

              <p className="text-sm sm:text-base font-normal text-slate-700 leading-relaxed text-center">
                El día de hoy 20/12/2026 fuimos victimas de una vulnerabilidad informatica, por lo que cualquier mensaje que se pudo ver en gpsavila.com el día de hoy fue diseñado por piratas informaticos.
              </p>

              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-green-gradient px-8 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide text-white shadow-lg cursor-pointer hover:scale-105 transition-transform"
                >
                  Entendido
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
