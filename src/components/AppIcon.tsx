import React from 'react';
import { motion } from 'motion/react';

interface AppIconProps {
  name: string;
  icon: React.ReactNode;
  color: string;
  onClick?: () => void;
}

export const AppIcon: React.FC<AppIconProps> = ({ name, icon, color, onClick }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="flex flex-col items-center gap-2 cursor-pointer"
    >
      <div 
        className="w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-white shadow-lg transition-transform"
        style={{ background: color }}
      >
        {icon}
      </div>
      <span className="text-[11px] font-medium text-white/90 tracking-wide">{name}</span>
    </motion.div>
  );
};
