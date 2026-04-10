import React from 'react';
import { Cloud, Calendar, MapPin, Music } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'motion/react';

export const Widget4x3: React.FC = () => {
  const today = new Date();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="col-span-4 row-span-3 glass rounded-[2.5rem] p-6 flex flex-col justify-between overflow-hidden relative group"
    >
      {/* Background Glow */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full group-hover:bg-blue-500/30 transition-colors" />
      
      <div className="flex justify-between items-start relative z-10">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">
            {format(today, 'HH:mm')}
          </h2>
          <p className="text-white/60 font-medium">
            {format(today, 'EEEE, d MMMM')}
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2 justify-end text-blue-400">
            <Cloud size={20} />
            <span className="font-bold">24°C</span>
          </div>
          <p className="text-white/60 text-xs flex items-center gap-1 justify-end">
            <MapPin size={10} /> Tashkent, UZ
          </p>
        </div>
      </div>

      <div className="space-y-4 relative z-10">
        <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5">
          <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-400">
            <Calendar size={20} />
          </div>
          <div>
            <p className="text-xs text-white/40 uppercase tracking-wider font-bold">Next Event</p>
            <p className="text-sm font-medium">Project Review Meeting</p>
            <p className="text-xs text-white/60">14:00 - 15:30</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5">
          <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center text-green-400">
            <Music size={20} />
          </div>
          <div className="flex-1">
            <p className="text-xs text-white/40 uppercase tracking-wider font-bold">Now Playing</p>
            <p className="text-sm font-medium truncate">Midnight City - M83</p>
            <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
              <motion.div 
                className="h-full bg-green-400"
                initial={{ width: "30%" }}
                animate={{ width: "65%" }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
