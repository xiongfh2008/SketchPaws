
import React, { useEffect, useRef } from 'react';
import { useAuth } from './AuthContext';
import { useNotification } from './NotificationContext';
import { useLanguage } from './LanguageContext';
import { generateSketch, urlToBase64, uploadBase64ToSupabase } from '../services/geminiService';
import { addWatermark } from '../services/utils';

export const BackgroundWorker = () => {
  const { tasks, updateTask, addCredits, isLocalMode } = useAuth();
  const { addNotification } = useNotification();
  const { t } = useLanguage();
  const processingRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const pendingTasks = tasks.filter(t => t.status === 'pending');

    pendingTasks.forEach(async (task) => {
      if (processingRef.current.has(task.id)) return;
      
      processingRef.current.add(task.id);
      console.log(`[Worker] Starting task ${task.id}`);
      updateTask(task.id, { status: 'processing' });

      try {
        // 1. Prepare Base64 Image
        let base64Data = '';
        
        if (task.imageUrl.startsWith('data:')) {
            // Already base64 (Local mode or recently created)
            base64Data = task.imageUrl.split(',')[1];
        } else if (!isLocalMode) {
             // Fetch Image from Supabase URL -> Base64 (for Gemini)
             base64Data = await urlToBase64(task.imageUrl);
        } else {
             // Local mode but no data url? Should not happen if Generate.tsx is fixed
             console.warn("Worker: Local mode task has remote URL?", task.imageUrl);
             // Try fetching anyway just in case it's a public URL
             base64Data = await urlToBase64(task.imageUrl);
        }

        const mimeType = 'image/jpeg'; // Assuming stored as jpeg/png
        
        // 2. Call Gemini
        const resultBase64 = await generateSketch(
            base64Data, 
            mimeType,
            task.style, 
            task.resolution,
            task.customPrompt
        );

        // 3. Watermark
        const watermarkedDataUrl = await addWatermark(resultBase64);
        
        let resultUrl = watermarkedDataUrl;

        // 4. Upload Result to Supabase (Only if not in local mode)
        if (!isLocalMode) {
             // Strip prefix for upload
            const watermarkedBase64 = watermarkedDataUrl.split(',')[1];
            resultUrl = await uploadBase64ToSupabase(watermarkedBase64, 'image/jpeg', 'results');
        }

        // 5. Update Task in DB
        updateTask(task.id, { 
            status: 'completed', 
            resultUrl: resultUrl 
        });
        
        addNotification(t('worker.ready', { style: task.style }), 'success');

      } catch (error: any) {
        console.error(`[Worker] Task ${task.id} failed`, error);
        updateTask(task.id, { status: 'failed' });
        
        // Refund
        addCredits(task.cost, t('worker.refundDesc'), 'refund');
        addNotification(t('worker.failed', { error: error.message }), 'error');
      } finally {
        processingRef.current.delete(task.id);
      }
    });
  }, [tasks, updateTask, addCredits, addNotification, t, isLocalMode]);

  return null;
};
