/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageSquare, 
  Camera, 
  Settings, 
  Search, 
  Mic, 
  User,
  Hash,
  Star,
  Clock,
  ChevronLeft,
  X
} from 'lucide-react';
import { StatusBar } from './components/StatusBar';
import { Widget4x3 } from './components/Widget4x3';
import { AppIcon } from './components/AppIcon';
import { NotificationShade } from './components/NotificationShade';
import { AppNotification } from './types';
import { cn } from './lib/utils';

const WALLPAPER_URL = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop";

export default function App() {
  const [isShadeOpen, setIsShadeOpen] = useState(false);
  const [activeApp, setActiveApp] = useState<string | null>(null);
  const [notifPermission, setNotifPermission] = useState<NotificationPermission>('default');
  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: '1',
      app: 'Messages',
      title: 'Alex Johnson',
      message: 'Hey! Are we still on for the project review today?',
      time: '2m ago',
      icon: '💬'
    },
    {
      id: '2',
      app: 'System',
      title: 'Update Available',
      message: 'DroidSim OS 2.4 is ready to install. New features include improved widget performance.',
      time: '15m ago',
      icon: '⚙️'
    }
  ]);

  // Check permission on mount
  useEffect(() => {
    if ('Notification' in window) {
      setNotifPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setNotifPermission(permission);
    }
  };

  const sendRealNotification = (title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new window.Notification(title, {
        body,
        icon: 'https://picsum.photos/seed/droid/192/192'
      });
    }
  };

  // Simulate incoming notification
  useEffect(() => {
    const timer = setTimeout(() => {
      const title = 'Missed Call';
      const message = 'Sarah Miller (2)';
      const newNotif: AppNotification = {
        id: Date.now().toString(),
        app: 'Phone',
        title,
        message,
        time: 'Just now',
        icon: '📞'
      };
      setNotifications(prev => [newNotif, ...prev]);
      sendRealNotification(title, message);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const clearNotifications = () => setNotifications([]);
  const removeNotification = (id: string) => setNotifications(prev => prev.filter(n => n.id !== id));

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Phone Frame (Simulated) */}
      <div className="relative w-full h-full max-w-[450px] max-h-[900px] bg-zinc-900 rounded-[3.5rem] border-[8px] border-zinc-800 shadow-2xl overflow-hidden flex flex-col">
        
        {/* Wallpaper */}
        <div className="absolute inset-0 z-0">
          <img 
            src={WALLPAPER_URL} 
            className="w-full h-full object-cover opacity-80 scale-105"
            alt="Wallpaper"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
        </div>

        {/* Status Bar */}
        <div 
          className="relative z-50 cursor-pointer"
          onClick={() => setIsShadeOpen(true)}
        >
          <StatusBar />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 relative z-10 p-6 flex flex-col">
          <AnimatePresence mode="wait">
            {!activeApp ? (
              <motion.div 
                key="home"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex-1 flex flex-col"
              >
                {/* Home Screen Grid */}
                <div className="grid grid-cols-4 gap-y-8 gap-x-4">
                  {/* Permission Banner */}
                  {notifPermission === 'default' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="col-span-4 bg-blue-500/20 border border-blue-500/30 p-4 rounded-3xl flex items-center justify-between"
                    >
                      <p className="text-xs font-medium text-blue-200">Real bildirishnomalarni yoqishni xohlaysizmi?</p>
                      <button 
                        onClick={requestPermission}
                        className="bg-blue-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-full"
                      >
                        YOQISH
                      </button>
                    </motion.div>
                  )}

                  {/* 4x3 Widget */}
                  <Widget4x3 />

                  {/* App Icons */}
                  <AppIcon 
                    name="Phone" 
                    icon={<Phone size={28} fill="currentColor" />} 
                    color="linear-gradient(135deg, #22c55e, #16a34a)" 
                    onClick={() => setActiveApp('phone')}
                  />
                  <AppIcon 
                    name="Messages" 
                    icon={<MessageSquare size={28} fill="currentColor" />} 
                    color="linear-gradient(135deg, #3b82f6, #2563eb)" 
                  />
                  <AppIcon 
                    name="Camera" 
                    icon={<Camera size={28} fill="currentColor" />} 
                    color="linear-gradient(135deg, #64748b, #475569)" 
                  />
                  <AppIcon 
                    name="Settings" 
                    icon={<Settings size={28} fill="currentColor" />} 
                    color="linear-gradient(135deg, #94a3b8, #64748b)" 
                  />
                </div>

                {/* Bottom Dock */}
                <div className="mt-auto glass rounded-[2.5rem] p-4 flex justify-around items-center mb-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <Search size={24} className="text-white/60" />
                  </div>
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <Mic size={24} className="text-white/60" />
                  </div>
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <User size={24} className="text-white/60" />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="app"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="absolute inset-0 bg-zinc-950 z-40 flex flex-col"
              >
                {activeApp === 'phone' && (
                  <PhoneApp onClose={() => setActiveApp(null)} />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Navigation Bar (Simulated) */}
        <div className="h-12 flex justify-center items-center gap-12 relative z-50">
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <div 
            className="w-12 h-1.5 rounded-full bg-white/40 cursor-pointer hover:bg-white/60 transition-colors"
            onClick={() => setActiveApp(null)}
          />
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
        </div>

        {/* Notification Shade */}
        <NotificationShade 
          isOpen={isShadeOpen}
          onClose={() => setIsShadeOpen(false)}
          notifications={notifications}
          onClear={clearNotifications}
          onRemove={removeNotification}
        />
      </div>
    </div>
  );
}

const PhoneApp: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('keypad');
  const [number, setNumber] = useState('');

  const keypad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

  return (
    <div className="flex-1 flex flex-col text-white">
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-white/5">
        <button onClick={onClose} className="p-2 -ml-2 hover:bg-white/5 rounded-full">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold">Phone</h2>
        <div className="w-10" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {activeTab === 'keypad' ? (
          <div className="flex-1 flex flex-col justify-center px-12">
            <div className="h-20 flex items-center justify-center mb-8">
              <span className="text-4xl font-light tracking-widest">{number}</span>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              {keypad.map((key) => (
                <button 
                  key={key}
                  onClick={() => setNumber(prev => prev + key)}
                  className="w-16 h-16 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-2xl font-medium transition-colors"
                >
                  {key}
                </button>
              ))}
            </div>

            <div className="flex justify-center mt-12 gap-8 items-center">
              <div className="w-16" />
              <button className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/20">
                <Phone size={28} fill="currentColor" />
              </button>
              <button 
                onClick={() => setNumber(prev => prev.slice(0, -1))}
                className="w-16 h-16 flex items-center justify-center text-white/40 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 p-6 space-y-6">
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-3xl">
              <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center font-bold">SM</div>
              <div>
                <p className="font-bold">Sarah Miller</p>
                <p className="text-xs text-white/40">Mobile • 2h ago</p>
              </div>
              <Phone size={20} className="ml-auto text-green-500" />
            </div>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-3xl">
              <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center font-bold">AJ</div>
              <div>
                <p className="font-bold">Alex Johnson</p>
                <p className="text-xs text-white/40">Work • 5h ago</p>
              </div>
              <Phone size={20} className="ml-auto text-green-500" />
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="h-20 bg-zinc-900 border-t border-white/5 flex items-center justify-around px-6">
        <TabItem 
          icon={<Star size={20} />} 
          label="Favorites" 
          active={activeTab === 'favorites'} 
          onClick={() => setActiveTab('favorites')} 
        />
        <TabItem 
          icon={<Clock size={20} />} 
          label="Recents" 
          active={activeTab === 'recents'} 
          onClick={() => setActiveTab('recents')} 
        />
        <TabItem 
          icon={<User size={20} />} 
          label="Contacts" 
          active={activeTab === 'contacts'} 
          onClick={() => setActiveTab('contacts')} 
        />
        <TabItem 
          icon={<Hash size={20} />} 
          label="Keypad" 
          active={activeTab === 'keypad'} 
          onClick={() => setActiveTab('keypad')} 
        />
      </div>
    </div>
  );
};

const TabItem: React.FC<{ icon: React.ReactNode, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex flex-col items-center gap-1 transition-colors",
      active ? "text-blue-500" : "text-white/40"
    )}
  >
    {icon}
    <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
  </button>
);

