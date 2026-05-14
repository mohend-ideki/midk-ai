import { motion } from 'framer-motion';
import { CELEBS } from '@/data/staticData';
import { initials } from '@/data/staticData';

export function Stories() {
  const allStories = [
    ...CELEBS.slice(0, 6).map(c => ({ name: c.displayName, firstName: c.displayName.split(' ')[0] })),
    { name: 'Elon Musk', firstName: 'Elon' },
    { name: 'Apple', firstName: 'Apple' },
    { name: 'OpenAI', firstName: 'OpenAI' },
    { name: 'NVIDIA', firstName: 'NVIDIA' },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="border-y border-mw-border-subtle bg-mw-surface/50 backdrop-blur-sm overflow-hidden"
    >
      <div className="flex gap-4 px-4 lg:px-6 py-3.5 overflow-x-auto no-scrollbar">
        {allStories.map((story, i) => (
          <motion.button
            key={`${story.name}-${i}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 + i * 0.04 }}
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center gap-1.5 flex-none min-w-[72px]"
          >
            <div className="w-[60px] h-[60px] rounded-full gradient-primary p-[2px]">
              <div className="w-full h-full rounded-full bg-mw-surface flex items-center justify-center">
                <span className="text-white font-bold text-sm">{initials(story.name)}</span>
              </div>
            </div>
            <span className="text-[11px] text-mw-text-tertiary font-medium truncate max-w-[72px]">
              {story.firstName}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.section>
  );
}
