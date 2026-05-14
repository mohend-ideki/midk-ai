import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, ExternalLink, ShoppingBag, MessageCircle } from 'lucide-react';
import { useFirebase } from '@/context/FirebaseContext';
import { EXTERNAL_COMMERCE } from '@/data/staticData';
import { initials } from '@/data/staticData';

export function MarketplaceView() {
  const { products, addProduct, listenProducts } = useFirebase();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const unsub = listenProducts();
    return () => unsub();
  }, []);

  const handleAddProduct = async () => {
    if (!name.trim() || !price.trim()) {
      setFeedback('Nom et prix obligatoires.');
      return;
    }
    try {
      await addProduct(name.trim(), price.trim(), image.trim());
      setName('');
      setPrice('');
      setImage('');
      setFeedback('Produit publié avec succès.');
      setTimeout(() => setFeedback(''), 3000);
    } catch (err: any) {
      setFeedback(err.message || 'Erreur lors de la publication.');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="eyebrow">Social commerce</p>
        <h2 className="font-display font-bold text-white text-2xl mb-1">Marketplace interne et produits externes</h2>
        <p className="text-sm text-mw-text-secondary">Les utilisateurs publient des produits. Plateformes externes intégrées par liens.</p>
      </motion.div>

      {/* Add Product Form */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-mw p-4 mb-6">
        <h3 className="font-display font-bold text-white text-base mb-3 flex items-center gap-2">
          <Plus className="w-4 h-4 text-mw-violet" />
          Publier un produit
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nom du produit"
            maxLength={80}
            className="input-mw text-sm"
          />
          <input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Prix ex: 25€"
            maxLength={30}
            className="input-mw text-sm"
          />
          <input
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="URL image optionnelle"
            maxLength={400}
            className="input-mw text-sm"
          />
          <button onClick={handleAddProduct} className="btn-primary text-sm flex items-center gap-2 justify-center">
            <Plus className="w-4 h-4" />
            Ajouter
          </button>
        </div>
        {feedback && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`text-xs font-semibold mt-2 ${feedback.includes('succès') ? 'text-mw-success' : 'text-mw-danger'}`}>
            {feedback}
          </motion.p>
        )}
      </motion.div>

      {/* User Products */}
      <h3 className="font-display font-bold text-white text-base mb-3">Produits des utilisateurs</h3>
      {products.length === 0 ? (
        <div className="card-mw p-6 text-center mb-6">
          <p className="text-sm text-mw-text-secondary">Aucun produit publié encore.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {products.map((product, i) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="card-mw overflow-hidden"
            >
              {product.image ? (
                <img
                  src={product.image}
                  alt=""
                  className="w-full h-36 object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              ) : (
                <div className="gradient-primary h-36 flex items-center justify-center">
                  <span className="text-white font-display font-bold text-2xl">{initials(product.name)}</span>
                </div>
              )}
              <div className="p-4">
                <span className="text-xs font-bold text-mw-violet">{product.price || 'Prix'}</span>
                <h4 className="font-display font-bold text-white text-sm mt-1 mb-1">{product.name}</h4>
                <p className="text-xs text-mw-text-secondary mb-3">Vendeur : {product.sellerName || 'Utilisateur'}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => alert('Paiement réel non activé. Pour production : Stripe ou PayPal.')}
                    className="btn-primary text-xs px-3 py-1.5 flex-1 flex items-center gap-1.5 justify-center"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    Acheter
                  </button>
                  <button className="btn-ghost p-1.5">
                    <MessageCircle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* External Commerce */}
      <h3 className="font-display font-bold text-white text-base mb-3">Plateformes externes</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {EXTERNAL_COMMERCE.map((item, i) => (
          <motion.article
            key={item.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="card-mw overflow-hidden"
          >
            <div className="h-10 bg-gradient-to-r from-slate-700/50 to-slate-600/50 flex items-center justify-center">
              <span className="text-white font-display font-bold text-sm">{initials(item.name)}</span>
            </div>
            <div className="p-4">
              <span className="text-[10px] font-bold text-mw-violet bg-mw-violet/10 px-2 py-0.5 rounded-full uppercase tracking-wider">{item.category}</span>
              <h4 className="font-display font-bold text-white text-sm mt-2 mb-1">{item.name}</h4>
              <p className="text-xs text-mw-text-secondary leading-relaxed mb-3">{item.desc}</p>
              <a
                href={item.url}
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
