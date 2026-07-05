import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Mail, Zap, Database, Edit3 } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div 
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-indigo-500 to-violet-700 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'
          }}
        />
      </div>

      <div className="py-12 sm:py-20 lg:py-24 text-center">
        <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full px-4 py-1.5 text-indigo-400 text-sm font-semibold mb-8 animate-pulse">
          <Sparkles className="h-4 w-4" />
          <span>Powered by Google Gemini AI 1.5 Flash</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-b from-white via-indigo-100 to-indigo-300 bg-clip-text text-transparent max-w-4xl mx-auto leading-tight">
          Create Personalized Marketing Copy Instantly
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Unlock high-converting, personalized email campaigns tailored for your customers, products, and offers. Persistently saved and fully customisable.
        </p>

        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            to="/generate"
            className="group px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>Start Generating</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/history"
            className="px-6 py-3.5 bg-slate-900 border border-slate-800 hover:bg-slate-800/80 text-slate-300 font-semibold rounded-xl transition-all duration-200"
          >
            View Saved Campaigns
          </Link>
        </div>
      </div>

      {/* Feature Section */}
      <div className="mt-16 sm:mt-24 border-t border-slate-900 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 rounded-2xl border border-slate-900 hover:border-indigo-500/30 transition-all duration-300 group hover:-translate-y-1">
            <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 w-fit rounded-xl mb-6 group-hover:scale-110 transition-transform">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-200 mb-2">Instant Generation</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Input customer, company, and offer details. Gemini AI writes hyper-personalized emails tailored specifically for your target audience.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl border border-slate-900 hover:border-indigo-500/30 transition-all duration-300 group hover:-translate-y-1">
            <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 w-fit rounded-xl mb-6 group-hover:scale-110 transition-transform">
              <Edit3 className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-200 mb-2">Sandbox Editing</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Don't like parts of the output? Edit Subject, Greeting, Body, and Call to Action directly in our interactive editor card, then save your changes.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl border border-slate-900 hover:border-indigo-500/30 transition-all duration-300 group hover:-translate-y-1">
            <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 w-fit rounded-xl mb-6 group-hover:scale-110 transition-transform">
              <Database className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-200 mb-2">MySQL Archival</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Every copy is saved in a local or cloud database. Look up, copy, download, update, or prune history in seconds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
