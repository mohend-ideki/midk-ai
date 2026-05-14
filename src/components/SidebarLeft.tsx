import { motion } from 'framer-motion';
import {
  Home, Star, Users, Building2, Newspaper,
  TrendingUp, ShoppingCart, Store, MessageCircle,
  User, Settings, Bot
} from 'lucide-react';
import type { ViewId } from '@/types';
import { cn } from '@/lib/utils';

const navItems: { id: ViewId; label: string; icon: typeof Home }[] = [
  { id: 'feed', label: 'Accueil', icon: Home },
  { id: 'celebs', label: 'Célébrités', icon: Star },
  { id: 'friends', label: 'Utilisateurs', icon: Users },
  { id: 'pages', label: 'Stars & Entreprises', icon: Building2 },
  { id: 'news', label: 'Actualités', icon: Newspaper },
  { id: 'markets', label: 'Crypto & Bourse', icon: TrendingUp },
  { id: 'marketplace', label: 'Marketplace', icon: ShoppingCart },
  { id: 'store', label: 'Boutique', icon: Store },
  { id: 'messages', label: 'Messages', icon: MessageCircle },
  { id: 'ai', label: 'MIDK AI', icon: Bot },
  { id: 'profile', label: 'Profil', icon: User },
  { id: 'settings', label: 'Paramètres', icon: Settings },
];

interface SidebarLeftProps {
  activeView: ViewId;
  onViewChange: (view: ViewId) => void;
}

export function SidebarLeft({ activeView, onViewChange }: SidebarLeftProps) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="sticky top-[92px] h-fit hidden lg:block w-[220px] flex-shrink-0"
    >
      <div className="bg-mw-surface border border-mw-border-subtle rounded-2xl p-2.5 shadow-card">
        <nav className="grid gap-1">
          {navItems.map((item, i) => {
            const isActive = activeView === item.id;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.03 }}
                onClick={() => onViewChange(item.id)}
                className={cn(
                  'flex items-center gap-3 w-full text-left px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-150',
                  isActive
                    ? 'gradient-surface text-white border-l-[3px] border-l-mw-violet'
                    : 'text-mw-text-secondary hover:text-mw-text-primary hover:bg-mw-elevated'
                )}
              >
                <item.icon className={cn('w-[18px] h-[18px] flex-none', isActive ? 'text-mw-violet' : 'text-mw-text-tertiary')} />
                <span className="truncate">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>
    </motion.aside>
  );
}
