import { motion } from 'framer-motion';
import { ExternalLink, UserPlus } from 'lucide-react';
import { CELEBRITY_PAGES } from '@/data/staticData';
import { initials } from '@/data/staticData';

export function PagesView() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="eyebrow">Sources publiques</p>
        <h2 className="font-display font-bold text-white text-2xl mb-1">Stars, influenceurs et grandes entreprises</h2>
        <p className="text-sm text-mw-text-secondary">Liens directs vers pages officielles. Stable et crédible pour soutenance.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CELEBRITY_PAGES.map((item, i) => (
          <motion.article
            key={item.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="card-mw overflow-hidden"
          >
            <div className="gradient-primary h-12 flex items-center justify-center">
              <span className="text-white font-display font-bold text-lg">{initials(item.name)}</span>
            </div>
            <div className="p-4">
              <span className="text-[10px] font-bold text-mw-violet bg-mw-violet/10 px-2 py-0.5 rounded-full uppercase tracking-wider">{item.category}</span>
              <h3 className="font-display font-bold text-white text-sm mt-2 mb-1">{item.name}</h3>
              <p className="text-xs text-mw-text-secondary leading-relaxed mb-3">{item.desc}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => alert('Action préparée pour la soutenance. Sauvegarde Firestore possible.')}
                  className="btn-ghost text-xs px-3 py-1.5 flex items-center gap-1.5"
                >
                  <UserPlus className="w-3 h-3" />
                  Suivre
                </button>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1.5 flex-1 justify-center"
                >
                  <ExternalLink className="w-3 h-3" />
                  Voir
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
