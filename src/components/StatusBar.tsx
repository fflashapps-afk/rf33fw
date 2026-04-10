import React, { useState, useEffect } from 'react';
import { Battery, Wifi, Signal, Clock } from 'lucide-react';
import { format } from 'date-fns';

export const StatusBar: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-12 px-6 flex items-center justify-between text-white/90 text-sm font-medium z-50">
      <div className="flex items-center gap-1">
        <span>{format(time, 'HH:mm')}</span>
      </div>
      
      <div className="flex items-center gap-3">
        <Signal size={16} />
        <Wifi size={16} />
        <div className="flex items-center gap-1">
          <span className="text-xs">85%</span>
          <Battery size={16} className="rotate-0" />
        </div>
      </div>
    </div>
  );
};
