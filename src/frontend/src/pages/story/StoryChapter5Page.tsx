import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Heart, ArrowLeft, Home } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export function StoryChapter5Page() {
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
              <div className="text-6xl mb-4">💝</div>
              <div className="text-sm font-semibold text-primary/60">Chapter 5</div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-primary">
                Forever Starts Now
              </h1>
              <p className="text-xl text-muted-foreground">
                Our dreams, our promises, and the future we're building
              </p>
              <Separator className="my-8" />
            </div>

            <div className="space-y-8 text-lg leading-relaxed">
              <section className="space-y-4">
                <h2 className="text-3xl font-display font-bold text-primary">Dreaming Together</h2>
                <p className="text-foreground/90">
                  Eshika, one of the most beautiful aspects of our relationship is how we dream together. We don't just have individual dreams that we pursue separately—we have shared dreams, shared visions for the future, shared goals that we're working toward as a team. When I think about my future now, I can't imagine it without you in it. You're not just part of my plans; you're central to them. Every dream I have, every goal I set, every vision I hold for the years ahead includes you by my side.
                </p>
                <p className="text-foreground/90">
                  We've talked for hours about what we want our life together to look like. We've shared our hopes and aspirations, our bucket list items, our wildest dreams and our practical plans. We've discovered that many of our dreams align beautifully, and where they differ, we've found ways to support each other's individual aspirations while building our shared future. This alignment of vision, this shared sense of direction, gives me such confidence in our future together.
                </p>
                <p className="text-foreground/90">
                  I dream of building a home with you—not just a physical space, though that too, but a home in the truest sense. A place of love and laughter, of comfort and security, of growth and adventure. A place where we can be completely ourselves, where we can rest and recharge, where we can create memories and build traditions. A place that reflects both of us, that tells our story, that welcomes the people we love and provides sanctuary when the world gets overwhelming.
                </p>
                <p className="text-foreground/90">
                  I dream of adventures we'll have together—places we'll travel, experiences we'll share, memories we'll create. I want to explore the world with you, to see new sights and try new things, to step outside our comfort zones and embrace the unknown together. But I also dream of the quiet adventures—the everyday discoveries, the small joys, the simple pleasures of life lived together. Both kinds of adventures are important, and I want to experience all of them with you.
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
                <h2 className="text-3xl font-display font-bold text-primary">The Promises I Make</h2>
                <p className="text-foreground/90">
                  Eshika, I want to make you promises—not empty words, but genuine commitments that I intend to keep for the rest of my life. I promise to love you not just when it's easy, but especially when it's hard. I promise to choose you every day, to wake up each morning and decide again that you're the one I want to do life with. I promise to never take you for granted, to always appreciate the gift of your presence in my life, to never stop being grateful that you chose me too.
                </p>
                <p className="text-foreground/90">
                  I promise to support your dreams as fiercely as I pursue my own. I promise to be your biggest cheerleader, your most loyal supporter, your most enthusiastic fan. I promise to celebrate your victories with genuine joy and to help you through your setbacks with unwavering support. I promise to believe in you, especially when you struggle to believe in yourself, and to remind you of your strength, your worth, your incredible capabilities.
                </p>
                <p className="text-foreground/90">
                  I promise to communicate openly and honestly with you, to share my thoughts and feelings, to tell you when something's bothering me rather than letting it fester. I promise to listen to you with my full attention, to really hear what you're saying, to try to understand your perspective even when it differs from mine. I promise to work through conflicts with respect and love, to never go to bed angry, to always remember that we're on the same team.
                </p>
                <p className="text-foreground/90">
                  I promise to grow with you, to evolve as you evolve, to embrace change rather than resist it. I promise to be patient with your flaws as I hope you'll be patient with mine, to love you not despite your imperfections but including them, because they're part of what makes you uniquely you. I promise to keep dating you, to keep courting you, to never stop trying to win your heart even after I've already won it. I promise to make you laugh, to bring joy to your life, to be a source of light and love and positivity.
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
                <h2 className="text-3xl font-display font-bold text-primary">Building Our Future</h2>
                <p className="text-foreground/90">
                  The future we're building together, Eshika, is something I think about constantly. It's not some distant, abstract concept—it's something we're creating right now, with every choice we make, every moment we share, every step we take together. The foundation we've laid is strong, and now we get to build upon it, creating a life that's rich with love, meaning, purpose, and joy.
                </p>
                <p className="text-foreground/90">
                  I envision a future where we continue to grow both as individuals and as a couple. Where we support each other's personal development while also nurturing our relationship. Where we maintain our individual identities and interests while also creating shared experiences and memories. Where we give each other space to breathe and grow while also staying deeply connected and committed to each other.
                </p>
                <p className="text-foreground/90">
                  I see us building a life filled with love and laughter, with adventure and stability, with excitement and peace. I see us creating traditions that we'll carry forward for years, making memories that we'll treasure forever, building a story that's uniquely ours. I see us facing challenges together and coming out stronger, celebrating victories together and making them sweeter, living everyday moments together and finding magic in the mundane.
                </p>
                <p className="text-foreground/90">
                  I see us growing old together, our love deepening with each passing year. I see us looking back on our life together with satisfaction and joy, proud of what we've built, grateful for the journey we've shared. I see us still holding hands, still making each other laugh, still choosing each other day after day after day. This is the future I want, Eshika—a future with you, a future built on love, trust, respect, and commitment.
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
                <h2 className="text-3xl font-display font-bold text-primary">Forever With You</h2>
                <p className="text-foreground/90">
                  Eshika, when I say I want forever with you, I mean it with every fiber of my being. Forever isn't just a romantic notion or a poetic phrase—it's a genuine commitment, a promise I'm making with full awareness of what it means. Forever means choosing you every day, even on the days when it's hard. Forever means working through problems rather than running from them. Forever means growing and changing together, adapting to life's seasons while staying committed to each other.
                </p>
                <p className="text-foreground/90">
                  Forever means being there for you in sickness and in health, in good times and in bad, in moments of joy and moments of sorrow. It means celebrating with you when life is good and holding you when life is hard. It means being your partner, your best friend, your confidant, your supporter, your lover, your home. It means building a life together that's bigger and better than anything either of us could build alone.
                </p>
                <p className="text-foreground/90">
                  I know that forever is a long time, and I know that we can't predict what challenges or changes the future will bring. But I also know that I want to face whatever comes with you by my side. I know that life is better with you in it, that I'm better because of you, that our love is worth fighting for, worth nurturing, worth protecting. I know that what we have is special and rare and precious, and I'm committed to honoring that every single day.
                </p>
                <p className="text-foreground/90">
                  So here's to forever, Eshika. Here's to the life we're building together, the dreams we're chasing, the love we're nurturing. Here's to every sunrise we'll watch together, every challenge we'll overcome, every victory we'll celebrate, every ordinary moment we'll transform into something extraordinary simply by sharing it. Here's to growing old together, to a lifetime of love and laughter, to a forever that starts right now and never ends. I love you, today and always, now and forever. You are my person, my partner, my love, my everything. And I can't wait to spend the rest of my life showing you just how much you mean to me.
                </p>
              </section>
            </div>

            <div className="mt-16 pt-8 border-t border-border">
              <div className="text-center space-y-6">
                <div className="flex justify-center gap-2">
                  <Heart className="w-8 h-8 text-primary fill-primary animate-pulse-soft" />
                  <Heart className="w-10 h-10 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.2s' }} />
                  <Heart className="w-8 h-8 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.4s' }} />
                </div>
                
                <p className="text-2xl font-display text-primary italic">
                  "In you, I've found the love of my life and my closest, truest friend."
                </p>
                
                <p className="text-3xl font-display font-bold text-primary">
                  Forever yours, Dhruv ❤️
                </p>
                
                <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    variant="outline"
                    onClick={() => navigate({ to: '/story/chapter4' })}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous Chapter
                  </Button>
                  
                  <Button
                    onClick={() => navigate({ to: '/story' })}
                  >
                    <Home className="w-4 h-4 mr-2" />
                    All Chapters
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
