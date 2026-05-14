import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, MessageCircle } from 'lucide-react';
import { useFirebase } from '@/context/FirebaseContext';
import { Avatar } from '@/components/Avatar';

export function UsersView() {
  const { users, loadUsers, addFriend } = useFirebase();

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="eyebrow">Communauté</p>
        <h2 className="font-display font-bold text-white text-2xl mb-1">Utilisateurs réels</h2>
        <p className="text-sm text-mw-text-secondary">Liste des utilisateurs enregistrés dans Firestore.</p>
      </motion.div>

      {users.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-mw p-8 text-center">
          <p className="text-mw-text-secondary text-sm">Aucun utilisateur trouvé.</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {users.map((u, i) => (
            <motion.article
              key={u.uid}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="card-mw p-4"
            >
              <div className="flex items-start gap-3">
                <Avatar name={u.displayName || u.username} size="lg" />
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-bold text-mw-violet bg-mw-violet/10 px-2 py-0.5 rounded-full">Utilisateur</span>
                  <h3 className="font-display font-bold text-white text-sm mt-1.5">{u.displayName || u.username}</h3>
                  <p className="text-xs text-mw-text-tertiary">@{u.username || 'user'}</p>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={async () => {
                        await addFriend(u.uid);
                        alert('Utilisateur ajouté à ta liste d\'amis.');
                      }}
                      className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1.5"
                    >
                      <UserPlus className="w-3 h-3" />
                      Ajouter
                    </button>
                    <button className="btn-ghost p-1.5">
                      <MessageCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </motion.div>
  );
}
