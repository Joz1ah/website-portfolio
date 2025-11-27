interface Experience {
  title: string;
  company: string;
  period: string;
  description: string[];
}

const experiences: Experience[] = [
  {
    title: "Software Engineer (Frontend Focused)",
    company: "Akaza Technologies Inc.",
    period: "09/2024 - Present",
    description: [
      "Built responsive job listing website UI from scratch using React, JavaScript, TypeScript, HTML, SCSS, and Tailwind CSS",
      "Collaborated with UI/UX team to ensure accurate implementation of Figma designs",
      "Integrated APIs with backend developers for dynamic rendering and real-time updates"
    ]
  },
  {
    title: ".NET MAUI Developer",
    company: "Whales Secret",
    period: "07/2024 - 09/2024",
    description: [
      "Built cryptocurrency MAUI application for trading bots using C#, .NET MAUI, and XAML",
      "Translated Figma designs into functional UI components"
    ]
  },
  {
    title: "Associate Software Engineer",
    company: "Accenture Inc.",
    period: "11/2022 - 07/2024",
    description: [
      "Delivered and maintained two .NET 7 and React projects simultaneously",
      "Remediated security vulnerabilities and enhanced application security",
      "Implemented CI/CD pipelines using Azure DevOps"
    ]
  }
];

const Experience = () => {
  return (
    <section className="hz-border-bottom">
      <div className="px-6 md:px-16 py-16">
        <h2 className="text-sm font-medium mb-8 flex items-center gap-2">
          <span className="text-xl">💼</span> Work Experience
        </h2>
        
        <div className="max-w-5xl space-y-10">
          {experiences.map((exp, index) => (
            <div key={index}>
              <h3 className="text-2xl font-serif font-semibold mb-2">
                {exp.title}
              </h3>
              
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium">{exp.company}</span>
                <span className="mono text-sm">{exp.period}</span>
              </div>
              
              <ul className="space-y-1.5">
                {exp.description.map((item, i) => (
                  <li key={i} className="text-sm text-gray-700 pl-4 relative before:content-['—'] before:absolute before:left-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
