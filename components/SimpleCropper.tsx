
import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/Button';
import { ZoomIn, ZoomOut, Check, X, Move } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface SimpleCropperProps {
  imageSrc: string;
  aspectRatio: number; // e.g. 1, 9/16, 16/9
  onCropComplete: (croppedBase64: string) => void;
  onCancel: () => void;
}

export const SimpleCropper: React.FC<SimpleCropperProps> = ({ imageSrc, aspectRatio, onCropComplete, onCancel }) => {
  const { t } = useLanguage();
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Reset position when aspect ratio changes
  useEffect(() => {
    setPosition({ x: 0, y: 0 });
    setScale(1);
  }, [aspectRatio]);

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    setDragStart({ x: clientX - position.x, y: clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    setPosition({ x: clientX - dragStart.x, y: clientY - dragStart.y });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleCrop = () => {
    if (!imgRef.current || !containerRef.current) return;

    const canvas = document.createElement('canvas');
    
    // Determine output resolution based on Aspect Ratio
    // Base standard size: 1024 (roughly)
    let outputWidth = 1024;
    let outputHeight = 1024;

    if (aspectRatio === 1) {
        outputWidth = 1024;
        outputHeight = 1024;
    } else if (Math.abs(aspectRatio - 9/16) < 0.01) {
        // Mobile Wallpaper (High Res)
        outputWidth = 1080;
        outputHeight = 1920;
    } else if (Math.abs(aspectRatio - 16/9) < 0.01) {
        // Desktop Wallpaper
        outputWidth = 1920;
        outputHeight = 1080;
    } else if (Math.abs(aspectRatio - 3/4) < 0.01) {
        // Tablet
        outputWidth = 1536;
        outputHeight = 2048;
    } else {
        // Fallback for custom ratios
        outputHeight = outputWidth / aspectRatio;
    }

    canvas.width = outputWidth;
    canvas.height = outputHeight;
    const ctx = canvas.getContext('2d');

    if (ctx) {
        // Draw white background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, outputWidth, outputHeight);

        const img = imgRef.current;
        
        // Draw image center with scale and offset
        // We translate to center of canvas
        ctx.translate(outputWidth / 2 + position.x, outputHeight / 2 + position.y);
        ctx.scale(scale, scale);
        
        // We draw the image centered at (0,0) in current context
        // But we need to account for the visual scaling in the DOM vs Canvas.
        // For simplicity in this MVP, we assume the user visual adjustment maps 1:1 roughly to the canvas center
        // In production, you'd map container coordinates to image natural coordinates.
        // Since we force 100% width in CSS, we try to match that ratio here.
        
        // Use natural dimensions
        const imgRatio = img.naturalWidth / img.naturalHeight;
        let drawWidth, drawHeight;
        
        if (imgRatio > aspectRatio) {
            // Image is wider than canvas
             drawHeight = outputHeight;
             drawWidth = drawHeight * imgRatio;
        } else {
            // Image is taller
             drawWidth = outputWidth;
             drawHeight = drawWidth / imgRatio;
        }

        ctx.drawImage(img, -drawWidth/2, -drawHeight/2, drawWidth, drawHeight);

        onCropComplete(canvas.toDataURL('image/jpeg', 0.9));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-gray-900">{t('generate.cropTitle')}</h3>
            <button onClick={onCancel}><X className="w-6 h-6 text-gray-500" /></button>
        </div>

        <div className="flex-1 bg-gray-100 relative overflow-hidden flex items-center justify-center select-none"
             ref={containerRef}
             style={{ touchAction: 'none' }}
             onMouseDown={handleMouseDown}
             onMouseMove={handleMouseMove}
             onMouseUp={handleMouseUp}
             onMouseLeave={handleMouseUp}
             onTouchStart={handleMouseDown}
             onTouchMove={handleMouseMove}
             onTouchEnd={handleMouseUp}
        >
            {/* Viewport Mask - DYNAMIC ASPECT RATIO */}
            {/* The mask is made of 4 divs to create a "hole" */}
            <div className="absolute inset-0 pointer-events-none z-10 flex flex-col">
                 {/* This approach is complex to animate. Instead, let's use a simpler container approach:
                     We restrict the VIEWPORT size itself to match the aspect ratio.
                  */}
            </div>

            {/* Container for the image that dictates the visible window shape */}
            <div 
                className="relative overflow-hidden border-2 border-brand-500 shadow-[0_0_0_9999px_rgba(0,0,0,0.5)] z-10"
                style={{ 
                    width: '80%', 
                    aspectRatio: `${aspectRatio}`,
                    maxHeight: '80%'
                }}
            >
                {/* Instructions Overlay inside the safe zone */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 bg-black/50 text-white px-3 py-1 rounded-full text-xs pointer-events-none flex items-center gap-2 whitespace-nowrap">
                    <Move className="w-3 h-3" /> {t('generate.cropDrag')}
                </div>
                
                {/* Ghost Image container to handle pan/zoom visually within the frame */}
                 <img 
                    ref={imgRef}
                    src={imageSrc} 
                    alt="Crop Target" 
                    className="max-w-none origin-center absolute top-1/2 left-1/2"
                    style={{ 
                        transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px) scale(${scale})`,
                        // If wide image, fit height 100%, if tall, fit width
                        minWidth: '100%',
                        minHeight: '100%',
                        cursor: isDragging ? 'grabbing' : 'grab'
                    }}
                    draggable={false}
                />
            </div>
        </div>

        <div className="p-6 bg-white space-y-4">
            <div className="flex items-center gap-4">
                <ZoomOut className="w-5 h-5 text-gray-500" />
                <input 
                    type="range" 
                    min="0.5" 
                    max="3" 
                    step="0.1" 
                    value={scale} 
                    onChange={(e) => setScale(parseFloat(e.target.value))}
                    className="w-full h-2 bg-brand-100 rounded-lg appearance-none cursor-pointer accent-brand-500"
                />
                <ZoomIn className="w-5 h-5 text-gray-500" />
            </div>
            
            <div className="flex gap-4">
                <Button variant="outline" className="flex-1" onClick={onCancel}>
                    {t('generate.cropCancel')}
                </Button>
                <Button className="flex-1" onClick={handleCrop}>
                    <Check className="w-4 h-4 mr-2" /> {t('generate.cropConfirm')}
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
};
