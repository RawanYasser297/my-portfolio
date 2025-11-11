import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";


const Hero = () => {

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10 pointer-events-none"
      />

      <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
        <div className="space-y-6 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            <span className="block gradient-text">React &</span>
            <span className="block gradient-text">TypeScript</span>
            <span className="block gradient-text">Developer</span>
          </h1>
          
          <p className="text-white  tracking-[0.5px] text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up">
            Building scalable web applications with modern technologies
          </p>

          <div className="flex gap-4 justify-center pt-8 animate-scale-in">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 shadow-lg hover:shadow-xl transition-all"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 hover:bg-primary/10 transition-all"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </Button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
