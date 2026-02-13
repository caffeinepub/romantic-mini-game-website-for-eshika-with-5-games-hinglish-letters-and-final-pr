import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Heart, ArrowLeft } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { longFormContent, longFormMeta } from '../content/longForm';

export function LongFormPage() {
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
        <div className="container max-w-4xl mx-auto px-4 py-8">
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
        <div className="container max-w-4xl mx-auto px-4 pb-16">
          <Card className="p-8 md:p-12 shadow-romantic bg-card/95">
            {/* Title Section */}
            <div className="text-center space-y-4 mb-12">
              <div className="flex justify-center gap-2 mb-4">
                <Heart className="w-8 h-8 text-primary fill-primary animate-pulse-soft" />
                <Heart className="w-10 h-10 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.3s' }} />
                <Heart className="w-8 h-8 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.6s' }} />
              </div>
              
              <h1 className="text-4xl md:text-5xl font-display font-bold text-primary">
                {longFormMeta.title}
              </h1>
              
              <p className="text-xl text-muted-foreground">
                From {longFormMeta.from} to {longFormMeta.to}
              </p>
              
              <Separator className="my-8" />
            </div>

            {/* Content Sections */}
            <div className="space-y-16">
              {longFormContent.map((section, index) => (
                <section key={section.id} className="space-y-6">
                  {/* Section Divider Image (except for first section) */}
                  {index > 0 && (
                    <div className="flex justify-center my-8">
                      <img 
                        src="/assets/generated/longform-dividers.dim_1600x400.png" 
                        alt="" 
                        className="w-full max-w-md h-16 object-contain opacity-60"
                      />
                    </div>
                  )}
                  
                  {/* Section Title */}
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">
                    {section.title}
                  </h2>
                  
                  {/* Section Paragraphs */}
                  <div className="space-y-4">
                    {section.paragraphs.map((paragraph, pIndex) => (
                      <p 
                        key={pIndex}
                        className="text-lg leading-relaxed text-foreground/90 font-serif"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Closing Section */}
            <div className="mt-16 pt-8 border-t border-border">
              <div className="text-center space-y-6">
                <div className="flex justify-center gap-2">
                  <Heart className="w-6 h-6 text-primary fill-primary animate-pulse-soft" />
                  <Heart className="w-6 h-6 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.2s' }} />
                  <Heart className="w-6 h-6 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.4s' }} />
                </div>
                
                <p className="text-2xl font-display text-primary">
                  With all my love,
                </p>
                
                <p className="text-3xl font-display font-bold text-primary">
                  {longFormMeta.from} ❤️
                </p>
                
                <div className="pt-8">
                  <Button
                    size="lg"
                    onClick={() => navigate({ to: '/' })}
                    className="text-lg px-8"
                  >
                    Back to Start
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
