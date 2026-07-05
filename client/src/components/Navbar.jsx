import { Link, useLocation } from 'react-router-dom';
import { Mail, PlusCircle, History, Sparkles } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-900 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="bg-gradient-to-tr from-indigo-500 to-violet-600 p-2 rounded-xl shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
            <Mail className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-md leading-none bg-gradient-to-r from-white via-indigo-100 to-indigo-300 bg-clip-text text-transparent flex items-center gap-1">
              AI Email Agent <Sparkles className="h-3 w-3 text-indigo-400 animate-pulse" />
            </span>
            <span className="text-[10px] text-slate-500 mt-0.5">Marketing Copilot</span>
          </div>
        </Link>

        <nav className="flex items-center space-x-1 sm:space-x-2">
          <Link
            to="/"
            className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-all duration-200 ${
              isActive('/')
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-inner'
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60 border border-transparent'
            }`}
          >
            <span>Home</span>
          </Link>

          <Link
            to="/generate"
            className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-1.5 transition-all duration-200 ${
              isActive('/generate')
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-inner'
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60 border border-transparent'
            }`}
          >
            <PlusCircle className="h-4 w-4" />
            <span>Generate Email</span>
          </Link>

          <Link
            to="/history"
            className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-1.5 transition-all duration-200 ${
              isActive('/history')
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-inner'
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60 border border-transparent'
            }`}
          >
            <History className="h-4 w-4" />
            <span>Email History</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
