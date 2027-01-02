import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { MotionConfig } from 'motion/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DocumentModal } from './components/DocumentModal';
import { WeChatChatWidget } from './components/WeChatChatWidget';
import { HomeView } from './views/HomeView';
import { StudyHubView } from './views/StudyHubView';
import { VisaPRView } from './views/VisaPRView';
import { TutoringView } from './views/TutoringView';
import { AppealView } from './views/AppealView';
import { CountryView } from './views/CountryView';
import { ASSETS } from './data/assets';
import { NEWS_ARTICLES } from './data/mentorsAndReviews';
import { RESEARCH_REPORTS_33 } from './data/ausDeepData';
import { ALL_PRACTICAL_GUIDES, DETAILED_VISA_CASES } from './data/practicalGuidesData';
import { ART_RELATED_MODAL_POSTS } from './data/artAppealData';

export function App() {
  const [activeView, setActiveView] = useState('home');
  const [navRequest, setNavRequest] = useState({ view: 'home', ts: 0 });
  const [activeArticle, setActiveArticle] = useState(null);
  const [chatState, setChatState] = useState({ open: false, advisorKey: 'study' });

  const postIndex = useMemo(() => {
    const map = new Map();
    const list = [
      ...NEWS_ARTICLES,
      ...RESEARCH_REPORTS_33.map((r) => ({ ...r, cover: r.cover || ASSETS.newsCoverAus })),
      ...ALL_PRACTICAL_GUIDES,
      ...DETAILED_VISA_CASES,
      ...ART_RELATED_MODAL_POSTS.map((p) => ({ ...p, cover: p.cover || ASSETS.newsCoverAppeal })),
    ];
    list.forEach((p) => {
      if (p?.id) map.set(p.id, p.cover ? p : { ...p, cover: ASSETS.newsCoverAus });
    });
    return map;
  }, []);

  const handleOpenArticle = useCallback((post) => {
    if (!post) return;
    const normalized = post.cover ? post : { ...post, cover: ASSETS.newsCoverAus };
    setActiveArticle(normalized);
    if (normalized.id) {
      window.history.replaceState(null, '', `#post/${normalized.id}`);
    }
  }, []);

  const handleCloseArticle = useCallback(() => {
    setActiveArticle(null);
    if (window.location.hash.startsWith('#post/')) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash || '';
      if (hash.startsWith('#post/')) {
        const postId = decodeURIComponent(hash.slice('#post/'.length));
        const found = postIndex.get(postId);
        if (found) setActiveArticle(found);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [postIndex]);

  const handleOpenChat = useCallback((advisorKey = 'study') => {
    setChatState({ open: true, advisorKey });
  }, []);

  const handleCloseChat = useCallback(() => {
    setChatState((prev) => ({ ...prev, open: false }));
  }, []);

  const handleNavigate = useCallback((target) => {
    const req = typeof target === 'string' ? { view: target } : target || { view: 'home' };
    const nextView = req.view || 'home';
    setActiveView(nextView);
    setNavRequest({ ...req, view: nextView, ts: Date.now() });

    if (req.sectionId) {
      setTimeout(() => {
        const el = document.getElementById(req.sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 140);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => clearTimeout(id);
  }, [activeView]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#101828] antialiased selection:bg-[#f5c400]/45 selection:text-[#101828]">
        <Navbar
          activeView={activeView}
          onNavigate={handleNavigate}
          onOpenChat={handleOpenChat}
        />

        <main className="flex-1">
          {activeView === 'home' && (
            <HomeView
              onNavigate={handleNavigate}
              onOpenArticle={handleOpenArticle}
              onOpenChat={handleOpenChat}
            />
          )}
          {activeView === 'study' && (
            <StudyHubView
              navRequest={navRequest}
              onOpenArticle={handleOpenArticle}
              onOpenChat={handleOpenChat}
            />
          )}
          {activeView === 'visa' && (
            <VisaPRView
              navRequest={navRequest}
              onNavigate={handleNavigate}
              onOpenArticle={handleOpenArticle}
              onOpenChat={handleOpenChat}
              postLookup={postIndex}
            />
          )}
          {activeView === 'tutoring' && (
            <TutoringView
              onOpenArticle={handleOpenArticle}
              onOpenChat={handleOpenChat}
            />
          )}
          {activeView === 'appeal' && (
            <AppealView
              onOpenArticle={handleOpenArticle}
              onOpenChat={handleOpenChat}
            />
          )}
          {activeView === 'country' && (
            <CountryView
              onOpenArticle={handleOpenArticle}
              onOpenChat={handleOpenChat}
            />
          )}
        </main>

        <Footer onNavigate={handleNavigate} onOpenChat={handleOpenChat} />

        {/* Centered Desktop Document Window Reader Modal (Blurred Backdrop) */}
        <DocumentModal
          article={activeArticle}
          onClose={handleCloseArticle}
          onOpenChat={handleOpenChat}
        />

        {/* Floating Quick Dock & Zero-API WeChat Advisor Routing Chat */}
        <WeChatChatWidget
          isOpen={chatState.open}
          initialAdvisorKey={chatState.advisorKey}
          onOpen={handleOpenChat}
          onClose={handleCloseChat}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
