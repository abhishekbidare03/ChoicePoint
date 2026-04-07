import { CONTEXTS } from '../utils/constants';
import { isLateNight } from '../utils/helpers';
import { useEffect } from 'react';

export default function ContextSlider({ selected, onSelect }) {
  useEffect(() => { if (isLateNight() && !selected) onSelect('late-night'); }, []);

  return (
    <section className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-sm">
      <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-4">Current Context Target</h2>
      <div className="flex flex-wrap gap-3">
        {CONTEXTS.map(({ key, label, color, text, border }) => {
          const active = selected === key;
          return (
            <button
              key={key}
              onClick={() => onSelect(key)}
              className={`px-5 py-3 rounded-xl transition-all duration-200 text-sm font-semibold border shadow-sm ${active ? `bg-gradient-to-br ${color} ${text} ${border} ring-2 ring-emerald-500/20` : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
