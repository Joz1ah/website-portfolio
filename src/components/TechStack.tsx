const techStack = {
  "Frontend": ["React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS", "Blazor"],
  "Backend": ["Node.js", "ASP.NET Core", "Firebase"],
  "Database": ["PostgreSQL", "MS SQL"],
  "Tools": ["Git", "Azure DevOps", "Vite", "Figma"]
};

const certifications = [
  "SC-900: Microsoft Security Fundamentals",
  "AZ-900: Azure Fundamentals",
  "AI-900: Azure AI Fundamentals",
  "DP-900: Azure Data Fundamentals"
];

const TechStack = () => {
  return (
    <section className="hz-border-bottom">
      <div className="px-6 md:px-16 py-16">
        <h2 className="text-sm font-medium mb-8 flex items-center gap-2">
          <span className="text-xl">🛠️</span> Tech Stack
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {Object.entries(techStack).map(([category, items]) => (
            <div key={category}>
              <h3 className="font-serif text-lg font-semibold mb-3">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item, i) => (
                  <span key={i} className="px-2 py-1 text-sm border border-dark mono">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div>
          <h3 className="font-serif text-lg font-semibold mb-3">Certifications</h3>
          <div className="flex flex-wrap gap-2">
            {certifications.map((cert, i) => (
              <span key={i} className="px-3 py-1.5 text-sm border-2 border-dark mono">
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
