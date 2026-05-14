import { motion } from 'framer-motion';
import { Flame, TrendingUp, Info } from 'lucide-react';
import { TRENDS } from '@/data/staticData';

export function SidebarRight() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="sticky top-[92px] h-fit hidden xl:block w-[240px] flex-shrink-0"
    >
      {/* Trends */}
      <div className="card-mw p-4 mb-3.5">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-mw-violet" />
          <h3 className="font-display font-bold text-white text-sm">Tendances</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TRENDS.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.04 }}
              className="px-2.5 py-1 bg-mw-elevated rounded-lg text-xs font-semibold text-mw-text-secondary hover:text-white hover:bg-mw-violet/20 transition-colors cursor-pointer"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Firebase Status */}
      <div className="card-mw p-4 mb-3.5">
        <div className="flex items-center gap-2 mb-2">
          <Flame className="w-4 h-4 text-orange-400" />
          <h3 className="font-display font-bold text-white text-sm">LIVE Firebase</h3>
        </div>
        <p className="text-xs text-mw-text-secondary leading-relaxed">
          Auth + Firestore actifs. Posts et produits en temps réel.
        </p>
        <div className="flex items-center gap-1.5 mt-2">
          <span className="w-2 h-2 rounded-full bg-mw-success animate-pulse" />
          <span className="text-xs text-mw-success font-semibold">En ligne</span>
        </div>
      </div>

      {/* Note */}
      <div className="card-mw p-4">
        <div className="flex items-center gap-2 mb-2">
          <Info className="w-4 h-4 text-mw-info" />
          <h3 className="font-display font-bold text-white text-sm">Note soutenance</h3>
        </div>
        <p className="text-xs text-mw-text-secondary leading-relaxed">
          Sources externes intégrées par liens officiels. Stable et légal.
        </p>
      </div>
    </motion.aside>
  );
}
