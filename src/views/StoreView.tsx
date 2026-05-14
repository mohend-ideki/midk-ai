import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Star, Check } from 'lucide-react';
import { DEFAULT_STORE_ITEMS } from '@/data/staticData';

const categories = ['all', 'tech', 'gaming', 'mode', 'sport', 'deco'] as const;
const catLabels: Record<string, string> = {
  all: 'Tous', tech: 'Tech', gaming: 'Gaming', mode: 'Mode', sport: 'Sport', deco: 'Déco'
};

export function StoreView() {
  const [activeCat, setActiveCat] = useState<string>('all');
  const [cart, setCart] = useState<typeof DEFAULT_STORE_ITEMS>([]);

  const filtered = activeCat === 'all'
    ? DEFAULT_STORE_ITEMS
    : DEFAULT_STORE_ITEMS.filter(i => i.cat === activeCat);

  const addToCart = (item: typeof DEFAULT_STORE_ITEMS[0]) => {
    setCart(prev => [...prev, item]);
  };

  const cartTotal = cart.reduce((s, i) => s + parseFloat(i.price.replace(/[^0-9.]/g, '')), 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="eyebrow">Boutique</p>
        <h2 className="font-display font-bold text-white text-2xl mb-1">Produits sélectionnés</h2>
        <p className="text-sm text-mw-text-secondary">28 produits tech, gaming, mode, sport et déco. Sélection premium.</p>
      </motion.div>

      {/* Category Filters */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeCat === cat
                ? 'gradient-primary text-white shadow-button'
                : 'btn-ghost'
            }`}
          >
            {catLabels[cat]}
          </button>
        ))}
      </motion.div>

      {/* Products Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCat}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {filtered.map((item, i) => {
            const stars = '★'.repeat(Math.floor(item.rating)) + (item.rating % 1 >= 0.5 ? '½' : '');
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="card-mw overflow-hidden group"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.img}
                    alt=""
                    loading="lazy"
                    className="w-full h-40 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    onError={(e) => { (e.target as HTMLImageElement).style.background = '#0f0f1a'; }}
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-bold text-mw-violet bg-mw-violet/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {item.cat.charAt(0).toUpperCase() + item.cat.slice(1)}
                  </span>
                  <h4 className="font-display font-bold text-white text-sm mt-2 mb-1 line-clamp-1">{item.name}</h4>
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs mb-2">
                    <Star className="w-3 h-3 fill-current" />
                    <span>{stars} {item.rating}</span>
                  </div>
                  <p className="text-base font-bold gradient-text mb-3">{item.price}</p>
                  <button
                    onClick={() => addToCart(item)}
                    className="btn-primary w-full text-xs py-2 flex items-center gap-1.5 justify-center"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    Ajouter au panier
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Cart Bar */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 left-6 sm:left-auto sm:w-80 glass-panel rounded-2xl p-4 z-40 shadow-elevated flex items-center gap-4"
          >
            <div className="flex-1">
              <span className="text-sm font-bold text-white">{cart.length} article(s)</span>
              <span className="text-sm gradient-text ml-2">{cartTotal.toFixed(0)}€</span>
            </div>
            <button
              onClick={() => {
                const lines = cart.map(i => `• ${i.name} — ${i.price}`).join('\n');
                alert(`🛒 Commande confirmée !\n\n${lines}\n\nMerci pour votre achat sur MIDK WORLD !`);
                setCart([]);
              }}
              className="btn-primary text-xs px-4 py-2 flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              Commander
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
