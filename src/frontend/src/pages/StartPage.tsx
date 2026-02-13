import { useNavigate } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Heart, Sparkles, BookOpen, BookMarked } from 'lucide-react';

export function StartPage() {
  const navigate = useNavigate();

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        backgroundImage: 'url(/assets/generated/romantic-hero-bg.dim_1920x1080.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      
      <Card className="max-w-2xl w-full p-8 md:p-12 shadow-romantic relative z-10 text-center space-y-8 bg-card/95">
        <div className="space-y-4">
          <div className="flex justify-center gap-2">
            <Heart className="w-12 h-12 text-primary fill-primary animate-pulse-soft" />
            <Sparkles className="w-12 h-12 text-primary animate-pulse-soft" style={{ animationDelay: '0.5s' }} />
            <Heart className="w-12 h-12 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '1s' }} />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-display font-bold text-primary">
            For Eshika
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground">
            A Special Journey from Dhruv
          </p>
        </div>

        <div className="space-y-4 text-lg text-foreground/80">
          <p>
            Hey Eshika! 💕
          </p>
          <p>
            I've created something special for you. This is a journey through our story, 
            filled with memories, moments, and everything that makes us, us.
          </p>
          <p className="font-semibold text-primary">
            Ready to explore this journey with me?
          </p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button 
              size="lg"
              onClick={() => navigate({ to: '/long' })}
              className="text-lg px-8 py-8 shadow-lg hover:shadow-xl transition-all w-full"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Read a Letter from My Heart
            </Button>
            
            <Button 
              size="lg"
              onClick={() => navigate({ to: '/story' })}
              className="text-lg px-8 py-8 shadow-lg hover:shadow-xl transition-all w-full"
            >
              <BookMarked className="w-5 h-5 mr-2" />
              Explore Our Story
            </Button>
          </div>
          
          <Button 
            variant="outline"
            size="lg"
            onClick={() => navigate({ to: '/proposal' })}
            className="text-base px-6 py-6 w-full"
          >
            <Heart className="w-5 h-5 mr-2" />
            Something Special
          </Button>
        </div>
      </Card>
    </div>
  );
}
