import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, ArrowLeft, BookOpen } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

const chapters = [
  {
    id: 1,
    title: "The First Spark",
    description: "How our journey began and the moment everything changed",
    path: '/story/chapter1',
    emoji: '✨'
  },
  {
    id: 2,
    title: "Growing Together",
    description: "The beautiful evolution of our connection and understanding",
    path: '/story/chapter2',
    emoji: '🌱'
  },
  {
    id: 3,
    title: "Moments That Matter",
    description: "The memories we've created and the experiences we've shared",
    path: '/story/chapter3',
    emoji: '💫'
  },
  {
    id: 4,
    title: "Through Every Season",
    description: "How we've weathered storms and celebrated sunshine together",
    path: '/story/chapter4',
    emoji: '🌈'
  },
  {
    id: 5,
    title: "Forever Starts Now",
    description: "Our dreams, our promises, and the future we're building",
    path: '/story/chapter5',
    emoji: '💝'
  }
];

export function StoryHubPage() {
  const navigate = useNavigate();

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: 'url(/assets/generated/longform-bg.dim_1920x1080.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="container max-w-6xl mx-auto px-4 py-8">
          <Button
            variant="ghost"
            onClick={() => navigate({ to: '/' })}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Start
          </Button>
        </div>

        {/* Main Content */}
        <div className="container max-w-6xl mx-auto px-4 pb-16">
          <Card className="p-8 md:p-12 shadow-romantic bg-card/95">
            {/* Title Section */}
            <div className="text-center space-y-4 mb-12">
              <div className="flex justify-center gap-2 mb-4">
                <Heart className="w-10 h-10 text-primary fill-primary animate-pulse-soft" />
                <BookOpen className="w-12 h-12 text-primary animate-pulse-soft" style={{ animationDelay: '0.3s' }} />
                <Heart className="w-10 h-10 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.6s' }} />
              </div>
              
              <h1 className="text-4xl md:text-6xl font-display font-bold text-primary">
                Our Story
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                A journey through the chapters of our love, from the first moment to forever
              </p>
            </div>

            {/* Chapters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
              {chapters.map((chapter) => (
                <Card 
                  key={chapter.id}
                  className="p-6 hover:shadow-romantic transition-all duration-300 cursor-pointer group border-2 border-border hover:border-primary/50"
                  onClick={() => navigate({ to: chapter.path })}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="text-5xl">{chapter.emoji}</div>
                      <div className="text-sm font-semibold text-primary/60">
                        Chapter {chapter.id}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-2xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
                        {chapter.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {chapter.description}
                      </p>
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      className="w-full group-hover:bg-primary/10 transition-colors"
                    >
                      Read Chapter
                      <Heart className="w-4 h-4 ml-2 group-hover:fill-primary transition-all" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Footer Note */}
            <div className="mt-12 pt-8 border-t border-border text-center">
              <p className="text-lg text-muted-foreground italic">
                "Every love story is beautiful, but ours is my favorite."
              </p>
              <div className="flex justify-center gap-2 mt-4">
                <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-soft" />
                <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.3s' }} />
                <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.6s' }} />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
