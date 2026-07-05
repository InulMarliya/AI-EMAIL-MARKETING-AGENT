import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

const MESSAGES = [
  'Analyzing customer profiles...',
  'Extracting unique selling propositions...',
  'Crafting compelling marketing hooks...',
  'Structuring subject lines and headings...',
  'Optimizing content length and readability...',
  'Saving draft to MySQL database...',
];

export default function Loader({ text }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-12 glass-panel rounded-2xl text-center">
      <div className="relative mb-6">
        {/* Pulsing glow ring */}
        <div className="absolute -inset-2 rounded-full bg-indigo-500/20 blur-md animate-pulse" />
        <Loader2 className="h-12 w-12 text-indigo-500 animate-spin relative z-10" />
      </div>
      <h3 className="text-xl font-bold text-slate-100 mb-2">
        {text || 'Analyzing Details & Generating Email'}
      </h3>
      <p className="text-sm text-indigo-400 font-medium h-6 animate-pulse transition-all duration-300">
        {MESSAGES[index]}
      </p>
    </div>
  );
}
