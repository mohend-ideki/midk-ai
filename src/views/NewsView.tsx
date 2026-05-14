import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { DEFAULT_NEWS, NEWS_SOURCES } from '@/data/staticData';
import { initials } from '@/data/staticData';

const catColors: Record<string, string> = {
  tech: 'text-cyan-400 bg-cyan-400/10',
  sport: 'text-emerald-400 bg-emerald-400/10',
  politique: 'text-amber-400 bg-amber-400/10',
  science: 'text-purple-400 bg-purple-400/10',
  business: 'text-rose-400 bg-rose-400/10',
};

export function NewsView() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="eyebrow">Information</p>
        <h2 className="font-display font-bold text-white text-2xl mb-1">Actualités par sources fiables</h2>
        <p className="text-sm text-mw-text-secondary">Articles par défaut + liens directs vers les médias officiels.</p>
      </motion.div>

      {/* Default News Articles */}
      <motion.h3 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="font-display font-bold text-white text-lg mb-3">À la une</motion.h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {DEFAULT_NEWS.map((article, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="card-mw overflow-hidden group cursor-pointer"
          >
            <div className="overflow-hidden">
              <img
                src={article.img}
                alt=""
                loading="lazy"
                className="w-full h-40 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                onError={(e) => { (e.target as HTMLImageElement).style.background = '#0f0f1a'; }}
              />
            </div>
            <div className="p-4">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${catColors[article.cat] || 'text-mw-violet bg-mw-violet/10'}`}>
                {article.tag}
              </span>
              <h4 className="font-display font-bold text-white text-sm mt-2 mb-1.5 leading-snug">{article.title}</h4>
              <p className="text-xs text-mw-text-secondary leading-relaxed mb-2">{article.desc}</p>
              <p className="text-[11px] text-mw-text-muted">{article.time} · {article.author}</p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* News Sources */}
      <motion.h3 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="font-display font-bold text-white text-lg mb-3">Sources médias officielles</motion.h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {NEWS_SOURCES.map((source, i) => (
          <motion.article
            key={source.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="card-mw overflow-hidden"
          >
            <div className="gradient-primary h-10 flex items-center justify-center">
              <span className="text-white font-display font-bold text-sm">{initials(source.name)}</span>
            </div>
            <div className="p-4">
              <span className="text-[10px] font-bold text-mw-violet bg-mw-violet/10 px-2 py-0.5 rounded-full uppercase tracking-wider">{source.category}</span>
              <h4 className="font-display font-bold text-white text-sm mt-2 mb-1">{source.name}</h4>
              <p className="text-xs text-mw-text-secondary leading-relaxed mb-3">{source.desc}</p>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1.5 w-full justify-center"
              >
                <ExternalLink className="w-3 h-3" />
                Ouvrir
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
