import { scoreColor, scoreStroke } from '../utils/helpers';

function ScoreRing({ score }) {
  const r = 20, c = 2 * Math.PI * r;
  const dash = (score / 100) * c;
  return (
    <div className="score-ring w-14 h-14 flex-none">
      <svg width="56" height="56" viewBox="0 0 56 56">
        <circle cx="28" cy="28" r={r} fill="none" stroke="#f1f5f9" strokeWidth="4" />
        <circle cx="28" cy="28" r={r} fill="none" stroke={scoreStroke(score)} strokeWidth="4"
          strokeDasharray={`${dash} ${c}`} strokeLinecap="round" style={{ transition: 'stroke-dasharray 1s ease' }} />
      </svg>
      <span className={`value font-bold ${scoreColor(score)}`}>{score}</span>
    </div>
  );
}

export default function ResultCard({ data, onSave }) {
  if (!data) return null;
  const { recommendations = [], avoid = [], tip } = data;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-3">Top Recommendations</h3>
        <div className="grid gap-4 md:grid-cols-1">
          {recommendations.map((item, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-5 shadow-sm transition-all hover:shadow-md animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-900 text-lg">{item.name}</p>
                <p className="text-slate-600 text-sm mt-1">{item.reason}</p>
              </div>
              <ScoreRing score={item.score} />
            </div>
          ))}
        </div>
      </div>

      {avoid.length > 0 && (
        <div className="pt-4 border-t border-slate-200">
           <h3 className="text-sm font-bold text-rose-800 uppercase tracking-wide mb-3">Items to Reconsider</h3>
           <div className="space-y-3">
             {avoid.map((item, i) => (
               <div key={i} className="bg-rose-50 border border-rose-100 rounded-xl p-4 flex flex-col gap-1">
                 <p className="font-semibold text-rose-900">{item.name}</p>
                 <p className="text-sm text-rose-700 leading-relaxed">{item.reason}</p>
               </div>
             ))}
           </div>
        </div>
      )}

      {tip && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 shadow-sm mt-6">
           <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wide mb-2">Health Insight</h4>
           <p className="text-indigo-900 text-sm font-medium">{tip}</p>
        </div>
      )}

      {onSave && (
        <button onClick={onSave} className="w-full bg-slate-900 text-white rounded-xl py-4 font-semibold hover:bg-slate-800 active:scale-[0.98] transition-all shadow-md">
          Save Record to History
        </button>
      )}
    </div>
  );
}
