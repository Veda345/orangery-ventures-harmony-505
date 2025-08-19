
import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import FadeIn from './animations/FadeIn';
import { Card, CardContent } from '@/components/ui/card';
import flowerIcon from '@/assets/flower-easter-egg.svg';

interface CommunityProps {
  className?: string;
}

const Community: React.FC<CommunityProps> = ({ className }) => {
  const [clickCount, setClickCount] = useState(0);
  const [showFlower, setShowFlower] = useState(false);

  const handleTitleClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount >= 3) {
      setShowFlower(true);
      setTimeout(() => {
        setShowFlower(false);
        setClickCount(0);
      }, 3000);
    }
  };
  const pillars = [
    {
      title: "Community",
      description: "Community before investing - connecting promising entrepreneurs with dedicated events"
    },
    {
      title: "Media",
      description: "Media + content to build the narrative around technology and diverse teams - and help them build momentum"
    }
  ];

  return (
    <section id="community" className={cn('py-20 bg-gray-50', className)}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto mb-16">
          <FadeIn>
            <h2 
              className="text-3xl md:text-4xl font-serif mb-8 text-center cursor-pointer select-none"
              onClick={handleTitleClick}
            >
              Community and Media
            </h2>
          </FadeIn>
          
          <FadeIn delay={100}>
            <p className="text-xl text-center mb-12">
              We want to unlock new diverse team formation by bringing the powers of community and media.
              With media and community events, we will be connecting with future entrepreneurs earlier.
            </p>
          </FadeIn>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pillars.map((pillar, index) => (
            <FadeIn key={index} delay={150 + index * 50}>
              <Card className="border-0 shadow-sm h-full">
                <CardContent className="p-8">
                  <h3 className="text-xl font-medium mb-4 font-serif">{pillar.title}</h3>
                  <p className="text-muted-foreground">{pillar.description}</p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
      
      {/* Flower Easter Egg */}
      {showFlower && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-full p-8 shadow-2xl animate-pulse">
            <img 
              src={flowerIcon} 
              alt="Beautiful Flower!" 
              className="w-32 h-32 object-contain"
            />
            <p className="text-center mt-4 font-serif text-lg text-gray-800">
              🌸 You found the secret flower! 🌸
            </p>
            <p className="text-center text-sm text-gray-600 mt-2">
              Just like our community - beautiful and growing!
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Community;
