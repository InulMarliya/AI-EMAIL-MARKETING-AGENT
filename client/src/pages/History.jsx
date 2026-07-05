import { useEffect, useState } from 'react';
import * as api from '../services/api';
import HistoryTable from '../components/HistoryTable';
import EmailCard from '../components/EmailCard';
import { AlertCircle, CheckCircle, Database, X } from 'lucide-react';

export default function History() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewItem, setPreviewItem] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const data = await api.getHistory();
      setItems(data);
    } catch (error) {
      console.error('Failed to load history:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const triggerNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to permanently delete this email from the database?')) {
      try {
        await api.deleteEmail(id);
        setItems((prev) => prev.filter((item) => item.id !== id));
        triggerNotification('Email deleted successfully from history.', 'success');
        if (previewItem && previewItem.id === id) {
          setPreviewItem(null);
        }
      } catch (error) {
        console.error('Delete failed:', error);
        triggerNotification(error.response?.data?.message || 'Failed to delete email.', 'error');
      }
    }
  };

  const handleSaveEdits = async (id, updatedEmailObj) => {
    setIsSaving(true);
    try {
      const targetItem = items.find((item) => item.id === id);
      if (!targetItem) return;

      await api.updateEmail(id, {
        customer_name: targetItem.customer_name,
        company_name: targetItem.company_name,
        product_name: targetItem.product_name,
        product_description: targetItem.product_description,
        offer_details: targetItem.offer_details,
        tone: targetItem.tone,
        email_length: targetItem.email_length,
        generated_email: updatedEmailObj
      });

      // Update state list
      setItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, generated_email: JSON.stringify(updatedEmailObj) }
            : item
        )
      );

      // Update active preview object
      setPreviewItem((prev) => ({
        ...prev,
        generated_email: JSON.stringify(updatedEmailObj)
      }));

      triggerNotification('Email edits saved successfully to MySQL database.', 'success');
    } catch (error) {
      console.error('Update failed:', error);
      triggerNotification(error.response?.data?.message || 'Failed to save email modifications.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-20 right-6 z-50 animate-fade-in-down">
          <div className={`flex items-center space-x-2.5 px-5 py-3.5 rounded-xl border shadow-2xl backdrop-blur-md ${
            notification.type === 'success'
              ? 'bg-slate-900/90 text-emerald-400 border-emerald-500/25'
              : 'bg-slate-900/90 text-rose-400 border-rose-500/25'
          }`}>
            {notification.type === 'success' ? (
              <CheckCircle className="h-5 w-5 text-emerald-500" />
            ) : (
              <AlertCircle className="h-5 w-5 text-rose-500" />
            )}
            <span className="text-sm font-semibold">{notification.message}</span>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-100 flex items-center gap-2">
          Email History <Database className="h-5 w-5 text-indigo-400" />
        </h1>
        <p className="text-sm text-slate-400">
          Browse, preview, edit and delete previously generated marketing campaign copies.
        </p>
      </div>

      {loading ? (
        <div className="py-24 flex flex-col justify-center items-center space-y-4">
          <div className="h-10 w-10 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
          <p className="text-sm text-slate-500 font-medium">Fetching history from database...</p>
        </div>
      ) : (
        <HistoryTable
          items={items}
          onDelete={handleDelete}
          onPreview={(item) => setPreviewItem(item)}
        />
      )}

      {/* Slide-over Preview Drawer */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          {/* Glass Overlay backdrop */}
          <div 
            onClick={() => setPreviewItem(null)} 
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity duration-300"
          />

          {/* Slide Drawer Panel */}
          <div className="relative w-full max-w-2xl h-full bg-slate-950 border-l border-slate-900 shadow-2xl flex flex-col z-10 animate-slide-in p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-900">
              <div className="flex flex-col">
                <h3 className="font-bold text-slate-200 text-lg">Campaign Editor Sandbox</h3>
                <span className="text-xs text-slate-500">Edit fields directly to update the MySQL record.</span>
              </div>
              <button 
                type="button"
                onClick={() => setPreviewItem(null)}
                className="p-2 hover:bg-slate-900 rounded-lg text-slate-500 hover:text-slate-200 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-grow">
              <EmailCard
                emailData={previewItem}
                onSave={handleSaveEdits}
                isSaving={isSaving}
                onRegenerate={null} // Don't show regenerate trigger inside history modal
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
