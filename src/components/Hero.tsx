import { useEffect, useState } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { Button } from "@/components/ui/button";

export const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToDirectory = () => {
    const directorySection = document.getElementById('directory');
    directorySection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Discord-themed shapes */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-discord-primary/20 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-neon-cyan/20 rounded-lg blur-xl animate-float-delayed"></div>
        <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-neon-purple/20 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-1/3 w-32 h-32 bg-discord-secondary/20 rounded-lg blur-xl animate-float-delayed"></div>
        
        {/* Gradient orbs */}
        <div className="absolute top-1/3 left-1/5 w-64 h-64 bg-gradient-primary opacity-20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-secondary opacity-15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Main Content */}
      <div className={`relative z-10 text-center max-w-4xl mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Animated Badge */}
        <div className="inline-flex items-center space-x-2 glass-card rounded-full px-6 py-3 mb-8 animate-scale-in">
          <Sparkles className="w-4 h-4 text-neon-cyan animate-pulse" />
          <span className="text-sm font-medium">Discover Amazing Discord Communities</span>
          <Sparkles className="w-4 h-4 text-neon-purple animate-pulse" />
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="gradient-text">TagVault</span>
          <br />
          <span className="text-foreground">Server Directory</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          The premium Discord server discovery platform with{' '}
          <span className="gradient-text-secondary font-semibold">cutting-edge 3D design</span>{' '}
          and seamless interactions
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button 
            onClick={scrollToDirectory}
            size="lg"
            className="bg-gradient-primary hover:opacity-90 border-0 rounded-lg px-8 py-4 text-lg font-medium hover-glow transition-all duration-300 group"
          >
            Explore Servers
            <ArrowDown className="w-5 h-5 ml-2 group-hover:translate-y-1 transition-transform duration-300" />
          </Button>
          
          <Button 
            variant="outline"
            size="lg"
            onClick={scrollToDirectory}
            className="glass-button border-primary/30 rounded-lg px-8 py-4 text-lg font-medium hover-lift transition-all duration-300"
          >
            View Directory
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="glass-card p-6 rounded-xl hover-lift">
            <div className="text-3xl font-bold gradient-text mb-2">1000+</div>
            <div className="text-muted-foreground">Discord Servers</div>
          </div>
          <div className="glass-card p-6 rounded-xl hover-lift">
            <div className="text-3xl font-bold gradient-text-secondary mb-2">50k+</div>
            <div className="text-muted-foreground">Active Members</div>
          </div>
          <div className="glass-card p-6 rounded-xl hover-lift">
            <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
            <div className="text-muted-foreground">Live Updates</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};