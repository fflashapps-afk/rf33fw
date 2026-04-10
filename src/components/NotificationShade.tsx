import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppNotification } from '../types';
import { X, Bell, Settings, Trash2 } from 'lucide-react';

interface NotificationShadeProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  onClear: () => void;
  onRemove: (id: string) => void;
}

export const NotificationShade: React.FC<NotificationShadeProps> = ({ 
  isOpen, 
  onClose, 
  notifications,
  onClear,
  onRemove
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 z-[60]"
          />
          
          {/* Shade */}
          <motion.div 
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 inset-x-0 h-[80vh] glass-dark z-[70] rounded-b-[3rem] flex flex-col pt-12"
          >
            <div className="px-8 flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Bell size={20} className="text-white/60" />
                <h3 className="text-xl font-bold">Notifications</h3>
                {notifications.length > 0 && (
                  <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {notifications.length}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={onClear}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/60"
                >
                  <Trash2 size={20} />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/60">
                  <Settings size={20} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-12 space-y-3">
              {notifications.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-white/30 space-y-4">
                  <Bell size={48} strokeWidth={1} />
                  <p className="font-medium">No new notifications</p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {notifications.map((notif) => (
                    <motion.div
                      key={notif.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, x: 100 }}
                      className="bg-white/10 p-4 rounded-3xl border border-white/5 flex gap-4 items-start group relative"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl">
                        {notif.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-white/40 uppercase tracking-wider">
                            {notif.app}
                          </span>
                          <span className="text-[10px] text-white/30">{notif.time}</span>
                        </div>
                        <h4 className="font-bold text-sm truncate">{notif.title}</h4>
                        <p className="text-sm text-white/60 line-clamp-2">{notif.message}</p>
                      </div>
                      <button 
                        onClick={() => onRemove(notif.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded-full transition-all"
                      >
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Handle */}
            <div 
              onClick={onClose}
              className="h-12 flex items-center justify-center cursor-pointer"
            >
              <div className="w-12 h-1.5 bg-white/20 rounded-full" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
