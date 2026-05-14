import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageSquare } from 'lucide-react';
import { useFirebase } from '@/context/FirebaseContext';

export function MessagesView() {
  const { messages, sendMessage, listenMessages } = useFirebase();
  const [text, setText] = useState('');

  useEffect(() => {
    const unsub = listenMessages();
    return () => unsub();
  }, []);

  const handleSend = async () => {
    if (!text.trim()) return;
    await sendMessage(text.trim());
    setText('');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="eyebrow">Messagerie</p>
        <h2 className="font-display font-bold text-white text-2xl mb-1">Messages</h2>
        <p className="text-sm text-mw-text-secondary">Messagerie personnelle simple liée au compte connecté.</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-mw p-4">
        {/* Input */}
        <div className="flex gap-3 mb-4">
          <input
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, 300))}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Écrire une note/message..."
            maxLength={300}
            className="input-mw flex-1 text-sm"
          />
          <button
            onClick={handleSend}
            disabled={!text.trim()}
            className="btn-primary px-4 disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Messages List */}
        <div className="space-y-2 max-h-[500px] overflow-y-auto">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-mw-text-muted">
              <MessageSquare className="w-8 h-8 mb-2 opacity-40" />
              <p className="text-sm">Aucun message encore</p>
            </div>
          ) : (
            messages.map((msg, i) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="bg-mw-elevated rounded-xl p-3 border border-mw-border-subtle"
              >
                <p className="text-sm text-mw-text-secondary">{msg.text}</p>
                <p className="text-[10px] text-mw-text-muted mt-1">
                  {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleString('fr-FR') : 'Maintenant'}
                </p>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
