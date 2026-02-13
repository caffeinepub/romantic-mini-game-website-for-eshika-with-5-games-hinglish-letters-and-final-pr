import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Heart, ArrowLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export function StoryChapter2Page() {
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
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
      
      <div className="relative z-10">
        <div className="container max-w-4xl mx-auto px-4 py-8">
          <Button
            variant="ghost"
            onClick={() => navigate({ to: '/story' })}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Chapters
          </Button>
        </div>

        <div className="container max-w-4xl mx-auto px-4 pb-16">
          <Card className="p-8 md:p-12 shadow-romantic bg-card/95">
            <div className="text-center space-y-4 mb-12">
              <div className="text-6xl mb-4">🌱</div>
              <div className="text-sm font-semibold text-primary/60">Chapter 2</div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-primary">
                Growing Together
              </h1>
              <p className="text-xl text-muted-foreground">
                The beautiful evolution of our connection and understanding
              </p>
              <Separator className="my-8" />
            </div>

            <div className="space-y-8 text-lg leading-relaxed">
              <section className="space-y-4">
                <h2 className="text-3xl font-display font-bold text-primary">Learning Each Other</h2>
                <p className="text-foreground/90">
                  As we spent more time together, Eshika, I began to discover the layers of who you are—each one more beautiful and fascinating than the last. You're like a book I never want to finish reading, where every chapter reveals something new and wonderful. I learned about your quirks, your habits, the little things that make you uniquely you. I discovered that you hum when you're concentrating, that you have a specific way you like your tea, that you get excited about the smallest things and that enthusiasm is absolutely contagious.
                </p>
                <p className="text-foreground/90">
                  I learned about your past—the experiences that shaped you, the challenges you overcame, the victories you celebrated. You shared your stories with me, and I felt honored to be trusted with these pieces of your history. Each story helped me understand you better, helped me see the journey that brought you to this moment, to me. I learned about your family, your childhood dreams, the moments that made you laugh and the ones that made you cry. All of it painted a picture of an incredible person who had lived, loved, and learned.
                </p>
                <p className="text-foreground/90">
                  But learning about you wasn't just about gathering information—it was about understanding your heart, your soul, your essence. I learned what makes you feel loved and appreciated, what makes you feel safe and secure, what makes you feel seen and valued. I learned your love language, the ways you express affection and the ways you like to receive it. I learned to read your moods, to know when you need space and when you need closeness, when you need encouragement and when you need someone to just listen.
                </p>
                <p className="text-foreground/90">
                  And as I learned about you, I shared myself with you too. I opened up in ways I never had before, revealing parts of myself that I had kept hidden from the world. You created a safe space for vulnerability, where I could be completely honest about my fears, my insecurities, my dreams, my failures. You never judged me; you only loved me more deeply for trusting you with my truth. This mutual sharing, this reciprocal vulnerability, created a bond between us that grew stronger with each passing day.
                </p>
              </section>

              <div className="flex justify-center my-8">
                <img 
                  src="/assets/generated/longform-dividers.dim_1600x400.png" 
                  alt="" 
                  className="w-full max-w-md h-16 object-contain opacity-60"
                />
              </div>

              <section className="space-y-4">
                <h2 className="text-3xl font-display font-bold text-primary">Building Trust</h2>
                <p className="text-foreground/90">
                  Trust doesn't happen overnight, Eshika. It's built slowly, carefully, through consistent actions and genuine care. And with you, I've experienced what it means to truly trust someone with your whole heart. You've shown me time and time again that you're reliable, that you keep your promises, that you're there when you say you'll be there. You've proven that I can count on you, not just for the big things but for the small everyday moments that make up a life together.
                </p>
                <p className="text-foreground/90">
                  I trust you with my feelings, knowing that you'll handle them with care. When I share my worries with you, you don't dismiss them or minimize them—you listen, you empathize, you help me work through them. When I share my joys with you, you celebrate with me genuinely, your happiness for my happiness evident in every word and gesture. You've created an environment where I feel safe to be emotional, to be vulnerable, to be completely myself without fear of judgment or rejection.
                </p>
                <p className="text-foreground/90">
                  I trust you with my dreams and aspirations. You've never laughed at my goals or told me they're unrealistic. Instead, you've been my biggest cheerleader, encouraging me to reach higher, to believe in myself, to pursue what sets my soul on fire. You've supported my ambitions even when they required sacrifices from you, even when they meant less time together or changes to our plans. Your belief in me has given me the confidence to chase dreams I might have otherwise let slip away.
                </p>
                <p className="text-foreground/90">
                  And I hope you know that you can trust me too, Eshika. I promise to always be honest with you, to keep your secrets safe, to support your dreams as fiercely as you support mine. I promise to be there for you in good times and bad, to celebrate your victories and help you through your struggles. I promise to love you not just when it's easy, but especially when it's hard. Trust is the foundation of everything we're building together, and I'm committed to being worthy of yours every single day.
                </p>
              </section>

              <div className="flex justify-center my-8">
                <img 
                  src="/assets/generated/longform-dividers.dim_1600x400.png" 
                  alt="" 
                  className="w-full max-w-md h-16 object-contain opacity-60"
                />
              </div>

              <section className="space-y-4">
                <h2 className="text-3xl font-display font-bold text-primary">Navigating Differences</h2>
                <p className="text-foreground/90">
                  As much as we connect on so many levels, we're also two different people with our own perspectives, preferences, and personalities. And you know what? I love that about us. Our differences don't divide us; they complement us, making us stronger together than we could ever be apart. You bring strengths to our relationship that balance my weaknesses, and I hope I do the same for you.
                </p>
                <p className="text-foreground/90">
                  We've had our disagreements, our moments of misunderstanding, our times when we've had to work through different viewpoints. But what I've learned is that these moments, when handled with love and respect, actually bring us closer together. We've learned to communicate through our differences, to listen to understand rather than to respond, to find compromises that honor both of our needs and desires. We've learned that it's okay to disagree, as long as we do it with kindness and a genuine desire to understand each other's perspective.
                </p>
                <p className="text-foreground/90">
                  You've taught me patience in ways I never knew I needed. When we approach things differently, instead of getting frustrated, I've learned to appreciate your unique perspective. Your way of thinking has opened my mind to new possibilities, new solutions, new ways of seeing the world. You've challenged my assumptions and helped me grow beyond my own limited viewpoint. Our differences have become opportunities for growth rather than sources of conflict.
                </p>
                <p className="text-foreground/90">
                  And through navigating these differences, we've developed our own unique rhythm as a couple. We've learned when to push and when to pull back, when to stand firm and when to compromise, when to talk things through and when to give each other space. We've created a relationship dynamic that works for us, that honors both of our needs, that allows us both to be fully ourselves while also being fully committed to each other. This balance, this harmony we've found, is something precious and rare.
                </p>
              </section>

              <div className="flex justify-center my-8">
                <img 
                  src="/assets/generated/longform-dividers.dim_1600x400.png" 
                  alt="" 
                  className="w-full max-w-md h-16 object-contain opacity-60"
                />
              </div>

              <section className="space-y-4">
                <h2 className="text-3xl font-display font-bold text-primary">Becoming Better Together</h2>
                <p className="text-foreground/90">
                  One of the most beautiful things about our relationship, Eshika, is how we inspire each other to grow. You make me want to be a better person—not because you demand it or expect it, but because your own example of kindness, integrity, and strength motivates me to rise to that level. You've shown me what it means to live with purpose, to treat people with compassion, to pursue excellence in everything you do. And I want to match that, to be someone worthy of your love and respect.
                </p>
                <p className="text-foreground/90">
                  You've encouraged me to pursue my passions more seriously, to invest in my personal growth, to step outside my comfort zone. You've celebrated my successes and helped me learn from my failures. You've been there to pick me up when I've fallen and to cheer me on when I've succeeded. Your support has been unwavering, your belief in me unshakeable. Because of you, I've accomplished things I never thought possible and dreamed dreams I never dared to dream before.
                </p>
                <p className="text-foreground/90">
                  But it's not just about individual growth—we're growing together too. We're learning to be partners, to work as a team, to build something bigger than either of us could create alone. We're developing shared values, shared goals, shared dreams for our future. We're creating traditions and inside jokes and memories that are uniquely ours. We're building a life together, brick by brick, moment by moment, choice by choice.
                </p>
                <p className="text-foreground/90">
                  I look at who I was before I met you and who I am now, and the difference is remarkable. You've helped me become more patient, more understanding, more open-minded, more loving. You've helped me see my own worth and potential. You've helped me heal from past hurts and believe in the possibility of lasting love. You've helped me become the best version of myself, and I'm so grateful for that gift. Growing with you, Eshika, has been one of the greatest joys of my life, and I can't wait to see who we become together in the years ahead.
                </p>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex justify-between items-center">
                <Button
                  variant="outline"
                  onClick={() => navigate({ to: '/story/chapter1' })}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous Chapter
                </Button>
                
                <div className="flex gap-2">
                  <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-soft" />
                  <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.3s' }} />
                  <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.6s' }} />
                </div>
                
                <Button
                  onClick={() => navigate({ to: '/story/chapter3' })}
                >
                  Next Chapter
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
