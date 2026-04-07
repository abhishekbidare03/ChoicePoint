import { useState } from 'react';
import { saveProfile } from '../services/firebase';

const GOALS = ['Weight Loss', 'Muscle Building', 'Cognitive Focus', 'Sustained Energy', 'Recovery'];
const RESTRICTIONS = ['None', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Keto'];

export default function OnboardingModal({ user, onComplete }) {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState('');
  const [restriction, setRestriction] = useState('None');
  const [saving, setSaving] = useState(false);

  const handleComplete = async () => {
    setSaving(true);
    const profile = { goal, restriction, displayName: user.displayName, createdAt: new Date().toISOString() };
    await saveProfile(user.uid, profile); onComplete(profile);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-scale-in">
        <div className="flex gap-2 justify-center mb-8">
          {[0, 1].map((i) => <div key={i} className={`h-2 rounded-full transition-all ${i === step ? 'w-8 bg-emerald-500' : 'w-2 bg-slate-200'}`} />)}
        </div>

        {step === 0 && (
          <div className="animate-fade-in text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Welcome, {user.displayName?.split(' ')[0]}</h2>
            <p className="text-slate-500 mb-8 font-medium">To personalize artificial reasoning, define your primary physiological objective.</p>
            <div className="grid grid-cols-1 gap-3">
              {GOALS.map((g) => (
                <button key={g} onClick={() => setGoal(g)} className={`p-4 rounded-xl text-sm font-bold transition-all shadow-sm ${goal === g ? 'bg-emerald-50 text-emerald-700 border-2 border-emerald-500' : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'}`}>
                  {g}
                </button>
              ))}
            </div>
            <button onClick={() => setStep(1)} disabled={!goal} className="w-full mt-6 py-4 rounded-xl font-bold bg-slate-900 text-white disabled:opacity-40 transition shadow-md hover:bg-slate-800">Proceed</button>
          </div>
        )}

        {step === 1 && (
          <div className="animate-fade-in text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Dietary Protocol</h2>
            <p className="text-slate-500 mb-8 font-medium">Specify active restrictions so the logic engine excludes invalid options.</p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {RESTRICTIONS.map((r) => (
                <button key={r} onClick={() => setRestriction(r)} className={`p-4 rounded-xl text-sm font-bold transition-all shadow-sm ${restriction === r ? 'bg-emerald-50 text-emerald-700 border-2 border-emerald-500' : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'}`}>
                  {r}
                </button>
              ))}
            </div>
            <button onClick={handleComplete} disabled={saving} className="w-full py-4 rounded-xl font-bold bg-emerald-600 text-white transition shadow-md hover:bg-emerald-500">
              {saving ? 'Initializing...' : 'Confirm System Setup'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
