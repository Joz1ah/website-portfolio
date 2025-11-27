const Contact = () => {
  return (
    <section>
      <div className="px-6 md:px-16 py-16">
        <h2 className="text-sm font-medium mb-8 flex items-center gap-2">
          <span className="text-xl">📬</span> Get In Touch
        </h2>
        
        <div className="max-w-3xl">
          <p className="text-xl md:text-2xl font-serif leading-relaxed mb-8">
            I'm currently <span className="hz-highlight font-semibold">open to new opportunities</span> and 
            interesting projects. Feel free to reach out!
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <a 
              href="mailto:joshua.p.hermosura@gmail.com"
              className="px-4 py-3 border border-dark text-center hover:bg-dark hover:text-cream transition-colors"
            >
              Email
            </a>
            <a 
              href="https://linkedin.com/in/joshua-hermosura"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 border border-dark text-center hover:bg-dark hover:text-cream transition-colors"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/joshuahermosura"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 border border-dark text-center hover:bg-dark hover:text-cream transition-colors"
            >
              GitHub
            </a>
          </div>
          
          <div className="mono text-sm space-y-1">
            <p>📍 Angeles City, Philippines</p>
            <p>📞 +639275454838</p>
          </div>
        </div>
      </div>
      
      <footer className="hz-border-top px-6 md:px-16 py-6">
        <div className="flex justify-between items-center text-sm mono">
          <span>© {new Date().getFullYear()} Joshua Hermosura</span>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hz-link"
          >
            Back to Top ↑
          </button>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
