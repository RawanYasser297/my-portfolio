import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/RawanYasser297" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/rawan-yasser-3a4393318/" },
    { icon: Mail, label: "Email", href: "https://mail.google.com/mail/?view=cm&fs=1&to=rawan2972000@gmail.com&su=Hello%20Rawan&body=Hi%20Rawan"
                    }
  ];

  return (
    <section id="contact" className="py-24 px-4 bg-[#ffeefd]">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-8 animate-fade-in">
          <span className="gradient-text">Let's Create Together</span>
        </h2>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 animate-fade-in-up">
          Have a project in mind? Let's collaborate and bring your ideas to life.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-scale-in">
          {socialLinks.map((social) => (
            <Button
              key={social.label}
              size="lg"
              variant="outline"
              className="border-2 hover:bg-primary/10 transition-all"
              asChild
            >
              <a href={social.href} target="_blank" rel="noopener noreferrer">
                <social.icon className="w-5 h-5 mr-2" />
                {social.label}
              </a>
            </Button>
          ))}
        </div>

        <Button 
          size="lg"
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 shadow-lg hover:shadow-xl transition-all animate-fade-in-up"
          asChild
        >
          
          <a href="mailto:hello@example.com">
            <Mail className="w-5 h-5 mr-2" />
            Send a Message
          </a>
        </Button>

        <div className="mt-24 pt-12 border-t border-border">
          <p className="text-muted-foreground">
            © 2025 Creative Portfolio. Crafted with passion.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
