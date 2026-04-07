import { useState } from 'react';
import { saveProfile } from '../services/firebase';

const GOALS = ['Weight Management', 'Muscle Synthesis', 'Mental Clarity', 'Sustained Energy', 'Recovery/Sleep', 'Macronutrient Balance'];
const RESTRICTIONS = ['None', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Ketogenic', 'Halal'];

export default function Profile({ user, profile, setProfile }) {
  const [goal, setGoal] = useState(profile?.goal || '');
  const [restriction, setRestriction] = useState(profile?.restriction || 'None');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    const updated = { goal, restriction, displayName: user.displayName };
    await saveProfile(user.uid, updated);
    setProfile(updated);
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-5">
        {user?.photoURL ? <img src={user.photoURL} alt="Profile" className="w-16 h-16 rounded-full shadow-sm" /> : 
        <div className="w-16 h-16 rounded-full bg-slate-100 flex justify-center items-center font-bold text-xl text-slate-500">{user?.displayName?.[0] || 'U'}</div>}
        <div>
          <h2 className="font-bold text-slate-900 text-xl">{user?.displayName}</h2>
          <p className="text-slate-500 text-sm">{user?.email}</p>
        </div>
      </div>

      <section>
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-4">Primary Objective</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {GOALS.map((g) => (
             <button key={g} onClick={() => setGoal(g)} className={`px-4 py-3 rounded-xl border text-left text-sm font-medium transition-all shadow-sm ${goal === g ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
               {g}
             </button>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-4">Dietary Specifications</h3>
        <div className="flex flex-wrap gap-3">
          {RESTRICTIONS.map((r) => (
             <button key={r} onClick={() => setRestriction(r)} className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all shadow-sm ${restriction === r ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
               {r}
             </button>
          ))}
        </div>
      </section>

      <button onClick={handleSave} disabled={saving || !goal} className="w-full md:w-auto md:px-8 bg-slate-900 text-white rounded-xl py-4 font-semibold shadow-md active:scale-[0.98] transition-all disabled:opacity-50">
        {saving ? 'Updating...' : saved ? 'Successfully Updated' : 'Save Configuration'}
      </button>
    </div>
  );
}
