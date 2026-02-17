
import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Manifesto from '@/components/Manifesto';
import Gap from '@/components/Gap';
import FoundersInSearch from '@/components/FoundersInSearch';
import InvestmentApproach from '@/components/InvestmentApproach';
import Community from '@/components/Community';
import About from '@/components/About';
import Footer from '@/components/Footer';
import SnackbarDemo from '@/components/SnackbarDemo';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import ScrollAnimationWrapper from '@/components/animations/ScrollAnimationWrapper';

const Index = () => {
  useEffect(() => {
    // Smooth scroll behavior for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href')?.substring(1);
        if (!targetId) return;
        
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80, // Account for header height
            behavior: 'smooth'
          });
        }
      });
    });
    
    return () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', function (e) {
          // Cleanup
        });
      });
    };
  }, []);
  
  return (
    <main className="relative">
      <ScrollProgressBar />
      <Header />
      <Hero />
      <ScrollAnimationWrapper animation="fade-up" delay={100}>
        <Manifesto />
      </ScrollAnimationWrapper>
      <Gap />
      <ScrollAnimationWrapper animation="slide-up" delay={0}>
        <FoundersInSearch />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper animation="fade-up" delay={150}>
        <InvestmentApproach />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper animation="scale" delay={200}>
        <About />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper animation="fade-up" delay={100}>
        <Community />
      </ScrollAnimationWrapper>
      <SnackbarDemo />
      <Footer />
    </main>
  );
};

export default Index;
