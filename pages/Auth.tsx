
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { useNotification } from '../context/NotificationContext';
import { useLanguage } from '../context/LanguageContext';
import { Chrome, User } from 'lucide-react';

export const Auth = () => {
  const { loginWithProvider, loginAsAdmin, loginAsGuest } = useAuth();
  const { addNotification } = useNotification();
  const { t } = useLanguage();
  const [loading, setLoading] = useState<string | null>(null);

  const handleLogin = async (provider: 'google' | 'apple') => {
    setLoading(provider);
    try {
      await loginWithProvider(provider);
    } catch (error: any) {
      console.error(error);
      addNotification(`Login failed: ${error.message || 'Unknown error'}`, 'error');
      setLoading(null);
    }
  };

  const handleGuest = async () => {
      setLoading('guest');
      try {
          await loginAsGuest();
      } catch (error: any) {
          addNotification(error.message, 'error');
          setLoading(null);
      }
  };

  const handleAdmin = async () => {
      setLoading('admin');
      try {
          await loginAsAdmin();
      } catch (e: any) {
          addNotification(e.message, 'error');
          setLoading(null);
      }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">{t('auth.signInTitle')}</h2>
        <p className="text-gray-500 mb-8">Join SketchPaws to sync your gallery across devices.</p>

        <div className="space-y-4">
            <Button 
                onClick={() => handleLogin('google')} 
                variant="outline"
                className="w-full py-3 relative dark:border-gray-600 dark:text-white"
                isLoading={loading === 'google'}
            >
                <Chrome className="w-5 h-5 absolute left-4 text-red-500" />
                {t('auth.continueGoogle')}
            </Button>
            
            {/* Apple login requires extra setup in Supabase, hiding for simplicity unless configured
            <Button onClick={() => handleLogin('apple')} ... > ... </Button> 
            */}

            <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gray-300 dark:border-gray-600"></span>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">or</span>
                </div>
            </div>

            <Button 
                onClick={handleGuest} 
                variant="primary"
                className="w-full py-3 relative"
                isLoading={loading === 'guest'}
            >
                <User className="w-5 h-5 absolute left-4" />
                {t('auth.continueGuest')}
            </Button>
        </div>
        
        <div className="mt-8 pt-8 border-t dark:border-gray-700">
             <button onClick={handleAdmin} className="text-xs text-gray-400 hover:text-brand-600">
                 {loading === 'admin' ? 'Logging in...' : 'Demo Admin Login (pwd: password123)'}
             </button>
        </div>
      </div>
    </div>
  );
};
