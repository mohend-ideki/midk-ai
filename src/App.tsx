import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { pageTransition } from '@/lib/animations';
import { useFirebase } from '@/context/FirebaseContext';
import { AuthScreen } from '@/views/AuthScreen';
import { Topbar } from '@/components/Topbar';
import { HeroDashboard } from '@/components/HeroDashboard';
import { Stories } from '@/components/Stories';
import { SidebarLeft } from '@/components/SidebarLeft';
import { SidebarRight } from '@/components/SidebarRight';
import { MobileNav } from '@/components/MobileNav';
import { FeedView } from '@/views/FeedView';
import { CelebsView } from '@/views/CelebsView';
import { UsersView } from '@/views/UsersView';
import { PagesView } from '@/views/PagesView';
import { NewsView } from '@/views/NewsView';
import { MarketsView } from '@/views/MarketsView';
import { MarketplaceView } from '@/views/MarketplaceView';
import { StoreView } from '@/views/StoreView';
import { MessagesView } from '@/views/MessagesView';
import { ProfileView } from '@/views/ProfileView';
import { SettingsView } from '@/views/SettingsView';
import { AiChatView } from '@/views/AiChatView';
import type { ViewId } from '@/types';

const viewComponents: Record<ViewId, React.ComponentType> = {
  feed: FeedView,
  celebs: CelebsView,
  friends: UsersView,
  pages: PagesView,
  news: NewsView,
  markets: MarketsView,
  marketplace: MarketplaceView,
  store: StoreView,
  messages: MessagesView,
  profile: ProfileView,
  settings: SettingsView,
  ai: AiChatView,
};

// Using pageTransition from animations

function AppContent() {
  const { user, loading } = useFirebase();
  const [activeView, setActiveView] = useState<ViewId>('ai');

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  if (loading) {
    return (
      <div className="min-h-screen bg-mw-bg flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 border-2 border-mw-violet border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  const ActiveComponent = viewComponents[activeView];

  if (activeView === 'ai') {
    return (
      <div className="min-h-screen bg-mw-bg">
        <AnimatePresence mode="wait">
          <motion.div
            key="ai"
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          >
            <AiChatView onOpenClassicSite={() => setActiveView('feed')} />
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mw-bg">
      <Topbar />
      <HeroDashboard />
      <Stories />

      <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-5 pb-24 lg:pb-5">
        <div className="flex gap-5">
          <SidebarLeft activeView={activeView} onViewChange={setActiveView} />

          <main className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                variants={pageTransition}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
              >
                <ActiveComponent />
              </motion.div>
            </AnimatePresence>
          </main>

          <SidebarRight />
        </div>
      </div>

      <MobileNav activeView={activeView} onViewChange={setActiveView} />
    </div>
  );
}

function App() {
  return <AppContent />;
}

export default App;
