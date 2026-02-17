import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface ScrollAnimationWrapperProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale' | 'slide-up' | 'parallax';
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  staggerDelay?: number;
  parallaxSpeed?: number;
}

const ScrollAnimationWrapper: React.FC<ScrollAnimationWrapperProps> = ({
  children,
  className,
  animation = 'fade-up',
  delay = 0,
  duration = 800,
  threshold = 0.15,
  once = true,
  parallaxSpeed = 0.3,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        } else if (!once && !entry.isIntersecting) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, once, isVisible]);

  useEffect(() => {
    if (animation !== 'parallax') return;

    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      setParallaxOffset(scrollProgress * 100 * parallaxSpeed);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [animation, parallaxSpeed]);

  const getAnimationStyles = () => {
    const baseStyle = {
      transitionDelay: `${delay}ms`,
      transitionDuration: `${duration}ms`,
      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    };

    if (animation === 'parallax') {
      return {
        ...baseStyle,
        transform: `translateY(${parallaxOffset}px)`,
        transition: 'none',
      };
    }

    const animations = {
      'fade-up': {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
      },
      'fade-down': {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(-40px)',
      },
      'fade-left': {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0)' : 'translateX(40px)',
      },
      'fade-right': {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0)' : 'translateX(-40px)',
      },
      'scale': {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'scale(1)' : 'scale(0.9)',
      },
      'slide-up': {
        transform: isVisible ? 'translateY(0)' : 'translateY(60px)',
        opacity: isVisible ? 1 : 0,
      },
    };

    return {
      ...baseStyle,
      ...animations[animation],
      transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
    };
  };

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={getAnimationStyles()}
    >
      {children}
    </div>
  );
};

export default ScrollAnimationWrapper;