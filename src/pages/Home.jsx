import { useState, useCallback } from 'react';
import Camera from '../components/Camera';
import ContextSlider from '../components/ContextSlider';
import ResultCard from '../components/ResultCard';
import FrictionTimer from '../components/FrictionTimer';
import { analyzeMenu, analyzeMenuText, getContextNudge } from '../services/api';
import { saveChoice } from '../services/firebase';
import { isLateNight } from '../utils/helpers';

const JUNK_KEYWORDS = ['pizza', 'burger', 'fries', 'chips', 'chocolate', 'cake', 'ice cream', 'soda', 'donut', 'cookie'];
const isJunkFood = (text) => JUNK_KEYWORDS.some((k) => text.toLowerCase().includes(k));

export default function Home({ user, profile }) {
  const [context, setContext] = useState('');
  const [imageBlob, setImageBlob] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [nudge, setNudge] = useState(null);
  const [showFriction, setShowFriction] = useState(false);
  const [pendingText, setPendingText] = useState('');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const prefs = profile?.restriction !== 'None' ? profile?.restriction : '';

  const runAnalysis = useCallback(async ({ blob, text } = {}) => {
    setLoading(true); setError(''); setResult(null);
    try {
      const data = blob ? await analyzeMenu(blob, context || 'default', prefs) : await analyzeMenuText(text, context || 'default', prefs);
      setResult(data);
      getContextNudge(context || 'default', []).then(setNudge).catch(() => {});
    } catch (e) { setError('Analysis request failed. Please check your connection and try again.'); }
    finally { setLoading(false); }
  }, [context, prefs]);

  const handleCapture = useCallback((blob) => { setImageBlob(blob); if (blob) runAnalysis({ blob }); }, [runAnalysis]);
  const handleTextFallback = useCallback((text) => {
    if (isLateNight() && isJunkFood(text)) { setPendingText(text); setShowFriction(true); }
    else { runAnalysis({ text }); }
  }, [runAnalysis]);

  const handleFrictionComplete = () => { setShowFriction(false); runAnalysis({ text: pendingText }); };
  const handleSave = async () => {
    if (!user || !result || saved) return;
    try { await saveChoice(user.uid, { context, result }); setSaved(true); setTimeout(() => setSaved(false), 3000); } catch {}
  };

  return (
    <div className="space-y-6">
      {nudge && (
        <div className="bg-violet-50 text-violet-800 border-l-4 border-violet-500 rounded-r-2xl p-4 animate-slide-up shadow-sm">
          <p className="text-sm font-medium leading-relaxed">{nudge.nudge}</p>
          {nudge.suggestion && <p className="text-xs font-semibold mt-2">Recommended: {nudge.suggestion}</p>}
          {nudge.science && <p className="text-xs mt-1 opacity-80">{nudge.science}</p>}
          <button onClick={() => setNudge(null)} className="absolute top-2 right-3 text-violet-400 hover:text-violet-600">✕</button>
        </div>
      )}

      <ContextSlider selected={context} onSelect={setContext} />
      <Camera onCapture={handleCapture} onFallback={handleTextFallback} />

      {loading && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col items-center gap-4 animate-fade-in shadow-sm">
          <div className="w-10 h-10 rounded-full border-4 border-slate-100 border-t-emerald-500 animate-spin" />
          <p className="text-slate-500 text-sm font-medium">Analyzing food content and nutritional profiles...</p>
        </div>
      )}

      {error && <div className="bg-rose-50 border border-rose-200 text-rose-600 rounded-2xl p-4 text-sm text-center">{error}</div>}
      {result && !loading && <ResultCard data={result} onSave={handleSave} />}

      {saved && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-xl animate-slide-up">
          Saved to history
        </div>
      )}

      {!loading && !result && !imageBlob && (
        <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
          <p className="text-slate-500 text-sm">Capture structural elements or type menu availability<br/>to receive contextual AI recommendations.</p>
        </div>
      )}

      {showFriction && <FrictionTimer onComplete={handleFrictionComplete} onDismiss={() => { setShowFriction(false); runAnalysis({ text: pendingText }); }} />}
    </div>
  );
}
