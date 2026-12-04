function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#home" className="logo">
          Devesh<span className="logo-accent"> Chahar</span>
        </a>

        <nav className="nav">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a
            href="/Devesh-Chahar-Resume.pdf"
            download
            className="btn btn-small btn-outline"
          >
            Resume
          </a>
          <a href="#contact" className="btn btn-small hire-btn">
            Hire Me
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
