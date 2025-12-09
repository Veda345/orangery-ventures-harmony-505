import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import FadeIn from './animations/FadeIn';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PortfolioCompany {
  id: string;
  name: string;
  description: string;
  industry: string;
  logo: string;
  website?: string;
  stage: string;
}

interface PortfolioProps {
  className?: string;
}

const Portfolio: React.FC<PortfolioProps> = ({ className }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');

  const portfolioCompanies: PortfolioCompany[] = [
    {
      id: '1',
      name: 'TechHealth',
      description: 'AI-powered healthcare diagnostics platform helping doctors make faster, more accurate diagnoses.',
      industry: 'HealthTech',
      logo: '/lovable-uploads/placeholder-logo-1.png',
      stage: 'Seed'
    },
    {
      id: '2',
      name: 'EduLearn',
      description: 'Personalized learning platform using adaptive algorithms to optimize student outcomes.',
      industry: 'EdTech',
      logo: '/lovable-uploads/placeholder-logo-2.png',
      stage: 'Pre-Seed'
    },
    {
      id: '3',
      name: 'GreenEnergy',
      description: 'Renewable energy management system for commercial buildings and smart cities.',
      industry: 'CleanTech',
      logo: '/lovable-uploads/placeholder-logo-3.png',
      stage: 'Seed'
    },
    {
      id: '4',
      name: 'FinFlow',
      description: 'Financial management tools for SMEs with automated bookkeeping and cash flow forecasting.',
      industry: 'FinTech',
      logo: '/lovable-uploads/placeholder-logo-4.png',
      stage: 'Seed'
    },
    {
      id: '5',
      name: 'AgriSmart',
      description: 'IoT sensors and analytics platform for precision agriculture and crop optimization.',
      industry: 'AgriTech',
      logo: '/lovable-uploads/placeholder-logo-5.png',
      stage: 'Pre-Seed'
    },
    {
      id: '6',
      name: 'CyberShield',
      description: 'Next-generation cybersecurity platform for protecting distributed workforces.',
      industry: 'Security',
      logo: '/lovable-uploads/placeholder-logo-6.png',
      stage: 'Seed'
    },
    {
      id: '7',
      name: 'LogiTrack',
      description: 'Supply chain visibility and optimization platform for e-commerce businesses.',
      industry: 'Logistics',
      logo: '/lovable-uploads/placeholder-logo-7.png',
      stage: 'Pre-Seed'
    },
    {
      id: '8',
      name: 'MindWell',
      description: 'Digital mental health platform connecting users with licensed therapists and wellness resources.',
      industry: 'HealthTech',
      logo: '/lovable-uploads/placeholder-logo-8.png',
      stage: 'Seed'
    },
    {
      id: '9',
      name: 'FoodConnect',
      description: 'B2B marketplace connecting restaurants with local sustainable food suppliers.',
      industry: 'FoodTech',
      logo: '/lovable-uploads/placeholder-logo-9.png',
      stage: 'Pre-Seed'
    }
  ];

  const industries = ['All', ...Array.from(new Set(portfolioCompanies.map(c => c.industry)))];

  const filteredCompanies = selectedIndustry === 'All' 
    ? portfolioCompanies 
    : portfolioCompanies.filter(c => c.industry === selectedIndustry);

  return (
    <section id="portfolio" className={cn('py-20 bg-white', className)}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-center">Our Portfolio</h2>
          </FadeIn>
          <FadeIn delay={100}>
            <p className="text-lg text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              We're proud to back exceptional founders building the next generation of transformative companies across diverse industries.
            </p>
          </FadeIn>

          {/* Industry Filter */}
          <FadeIn delay={150}>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {industries.map((industry) => (
                <button
                  key={industry}
                  onClick={() => setSelectedIndustry(industry)}
                  className={cn(
                    'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300',
                    selectedIndustry === industry
                      ? 'bg-orangery-900 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  )}
                >
                  {industry}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Portfolio Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.map((company, index) => (
              <FadeIn key={company.id} delay={200 + index * 50}>
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-200 h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    {/* Logo placeholder */}
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-orangery-100 to-orangery-200 flex items-center justify-center mb-4">
                      <span className="text-2xl font-bold text-orangery-900">
                        {company.name.charAt(0)}
                      </span>
                    </div>
                    
                    {/* Company Name */}
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-orangery-900 transition-colors">
                      {company.name}
                    </h3>
                    
                    {/* Badges */}
                    <div className="flex gap-2 mb-3">
                      <Badge variant="secondary" className="text-xs">
                        {company.industry}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {company.stage}
                      </Badge>
                    </div>
                    
                    {/* Description */}
                    <p className="text-sm text-muted-foreground flex-grow">
                      {company.description}
                    </p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>

          {/* Empty State */}
          {filteredCompanies.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No companies found in this industry.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;