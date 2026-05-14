import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Trash2, Shield, AlertTriangle } from 'lucide-react';
import { useFirebase } from '@/context/FirebaseContext';

export function SettingsView() {
  const { profile, savePrivacy, deleteProfile } = useFirebase();
  const [publicProfile, setPublicProfile] = useState(false);
  const [searchable, setSearchable] = useState(true);
  const [privacyFeedback, setPrivacyFeedback] = useState('');

  useEffect(() => {
    if (profile) {
      setPublicProfile(profile.privacy?.publicProfile || false);
      setSearchable(profile.privacy?.searchable !== false);
    }
  }, [profile]);

  const handleSavePrivacy = async () => {
    try {
      await savePrivacy({ publicProfile, searchable });
      setPrivacyFeedback('Paramètres sauvegardés.');
      setTimeout(() => setPrivacyFeedback(''), 3000);
    } catch (err: any) {
      setPrivacyFeedback(err.message || 'Erreur lors de la sauvegarde.');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Supprimer ton profil Firestore ? Cette action est irréversible.')) {
      await deleteProfile();
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="eyebrow">Configuration</p>
        <h2 className="font-display font-bold text-white text-2xl mb-1">Paramètres</h2>
        <p className="text-sm text-mw-text-secondary">Gère ta confidentialité et ton compte.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Privacy */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-mw p-5">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-mw-violet" />
            <h3 className="font-display font-bold text-white text-lg">Confidentialité</h3>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between py-2">
              <span className="text-sm text-mw-text-secondary">Profil public</span>
              <button
                onClick={() => setPublicProfile(!publicProfile)}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  publicProfile ? 'bg-mw-violet' : 'bg-mw-elevated'
                }`}
              >
                <span
                  className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
                  style={{ transform: publicProfile ? 'translateX(20px)' : 'translateX(0)', left: '2px' }}
                />
              </button>
            </label>

            <label className="flex items-center justify-between py-2">
              <span className="text-sm text-mw-text-secondary">Recherche par username</span>
              <button
                onClick={() => setSearchable(!searchable)}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  searchable ? 'bg-mw-violet' : 'bg-mw-elevated'
                }`}
              >
                <span
                  className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
                  style={{ transform: searchable ? 'translateX(20px)' : 'translateX(0)', left: '2px' }}
                />
              </button>
            </label>
          </div>

          <button
            onClick={handleSavePrivacy}
            className="btn-primary w-full mt-4 flex items-center gap-2 justify-center text-sm"
          >
            <Save className="w-4 h-4" />
            Sauvegarder
          </button>

          {privacyFeedback && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`text-xs font-semibold mt-2 ${privacyFeedback.includes('sauvegardés') ? 'text-mw-success' : 'text-mw-danger'}`}>
              {privacyFeedback}
            </motion.p>
          )}
        </motion.div>

        {/* Danger Zone */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-mw p-5 border-mw-danger/30">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-mw-danger" />
            <h3 className="font-display font-bold text-white text-lg">Zone sensible</h3>
          </div>

          <p className="text-sm text-mw-text-secondary mb-4 leading-relaxed">
            Supprime seulement le profil Firestore. Le compte Auth se gère depuis Firebase Console.
          </p>

          <button
            onClick={handleDelete}
            className="w-full bg-mw-danger hover:bg-red-600 text-white font-bold rounded-xl px-4 py-2.5 flex items-center gap-2 justify-center text-sm transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Supprimer mon profil
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
