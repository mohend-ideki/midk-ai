import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp } from 'lucide-react';
import { MARKET_LINKS } from '@/data/staticData';

const catColors: Record<string, string> = {
  Crypto: 'text-amber-400 bg-amber-400/10',
  Indice: 'text-cyan-400 bg-cyan-400/10',
  Action: 'text-emerald-400 bg-emerald-400/10',
};

export function MarketsView() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="eyebrow">Finance</p>
        <h2 className="font-display font-bold text-white text-2xl mb-1">Crypto, trading et bourse mondiale</h2>
        <p className="text-sm text-mw-text-secondary">Liens vers des plateformes de suivi. Pour un vrai live, il faudra une API de marché.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MARKET_LINKS.map((item, i) => (
          <motion.article
            key={item.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="card-mw overflow-hidden"
          >
            <div className={`h-12 flex items-center justify-center ${item.category === 'Crypto' ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20' : item.category === 'Indice' ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20' : 'bg-gradient-to-r from-emerald-500/20 to-green-500/20'}`}>
              <TrendingUp className={`w-5 h-5 ${item.category === 'Crypto' ? 'text-amber-400' : item.category === 'Indice' ? 'text-cyan-400' : 'text-emerald-400'}`} />
            </div>
            <div className="p-4">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${catColors[item.category] || 'text-mw-violet bg-mw-violet/10'}`}>
                {item.category}
              </span>
              <h3 className="font-display font-bold text-white text-base mt-2 mb-1">{item.name}</h3>
              <p className="text-xs text-mw-text-secondary leading-relaxed mb-3">{item.desc}</p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1.5 w-full justify-center"
              >
                <ExternalLink className="w-3 h-3" />
                Voir cours
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
