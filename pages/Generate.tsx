
import React, { useState, useRef } from 'react';
import { Button } from '../components/ui/Button';
import { Upload, ImageIcon, AlertCircle, Crop, LayoutTemplate, MessageSquarePlus } from 'lucide-react';
import { SketchStyle, Resolution, AiTask, AspectRatio } from '../types';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { COST_TABLE } from '../constants';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import { compressImage } from '../services/utils';
import { uploadBase64ToSupabase } from '../services/geminiService';
import { SimpleCropper } from '../components/SimpleCropper';
import { SEO } from '../components/SEO';
import { LazyImage } from '../components/ui/LazyImage';

export const Generate = () => {
  const { user, deductCredits, addTask, isLocalMode } = useAuth();
  const { t } = useLanguage();
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  const [preview, setPreview] = useState<string | null>(null); // This is Base64 for display
  const [style, setStyle] = useState<SketchStyle>(SketchStyle.PENCIL);
  const [resolution, setResolution] = useState<Resolution>(Resolution.NORMAL);
  const [aspectRatio, setAspectRatio] = useState<number>(1);
  const [aspectRatioLabel, setAspectRatioLabel] = useState<AspectRatio>(AspectRatio.SQUARE);
  const [customPrompt, setCustomPrompt] = useState('');
  
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  const [isCropping, setIsCropping] = useState(false);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = async (selectedFile: File) => {
    if (selectedFile) {
      setError(null);
      try {
        // Reduced to 1024px to prevent "Rpc failed due to xhr error" (payload too large)
        const compressedBase64 = await compressImage(selectedFile, 1024);
        setOriginalImage(compressedBase64);
        setIsCropping(true);
      } catch (e) {
        console.error("Compression failed", e);
        setError("Failed to load image. Please try a smaller file.");
      }
    }
  };

  const handleRatioChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const val = e.target.value as AspectRatio;
      setAspectRatioLabel(val);
      switch (val) {
          case AspectRatio.SQUARE: setAspectRatio(1); break;
          case AspectRatio.PORTRAIT: setAspectRatio(9/16); break;
          case AspectRatio.LANDSCAPE: setAspectRatio(16/9); break;
          case AspectRatio.TABLET: setAspectRatio(3/4); break;
          default: setAspectRatio(1);
      }
      if (originalImage) setIsCropping(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleCropComplete = (croppedBase64: string) => {
      setPreview(croppedBase64);
      setIsCropping(false);
  };

  const getCost = () => {
    return resolution === Resolution.HD ? COST_TABLE.HD_GEN : COST_TABLE.NORMAL_GEN;
  };

  const handleGenerate = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    if (!preview) return;

    const cost = getCost();
    const canDeduct = await deductCredits(cost, `AI Generation: ${style}`);
    if (!canDeduct) {
      setError("Insufficient credits.");
      return;
    }

    setIsUploading(true);

    try {
        let imageUrl = preview;

        if (!isLocalMode) {
             // 1. Upload the cropped image to Supabase Storage if not local
            const rawBase64 = preview.split(',')[1];
            imageUrl = await uploadBase64ToSupabase(rawBase64, 'image/jpeg', 'uploads');
        } else {
            console.log("Local Mode: Skipping Supabase upload, using Base64 directly.");
        }

        // 2. Create Task
        const taskId = crypto.randomUUID();
        await addTask({
            id: taskId,
            userId: user.id,
            imageUrl: imageUrl, // Storing URL or Base64
            style,
            resolution,
            status: 'pending',
            cost,
            customPrompt: customPrompt.trim() || undefined
        });

        addNotification("Task submitted!", "info");
        navigate('/dashboard');
    } catch (err) {
        console.error(err);
        setError("Failed to process image.");
    } finally {
        setIsUploading(false);
    }
  };

  return (
    <>
      <SEO title="Create AI Sketch" />
      {isCropping && originalImage && (
          <SimpleCropper 
              imageSrc={originalImage} 
              aspectRatio={aspectRatio}
              onCropComplete={handleCropComplete} 
              onCancel={() => setIsCropping(false)} 
          />
      )}

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h1 className="text-3xl font-bold dark:text-white">{t('generate.title')}</h1>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border dark:border-gray-700 space-y-6">
              
              <div>
                  <label className="block text-sm font-medium dark:text-gray-300 mb-2">{t('generate.ratio')}</label>
                  <select 
                    value={aspectRatioLabel} 
                    onChange={handleRatioChange}
                    className="w-full rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  >
                     <option value={AspectRatio.SQUARE}>{t('generate.ratios.square')}</option>
                     <option value={AspectRatio.PORTRAIT}>{t('generate.ratios.portrait')}</option>
                     <option value={AspectRatio.LANDSCAPE}>{t('generate.ratios.landscape')}</option>
                     <option value={AspectRatio.TABLET}>{t('generate.ratios.tablet')}</option>
                  </select>
              </div>

              <div 
                  onClick={() => !preview && fileInputRef.current?.click()}
                  className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer dark:border-gray-600 dark:hover:bg-gray-700"
              >
                  {preview ? (
                    <div className="relative group">
                        <img src={preview} className="max-h-64 mx-auto rounded-lg" style={{ aspectRatio: `${aspectRatio}` }} />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-lg transition-opacity">
                             <Button size="sm" variant="secondary" onClick={() => fileInputRef.current?.click()}>Change</Button>
                        </div>
                    </div>
                  ) : (
                    <div className="text-gray-400">
                      <Upload className="w-10 h-10 mx-auto mb-2" />
                      <span>{t('generate.clickUpload')}</span>
                    </div>
                  )}
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium dark:text-gray-300 mb-2">{t('generate.style')}</label>
                  <select 
                    value={style} 
                    onChange={(e) => setStyle(e.target.value as SketchStyle)}
                    className="w-full rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  >
                    {Object.values(SketchStyle).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium dark:text-gray-300 mb-2">{t('generate.resolution')}</label>
                  <select 
                    value={resolution} 
                    onChange={(e) => setResolution(e.target.value as Resolution)}
                    className="w-full rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  >
                    {Object.values(Resolution).map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>

              <div>
                 <label className="block text-sm font-medium dark:text-gray-300 mb-2">{t('generate.customPrompt')}</label>
                 <textarea 
                    rows={2}
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder={t('generate.promptPlaceholder')}
                    className="w-full rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600 text-sm"
                 />
              </div>

              <div className="pt-4">
                {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
                <Button 
                  onClick={handleGenerate} 
                  disabled={!preview || isUploading} 
                  isLoading={isUploading}
                  className="w-full py-3 text-lg"
                >
                  {isUploading ? "Uploading..." : t('generate.btnGenerate')}
                </Button>
              </div>
            </div>
          </div>
          
          {/* Info Side */}
          <div className="bg-gray-100 dark:bg-gray-900 rounded-3xl flex items-center justify-center min-h-[500px]">
             {preview ? <LazyImage src={preview} alt="Preview" className="max-w-full max-h-[500px] object-contain" /> : <ImageIcon className="w-16 h-16 text-gray-400" />}
          </div>
        </div>
      </div>
    </>
  );
};
