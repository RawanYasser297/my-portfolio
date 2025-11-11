import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProjectShowcase from "./ProjectShowcase";

const Projects = () => {
  const projects = [
    {
      title: "Multi Form",
      description: (
        <>
          A responsive and interactive multi-step
          <a
            href="https://www.frontendmentor.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 font-medium transition-all hover:underline underline-offset-4"
          >
            {" "}
            Frontend Mentor Challenge.
          </a>
        </>
      ),
      gradient: "from-purple-500 to-pink-500",
      tags: ["HTML", "SCSS", "JS", "Swiper"],
      live: "https://rawanyasser297.github.io/Multi-Step-Form/",
      github: "https://github.com/RawanYasser297/Multi-Step-Form",
      img: "./image/multiform/screen.png",
    },
    {
      title: "Todo List",
      description:
        "A modern and responsive Todo application .It supports filters, drag & drop reordering, and localStorage persistence.",
      gradient: "from-blue-500 to-cyan-500",
      tags: ["HTML", "SCSS", "JS", "light/dark theme"],
      live: "https://rawanyasser297.github.io/todo-list/",
      github: "https://github.com/RawanYasser297/todo-list.git",
      img: "/image/todo/desc.png",
    },
    {
      title: "Digital Bank",
      description: (
        <>
          A responsive modern banking website{" "}
          <a
            href="https://www.frontendmentor.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 font-medium transition-all hover:underline underline-offset-4"
          >
            {" "}
            Frontend Mentor Challenge.
          </a>
        </>
      ),
      gradient: "from-orange-500 to-yellow-500",
      tags: ["Figma", "HTML", "SCSS"],
      live: "https://rawanyasser297.github.io/DIGITAL-BANK-/",
      github: "https://github.com/RawanYasser297/DIGITAL-BANK-",
      img: "/image/digit bank/17.10.2025_03.43.43_REC.png",
    }
   
  ];

  return (
    <section id="projects" className="py-24 px-4 bg-[#ffeefd]">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 animate-fade-in">
          <span className="gradient-text">Featured Work</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="overflow-hidden hover-lift border-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`h-48 bg-gradient-to-br ${project.gradient} relative`}
              >
                <div className="absolute" />
                <img className="h-full w-full" src={project.img} alt="project image" />
              </div>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-muted-foreground">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />

                    <a href={project.live}>View</a>
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <a href={project.github}>
                      <Github className="w-4 h-4 mr-2" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
