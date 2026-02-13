import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Heart, ArrowLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export function StoryChapter4Page() {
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
              <div className="text-6xl mb-4">🌈</div>
              <div className="text-sm font-semibold text-primary/60">Chapter 4</div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-primary">
                Through Every Season
              </h1>
              <p className="text-xl text-muted-foreground">
                How we've weathered storms and celebrated sunshine together
              </p>
              <Separator className="my-8" />
            </div>

            <div className="space-y-8 text-lg leading-relaxed">
              <section className="space-y-4">
                <h2 className="text-3xl font-display font-bold text-primary">Facing Challenges Together</h2>
                <p className="text-foreground/90">
                  Eshika, no relationship is without its challenges, and ours has certainly had its share. But what I've learned is that it's not the absence of difficulties that makes a relationship strong—it's how you face those difficulties together. And with you, I've discovered what it truly means to have a partner, someone who stands beside you when things get tough, who doesn't run away when the going gets hard, who chooses to stay and work through problems rather than giving up at the first sign of trouble.
                </p>
                <p className="text-foreground/90">
                  We've faced external challenges—stress from work, family issues, unexpected obstacles that life has thrown our way. During these times, you've been my rock, my safe harbor in the storm. You've listened to my worries without judgment, offered perspective when I've been too close to a problem to see clearly, and reminded me of my strength when I've felt weak. You've carried me when I couldn't carry myself, and you've allowed me to do the same for you. This mutual support, this willingness to be there for each other through thick and thin, has made us stronger as individuals and as a couple.
                </p>
                <p className="text-foreground/90">
                  We've also faced internal challenges—moments of misunderstanding, times when we've hurt each other unintentionally, periods when we've had to work through difficult emotions or conflicting needs. These moments have been hard, I won't lie. But they've also been opportunities for growth, for deeper understanding, for learning how to love each other better. We've learned to communicate more effectively, to express our needs clearly, to listen with empathy and respond with compassion. We've learned that conflict doesn't have to be destructive—it can actually be constructive when approached with love and a genuine desire to understand each other.
                </p>
                <p className="text-foreground/90">
                  What I admire most about how we handle challenges is that we never lose sight of the fact that we're on the same team. We're not adversaries; we're partners working together to solve problems. When we disagree, we don't attack each other; we attack the problem. When one of us is struggling, the other steps up. When we're both overwhelmed, we find ways to support each other and lighten each other's loads. This teamwork, this united front against whatever life throws at us, is one of the strongest aspects of our relationship.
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
                <h2 className="text-3xl font-display font-bold text-primary">Celebrating Victories</h2>
                <p className="text-foreground/90">
                  Just as we've faced challenges together, we've also celebrated victories together, and those celebrations are so much sweeter because we share them with each other. Your successes feel like my successes, and I know you feel the same way about mine. We genuinely celebrate each other's achievements, big and small, because we understand that when one of us wins, we both win. Your happiness is my happiness, and there's nothing I love more than seeing you succeed and thrive.
                </p>
                <p className="text-foreground/90">
                  I remember the times you've achieved something you've been working toward, and the pride I felt was overwhelming. I was so proud of you—for your hard work, your dedication, your perseverance, your talent. And I was honored to be the person you wanted to share that moment with, the person you turned to first with your good news. Being your cheerleader, your supporter, your biggest fan—it's a role I take seriously and treasure deeply.
                </p>
                <p className="text-foreground/90">
                  And you've done the same for me. You've celebrated my victories with genuine enthusiasm and joy. You've been there for the big milestones and the small wins, treating each one as worthy of celebration. You've reminded me to acknowledge my own achievements, to give myself credit, to take pride in my accomplishments. Your belief in me has been a constant source of motivation and encouragement, pushing me to reach higher and dream bigger.
                </p>
                <p className="text-foreground/90">
                  But beyond individual achievements, we've also celebrated our victories as a couple—the obstacles we've overcome together, the goals we've reached as a team, the milestones in our relationship. Each anniversary, each special moment, each step forward in our journey together is worth celebrating because it represents our commitment to each other, our growth as a couple, our success in building something beautiful and lasting. These shared celebrations remind us of how far we've come and inspire us to keep moving forward together.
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
                <h2 className="text-3xl font-display font-bold text-primary">Learning and Growing</h2>
                <p className="text-foreground/90">
                  Every season we've been through together, whether challenging or joyful, has taught us something valuable. We've learned about ourselves, about each other, about what it takes to build and maintain a strong, healthy relationship. We've learned that love isn't just a feeling—it's a choice we make every day, a commitment we renew with every action, every word, every gesture of care and affection.
                </p>
                <p className="text-foreground/90">
                  We've learned the importance of communication, of saying what we mean and meaning what we say. We've learned to express our needs clearly, to ask for what we want, to speak up when something bothers us rather than letting resentment build. We've learned to listen actively, to really hear what the other person is saying rather than just waiting for our turn to talk. We've learned that sometimes the most loving thing we can do is simply be present, to offer our full attention and genuine empathy.
                </p>
                <p className="text-foreground/90">
                  We've learned about compromise and sacrifice, about finding solutions that work for both of us rather than insisting on having things our own way. We've learned that sometimes love means putting the other person's needs before our own, and that when both people in a relationship do this, both people end up feeling loved and cared for. We've learned that it's okay to disagree, that we don't have to see eye to eye on everything, that our differences can actually strengthen our relationship rather than weaken it.
                </p>
                <p className="text-foreground/90">
                  Most importantly, we've learned that we're stronger together than we are apart. The challenges we've faced have proven that we can weather any storm as long as we face it together. The victories we've celebrated have shown us that joy is multiplied when shared. The everyday moments we've lived have demonstrated that life is richer, fuller, more meaningful when we're living it side by side. Every season we've been through has reinforced what I already knew in my heart—that you're the one I want to go through all of life's seasons with, now and forever.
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
                <h2 className="text-3xl font-display font-bold text-primary">The Strength We've Built</h2>
                <p className="text-foreground/90">
                  Looking back on everything we've been through together, Eshika, I'm amazed by the strength we've built as a couple. We've created something solid and enduring, a foundation that can support us through whatever comes next. This strength didn't appear overnight—it was built gradually, through consistent effort, through choosing each other day after day, through working through problems rather than running from them, through celebrating together and supporting each other.
                </p>
                <p className="text-foreground/90">
                  This strength shows in the way we trust each other completely, knowing that we have each other's backs no matter what. It shows in the way we can be vulnerable with each other, sharing our deepest fears and highest hopes without fear of judgment. It shows in the way we've learned to communicate effectively, to resolve conflicts constructively, to support each other's growth while growing together. It shows in the depth of our connection, the intimacy we've cultivated, the love we've nurtured.
                </p>
                <p className="text-foreground/90">
                  But this strength isn't rigid or inflexible—it's resilient and adaptable. We've learned to bend without breaking, to adjust to changing circumstances, to evolve as individuals while staying connected as a couple. We've learned that strength in a relationship doesn't mean never having problems; it means having the tools and commitment to work through problems when they arise. It means being willing to do the hard work of maintaining and nurturing our connection, even when it would be easier to take each other for granted.
                </p>
                <p className="text-foreground/90">
                  This strength gives me confidence in our future together. I know that whatever challenges we face, we'll face them together and come out stronger on the other side. I know that whatever joys come our way, we'll celebrate them together and create beautiful memories. I know that through every season—spring, summer, fall, and winter—we'll be there for each other, supporting, loving, growing, and building a life that's rich with meaning, purpose, and love. This strength we've built is the foundation of our forever, and I'm so grateful for it and for you.
                </p>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex justify-between items-center">
                <Button
                  variant="outline"
                  onClick={() => navigate({ to: '/story/chapter3' })}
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
                  onClick={() => navigate({ to: '/story/chapter5' })}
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
