import { Search, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { MWLogo } from './MWLogo';
import { Avatar } from './Avatar';
import { useFirebase } from '@/context/FirebaseContext';

export function Topbar() {
  const { profile, logout } = useFirebase();

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 z-50 h-[72px] glass-panel border-b border-white/[0.06] flex items-center gap-4 px-4 lg:px-6"
    >
      <MWLogo size="sm" />
      
      <div className="flex-1 max-w-xl ml-4 hidden sm:block">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-mw-text-muted" />
          <input
            type="search"
            placeholder="Rechercher utilisateurs, pages, produits..."
            className="w-full bg-mw-surface border border-mw-border-subtle rounded-full pl-10 pr-4 py-2.5 text-sm text-mw-text-primary placeholder:text-mw-text-muted focus:outline-none focus:border-mw-violet focus:ring-1 focus:ring-mw-violet/20 transition-all"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="flex items-center gap-2.5 bg-mw-surface border border-mw-border-subtle rounded-full pl-1.5 pr-3 py-1.5">
          <Avatar name={profile?.displayName || 'User'} size="sm" />
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-white leading-tight">{profile?.displayName || 'Utilisateur'}</p>
            <p className="text-[11px] text-mw-text-tertiary leading-tight">@{profile?.username || 'username'}</p>
          </div>
        </div>
        
        <button
          onClick={logout}
          className="btn-ghost p-2.5"
          title="Déconnexion"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </motion.header>
  );
}
