const Header = () => {
  return (
    <header className="hz-border-bottom">
      <div className="px-6 md:px-16 py-4">
        <div className="flex justify-between items-center text-sm">
          <div className="mono">
            🎧 Listening: Coding Playlist
          </div>
          
          <nav className="flex items-center gap-6">
            <a href="https://medium.com/@joshuahermosura" target="_blank" rel="noopener noreferrer" className="hz-link">
              Medium
            </a>
            <a href="https://dribbble.com/joshuahermosura" target="_blank" rel="noopener noreferrer" className="hz-link">
              Dribbble
            </a>
            <a href="https://github.com/joshuahermosura" target="_blank" rel="noopener noreferrer" className="hz-link">
              X
            </a>
            <a href="https://linkedin.com/in/joshua-hermosura" target="_blank" rel="noopener noreferrer" className="hz-link">
              LinkedIn
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
