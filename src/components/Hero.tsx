const Hero = () => {
  return (
    <section className="hz-border-bottom">
      <div className="px-6 md:px-16 py-16">
        {/* Title and username */}
        <div className="text-center mb-12">
          <h1 className="text-6xl md:text-7xl font-serif font-semibold mb-3">
            Joshua Hermosura
          </h1>
          <div className="inline-block px-4 py-1 border border-dark mono text-sm">
            @joshuahermosura
          </div>
        </div>
        
        {/* Bio paragraph */}
        <div className="max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl leading-relaxed font-serif">
            Joshua is a software engineer with 2+ years of experience building web applications 
            and mobile solutions. Most recently, he worked at{' '}
            <a href="https://www.accenture.com" target="_blank" rel="noopener noreferrer" className="hz-highlight font-semibold">
              Accenture
            </a>. He's passionate about creating intuitive user interfaces and crafting 
            efficient, scalable solutions (like{' '}
            <span className="hz-highlight font-semibold">React applications</span> and{' '}
            <span className="hz-highlight font-semibold">modern web experiences</span>) for the industry.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
