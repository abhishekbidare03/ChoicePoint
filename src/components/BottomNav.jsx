const NAV_ITEMS = [
  { key: 'home', label: 'Decisions' },
  { key: 'insights', label: 'Analytics' },
  { key: 'profile', label: 'Settings' },
];

export default function BottomNav({ page, setPage, isDesktop }) {
  if (isDesktop) {
    return (
      <nav className="flex flex-col gap-2 p-4 mt-2">
        {NAV_ITEMS.map(({ key, label }) => (
          <button key={key} onClick={() => setPage(key)} className={`text-left px-4 py-3 rounded-xl transition-all font-medium text-sm border ${page === key ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'text-slate-600 border-transparent hover:bg-slate-50'}`}>
            {label}
          </button>
        ))}
      </nav>
    );
  }

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 z-50">
      <div className="flex items-center justify-around p-2">
        {NAV_ITEMS.map(({ key, label }) => (
          <button key={key} onClick={() => setPage(key)} className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${page === key ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500'}`}>
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
