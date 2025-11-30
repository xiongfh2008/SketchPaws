
import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { COST_TABLE } from '../constants';
import { HandDrawnOrder } from '../types';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import { uploadFileToSupabase } from '../services/geminiService';
import { useLanguage } from '../context/LanguageContext';
import { fileToDataUrl } from '../services/utils';

export const HandDrawn = () => {
  const { user, deductCredits, addOrder, isLocalMode } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  const [requirements, setRequirements] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/auth');
      return;
    }
    if (!file) return;
    
    setLoading(true);

    try {
        const cost = COST_TABLE.HAND_DRAWN;
        const canPay = await deductCredits(cost, "Commission Order");
        if (!canPay) throw new Error("Insufficient credits");

        let imageUrl = '';

        if (!isLocalMode) {
             // Upload Reference Image to Supabase
             imageUrl = await uploadFileToSupabase(file, 'commissions');
        } else {
             // Local Mode: Use Base64
             imageUrl = await fileToDataUrl(file);
             console.log("Local Mode: Skipped upload for commission.");
        }

        const newOrder: Omit<HandDrawnOrder, 'createdAt'> = {
            id: crypto.randomUUID(),
            userId: user.id,
            imageUrl: imageUrl,
            style: "Professional Hand-Drawn",
            requirements,
            status: 'assigned',
            cost
        };

        await addOrder(newOrder);
        addNotification("Order placed successfully!", 'success');
        navigate('/dashboard');
    } catch (error) {
        console.error(error);
        addNotification("Failed to place order.", 'error');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold dark:text-white mb-2">{t('handDrawn.title')}</h1>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm space-y-6">
        <div>
           <label className="block text-sm font-medium dark:text-gray-300 mb-2">{t('handDrawn.uploadLabel')}</label>
           <input 
             type="file" 
             required
             onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
             className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:bg-brand-50 file:text-brand-700"
            />
        </div>
        <div>
          <label className="block text-sm font-medium dark:text-gray-300 mb-2">{t('handDrawn.reqLabel')}</label>
          <textarea 
            rows={4}
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            className="w-full rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          ></textarea>
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={!file || loading} isLoading={loading}>
          {t('handDrawn.btnPlaceOrder')} ({COST_TABLE.HAND_DRAWN} Credits)
        </Button>
      </form>
    </div>
  );
};
