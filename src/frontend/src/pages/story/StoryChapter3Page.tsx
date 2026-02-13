import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Heart, ArrowLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export function StoryChapter3Page() {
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
              <div className="text-6xl mb-4">💫</div>
              <div className="text-sm font-semibold text-primary/60">Chapter 3</div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-primary">
                Moments That Matter
              </h1>
              <p className="text-xl text-muted-foreground">
                The memories we've created and the experiences we've shared
              </p>
              <Separator className="my-8" />
            </div>

            <div className="space-y-8 text-lg leading-relaxed">
              <section className="space-y-4">
                <h2 className="text-3xl font-display font-bold text-primary">The Everyday Magic</h2>
                <p className="text-foreground/90">
                  Eshika, people often think that the most important moments in a relationship are the big, dramatic ones—the grand gestures, the milestone celebrations, the once-in-a-lifetime experiences. And while those moments are certainly special, I've come to realize that it's actually the everyday moments with you that I treasure most. It's the quiet mornings, the lazy afternoons, the comfortable evenings spent just being together. It's in these simple, ordinary moments that I feel most connected to you, most at peace, most at home.
                </p>
                <p className="text-foreground/90">
                  I love our morning routines, the way we've synchronized our lives to include each other in even the smallest daily rituals. I love the way you look when you first wake up, sleepy and soft and beautiful. I love our conversations over breakfast, planning our day, sharing our thoughts, just being present with each other before the world demands our attention. These moments might seem mundane to others, but to me, they're precious beyond measure because they're ours, uniquely and completely ours.
                </p>
                <p className="text-foreground/90">
                  I cherish the random text messages throughout the day, the ones that say "thinking of you" or share a funny meme or just check in to see how I'm doing. I love knowing that even when we're apart, you're thinking of me, that I'm on your mind as much as you're on mine. These little touchpoints throughout the day keep us connected, remind us that we're in this together, that we're each other's person no matter what else is happening in our lives.
                </p>
                <p className="text-foreground/90">
                  I treasure our evening wind-downs, when we come together after a long day and just exist in each other's presence. Sometimes we talk about our days, sharing the highs and lows, the frustrations and victories. Sometimes we watch something together, your head on my shoulder, my arm around you, perfectly content. Sometimes we just sit in comfortable silence, each doing our own thing but together, and that togetherness is enough. These everyday moments, Eshika, are the foundation of our love, the steady heartbeat that keeps our relationship alive and thriving.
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
                <h2 className="text-3xl font-display font-bold text-primary">Adventures We've Shared</h2>
                <p className="text-foreground/90">
                  While I love our quiet moments, I also treasure the adventures we've embarked on together. Every new experience with you feels like a gift, an opportunity to create memories that will last a lifetime. Whether we're exploring a new place, trying a new restaurant, or just taking a different route on a familiar walk, everything is more exciting, more vibrant, more meaningful when I'm experiencing it with you by my side.
                </p>
                <p className="text-foreground/90">
                  I remember the trips we've taken together, the places we've explored, the sights we've seen. But more than the destinations themselves, I remember how it felt to discover them with you. I remember your excitement when we found that hidden gem of a café, your wonder when we watched the sunset from that perfect viewpoint, your joy when we stumbled upon that unexpected adventure. Your enthusiasm for life is contagious, and it makes every experience richer, every moment more memorable.
                </p>
                <p className="text-foreground/90">
                  I love how we've created our own traditions and rituals, things that are special to us and us alone. Whether it's our favorite spot to visit, our go-to order at our favorite restaurant, or our special way of celebrating milestones, these shared experiences have woven themselves into the fabric of our relationship. They're touchstones we can return to, reminders of all the good times we've shared and promises of all the good times still to come.
                </p>
                <p className="text-foreground/90">
                  And it's not just the planned adventures that I treasure—it's the spontaneous ones too. The times we've decided on a whim to do something different, to take a chance, to say yes to an unexpected opportunity. Some of our best memories have come from these unplanned moments, when we've thrown caution to the wind and just gone with the flow. You've taught me to be more spontaneous, more open to possibility, more willing to embrace the unexpected. And life with you is so much richer for it.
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
                <h2 className="text-3xl font-display font-bold text-primary">Laughter and Joy</h2>
                <p className="text-foreground/90">
                  Eshika, one of the things I love most about our relationship is how much we laugh together. You have this incredible ability to find humor in everyday situations, to see the lighter side of life even when things are challenging. Your laughter is one of my favorite sounds in the world—it's genuine, infectious, and it never fails to lift my spirits. When you laugh, really laugh, with your whole body and soul, I feel like everything is right in the world.
                </p>
                <p className="text-foreground/90">
                  We have so many inside jokes, so many shared moments of hilarity that no one else would understand. These private jokes are like a secret language between us, a way of connecting that's uniquely ours. A single word or look can send us into fits of laughter, remembering some funny moment we shared. These moments of shared humor create a bond that's hard to explain but impossible to deny. They're proof that we get each other, that we're on the same wavelength, that we're truly partners in every sense of the word.
                </p>
                <p className="text-foreground/90">
                  I love how we can be silly together, how we don't have to be serious and composed all the time. We can dance badly in the kitchen, sing off-key in the car, make ridiculous faces at each other, and just be completely, authentically ourselves without any fear of judgment. This freedom to be playful, to be childlike, to not take ourselves too seriously—it's a gift that you've given me, and it's made my life so much lighter and more joyful.
                </p>
                <p className="text-foreground/90">
                  But beyond the laughter, there's a deeper joy that permeates our relationship. It's the joy of being with someone who truly sees you and loves you anyway. It's the joy of building a life with your best friend. It's the joy of knowing that no matter what challenges come our way, we'll face them together, and we'll find reasons to smile even in the difficult times. This joy, this deep contentment and happiness that comes from being with you, is the greatest gift I've ever received.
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
                <h2 className="text-3xl font-display font-bold text-primary">Quiet Intimacy</h2>
                <p className="text-foreground/90">
                  There's an intimacy in our relationship that goes beyond the physical, though that's certainly wonderful too. It's an emotional and spiritual intimacy, a closeness that comes from truly knowing and being known by another person. It's in the way we can communicate without words, understanding each other's moods and needs through subtle cues and gentle gestures. It's in the way we can sit in silence together and feel completely connected, no words necessary to bridge the space between us.
                </p>
                <p className="text-foreground/90">
                  I treasure the vulnerable moments we've shared, the times when we've let our guards down completely and shown each other our true selves—fears, flaws, and all. These moments of raw honesty have created a depth of connection that I've never experienced with anyone else. You've seen me at my worst and loved me anyway. You've held me when I've cried, celebrated with me when I've succeeded, and stood by me through everything in between. This kind of intimacy, this deep knowing and being known, is rare and precious.
                </p>
                <p className="text-foreground/90">
                  I love the small gestures of affection that pepper our days—the gentle touch as we pass each other, the kiss on the forehead, the hand squeeze under the table, the way you play with my hair when we're relaxing together. These little touches keep us connected, remind us of our love even in the midst of busy days and competing demands. They're like love notes written in physical form, constant reminders that we're here for each other, that we choose each other, that we're in this together.
                </p>
                <p className="text-foreground/90">
                  And there's an intimacy in the way we've learned to care for each other, to anticipate each other's needs, to show love in the ways that matter most to the other person. You know when I need encouragement and when I need space, when I need advice and when I just need someone to listen. You know how to comfort me when I'm sad, how to celebrate with me when I'm happy, how to support me when I'm struggling. This attentiveness, this deep care and consideration, is one of the most intimate aspects of our relationship, and it makes me feel loved in the most profound way.
                </p>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex justify-between items-center">
                <Button
                  variant="outline"
                  onClick={() => navigate({ to: '/story/chapter2' })}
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
                  onClick={() => navigate({ to: '/story/chapter4' })}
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
