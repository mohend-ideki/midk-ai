import { motion } from 'framer-motion';
import { useFirebase } from '@/context/FirebaseContext';
import { Avatar } from '@/components/Avatar';

export function ProfileView() {
  const { profile } = useFirebase();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-mw overflow-hidden">
        {/* Cover */}
        <div className="h-40 gradient-primary relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-mw-surface/80" />
        </div>

        {/* Profile Info */}
        <div className="px-6 pb-6 relative">
          <div className="-mt-12 mb-4">
            <Avatar
              name={profile?.displayName || 'User'}
              size="xl"
              border
              className="shadow-elevated"
            />
          </div>

          <h2 className="font-display font-bold text-white text-2xl mb-0.5">
            {profile?.displayName || 'Utilisateur'}
          </h2>
          <p className="text-sm text-mw-text-tertiary mb-3">
            @{profile?.username || 'username'}
          </p>
          <p className="text-sm text-mw-text-secondary leading-relaxed">
            {profile?.bio || 'Nouveau membre MIDK WORLD.'}
          </p>

          {/* Stats */}
          <div className="flex gap-6 mt-4 pt-4 border-t border-mw-border-subtle">
            <div>
              <strong className="text-white font-bold text-lg">{profile?.stats?.posts || 0}</strong>
              <p className="text-xs text-mw-text-tertiary">Posts</p>
            </div>
            <div>
              <strong className="text-white font-bold text-lg">{profile?.stats?.likes || 0}</strong>
              <p className="text-xs text-mw-text-tertiary">Likes</p>
            </div>
            <div>
              <strong className="text-white font-bold text-lg">{profile?.stats?.products || 0}</strong>
              <p className="text-xs text-mw-text-tertiary">Produits</p>
            </div>
            <div>
              <strong className="text-white font-bold text-lg">{(profile?.friends || []).length}</strong>
              <p className="text-xs text-mw-text-tertiary">Amis</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
