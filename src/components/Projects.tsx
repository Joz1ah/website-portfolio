interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
}

const projects: Project[] = [
  {
    title: "Job Listing Platform",
    description: "A comprehensive job listing website built with React, TypeScript, and Tailwind CSS. Features responsive design, real-time search, and dynamic filtering capabilities.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=400&fit=crop"
  },
  {
    title: "Crypto Trading Bot",
    description: "Mobile application for managing cryptocurrency trading bots. Built with .NET MAUI and C#, featuring real-time market data.",
    tags: [".NET MAUI", "C#", "XAML"],
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=600&h=400&fit=crop"
  },
  {
    title: "Enterprise Web Apps",
    description: "Multiple enterprise-level applications using ASP.NET Core MVC and Blazor WebAssembly with Azure AD integration.",
    tags: [".NET 7", "Blazor", "Azure"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
  },
  {
    title: "Design System",
    description: "Comprehensive design system and component library for enterprise applications with accessibility focus.",
    tags: ["React", "Storybook", "Accessibility"],
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop"
  },
];

const Projects = () => {
  return (
    <section className="hz-border-bottom">
      <div className="px-6 md:px-16 py-16">
        <h2 className="text-sm font-medium mb-8 flex items-center gap-2">
          <span className="text-xl">📁</span> Projects
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="project-card border border-dark bg-white">
              <div className="aspect-[3/2] overflow-hidden border-b border-dark">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-4">
                <h3 className="text-lg font-serif font-semibold mb-2">
                  {project.title}
                </h3>
                
                <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 text-xs border border-dark mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
