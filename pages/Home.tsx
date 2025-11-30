import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ArrowRight, Wand2, Paintbrush, Zap, Star, Loader2 } from 'lucide-react';
import { MOCK_GALLERY } from '../constants';
import { useLanguage } from '../context/LanguageContext';
import { SEO } from '../components/SEO';

// --- Image Comparison Component ---
const ComparisonSlider = ({ before, after }: { before: string; after: string }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    let clientX;
    
    if ('touches' in event) {
        clientX = event.touches[0].clientX;
    } else {
        clientX = (event as React.MouseEvent).clientX;
    }
    
    const position = ((clientX - left) / width) * 100;
    setSliderPosition(Math.min(100, Math.max(0, position)));
  };

  return (
    <div 
      className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden cursor-ew-resize shadow-2xl border-4 border-white select-none group"
      ref={containerRef}
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      {/* Before Image (Background) */}
      <img src={before} alt="Original" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute top-4 left-4 bg-black/50 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
        {t('hero.compareOriginal')}
      </div>

      {/* After Image (Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img src={after} alt="Sketch" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute top-4 right-4 bg-brand-500/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
           {t('hero.compareSketch')}
        </div>
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute inset-y-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-brand-500">
           <div className="flex gap-0.5">
             <div className="w-0.5 h-4 bg-brand-300"></div>
             <div className="w-0.5 h-4 bg-brand-300"></div>
           </div>
        </div>
      </div>
    </div>
  );
};

export const Home = () => {
  const { t } = useLanguage();
  
  // Infinite Scroll State
  const [galleryImages, setGalleryImages] = useState(MOCK_GALLERY);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Simulate loading more images
  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
        // Just duplicate the existing array to simulate more content for MVP
        setGalleryImages(prev => [...prev, ...MOCK_GALLERY]);
        setIsLoadingMore(false);
    }, 1000);
  };

  return (
    <>
    <SEO title="Home" />
    <div className="space-y-0 pb-20">
      {/* Hero Section */}
      <section className="relative bg-brand-50 overflow-hidden pt-12 pb-24 lg:pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
             {/* Left Text */}
             <div className="lg:w-1/2 z-10 text-center lg:text-left rtl:lg:text-right">
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-semibold text-brand-600 mb-6 border border-brand-100 animate-fade-in-up">
                   <Star className="w-4 h-4 fill-brand-500" /> #1 AI Pet Art Studio
                </div>
               <h1 className="text-4xl lg:text-6xl font-extrabold text-brand-900 leading-tight mb-6">
                 {t('hero.title')}
               </h1>
               <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
                 {t('hero.subtitle')}
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                 <Link to="/generate">
                   <Button size="lg" className="w-full sm:w-auto shadow-brand-500/30 shadow-lg hover:shadow-xl transition-all">
                     {t('hero.startBtn')} <Wand2 className="ml-2 w-4 h-4 rtl:ml-0 rtl:mr-2" />
                   </Button>
                 </Link>
                 <Link to="/hand-drawn">
                   <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white hover:bg-gray-50">
                     {t('hero.commissionBtn')} <Paintbrush className="ml-2 w-4 h-4 rtl:ml-0 rtl:mr-2" />
                   </Button>
                 </Link>
               </div>
               <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500">
                  <div className="flex -space-x-2">
                     <img className="w-8 h-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100" alt="User" />
                     <img className="w-8 h-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100" alt="User" />
                     <img className="w-8 h-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100" alt="User" />
                  </div>
                  <p>Loved by 10,000+ pet owners</p>
               </div>
             </div>

             {/* Right Visual (Interactive Slider) */}
             <div className="lg:w-1/2 w-full relative group perspective-1000">
                <div className="absolute -inset-4 bg-brand-200/50 rounded-[2rem] rotate-3 blur-lg opacity-70"></div>
                <ComparisonSlider 
                  before="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80" // Golden Retriever
                  after="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80" // Applied CSS filter in component
                />
             </div>
           </div>
        </div>
        
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-brand-100/40 to-transparent rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-100/40 to-transparent rounded-full blur-3xl -z-10"></div>
      </section>

      {/* Style Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
               <h2 className="text-3xl font-bold text-gray-900">{t('hero.stylesTitle')}</h2>
               <p className="mt-4 text-gray-600">{t('hero.stylesSubtitle')}</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {[
                 { name: 'Pencil Sketch', img: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=400&q=80', desc: 'Classic & Detailed', filter: 'grayscale(100%)' },
                 { name: 'Charcoal', img: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=400&q=80', desc: 'Bold & Dramatic', filter: 'grayscale(100%) contrast(150%)' },
                 { name: 'Watercolor', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80', desc: 'Soft & Dreamy', filter: 'saturate(150%) blur(0.5px)' },
                 { name: 'Comic', img: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=400&q=80', desc: 'Fun & Playful', filter: 'contrast(120%) saturate(120%)' }
               ].map((style, i) => (
                 <div key={i} className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                    <img 
                        src={style.img} 
                        alt={style.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        style={{ filter: style.filter }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white opacity-90">
                       <h3 className="font-bold text-lg">{style.name}</h3>
                       <p className="text-xs text-white/80">{style.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-brand-50 py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">{t('hero.howItWorks')}</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">{t('hero.howSubtitle')}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-brand-200 -z-10 border-t-2 border-dashed border-brand-300"></div>

            {[
              { icon: <Zap className="w-6 h-6 text-brand-600" />, title: t('hero.step1Title'), desc: t('hero.step1Desc') },
              { icon: <Wand2 className="w-6 h-6 text-brand-600" />, title: t('hero.step2Title'), desc: t('hero.step2Desc') },
              { icon: <ArrowRight className="w-6 h-6 text-brand-600" />, title: t('hero.step3Title'), desc: t('hero.step3Desc') }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-brand-100 text-center hover:shadow-md transition-shadow relative">
                <div className="mx-auto w-14 h-14 bg-brand-100 rounded-full flex items-center justify-center mb-6 shadow-inner ring-4 ring-white">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Gallery (Infinite Scroll) */}
      <section className="bg-gray-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row justify-between items-end mb-12">
             <div>
               <h2 className="text-3xl font-bold mb-2">{t('hero.recentCreations')}</h2>
               <p className="text-gray-400">Explore what other pet lovers are creating.</p>
             </div>
             <Link to="/generate" className="hidden md:block">
                <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white">Start Your Own</Button>
             </Link>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] mb-8">
             {galleryImages.map((src, i) => (
               <div key={i} className={`rounded-xl overflow-hidden relative group ${i % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                 <img src={src} alt="Gallery" className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                   <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm"></div>
                      <span className="font-medium text-sm text-white/90">Created by User</span>
                   </div>
                 </div>
               </div>
             ))}
           </div>
           
           <div className="text-center">
              <Button 
                variant="outline" 
                className="border-gray-700 text-gray-300 hover:bg-gray-800"
                onClick={handleLoadMore}
                isLoading={isLoadingMore}
              >
                 {isLoadingMore ? "Loading..." : "Load More"}
              </Button>
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 text-center -mt-12 relative z-10">
        <div className="bg-brand-600 rounded-[2.5rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
          
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">{t('hero.readyTitle')}</h2>
          <p className="text-brand-100 mb-10 max-w-xl mx-auto text-lg leading-relaxed">{t('hero.readySubtitle')}</p>
          <Link to="/generate">
            <Button size="lg" className="bg-white text-brand-600 hover:bg-gray-100 border-none px-12 py-4 text-lg shadow-xl">
              {t('hero.getStartedFree')}
            </Button>
          </Link>
          <p className="mt-6 text-sm text-brand-200 opacity-80">No credit card required for first sketch.</p>
        </div>
      </section>
    </div>
    </>
  );
};