import { HardHat } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg portfolio-navbar fixed-top">
      <div className="container">

        <a className="navbar-brand" href="#home">
          <HardHat size={25} />
          <span>PORTFOLIO<span className="brand-dot">.</span></span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#portfolioNav"
          aria-controls="portfolioNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="portfolioNav">

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <a className="nav-link" href="#home">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#about">About</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#skills">Skills</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#projects">Projects</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#experience">Experience</a>
            </li>

            <li className="nav-item">
              <a className="nav-link contact-link" href="#contact">
                Let's Talk
              </a>
            </li>

          </ul>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;