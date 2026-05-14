import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFirebase } from '@/context/FirebaseContext';
import { Sparkles, Users, ShoppingBag, TrendingUp, Globe, Zap } from 'lucide-react';

export function AuthScreen() {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regDisplayName, setRegDisplayName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [regError, setRegError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useFirebase();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoading(true);
    try {
      await login(loginEmail, loginPassword);
    } catch (err: any) {
      setLoginError(err.message || 'Email ou mot de passe incorrect.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    
    const usernameRegex = /^[a-z0-9_.]{3,20}$/;
    if (!usernameRegex.test(regUsername.trim())) {
      setRegError("Username invalide : minuscules, chiffres, _ ou . uniquement.");
      return;
    }
    if (regDisplayName.trim().length < 2) {
      setRegError("Nom affiché trop court.");
      return;
    }
    if (regPassword.length < 8) {
      setRegError("Mot de passe trop court : 8 caractères minimum.");
      return;
    }
    
    setLoading(true);
    try {
      await register(regUsername.trim(), regDisplayName.trim(), regEmail.trim(), regPassword);
    } catch (err: any) {
      setRegError(err.message || 'Erreur lors de la création du compte.');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: Users, label: 'Réseau social' },
    { icon: ShoppingBag, label: 'Marketplace' },
    { icon: TrendingUp, label: 'Crypto & Bourse' },
    { icon: Globe, label: 'Actualités' },
    { icon: Sparkles, label: 'Célébrités' },
    { icon: Zap, label: 'Firebase Live' },
  ];

  return (
    <main className="min-h-screen grid lg:grid-cols-[1.08fr_0.92fr] gap-8 p-6 lg:p-9 items-center relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 0% 0%, rgba(108,92,231,0.35) 0%, transparent 50%),
          radial-gradient(ellipse at 100% 100%, rgba(233,70,154,0.25) 0%, transparent 50%),
          #07070d
        `
      }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-mw-violet rounded-full opacity-40"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Brand Side */}
      <motion.section
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-white relative z-10 lg:max-w-[720px]"
      >
        <div className="w-20 h-20 rounded-3xl gradient-primary flex items-center justify-center text-2xl font-display font-bold mb-6 shadow-glow">
          MW
        </div>
        <p className="eyebrow text-mw-violet">Social commerce platform</p>
        <h1 className="font-display font-bold text-[clamp(2.6rem,7vw,5.8rem)] leading-[0.88] mb-5">
          MIDK <span className="gradient-text">WORLD</span>
        </h1>
        <p className="text-lg leading-relaxed text-slate-300 max-w-[620px]">
          Une plateforme web professionnelle combinant réseau social, marketplace,
          profils publics, célébrités, grandes entreprises, actualités fiables et Firebase.
        </p>
        <div className="flex flex-wrap gap-2.5 mt-6">
          {features.map((feat, i) => (
            <motion.span
              key={feat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.3 }}
              className="flex items-center gap-2 px-3.5 py-2.5 border border-white/15 rounded-full bg-white/[0.06] text-sm font-semibold text-slate-200"
            >
              <feat.icon className="w-3.5 h-3.5 text-mw-violet" />
              {feat.label}
            </motion.span>
          ))}
        </div>
      </motion.section>

      {/* Auth Card */}
      <motion.section
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        className="relative z-10"
      >
        <div className="glass-panel rounded-3xl p-6 shadow-elevated">
          {/* Tabs */}
          <div className="grid grid-cols-2 bg-mw-elevated p-1 rounded-2xl mb-5">
            <button
              onClick={() => { setActiveTab('login'); setLoginError(''); setRegError(''); }}
              className={`py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
                activeTab === 'login'
                  ? 'bg-mw-surface text-white shadow-card'
                  : 'text-mw-text-tertiary hover:text-mw-text-secondary'
              }`}
            >
              Connexion
            </button>
            <button
              onClick={() => { setActiveTab('register'); setLoginError(''); setRegError(''); }}
              className={`py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
                activeTab === 'register'
                  ? 'bg-mw-surface text-white shadow-card'
                  : 'text-mw-text-tertiary hover:text-mw-text-secondary'
              }`}
            >
              Inscription
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'login' ? (
              <motion.form
                key="login"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleLogin}
                className="grid gap-3.5"
              >
                <h2 className="text-xl font-display font-bold text-white mb-1">Connexion</h2>
                <p className="text-sm text-mw-text-secondary mb-2">Accède à ton espace MIDK WORLD.</p>
                
                <div className="grid gap-1.5">
                  <label className="text-sm font-semibold text-slate-300">Email</label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="votre@email.com"
                    required
                    className="input-mw"
                  />
                </div>
                
                <div className="grid gap-1.5">
                  <label className="text-sm font-semibold text-slate-300">Mot de passe</label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="8 caractères minimum"
                    required
                    className="input-mw"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full mt-1"
                >
                  {loading ? 'Connexion...' : 'Se connecter'}
                </button>
                
                {loginError && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-mw-danger font-semibold"
                  >
                    {loginError}
                  </motion.p>
                )}
              </motion.form>
            ) : (
              <motion.form
                key="register"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleRegister}
                className="grid gap-3.5"
              >
                <h2 className="text-xl font-display font-bold text-white mb-1">Créer un compte</h2>
                <p className="text-sm text-mw-text-secondary mb-2">Compte utilisateur réel sauvegardé dans Firebase.</p>
                
                <div className="grid gap-1.5">
                  <label className="text-sm font-semibold text-slate-300">Nom d'utilisateur</label>
                  <input
                    type="text"
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    placeholder="mohamed_ideki"
                    minLength={3}
                    maxLength={20}
                    required
                    className="input-mw"
                  />
                </div>
                
                <div className="grid gap-1.5">
                  <label className="text-sm font-semibold text-slate-300">Nom affiché</label>
                  <input
                    type="text"
                    value={regDisplayName}
                    onChange={(e) => setRegDisplayName(e.target.value)}
                    placeholder="Mohamed Ideki"
                    maxLength={40}
                    required
                    className="input-mw"
                  />
                </div>
                
                <div className="grid gap-1.5">
                  <label className="text-sm font-semibold text-slate-300">Email</label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="votre@email.com"
                    required
                    className="input-mw"
                  />
                </div>
                
                <div className="grid gap-1.5">
                  <label className="text-sm font-semibold text-slate-300">Mot de passe</label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="8 caractères minimum"
                    minLength={8}
                    required
                    className="input-mw"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full mt-1"
                >
                  {loading ? 'Création...' : 'Créer mon compte'}
                </button>
                
                {regError && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-mw-danger font-semibold"
                  >
                    {regError}
                  </motion.p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.section>
    </main>
  );
}
