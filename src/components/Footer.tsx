
import React from 'react';
import { cn } from '@/lib/utils';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <footer className={cn('py-12 bg-white border-t', className)}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <img 
              src="/src/assets/corgi-easter-egg.png"
              alt="Corgi"
              className="w-16 h-16 object-contain"
              style={{ filter: 'drop-shadow(0 10px 8px rgba(236, 72, 153, 0.5))' }}
            />
            <p className="text-sm text-muted-foreground">
              © 2025 Orangery. All rights reserved.
            </p>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#about" className="text-muted-foreground hover:text-orangery-500 transition-colors">
              About
            </a>
            <a href="#community" className="text-muted-foreground hover:text-orangery-500 transition-colors">
              Community
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-orangery-500 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
