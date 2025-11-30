
import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/Button';
import { User, Mail, Coins, Camera, Server, CheckCircle, XCircle } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';
import { uploadFileToSupabase, testConnection } from '../services/geminiService';
import { compressImage } from '../services/utils';

export const Profile = () => {
  const { user, updateProfile, isLocalMode } = useAuth();
  const { t } = useLanguage();
  const { addNotification } = useNotification();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(user?.name || '');
  const [isLoading, setIsLoading] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  
  // Connection Test State
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  if (!user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
        await updateProfile({ name });
    } finally {
        setIsLoading(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    
    const file = e.target.files[0];
    setIsUploadingAvatar(true);
    
    try {
        // Compress first
        const compressedBase64 = await compressImage(file, 400); // Small size for avatar
        
        let publicUrl = compressedBase64;

        if (!isLocalMode) {
            // Convert base64 back to Blob for upload if not local
            const res = await fetch(compressedBase64);
            const blob = await res.blob();
            // Upload to Supabase 'avatars' folder
            publicUrl = await uploadFileToSupabase(blob, 'avatars');
        } else {
             console.log("Local Mode: Using Base64 for avatar.");
        }
        
        // Update User Profile
        await updateProfile({ avatar_url: publicUrl });
        
    } catch (err) {
        console.error(err);
        addNotification("Failed to upload avatar", "error");
    } finally {
        setIsUploadingAvatar(false);
    }
  };

  const runDiagnostics = async () => {
      setIsTesting(true);
      setTestResult(null);
      try {
          const result = await testConnection();
          setTestResult(result);
          if (result.success) {
              addNotification("System Operational!", "success");
          } else {
              addNotification("System Check Failed", "error");
          }
      } finally {
          setIsTesting(false);
      }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold dark:text-white mb-8">{t('profile.title')}</h1>
      
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border dark:border-gray-700 p-8">
            <h2 className="text-xl font-semibold dark:text-white mb-6 flex items-center">
                <User className="w-5 h-5 mr-2" /> {t('profile.personalInfo')}
            </h2>

            <div className="flex flex-col items-center mb-8">
                <div 
                    className="relative w-24 h-24 rounded-full bg-brand-100 flex items-center justify-center cursor-pointer group overflow-hidden border-2 border-brand-200"
                    onClick={() => fileInputRef.current?.click()}
                >
                    {user.avatar_url ? (
                        <img src={user.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-3xl font-bold text-brand-600">{user.name.charAt(0)}</span>
                    )}
                    
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                         {isUploadingAvatar ? (
                             <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full"></div>
                         ) : (
                             <Camera className="w-8 h-8 text-white" />
                         )}
                    </div>
                </div>
                <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-2 text-sm text-brand-600 hover:text-brand-800 font-medium"
                >
                    {t('profile.changeAvatar')}
                </button>
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleAvatarChange}
                />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium dark:text-gray-300 mb-2">{t('auth.fullName')}</label>
                    <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium dark:text-gray-300 mb-2">{t('auth.email')}</label>
                    <div className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-900 rounded-lg text-gray-500">
                        <Mail className="h-5 w-5 mr-2" />
                        {user.email}
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{t('profile.emailNote')}</p>
                </div>

                <div className="flex items-center justify-between bg-brand-50 dark:bg-brand-900/30 p-4 rounded-lg mt-6">
                    <div className="flex items-center">
                        <Coins className="h-6 w-6 text-brand-500 mr-3" />
                        <div>
                            <p className="text-sm font-medium text-brand-900 dark:text-brand-100">{t('profile.creditsHeld')}</p>
                            <p className="text-2xl font-bold text-brand-600 dark:text-brand-400">{user.credits}</p>
                        </div>
                    </div>
                </div>

                {/* System Diagnostics Section */}
                <div className="border-t border-gray-100 dark:border-gray-700 pt-6 mt-6">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                        <Server className="w-4 h-4 mr-2" /> System Status (Diagnostics)
                    </h3>
                    <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                             <span className="text-sm text-gray-600 dark:text-gray-400">Backend Connection</span>
                             <Button 
                                type="button" 
                                size="sm" 
                                variant="outline" 
                                onClick={runDiagnostics} 
                                isLoading={isTesting}
                                className="h-8 text-xs"
                             >
                                Test Connection
                             </Button>
                        </div>
                        {testResult && (
                            <div className={`text-xs p-2 rounded mt-2 border ${testResult.success ? 'bg-green-50 text-green-800 border-green-200' : 'bg-red-50 text-red-800 border-red-200'}`}>
                                <div className="flex items-start">
                                    {testResult.success ? <CheckCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" /> : <XCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />}
                                    <span>{testResult.message}</span>
                                </div>
                            </div>
                        )}
                        <p className="text-xs text-gray-400 mt-2">
                            This tests if Supabase can successfully talk to Google Gemini using your secure API key.
                        </p>
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <Button type="submit" isLoading={isLoading}>{t('profile.updateBtn')}</Button>
                </div>
            </form>
      </div>
    </div>
  );
};
