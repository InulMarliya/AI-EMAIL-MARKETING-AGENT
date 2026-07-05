export default function EmailForm({ formData, setFormData, onSubmit, loading }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form className="glass-panel p-6 sm:p-8 rounded-2xl flex flex-col space-y-6" onSubmit={onSubmit}>
      <div>
        <h2 className="text-2xl font-bold text-slate-100 mb-1">Campaign Variables</h2>
        <p className="text-sm text-slate-400">Configure parameters to customize the AI generated output.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2" htmlFor="customerName">
            Customer Name
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            required
            placeholder="e.g. John Doe"
            value={formData.customerName || ''}
            onChange={handleChange}
            className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2" htmlFor="companyName">
            Company Name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            placeholder="e.g. WellNexus Inc."
            value={formData.companyName || ''}
            onChange={handleChange}
            className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2" htmlFor="productName">
            Product Name
          </label>
          <input
            id="productName"
            name="productName"
            type="text"
            required
            placeholder="e.g. Health Tracker Pro"
            value={formData.productName || ''}
            onChange={handleChange}
            className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2" htmlFor="offerDetails">
            Offer Details
          </label>
          <input
            id="offerDetails"
            name="offerDetails"
            type="text"
            required
            placeholder="e.g. 30% discount / 30-day trial"
            value={formData.offerDetails || ''}
            onChange={handleChange}
            className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2" htmlFor="productDescription">
          Product Description
        </label>
        <textarea
          id="productDescription"
          name="productDescription"
          required
          rows={3}
          placeholder="Describe your product's core value and features..."
          value={formData.productDescription || ''}
          onChange={handleChange}
          className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all text-sm resize-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2" htmlFor="tone">
            Email Tone
          </label>
          <select
            id="tone"
            name="tone"
            value={formData.tone || 'Professional'}
            onChange={handleChange}
            className="w-full bg-slate-950 border border-slate-800/85 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all text-sm cursor-pointer"
          >
            <option value="Professional">Professional</option>
            <option value="Friendly">Friendly</option>
            <option value="Casual">Casual</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2" htmlFor="emailLength">
            Email Length
          </label>
          <select
            id="emailLength"
            name="emailLength"
            value={formData.emailLength || 'Medium'}
            onChange={handleChange}
            className="w-full bg-slate-950 border border-slate-800/85 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all text-sm cursor-pointer"
          >
            <option value="Short">Short</option>
            <option value="Medium">Medium</option>
            <option value="Long">Long</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:from-indigo-850 disabled:to-violet-850 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/25 hover:-translate-y-0.5 disabled:translate-y-0 text-sm"
      >
        {loading ? 'Analyzing & Generating...' : 'Generate Personalized Email'}
      </button>
    </form>
  );
}
