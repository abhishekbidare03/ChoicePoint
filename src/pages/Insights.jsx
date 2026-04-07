import { useState, useEffect } from 'react';
import { getChoices } from '../services/firebase';
import { CONTEXTS } from '../utils/constants';
import { scoreColor } from '../utils/helpers';

export default function Insights({ user }) {
  const [choices, setChoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getChoices(user.uid, 50).then(setChoices).catch(() => setChoices([])).finally(() => setLoading(false));
  }, [user]);

  const contextCounts = choices.reduce((acc, c) => { acc[c.context] = (acc[c.context] || 0) + 1; return acc; }, {});
  const topContextKey = Object.keys(contextCounts).length ? Object.entries(contextCounts).sort((a,b) => b[1]-a[1])[0][0] : null;
  const topContextLabel = CONTEXTS.find(c => c.key === topContextKey)?.label || '—';
  
  const allScores = choices.flatMap((c) => c.result?.recommendations?.map((r) => r.score) || []);
  const avgScore = allScores.length ? Math.round(allScores.reduce((a,b) => a+b,0) / allScores.length) : null;

  if (loading) return <div className="p-10 flex justify-center"><div className="w-8 h-8 rounded-full border-4 border-slate-200 border-t-emerald-500 animate-spin" /></div>;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center md:items-start">
           <span className="text-slate-500 text-sm font-semibold uppercase tracking-wide">Decisions Logged</span>
           <span className="text-4xl font-extrabold text-slate-800 mt-2">{choices.length}</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center md:items-start">
           <span className="text-slate-500 text-sm font-semibold uppercase tracking-wide">Average Score</span>
           <span className="text-4xl font-extrabold text-slate-800 mt-2">{avgScore !== null ? avgScore : '—'}</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center md:items-start">
           <span className="text-slate-500 text-sm font-semibold uppercase tracking-wide">Primary Context</span>
           <span className="text-2xl font-bold text-emerald-700 mt-2 mt-auto pb-1">{topContextLabel}</span>
        </div>
      </div>

      {Object.keys(contextCounts).length > 0 && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
           <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-6">Historical Context Distribution</h3>
           <div className="space-y-4">
             {CONTEXTS.filter(c => contextCounts[c.key]).map(({ key, label, color }) => {
               const count = contextCounts[key] || 0;
               const pct = Math.round((count / choices.length) * 100);
               return (
                 <div key={key}>
                   <div className="flex justify-between text-sm mb-1"><span className="font-semibold text-slate-700">{label}</span><span className="text-slate-500">{pct}% ({count})</span></div>
                   <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                     <div className={`h-full bg-gradient-to-r ${color}`} style={{ width: `${pct}%` }} />
                   </div>
                 </div>
               );
             })}
           </div>
        </section>
      )}

      <section>
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-4">Chronological Log</h3>
        {choices.length === 0 ? <p className="text-slate-500">No records available.</p> : (
          <div className="space-y-3">
             {choices.slice(0, 10).map((choice, i) => {
               const top = choice.result?.recommendations?.[0];
               const ctx = CONTEXTS.find(c => c.key === choice.context);
               const ts = choice.timestamp?.toDate?.() || new Date();
               return (
                 <div key={choice.id || i} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-sm">
                   <div>
                     <p className="font-semibold text-slate-900">{top?.name || 'Unspecified Choice'}</p>
                     <p className="text-sm text-slate-500">{ctx?.label || choice.context} • {ts.toLocaleDateString()}</p>
                   </div>
                   {top?.score && <span className={`font-extrabold text-lg ${scoreColor(top.score)}`}>{top.score}</span>}
                 </div>
               );
             })}
          </div>
        )}
      </section>
    </div>
  );
}
