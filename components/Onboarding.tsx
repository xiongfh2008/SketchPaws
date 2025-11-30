import React, { useState, useEffect } from 'react';
import { X, Sparkles, Gift, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/Button';

export const Onboarding = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has seen onboarding
    const hasSeen = localStorage.getItem('sketchpaws_onboarding_seen');
    if (!hasSeen) {
      // Small delay for animation
      setTimeout(() => setIsVisible(true), 1000);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('sketchpaws_onboarding_seen', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-4 bg-black/20 backdrop-blur-sm transition-opacity duration-300">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up relative">
        <button 
            onClick={handleDismiss}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
            <X className="w-5 h-5" />
        </button>

        <div className="bg-brand-50 p-8 text-center border-b border-brand-100">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-brand-500">
                <Gift className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Welcome Gift!</h3>
            <p className="text-brand-700 mt-2">You've received <span className="font-bold">30 Free Credits</span> to start creating.</p>
        </div>

        <div className="p-8 space-y-6">
            <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">1</div>
                <div>
                    <h4 className="font-bold text-gray-900">Upload a Photo</h4>
                    <p className="text-sm text-gray-500">Choose a clear, well-lit photo of your pet.</p>
                </div>
            </div>
            <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">2</div>
                <div>
                    <h4 className="font-bold text-gray-900">Choose a Style</h4>
                    <p className="text-sm text-gray-500">Pick from Pencil, Watercolor, or Comic styles.</p>
                </div>
            </div>
            <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">3</div>
                <div>
                    <h4 className="font-bold text-gray-900">Get Art Instantly</h4>
                    <p className="text-sm text-gray-500">Our AI draws it in seconds. Yours to keep forever.</p>
                </div>
            </div>

            <div className="pt-2">
                <Link to="/generate" onClick={handleDismiss}>
                    <Button className="w-full justify-between group">
                        Start Creating <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
};