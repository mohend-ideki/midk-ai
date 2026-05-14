import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  value: string | number;
  label: string;
  icon: LucideIcon;
  delay?: number;
}

export function StatCard({ value, label, icon: Icon, delay = 0 }: StatCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="glass-panel rounded-2xl px-5 py-4 min-w-[110px]"
    >
      <Icon className="w-4 h-4 text-mw-violet mb-2" />
      <strong className="block text-2xl font-display font-bold gradient-text">{value}</strong>
      <span className="text-xs text-mw-text-tertiary font-semibold">{label}</span>
    </motion.article>
  );
}
