import { Code2, Palette, Sparkles } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "React Developer",
      description: "Building responsive and performant web applications"
    },
    {
      icon: Palette,
      title: "TypeScript Expert",
      description: "Writing type-safe, maintainable code"
    },
    {
      icon: Sparkles,
      title: "Problem Solver",
      description: "Turning requirements into elegant solutions"
    }
  ];

  return (
    <section id="about" className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 animate-fade-in">
          <span className="gradient-text">About Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6 animate-fade-in-up">
            <p className="text-lg md:text-xl text-white font-medium tracking-[0.5px] text-muted-foreground leading-relaxed">
              I'm a dedicated developer specializing in React and TypeScript. 
              I focus on building scalable, maintainable applications with clean architecture and best practices.
            </p>
            <p className="text-lg md:text-xl text-white font-medium tracking-[0.5px] text-muted-foreground leading-relaxed">
              My work emphasizes type safety, performance optimization, and creating efficient solutions that deliver real value to users and businesses.
            </p>
          </div>

          <div className="relative h-96 rounded-3xl overflow-hidden animate-scale-in">
            <div 
              className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 animate-gradient-shift bg-200"
              style={{
                backgroundImage: "linear-gradient(135deg, hsl(var(--gradient-purple)) 0%, hsl(var(--gradient-pink)) 33%, hsl(var(--gradient-blue)) 66%, hsl(var(--gradient-orange)) 100%)"
              }}
            />
            <div className="absolute inset-0 backdrop-blur-3xl bg-white/10" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className="glass-card-suc"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3  text-white">{item.title}</h3>
              <p className="text-muted-foreground text-[#dddddd]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
