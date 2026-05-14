import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, FileText, ShoppingBag } from 'lucide-react';
import { useFirebase } from '@/context/FirebaseContext';
import { StatCard } from './StatCard';

export function HeroDashboard() {
  const { profile, userCount, postCount, productCount, updateCounters } = useFirebase();

  useEffect(() => {
    updateCounters();
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="max-w-[1440px] mx-auto px-4 lg:px-6 py-5"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="eyebrow"
          >
            Dashboard
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="font-display font-bold text-white text-2xl md:text-3xl mb-1"
          >
            Bonjour, {profile?.displayName?.split(' ')[0] || 'Utilisateur'} 👋
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-mw-text-secondary"
          >
            Voici ce qui se passe sur MIDK WORLD aujourd'hui.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-3 flex-wrap"
        >
          <StatCard value={userCount} label="Utilisateurs" icon={Users} delay={0.35} />
          <StatCard value={postCount} label="Posts" icon={FileText} delay={0.4} />
          <StatCard value={productCount} label="Produits" icon={ShoppingBag} delay={0.45} />
        </motion.div>
      </div>
    </motion.section>
  );
}
