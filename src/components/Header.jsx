import { signOutUser } from '../services/firebase';
import { getGreeting } from '../utils/helpers';

const PAGE_TITLES = { home: null, profile: 'Profile Settings', insights: 'Analytics Dashboard' };

export default function Header({ user, page, isDesktop }) {
  const title = PAGE_TITLES[page];

  return (
    <header className={`sticky top-0 z-50 ${isDesktop ? 'p-6 hidden md:block' : 'bg-white/90 backdrop-blur border-b border-slate-200 px-4 py-3 md:hidden'}`}>
      <div className={`flex ${isDesktop ? 'flex-col gap-8 items-start' : 'items-center justify-between'}`}>
        <div>
          {title && !isDesktop ? (
            <h1 className="font-bold text-slate-800 text-lg">{title}</h1>
          ) : (
            <>
              <h1 className="font-bold gradient-text text-xl md:text-2xl">ChoicePoint</h1>
              <p className="text-slate-500 text-xs mt-1 md:mt-2">{getGreeting()}</p>
            </>
          )}
        </div>

        <button onClick={signOutUser} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full pl-2 pr-3 py-1.5 hover:bg-slate-100 transition-all">
          {user?.photoURL ? (
            <img src={user.photoURL} alt="avatar" className="w-6 h-6 rounded-full" />
          ) : (
            <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-xs text-emerald-700 font-bold">
              {user?.displayName?.[0] || 'U'}
            </div>
          )}
          <span className="text-xs text-slate-700 font-medium">
            {user?.displayName?.split(' ')[0] || 'User'}
          </span>
        </button>
      </div>
    </header>
  );
}
