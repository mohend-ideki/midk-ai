import {
  Home, Star, ShoppingCart, Newspaper, User, Menu,
  Building2, TrendingUp, Store, MessageCircle, Settings, Users, Bot
} from 'lucide-react';
import type { ViewId } from '@/types';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems: { id: ViewId; label: string; icon: typeof Home }[] = [
  { id: 'feed', label: 'Accueil', icon: Home },
  { id: 'celebs', label: 'Stars', icon: Star },
  { id: 'news', label: 'News', icon: Newspaper },
  { id: 'store', label: 'Shop', icon: Store },
  { id: 'ai', label: 'MIDK AI', icon: Bot },
];

const moreItems: { id: ViewId; label: string; icon: typeof Home }[] = [
  { id: 'friends', label: 'Utilisateurs', icon: Users },
  { id: 'pages', label: 'Entreprises', icon: Building2 },
  { id: 'markets', label: 'Marchés', icon: TrendingUp },
  { id: 'marketplace', label: 'Market', icon: ShoppingCart },
  { id: 'messages', label: 'Messages', icon: MessageCircle },
  { id: 'profile', label: 'Profil', icon: User },
  { id: 'settings', label: 'Paramètres', icon: Settings },
];

interface MobileNavProps {
  activeView: ViewId;
  onViewChange: (view: ViewId) => void;
}

export function MobileNav({ activeView, onViewChange }: MobileNavProps) {
  const [showMore, setShowMore] = useState(false);

  return (
    <>
      {/* Bottom Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden glass-panel border-t border-mw-border-subtle">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors',
                  isActive ? 'text-mw-violet' : 'text-mw-text-tertiary'
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-semibold">{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={() => setShowMore(!showMore)}
            className={cn(
              'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors',
              showMore ? 'text-mw-violet' : 'text-mw-text-tertiary'
            )}
          >
            <Menu className="w-5 h-5" />
            <span className="text-[10px] font-semibold">Plus</span>
          </button>
        </div>
      </nav>

      {/* More Menu Overlay */}
      <AnimatePresence>
        {showMore && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setShowMore(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-20 left-4 right-4 glass-panel rounded-2xl p-4 z-50 lg:hidden shadow-elevated"
            >
              <div className="grid grid-cols-3 gap-3">
                {moreItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onViewChange(item.id);
                      setShowMore(false);
                    }}
                    className={cn(
                      'flex flex-col items-center gap-2 p-3 rounded-xl transition-colors',
                      activeView === item.id
                        ? 'bg-mw-violet/20 text-mw-violet'
                        : 'text-mw-text-secondary hover:bg-mw-elevated'
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-xs font-semibold">{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
