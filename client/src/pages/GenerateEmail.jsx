import { useState } from 'react';
import * as api from '../services/api';
import EmailForm from '../components/EmailForm';
import EmailCard from '../components/EmailCard';
import Loader from '../components/Loader';
import { AlertCircle, CheckCircle, Sparkles } from 'lucide-react';

export default function GenerateEmail() {
  const [formData, setFormData] = useState({
    customerName: '',
    companyName: '',
    productName: '',
    productDescription: '',
    offerDetails: '',
    tone: 'Professional',
    emailLength: 'Medium'
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  const triggerNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const data = await api.generateEmail(formData);
      setResult(data);
      triggerNotification('Email generated and saved to MySQL history!', 'success');
    } catch (error) {
      console.error(error);
      triggerNotification(error.response?.data?.message || error.message || 'Failed to generate email campaign.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveEdits = async (id, updatedEmailObj) => {
    setIsSaving(true);
    try {
      await api.updateEmail(id, {
        customer_name: formData.customerName || result.customer_name,
        company_name: formData.companyName || result.company_name,
        product_name: formData.productName || result.product_name,
        product_description: formData.productDescription || result.product_description,
        offer_details: formData.offerDetails || result.offer_details,
        tone: formData.tone || result.tone,
        email_length: formData.emailLength || result.email_length,
        generated_email: updatedEmailObj
      });
      
      setResult((prev) => ({
        ...prev,
        generated_email: updatedEmailObj
      }));

      triggerNotification('Campaign edits saved successfully to MySQL!', 'success');
    } catch (error) {
      console.error(error);
      triggerNotification(error.response?.data?.message || error.message || 'Failed to save email modifications.', 'error');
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
              ? 'bg-slate-900/90 text-emerald-400 border-emerald-500/20'
              : 'bg-slate-900/90 text-rose-400 border-rose-500/20'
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
          Email Generator <Sparkles className="h-5 w-5 text-indigo-400" />
        </h1>
        <p className="text-sm text-slate-400">
          Provide variables below to generate a tailored marketing email via Google Gemini AI.
        </p>
      </div>

      {/* Form / Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5">
          <EmailForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleGenerate}
            loading={loading}
          />
        </div>

        <div className="lg:col-span-7 flex flex-col">
          {loading ? (
            <div className="flex-grow flex items-center justify-center min-h-[300px]">
              <Loader text="Generating Campaign Copy via Gemini AI" />
            </div>
          ) : (
            <EmailCard
              emailData={result}
              onSave={handleSaveEdits}
              onRegenerate={() => handleGenerate()}
              isSaving={isSaving}
            />
          )}
        </div>
      </div>
    </div>
  );
}
