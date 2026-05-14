import { motion } from 'framer-motion';
import { Star, MessageCircle } from 'lucide-react';
import { CELEBS } from '@/data/staticData';
import { Avatar } from '@/components/Avatar';
import { formatNum } from '@/data/staticData';

export function CelebsView() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="eyebrow">Stars & Influenceurs</p>
        <h2 className="font-display font-bold text-white text-2xl mb-1">Personnalités suivies</h2>
        <p className="text-sm text-mw-text-secondary">10 personnalités mondiales du sport, de la tech et des affaires.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CELEBS.map((celeb, i) => (
          <motion.article
            key={celeb.username}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="card-mw overflow-hidden group"
          >
            <div className="gradient-primary h-14 flex items-center justify-center relative overflow-hidden">
              <Star className="w-6 h-6 text-white/30 absolute" />
              <Avatar name={celeb.displayName} size="lg" className="absolute -bottom-7 left-4 border-[3px] border-mw-surface" />
            </div>
            <div className="pt-10 pb-4 px-4">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-xs font-bold text-mw-violet bg-mw-violet/10 px-2 py-0.5 rounded-full">Célébrité ✓</span>
              </div>
              <h3 className="font-display font-bold text-white text-base mb-1">{celeb.displayName}</h3>
              <p className="text-xs text-mw-text-secondary leading-relaxed mb-2 line-clamp-2">{celeb.bio}</p>
              <p className="text-sm font-bold gradient-text mb-3">{formatNum(celeb.followers)} abonnés</p>
              <div className="flex gap-2">
                <button
                  onClick={() => alert(`✅ Vous suivez maintenant ${celeb.displayName} !`)}
                  className="btn-primary text-xs px-4 py-2 flex-1"
                >
                  Suivre
                </button>
                <button
                  onClick={() => alert(`💬 Messagerie avec ${celeb.displayName} (fonctionnalité à développer)`)}
                  className="btn-ghost p-2"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
