import React from 'react';
import { cn } from '@/lib/utils';
import FadeIn from './animations/FadeIn';

interface FounderCorgiProps {
  className?: string;
}

const FounderCorgi: React.FC<FounderCorgiProps> = ({ className }) => {
  return (
    <section id="founder-corgi" className={cn('py-20 md:py-32 bg-white', className)}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <FadeIn className="order-2 md:order-1">
            <div className="relative h-[400px] lg:h-[500px] w-full rounded-lg overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-orangery-100 to-orangery-200 flex items-center justify-center">
                <div className="text-8xl">🐕</div>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={150} className="order-1 md:order-2">
            <div className="flex flex-col space-y-6">
              <div>
                <span className="text-sm md:text-base font-medium text-orangery-500 mb-2 inline-block">Meet the team</span>
                <h2 className="text-3xl md:text-5xl font-serif font-medium tracking-tight mb-6">Our founder has a corgi</h2>
              </div>
              
              <p className="text-lg text-muted-foreground">
                Behind every great venture fund is a great companion. Our founder's corgi brings the same energy, loyalty, and unconditional enthusiasm to the office that we bring to supporting our portfolio companies.
              </p>
              
              <p className="text-lg text-muted-foreground">
                This four-legged team member reminds us daily that the best partnerships are built on trust, playfulness, and the occasional treat. Just like venture capital.
              </p>
              
              <div className="pt-4">
                <blockquote className="text-xl font-medium text-gray-900 italic">
                  "Every start-up needs a good boy in their corner."
                </blockquote>
                <p className="text-sm text-orangery-600 mt-2 font-medium">— The Corgi (probably)</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default FounderCorgi;