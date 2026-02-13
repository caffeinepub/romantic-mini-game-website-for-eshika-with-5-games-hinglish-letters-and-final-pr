import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Heart, ArrowLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export function StoryChapter1Page() {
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
              <div className="text-6xl mb-4">✨</div>
              <div className="text-sm font-semibold text-primary/60">Chapter 1</div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-primary">
                The First Spark
              </h1>
              <p className="text-xl text-muted-foreground">
                How our journey began and the moment everything changed
              </p>
              <Separator className="my-8" />
            </div>

            <div className="space-y-8 text-lg leading-relaxed">
              <section className="space-y-4">
                <h2 className="text-3xl font-display font-bold text-primary">The Moment I Saw You</h2>
                <p className="text-foreground/90">
                  Eshika, there are moments in life that you know will stay with you forever, moments that feel like they're happening in slow motion even as they unfold. The first time I saw you was one of those moments. I remember exactly where I was, what I was doing, and how everything seemed to pause when you walked in. It wasn't just that you were beautiful—though you absolutely were—it was something more, something deeper that I couldn't quite name at the time.
                </p>
                <p className="text-foreground/90">
                  You had this presence about you, this energy that seemed to light up the entire space. The way you carried yourself with such natural grace and confidence, the way you smiled at people around you with genuine warmth—it all captivated me instantly. I found myself unable to look away, trying to memorize every detail, every gesture, every expression. In that moment, I didn't know that you would become the most important person in my life, but something inside me whispered that you were going to be someone special.
                </p>
                <p className="text-foreground/90">
                  I've replayed that first moment in my mind countless times since then. Each time, I notice something new—the way the light caught your hair, the sound of your laugh that I heard from across the room, the way your eyes sparkled when you talked about something you were passionate about. It's funny how a single moment can change the entire trajectory of your life. Before I met you, I was just going through the motions, living day to day without really feeling alive. But that first glimpse of you awakened something in me, a hope and excitement that I hadn't felt in so long.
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
                <h2 className="text-3xl font-display font-bold text-primary">Finding the Courage</h2>
                <p className="text-foreground/90">
                  After that first sighting, I'll admit I was nervous. How do you approach someone who has already captured your heart without even knowing it? I spent days thinking about what I would say, how I would introduce myself, trying to find the perfect words that would somehow convey everything I was feeling without coming across as completely overwhelming. Every scenario I imagined in my head seemed either too casual or too intense, never just right.
                </p>
                <p className="text-foreground/90">
                  I watched you from a distance, learning your patterns, noticing the little things that made you, you. I saw how you always had a kind word for everyone, how you listened intently when people spoke to you, how you had this way of making everyone around you feel valued and seen. Each observation only deepened my admiration and made me more determined to find a way to talk to you, even as it made me more nervous about actually doing it.
                </p>
                <p className="text-foreground/90">
                  Finally, I decided that I couldn't let fear hold me back. Life is too short to let opportunities pass by, especially opportunities that feel this significant. So I gathered all my courage, took a deep breath, and approached you. My heart was pounding so hard I was sure you could hear it. My palms were sweaty, my mind was racing, and I was terrified that I would say something stupid or that you wouldn't be interested in talking to me at all.
                </p>
                <p className="text-foreground/90">
                  But then you smiled at me, and all my nervousness melted away. You made it so easy, so natural. You were warm and welcoming, genuinely interested in what I had to say. We started talking, and it felt like we had known each other for years rather than minutes. The conversation flowed effortlessly, moving from topic to topic with such ease that I lost track of time completely. Before I knew it, hours had passed, and I found myself not wanting the conversation to end.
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
                <h2 className="text-3xl font-display font-bold text-primary">The Connection</h2>
                <p className="text-foreground/90">
                  That first conversation revealed something extraordinary—we connected on a level I had never experienced before. It wasn't just surface-level small talk; we dove deep into real topics, sharing our thoughts, our dreams, our perspectives on life. I was amazed by how similar our values were, how we seemed to see the world through the same lens, how we could finish each other's sentences and laugh at the same things.
                </p>
                <p className="text-foreground/90">
                  You challenged me intellectually in the best way possible. You had opinions and ideas that made me think, that made me see things from new angles. You weren't afraid to disagree with me when you had a different perspective, but you did it with such grace and respect that it only made me admire you more. Our conversations became something I looked forward to more than anything else in my day.
                </p>
                <p className="text-foreground/90">
                  But it wasn't just the intellectual connection that drew me to you. There was an emotional resonance too, a feeling of being truly understood and accepted. You listened to me—really listened—in a way that made me feel heard and valued. You asked thoughtful questions, remembered details from previous conversations, and showed genuine interest in my life, my thoughts, my feelings. With you, I felt safe to be vulnerable, to share parts of myself that I usually kept hidden.
                </p>
                <p className="text-foreground/90">
                  I remember thinking to myself after that first real conversation, "This is it. This is what I've been looking for." You weren't just someone I was attracted to; you were someone I could see building a life with. You were someone who made me want to be better, to grow, to evolve. You inspired me in ways I didn't even know I needed. That first spark had ignited something powerful, something that I knew was going to change my life forever.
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
                <h2 className="text-3xl font-display font-bold text-primary">Realizing It Was Different</h2>
                <p className="text-foreground/90">
                  In the days and weeks that followed our first meeting, I found myself constantly thinking about you. You occupied my thoughts during the day and filled my dreams at night. Every song reminded me of you, every beautiful sunset made me wish you were there to see it with me, every funny moment made me want to share it with you. I had never experienced anything like this before—this all-consuming, overwhelming feeling of connection and attraction.
                </p>
                <p className="text-foreground/90">
                  I started to realize that what I felt for you was different from anything I had experienced before. It wasn't just infatuation or a passing crush. It was deeper, more profound, more real. You had touched something in my soul, awakened feelings I didn't know I was capable of. I found myself wanting to know everything about you—your favorite foods, your childhood memories, your biggest dreams, your deepest fears. I wanted to understand what made you laugh, what made you cry, what kept you up at night, what made you feel most alive.
                </p>
                <p className="text-foreground/90">
                  Every interaction we had only confirmed what I was beginning to understand—that you were someone extraordinary, someone rare and precious. The way you treated people with kindness and respect, the way you pursued your passions with dedication and enthusiasm, the way you handled challenges with grace and resilience—all of it showed me the kind of person you were at your core. And that person was someone I wanted in my life, not just for now, but for always.
                </p>
                <p className="text-foreground/90">
                  Looking back now, I can see that first spark for what it truly was—the beginning of the greatest love story of my life. That moment when I first saw you, when I first talked to you, when I first realized how special you were—it was the moment my life truly began. Everything before you feels like I was just waiting, preparing, becoming the person I needed to be to deserve someone as amazing as you. And everything after you has been about building a life together, creating memories, and falling more in love with you every single day.
                </p>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex justify-between items-center">
                <Button
                  variant="outline"
                  onClick={() => navigate({ to: '/story' })}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  All Chapters
                </Button>
                
                <div className="flex gap-2">
                  <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-soft" />
                  <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.3s' }} />
                  <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-soft" style={{ animationDelay: '0.6s' }} />
                </div>
                
                <Button
                  onClick={() => navigate({ to: '/story/chapter2' })}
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
