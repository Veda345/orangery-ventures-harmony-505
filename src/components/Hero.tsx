import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import FadeIn from './animations/FadeIn';
import { useParallax } from '@/hooks/useScrollAnimation';
import corgiImage from '@/assets/corgi-easter-egg.png';

interface HeroProps {
  className?: string;
}

const Hero: React.FC<HeroProps> = ({ className }) => {
  const [clickCount, setClickCount] = useState(0);
  const [showCorgi, setShowCorgi] = useState(false);
  const parallaxOffset = useParallax(0.3);

  const handleTitleClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount >= 5) {
      setShowCorgi(true);
      setTimeout(() => {
        setShowCorgi(false);
        setClickCount(0);
      }, 3000);
    }
  };

  return (
    <section className={cn('relative min-h-screen flex items-center overflow-hidden', className)}>
      <div className="absolute inset-0 -z-10">
        <img 
          src="/lovable-uploads/a0278ce1-b82d-4ed6-a186-14a9503ef65c.png" 
          alt="Orangery" 
          className="w-full h-full object-cover transition-transform duration-100"
          style={{ transform: `translateY(${parallaxOffset}px) scale(1.1)` }}
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 relative z-10 max-w-4xl">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn delay={200}>
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-white leading-tight mb-6 cursor-pointer select-none"
              onClick={handleTitleClick}
            >
              Orangery Ventures
            </h1>
          </FadeIn>
          
          <FadeIn delay={300}>
            <p className="text-lg md:text-xl text-white/90 mb-4">
              We believe founders with unfair advantages & domain expertise.
            </p>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              We back diverse teams and overlooked founders. First check, Baltic focus.
            </p>
          </FadeIn>
        </div>
      </div>
      
      {/* Corgi Easter Egg */}
      {showCorgi && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-full p-8 shadow-2xl animate-bounce">
            <img 
              src={corgiImage} 
              alt="Surprise Corgi!" 
              className="w-32 h-32 object-contain"
            />
            <p className="text-center mt-4 font-serif text-lg text-gray-800">
              🎉 You found the corgi! 🎉
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
