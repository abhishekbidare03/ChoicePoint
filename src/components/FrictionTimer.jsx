import { useState, useEffect } from 'react';
import { formatTimer } from '../utils/helpers';
import { FRICTION_TIMER_SECONDS as DURATION } from '../utils/constants';

export default function FrictionTimer({ onComplete, onDismiss }) {
  const [seconds, setSeconds] = useState(DURATION || 300);
  const [phase, setPhase] = useState('water'); 

  useEffect(() => {
    if (phase !== 'counting') return;
    if (seconds <= 0) { setPhase('done'); return; }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, seconds]);

  const progress = 1 - seconds / (DURATION || 300);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl animate-scale-in">

        {phase === 'water' && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-extrabold text-slate-800 mb-3">Impulse Interceptor</h2>
            <p className="text-slate-600 font-medium leading-relaxed mb-8">
              Biological parameters suggest this is an emotional, not nutritional query. Please consume 250ml of water to eliminate dehydration variables before proceeding.
            </p>
            <button onClick={() => setPhase('counting')} className="w-full py-4 rounded-xl font-bold bg-indigo-600 text-white shadow-md hover:bg-indigo-500 transition mb-4">
              Water Consumed. Initiate Verification.
            </button>
            <button onClick={onDismiss} className="text-sm text-slate-400 font-semibold hover:text-slate-600 transition">Override Protocol</button>
          </div>
        )}

        {phase === 'counting' && (
          <div className="animate-fade-in">
            <div className="relative w-36 h-36 mx-auto mb-8">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
                <circle cx="64" cy="64" r="54" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                <circle cx="64" cy="64" r="54" fill="none" stroke="#4f46e5" strokeWidth="10" strokeDasharray={`${progress * 339.3} 339.3`} strokeLinecap="round" style={{ transition: 'stroke-dasharray 1s linear' }} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-extrabold text-slate-800 tabular-nums">{formatTimer(seconds)}</span>
              </div>
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-3">Verification Phase</h2>
            <p className="text-slate-500 font-medium mb-6">Evaluating physiological requirements...</p>
            <button onClick={onDismiss} className="text-sm text-rose-500 font-bold hover:text-rose-600 transition">Force Termination</button>
          </div>
        )}

        {phase === 'done' && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-extrabold text-slate-800 mb-3">Verification Complete</h2>
            <p className="text-slate-600 font-medium leading-relaxed mb-8">Constraint check passed. Displaying relevant metabolic options.</p>
            <button onClick={onComplete} className="w-full py-4 rounded-xl font-bold bg-emerald-600 text-white shadow-md hover:bg-emerald-500 transition">
              Process Evaluation
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
