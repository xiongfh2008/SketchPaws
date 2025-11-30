
import { SketchStyle, Resolution } from "../types";
import { supabase } from "../lib/supabaseClient";

// Helper to convert URL to Base64 (for Gemini)
export const urlToBase64 = async (url: string): Promise<string> => {
  try {
      const response = await fetch(url);
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onload = () => {
          const res = reader.result as string;
          resolve(res.split(',')[1]);
        };
        reader.onerror = reject;
      });
  } catch (e) {
      console.error("Failed to convert url to base64", e);
      throw e;
  }
};

// Helper: Upload Base64 to Supabase Storage and return Public URL
export const uploadBase64ToSupabase = async (base64Data: string, mimeType: string, folder: string = 'generated'): Promise<string> => {
  // Convert Base64 to Blob
  const byteCharacters = atob(base64Data);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: mimeType });
  const fileExt = mimeType.split('/')[1];
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

  const { data, error } = await supabase.storage
    .from('sketches')
    .upload(fileName, blob, {
        contentType: mimeType,
        upsert: false
    });

  if (error) {
    console.error("Supabase Upload Error", error);
    throw error;
  }

  // Get Public URL
  const { data: { publicUrl } } = supabase.storage
    .from('sketches')
    .getPublicUrl(fileName);

  return publicUrl;
};

// Helper: Upload File/Blob directly
export const uploadFileToSupabase = async (file: Blob | File, folder: string = 'uploads'): Promise<string> => {
    const fileExt = file.type.split('/')[1] || 'jpg';
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

    const { error } = await supabase.storage
        .from('sketches')
        .upload(fileName, file);

    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage
        .from('sketches')
        .getPublicUrl(fileName);
        
    return publicUrl;
};

// Helper: Wait function for retries
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateSketch = async (
  base64Image: string,
  mimeType: string,
  style: SketchStyle,
  resolution: Resolution,
  customPrompt?: string
): Promise<string> => {
  const MAX_RETRIES = 3;
  let lastError: any;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      console.log(`[GeminiService] Invoking Edge Function (Attempt ${attempt}/${MAX_RETRIES})...`);
      
      // Call Supabase Edge Function
      const { data, error } = await supabase.functions.invoke('generate-sketch', {
        body: {
          base64Image,
          mimeType,
          style,
          resolution,
          customPrompt
        }
      });

      if (error) {
        // If it's a non-2xx error, it might be a rate limit (500/429)
        console.warn(`[GeminiService] Attempt ${attempt} failed:`, error);
        
        if (error.message && error.message.includes("non-2xx")) {
           // Provide a hint for the first failure
           if (attempt === MAX_RETRIES) {
             throw new Error("Server Busy (High Traffic). Please try again in a minute.");
           }
           // Exponential backoff: 2s, 4s, 8s...
           const delay = Math.pow(2, attempt) * 1000;
           console.log(`[GeminiService] Retrying in ${delay}ms...`);
           await wait(delay);
           continue; // Retry loop
        }
        
        // For other errors, throw immediately
        throw new Error(`Generation Service Error: ${error.message}`);
      }

      // Check for API-level errors returned in the JSON body
      if (data.error) {
          console.error("Gemini API returned error:", data.error);
          throw new Error(`AI Model Error: ${data.error.message || JSON.stringify(data.error)}`);
      }

      // Parse Gemini Response
      const candidate = data.candidates?.[0];
      
      if (candidate?.finishReason && candidate.finishReason !== 'STOP') {
          throw new Error(`Model Refusal: ${candidate.finishReason}`);
      }

      if (candidate?.content?.parts) {
        for (const part of candidate.content.parts) {
          if (part.inlineData && part.inlineData.data) {
            return part.inlineData.data; // Return Base64
          }
          if (part.text) {
              console.warn("Model returned text instead of image:", part.text);
              throw new Error(`Model returned text: ${part.text}`);
          }
        }
      }
      
      throw new Error("No valid image data received from AI service.");

    } catch (error: any) {
      lastError = error;
      // If the error explicitly says "Server Busy", we might want to respect the loop, 
      // but if it's a generic error that we caught above and decided to re-throw, we break.
      if (!error.message.includes("Server Busy")) {
         // If it's not our custom "Busy" message, we check if we should retry logic inside catch?
         // Actually the retry logic is handled by 'continue' above. 
         // If we are here, it means we threw an error we DON'T want to retry (or we exhausted retries inside the try block logic if we structured differently).
         // But here, 'throw' breaks the loop.
         
         // Let's check if we should retry network errors that land here
         if (attempt < MAX_RETRIES && (error.message.includes("fetch") || error.message.includes("network"))) {
             const delay = 2000;
             await wait(delay);
             continue;
         }
         break;
      }
    }
  }

  // If we exit loop
  console.error("All retry attempts failed.");
  throw lastError || new Error("Failed to generate sketch after multiple attempts.");
};

// New Diagnostic Function
export const testConnection = async (): Promise<{ success: boolean; message: string }> => {
    try {
        // 1x1 Pixel Transparent PNG Base64
        const dummyImage = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
        
        console.log("Testing connection...");
        const { data, error } = await supabase.functions.invoke('generate-sketch', {
            body: {
                base64Image: dummyImage,
                mimeType: "image/png",
                style: "Pencil Sketch",
                resolution: "Normal",
                customPrompt: "Test connection"
            }
        });

        if (error) {
            // Check for specific Supabase 500 error which usually means script crash (missing key)
            return { 
                success: false, 
                message: `Connection Failed: ${error.message || "Unknown Error"}. (Hint: Did you set GOOGLE_API_KEY in Supabase Secrets?)` 
            };
        }

        if (data && data.error) {
             return { success: false, message: `API Error: ${data.error.message}` };
        }
        
        // If we got candidates, it worked!
        if (data && data.candidates) {
            return { success: true, message: "Success! Supabase is correctly talking to Google Gemini." };
        }

        return { success: false, message: "Unexpected response format from server." };

    } catch (e: any) {
        return { success: false, message: `Client Error: ${e.message}` };
    }
};
