import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ProposalCelebration } from '../components/ProposalCelebration';
import { Heart, Sparkles } from 'lucide-react';

export function ProposalPage() {
  const [showCelebration, setShowCelebration] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {showCelebration && <ProposalCelebration />}
      
      <Card className="max-w-3xl w-full p-8 md:p-12 shadow-romantic relative z-10 bg-card/95 backdrop-blur">
        <div className="space-y-8 text-center">
          <div className="space-y-4">
            <div className="flex justify-center gap-3">
              <Heart className="w-16 h-16 text-primary fill-primary animate-heart-beat" />
              <Sparkles className="w-16 h-16 text-primary animate-pulse-soft" />
              <Heart className="w-16 h-16 text-primary fill-primary animate-heart-beat" style={{ animationDelay: '0.5s' }} />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-display font-bold text-primary">
              Eshika...
            </h1>
          </div>

          <div className="space-y-6 text-xl md:text-2xl leading-relaxed text-foreground/90">
            <p>
              Every moment we've shared together has been special. 
              But now it's time for me to tell you what I've been wanting to say for so long.
            </p>
            
            <p className="text-2xl md:text-3xl font-display font-bold text-primary">
              Eshika, I love you! ❤️
            </p>
            
            <p>
              You are the most important person in my life. Without you, everything feels incomplete. 
              I want us to be together always, through every joy and every challenge.
            </p>
            
            <p className="text-3xl md:text-4xl font-display font-bold text-primary pt-4">
              Will you be mine forever? 💕
            </p>
          </div>

          <div className="text-right pt-6">
            <p className="text-3xl font-display italic text-primary">
              Yours always, Dhruv 💖
            </p>
          </div>

          {!showCelebration && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button 
                size="lg" 
                onClick={() => setShowCelebration(true)}
                className="text-xl px-12 py-8 shadow-lg hover:shadow-xl transition-all"
              >
                Yes! ❤️
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => setShowCelebration(true)}
                className="text-xl px-12 py-8 shadow-lg hover:shadow-xl transition-all"
              >
                Of course! 💕
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
