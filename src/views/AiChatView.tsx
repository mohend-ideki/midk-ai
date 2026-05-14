import { useEffect, useMemo, useRef, useState } from 'react';
import { Bot, ExternalLink, GraduationCap, Instagram, LogOut, Menu, PenLine, Send, Sparkles, UserRound, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { addDoc, collection, limit, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { db, useFirebase } from '@/context/FirebaseContext';
import { cn } from '@/lib/utils';

type AiRole = 'user' | 'assistant';

type AiMessage = {
  id?: string;
  role: AiRole;
  content: string;
  createdAt?: unknown;
};

type AiChatViewProps = {
  onOpenClassicSite?: () => void;
};

const quickPrompts = [
  'Écris-moi un email poli pour la préfecture concernant mon titre de séjour.',
  'Explique-moi étape par étape comment faire une démarche CVEC / CROUS / CAF.',
  'Corrige mon message administratif en français professionnel.',
  'Explique-moi cet exercice de mathématiques simplement.',
  'Aide-moi à écrire un programme simple en C ou JavaScript.',
  'Prépare-moi un CV ou une lettre pour un job étudiant.',
];

const starterMessages = [
  'Préfecture, titre de séjour, rendez-vous et documents',
  'CVEC, CAF, CROUS, APL, logement étudiant',
  'Emails administratifs prêts à copier',
  'Mathématiques, informatique et programmation simple',
];

export function AiChatView({ onOpenClassicSite }: AiChatViewProps) {
  const { user, profile, logout } = useFirebase();
  const [messages, setMessages] = useState<AiMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showSubscribe, setShowSubscribe] = useState(true);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const displayName = profile?.displayName || profile?.username || user?.email?.split('@')[0] || 'Mohend Ideki';

  const historyForApi = useMemo(
    () => messages.slice(-10).map(({ role, content }) => ({ role, content })),
    [messages]
  );

  useEffect(() => {
    if (!user) return;

    const messagesRef = collection(db, 'users', user.uid, 'aiMessages');
    const q = query(messagesRef, orderBy('createdAt', 'asc'), limit(120));

    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((item) => ({ id: item.id, ...item.data() } as AiMessage));
      setMessages(data);
    });

    return () => unsub();
  }, [user]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function saveMessage(role: AiRole, content: string) {
    if (!user) return;
    await addDoc(collection(db, 'users', user.uid, 'aiMessages'), {
      role,
      content,
      createdAt: serverTimestamp(),
    });
  }

  async function sendMessage(customText?: string) {
    const text = (customText || input).trim();
    if (!text || loading) return;

    setInput('');
    setError('');
    setLoading(true);

    try {
      await saveMessage('user', text);

      const res = await fetch('/.netlify/functions/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: historyForApi,
          profile: profile ? { username: profile.username, displayName: profile.displayName } : null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Erreur IA');
      }

      await saveMessage('assistant', data.reply || 'Réponse vide.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur inconnue.';
      setError(message);
      await saveMessage('assistant', `Erreur : ${message}`);
    } finally {
      setLoading(false);
    }
  }

  function clearLocalView() {
    setMessages([]);
    setError('');
  }

  return (
    <div className="min-h-screen bg-[#0b0b11] text-white flex overflow-hidden">
      <aside className={cn(
        'fixed inset-y-0 left-0 z-40 w-72 bg-[#11111a] border-r border-white/10 p-3 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex items-center justify-between px-2 py-2">
          <div className="flex items-center gap-2 font-display font-bold text-lg">
            <div className="w-9 h-9 rounded-xl bg-mw-violet flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            MIDK AI
          </div>
          <button className="lg:hidden text-mw-text-secondary" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <button
          onClick={clearLocalView}
          className="mt-3 flex items-center gap-2 rounded-xl border border-white/10 px-3 py-3 text-sm hover:bg-white/5 transition-colors"
        >
          <PenLine className="w-4 h-4" /> Nouveau chat
        </button>

        <div className="mt-5 space-y-2">
          <p className="px-2 text-xs uppercase tracking-wide text-mw-text-tertiary font-bold">Spécialités</p>
          {starterMessages.map((item) => (
            <button
              key={item}
              onClick={() => sendMessage(item)}
              className="w-full text-left rounded-xl px-3 py-2.5 text-sm text-mw-text-secondary hover:bg-white/5 hover:text-white transition-colors"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-auto space-y-3">
          <a
            href="https://www.instagram.com/moh_end_267"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-mw-violet/25 to-mw-pink/25 border border-white/10 p-3 hover:border-mw-pink/50 transition-colors"
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <Instagram className="w-4 h-4" /> @moh_end_267
            </span>
            <ExternalLink className="w-4 h-4 text-mw-text-secondary" />
          </a>

          {onOpenClassicSite && (
            <button onClick={onOpenClassicSite} className="w-full rounded-xl bg-white/5 hover:bg-white/10 px-3 py-2.5 text-sm text-mw-text-secondary hover:text-white transition-colors">
              Ouvrir MIDK WORLD classique
            </button>
          )}

          <button onClick={() => logout()} className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 px-3 py-2.5 text-sm text-mw-text-secondary hover:text-white transition-colors">
            <LogOut className="w-4 h-4" /> Déconnexion
          </button>
        </div>
      </aside>

      {sidebarOpen && <button className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <main className="flex-1 min-w-0 flex flex-col h-screen">
        <header className="h-16 border-b border-white/10 bg-[#0b0b11]/90 backdrop-blur flex items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="font-display font-bold text-lg md:text-xl">MIDK AI</h1>
              <p className="text-xs text-mw-text-tertiary">Assistant étudiants étrangers en France</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm text-mw-text-secondary">
            <GraduationCap className="w-4 h-4 text-mw-violet" /> Connecté : {displayName}
          </div>
        </header>

        {showSubscribe && (
          <div className="mx-4 md:mx-6 mt-4 rounded-2xl border border-mw-pink/30 bg-mw-pink/10 px-4 py-3 flex items-center justify-between gap-3">
            <p className="text-sm text-white">
              Abonnez-vous à mon Instagram <span className="font-bold">@moh_end_267</span> pour suivre les nouveautés MIDK AI.
            </p>
            <div className="flex items-center gap-2">
              <a href="https://www.instagram.com/moh_end_267" target="_blank" rel="noreferrer" className="hidden sm:inline-flex rounded-xl bg-mw-pink px-3 py-2 text-xs font-bold text-white">
                S’abonner
              </a>
              <button onClick={() => setShowSubscribe(false)} className="text-mw-text-secondary hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        <section className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
          {messages.length === 0 && (
            <div className="min-h-full flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-20 h-20 rounded-3xl bg-gradient-to-br from-mw-violet to-mw-pink flex items-center justify-center shadow-glow mb-5"
              >
                <Sparkles className="w-10 h-10" />
              </motion.div>
              <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
                Bonjour {displayName}, je suis MIDK AI.
              </h2>
              <p className="text-mw-text-secondary mt-3 text-lg max-w-2xl">
                Je suis votre intelligence artificielle. Je peux vous aider pour quoi ?
              </p>

              <div className="grid md:grid-cols-2 gap-3 mt-8 w-full">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => sendMessage(prompt)}
                    className="text-left rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 px-4 py-4 text-sm text-mw-text-secondary hover:text-white transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="max-w-4xl mx-auto space-y-5">
            {messages.map((message) => {
              const isUser = message.role === 'user';
              return (
                <div key={message.id || `${message.role}-${message.content}`} className={cn('flex gap-3', isUser ? 'justify-end' : 'justify-start')}>
                  {!isUser && (
                    <div className="w-9 h-9 rounded-xl bg-mw-violet/20 text-mw-violet flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'max-w-[85%] rounded-3xl px-4 py-3 whitespace-pre-wrap leading-relaxed text-sm md:text-base',
                      isUser
                        ? 'bg-mw-violet text-white rounded-br-md'
                        : 'bg-white/[0.05] text-mw-text-primary border border-white/10 rounded-bl-md'
                    )}
                  >
                    {message.content}
                  </div>
                  {isUser && (
                    <div className="w-9 h-9 rounded-xl bg-mw-pink/20 text-mw-pink flex items-center justify-center flex-shrink-0">
                      <UserRound className="w-5 h-5" />
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex gap-3 justify-start">
                <div className="w-9 h-9 rounded-xl bg-mw-violet/20 text-mw-violet flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="bg-white/[0.05] border border-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-mw-text-secondary">
                  MIDK AI écrit...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </section>

        {error && <div className="max-w-4xl mx-auto w-full px-4 pb-2 text-sm text-mw-danger">{error}</div>}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
          className="px-4 md:px-6 pb-4"
        >
          <div className="max-w-4xl mx-auto rounded-3xl bg-white/[0.06] border border-white/10 p-2 flex gap-2 shadow-card">
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Message MIDK AI..."
              rows={1}
              className="flex-1 max-h-40 resize-none bg-transparent px-4 py-3 text-white placeholder:text-mw-text-tertiary focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-12 h-12 rounded-2xl bg-white text-black flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.02] transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-center text-xs text-mw-text-tertiary mt-2">
            MIDK AI peut se tromper. Vérifiez toujours les informations officielles pour la préfecture, CAF, CROUS et université.
          </p>
        </form>
      </main>
    </div>
  );
}
