
import React, { useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Download, ArrowLeft, Share2, Facebook, Twitter, Linkedin, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNotification } from '../context/NotificationContext';
import { LazyImage } from '../components/ui/LazyImage';

export const Result = () => {
  const { id } = useParams<{ id: string }>();
  const { tasks } = useAuth();
  const { t } = useLanguage();
  const { addNotification } = useNotification();
  
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Artwork Not Found</h2>
        <Link to="/dashboard">
          <Button variant="outline"><ArrowLeft className="w-4 h-4 mr-2"/> Back to Dashboard</Button>
        </Link>
      </div>
    );
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: t('result.title'),
          text: t('result.shareTitle'),
          url: window.location.href,
        });
      } catch (err) {
        console.error("Share failed", err);
      }
    } else {
      handleCopyLink();
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    addNotification(t('result.copied'), 'success');
  };

  const shareUrl = encodeURIComponent(window.location.href);
  const shareText = encodeURIComponent(t('result.shareTitle'));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8 flex justify-between items-center">
          <Link to="/dashboard" className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white flex items-center">
            <ArrowLeft className="w-5 h-5 mr-2" /> {t('result.back')}
          </Link>
          <div className="text-sm text-gray-400">
            Generated on {new Date(task.createdAt).toLocaleDateString()}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
           <div className="p-1 bg-gradient-to-r from-brand-100 via-brand-50 to-brand-100 dark:from-brand-900 dark:via-brand-800 dark:to-brand-900"></div>
           
           <div className="md:flex">
             <div className="md:w-2/3 bg-gray-100 dark:bg-black/20 flex items-center justify-center p-8 bg-checkered">
               {task.resultUrl ? (
                 <div className="relative group">
                    <LazyImage 
                        src={task.resultUrl} 
                        alt="Generated Art" 
                        className="max-h-[600px] w-auto shadow-lg rounded-md" 
                        style={{
                            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                        }}
                    />
                 </div>
               ) : (
                 <div className="text-gray-400 italic">Processing...</div>
               )}
             </div>

             <div className="md:w-1/3 p-8 flex flex-col justify-between dark:text-gray-200">
               <div>
                 <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('result.title')}</h1>
                 <div className="inline-block px-3 py-1 bg-brand-50 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 rounded-full text-sm font-medium mb-6">
                   {task.style}
                 </div>

                 <div className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
                   <div className="flex justify-between border-b dark:border-gray-700 pb-2">
                     <span>Resolution</span>
                     <span className="font-medium text-gray-900 dark:text-gray-100">{task.resolution}</span>
                   </div>
                   <div className="flex justify-between border-b dark:border-gray-700 pb-2">
                     <span>Status</span>
                     <span className="font-medium text-green-600 capitalize">{task.status}</span>
                   </div>
                   {task.customPrompt && (
                     <div className="border-b dark:border-gray-700 pb-2">
                         <span className="block mb-1 text-xs uppercase tracking-wide opacity-70">Custom Prompt</span>
                         <p className="italic font-medium text-gray-900 dark:text-gray-100 line-clamp-2">"{task.customPrompt}"</p>
                     </div>
                   )}
                 </div>
               </div>

               <div className="space-y-3 mt-8">
                 <a href={task.resultUrl} download={`sketchpaws-${task.id}.png`} className="block w-full">
                   <Button className="w-full" size="lg">
                     <Download className="w-5 h-5 mr-2" /> {t('result.download')}
                   </Button>
                 </a>
                 
                 <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="w-full dark:bg-gray-800 dark:text-white dark:border-gray-600" onClick={handleNativeShare}>
                        <Share2 className="w-4 h-4 mr-2" /> {t('result.share')}
                    </Button>
                    <Button variant="outline" className="w-full dark:bg-gray-800 dark:text-white dark:border-gray-600" onClick={handleCopyLink}>
                        <Copy className="w-4 h-4 mr-2" /> Link
                    </Button>
                 </div>

                 {/* Social Fallbacks for Desktop */}
                 <div className="grid grid-cols-3 gap-2 pt-2">
                    <a 
                        href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center p-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-[#1DA1F2] dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-400 transition-colors"
                    >
                        <Twitter className="w-5 h-5" />
                    </a>
                    <a 
                        href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center p-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-[#4267B2] dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-400 transition-colors"
                    >
                        <Facebook className="w-5 h-5" />
                    </a>
                    <a 
                         href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareText}`}
                         target="_blank" 
                         rel="noopener noreferrer"
                        className="flex items-center justify-center p-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-[#0077b5] dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-400 transition-colors"
                    >
                        <Linkedin className="w-5 h-5" />
                    </a>
                 </div>
               </div>
             </div>
           </div>
        </div>

        {/* Share Card Visualization (Social Growth Feature) */}
        <div className="mt-8 text-center">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wider">Share Card Preview</h3>
            <div className="inline-block relative rounded-xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-700">
                <div className="relative w-[300px] aspect-[4/5] bg-brand-500 flex flex-col">
                    <img src={task.resultUrl} className="w-full h-3/4 object-cover" alt="Share Card" />
                    <div className="h-1/4 bg-white dark:bg-gray-800 p-4 flex flex-col justify-center items-center text-center">
                        <span className="font-bold text-gray-900 dark:text-white text-lg font-serif">SketchPaws</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">Created by AI</span>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};
