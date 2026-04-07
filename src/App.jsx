import { useState, useEffect } from 'react';
import { onAuthChange } from './services/firebase';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Insights from './pages/Insights';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import AuthGate from './components/AuthGate';
import OnboardingModal from './components/OnboardingModal';
import { getProfile } from './services/firebase';

export default function App() {
  const [user, setUser] = useState(undefined);
  const [page, setPage] = useState('home');
  const [profile, setProfile] = useState(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [fbReady, setFbReady] = useState(!!window.__firebase);

  useEffect(() => {
    if (window.__firebase) { setFbReady(true); return; }
    const handler = () => setFbReady(true);
    window.addEventListener('firebase-ready', handler);
    const timeout = setTimeout(() => setFbReady(true), 5000);
    return () => { window.removeEventListener('firebase-ready', handler); clearTimeout(timeout); };
  }, []);

  useEffect(() => {
    if (!fbReady) return;
    const unsub = onAuthChange(async (u) => {
      setUser(u);
      if (u) {
        try {
          // Add 3s timeout so Firestore doesn't hang the app
          const p = await Promise.race([
            getProfile(u.uid),
            new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 3000))
          ]);
          if (!p) setShowOnboarding(true);
          else setProfile(p);
        } catch (e) {
          console.warn('Profile fetch failed or timed out:', e);
          setShowOnboarding(true);
        }
      }
    });
    return unsub;
  }, [fbReady]);

  if (!fbReady || user === undefined) {
    return (
      <div className="min-h-screen bg-cp-bg flex items-center justify-center">
        <div className="relative text-center animate-fade-in">
          <h1 className="text-3xl font-bold gradient-text">ChoicePoint</h1>
          <p className="text-slate-500 text-sm mt-2">Loading interface...</p>
        </div>
      </div>
    );
  }

  if (!user) return <AuthGate />;

  const pages = { home: Home, profile: Profile, insights: Insights };
  const PageComponent = pages[page] || Home;

  return (
    <div className="min-h-screen bg-cp-bg text-slate-900 font-sans flex flex-col md:flex-row">
      <div className="md:w-64 md:flex-shrink-0 md:bg-white md:border-r border-slate-200">
        <Header user={user} page={page} isDesktop={true} />
        <div className="hidden md:block">
           <BottomNav page={page} setPage={setPage} isDesktop={true} />
        </div>
      </div>
      
      <main className="flex-1 w-full md:max-w-5xl md:mx-auto pb-24 md:pb-8 p-0 md:p-6">
        <div className="md:hidden"><Header user={user} page={page} isDesktop={false} /></div>
        <div className="p-4 md:p-0"><PageComponent user={user} profile={profile} setProfile={setProfile} /></div>
      </main>

      <div className="md:hidden">
        <BottomNav page={page} setPage={setPage} isDesktop={false} />
      </div>

      {showOnboarding && <OnboardingModal user={user} onComplete={(p) => { setProfile(p); setShowOnboarding(false); }} />}
    </div>
  );
}
