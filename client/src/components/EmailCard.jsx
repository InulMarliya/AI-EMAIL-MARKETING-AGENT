import { useState, useEffect } from 'react';
import { Copy, Download, Save, RefreshCw, Check } from 'lucide-react';

export default function EmailCard({ emailData, onSave, onRegenerate, isSaving }) {
  const [subject, setSubject] = useState('');
  const [greeting, setGreeting] = useState('');
  const [body, setBody] = useState('');
  const [cta, setCta] = useState('');
  const [copied, setCopied] = useState(false);

  // Synchronize internal state with changes from incoming email data
  useEffect(() => {
    if (emailData?.generated_email) {
      try {
        const parsed = typeof emailData.generated_email === 'string'
          ? JSON.parse(emailData.generated_email)
          : emailData.generated_email;
        
        setSubject(parsed.subject || '');
        setGreeting(parsed.greeting || '');
        setBody(parsed.body || '');
        setCta(parsed.cta || '');
      } catch (e) {
        // Fallback for simple string outputs
        setSubject('');
        setGreeting('');
        setBody(emailData.generated_email || '');
        setCta('');
      }
    } else {
      setSubject('');
      setGreeting('');
      setBody('');
      setCta('');
    }
  }, [emailData]);

  if (!emailData) {
    return (
      <div className="glass-panel p-8 rounded-2xl flex flex-col items-center justify-center text-center h-full border border-slate-800/80 border-dashed">
        <div className="p-4 bg-slate-950 rounded-2xl mb-4 border border-slate-900 flex items-center justify-center">
          <svg className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 19v-8.93a2 2 0 01.89-1.664l8-5.333a2 2 0 012.22 0l8 5.333A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-2.25-1.5a2 2 0 00-2.22 0l-2.25 1.5" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-300 mb-1">No Email Generated Yet</h3>
        <p className="text-sm text-slate-500 max-w-xs">Fill out the variables form and click the button to generate your personalized campaign.</p>
      </div>
    );
  }

  const getFullCompiledEmail = () => {
    return `Subject: ${subject}\n\n${greeting}\n\n${body}\n\n${cta}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getFullCompiledEmail());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([getFullCompiledEmail()], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `${emailData.customer_name || 'marketing'}_email_campaign.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleSave = () => {
    const updatedEmailObj = {
      subject,
      greeting,
      body,
      cta
    };
    onSave(emailData.id, updatedEmailObj);
  };

  return (
    <div className="glass-panel rounded-2xl border border-slate-900 overflow-hidden flex flex-col h-full shadow-2xl">
      {/* Editor Header */}
      <div className="bg-slate-950/60 px-6 py-4 border-b border-slate-900 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Interactive Copy Editor</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-semibold">{emailData.tone}</span>
          <span className="text-[10px] text-slate-500 font-mono">ID: #{emailData.id}</span>
        </div>
      </div>

      {/* Editor Body */}
      <div className="p-6 sm:p-8 flex-grow space-y-5">
        <div>
          <label className="block text-[10px] font-bold text-indigo-400/80 uppercase tracking-wider mb-1.5">Subject Line</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-4 py-2.5 text-slate-100 font-semibold focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all text-sm shadow-inner"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-indigo-400/80 uppercase tracking-wider mb-1.5">Greeting</label>
          <input
            type="text"
            value={greeting}
            onChange={(e) => setGreeting(e.target.value)}
            className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all text-sm shadow-inner"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-indigo-400/80 uppercase tracking-wider mb-1.5">Email Body</label>
          <textarea
            rows={7}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all text-sm leading-relaxed shadow-inner resize-none"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-indigo-400/80 uppercase tracking-wider mb-1.5">Call to Action (CTA)</label>
          <input
            type="text"
            value={cta}
            onChange={(e) => setCta(e.target.value)}
            className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-4 py-2.5 text-indigo-300 font-medium focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all text-sm shadow-inner"
          />
        </div>
      </div>

      {/* Editor Controls */}
      <div className="bg-slate-950/60 p-4 sm:p-6 border-t border-slate-900 flex flex-col sm:flex-row gap-3 items-center justify-between mt-auto">
        {onRegenerate && (
          <button
            type="button"
            onClick={onRegenerate}
            className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Regenerate</span>
          </button>
        )}

        <div className="flex w-full sm:w-auto gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-850 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] disabled:scale-100"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{isSaving ? 'Saving...' : 'Save'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
