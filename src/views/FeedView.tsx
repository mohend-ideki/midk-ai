import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share2, Trash2, Send } from 'lucide-react';
import { useFirebase } from '@/context/FirebaseContext';
import { Avatar } from '@/components/Avatar';
import { CELEB_POSTS } from '@/data/staticData';
import { formatNum } from '@/data/staticData';

export function FeedView() {
  const { profile, posts, publishPost, likePost, deletePost, listenPosts, updateCounters } = useFirebase();
  const [postText, setPostText] = useState('');
  const [localLikes, setLocalLikes] = useState<Record<string, { count: number; liked: boolean }>>({});

  useEffect(() => {
    const unsub = listenPosts();
    updateCounters();
    return () => unsub();
  }, []);

  const handlePublish = async () => {
    if (!postText.trim()) return;
    await publishPost(postText.trim());
    setPostText('');
    updateCounters();
  };

  const handleCelebLike = (postId: string, originalLikes: number) => {
    setLocalLikes(prev => {
      const current = prev[postId] || { count: originalLikes, liked: false };
      return {
        ...prev,
        [postId]: {
          count: current.liked ? originalLikes : originalLikes + 1,
          liked: !current.liked
        }
      };
    });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* Composer */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-mw p-4 mb-4">
        <div className="flex gap-3">
          <Avatar name={profile?.displayName || 'User'} size="md" />
          <div className="flex-1">
            <textarea
              value={postText}
              onChange={(e) => setPostText(e.target.value.slice(0, 500))}
              placeholder="Publier une information, une idée, une annonce..."
              rows={3}
              className="w-full bg-transparent text-mw-text-primary placeholder:text-mw-text-muted resize-none focus:outline-none text-sm leading-relaxed"
            />
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-mw-border-subtle">
              <span className="text-xs text-mw-text-muted font-medium">{postText.length}/500</span>
              <button
                onClick={handlePublish}
                disabled={!postText.trim()}
                className="btn-primary flex items-center gap-2 text-sm px-5 py-2 disabled:opacity-40"
              >
                <Send className="w-3.5 h-3.5" />
                Publier
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Celebrity Posts */}
      <div className="mb-2 px-1">
        <p className="eyebrow">En ce moment</p>
        <h3 className="font-display font-bold text-white text-base mb-3">Posts des célébrités</h3>
      </div>

      {CELEB_POSTS.map((post, idx) => {
        const likeState = localLikes[post.id] || { count: post.likes, liked: false };
        return (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.03 }}
            className="card-mw p-4 mb-3 border-l-[3px] border-l-mw-violet"
          >
            <div className="flex items-start gap-3 mb-3">
              <Avatar name={post.displayName} size="md" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <strong className="text-white font-semibold text-sm">{post.displayName}</strong>
                  <svg className="w-3.5 h-3.5 text-mw-violet flex-none" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  <span className="text-mw-text-muted text-xs">{post.time}</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-mw-text-secondary leading-relaxed whitespace-pre-wrap mb-3">
              {post.text}
            </p>
            {post.image && (
              <img
                src={post.image}
                alt=""
                loading="lazy"
                className="w-full max-h-[340px] object-cover rounded-xl mb-3"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            )}
            <div className="flex items-center gap-4 pt-2 border-t border-mw-border-subtle">
              <button
                onClick={() => handleCelebLike(post.id, post.likes)}
                className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                  likeState.liked ? 'text-mw-danger' : 'text-mw-text-tertiary hover:text-mw-danger'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${likeState.liked ? 'fill-current' : ''}`} />
                {formatNum(likeState.count)}
              </button>
              <span className="flex items-center gap-1.5 text-xs text-mw-text-tertiary">
                <MessageCircle className="w-3.5 h-3.5" />
                {formatNum(post.comments)}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-mw-text-tertiary">
                <Share2 className="w-3.5 h-3.5" />
                {formatNum(post.shares)}
              </span>
            </div>
          </motion.article>
        );
      })}

      {/* User Posts */}
      <div className="mb-2 px-1 mt-6">
        <p className="eyebrow">Communauté</p>
        <h3 className="font-display font-bold text-white text-base mb-3">Posts des membres</h3>
      </div>

      {posts.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-mw p-8 text-center">
          <p className="text-mw-text-secondary text-sm">Aucun post encore. Sois le premier à publier !</p>
        </motion.div>
      ) : (
        posts.map((post, idx) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.03 }}
            className="card-mw p-4 mb-3"
          >
            <div className="flex items-start gap-3 mb-3">
              <Avatar name={post.authorName} size="md" />
              <div className="flex-1 min-w-0">
                <strong className="text-white font-semibold text-sm block">{post.authorName}</strong>
                <span className="text-mw-text-muted text-xs">
                  @{post.authorUsername} · {post.createdAt?.toDate ? post.createdAt.toDate().toLocaleString('fr-FR') : 'Maintenant'}
                </span>
              </div>
            </div>
            <p className="text-sm text-mw-text-secondary leading-relaxed whitespace-pre-wrap mb-3">
              {post.text}
            </p>
            <div className="flex items-center gap-4 pt-2 border-t border-mw-border-subtle">
              <button
                onClick={() => likePost(post.id)}
                className="flex items-center gap-1.5 text-xs text-mw-text-tertiary hover:text-mw-danger font-semibold transition-colors"
              >
                <Heart className="w-3.5 h-3.5" />
                {post.likes || 0}
              </button>
              <button
                onClick={() => deletePost(post.id)}
                className="flex items-center gap-1.5 text-xs text-mw-text-tertiary hover:text-mw-danger font-semibold transition-colors ml-auto"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.article>
        ))
      )}
    </motion.div>
  );
}
