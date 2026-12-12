import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero-section" id="home">

      <div className="container">

        <div className="row align-items-center min-vh-100">

          {/* Professional Introduction */}

          <div className="col-lg-7">

            <div className="hero-content">

              <span className="hero-label">
                CIVIL & STRUCTURAL ENGINEERING
              </span>

              <h1>
                Solomon Vincent
                <br />
                <span>Odhiambo.</span>
              </h1>

              <h2 className="hero-profession">
                Civil & Structural Engineer
              </h2>

              <p className="hero-description">
                Engineering professional with practical experience
                in structural detailing, construction execution,
                site operations and quality control. Focused on
                contributing to reliable engineering solutions
                and sustainable infrastructure development.
              </p>

              <div className="hero-buttons">

                <a href="#projects" className="btn btn-primary-custom">
                  View Projects
                  <ArrowUpRight size={18} />
                </a>

                <a
                  href="/documents/cv.pdf"
                  className="btn btn-outline-custom"
                  download
                >
                  Download CV
                  <Download size={17} />
                </a>

              </div>

              <a href="#about" className="scroll-indicator">
                <ArrowDown size={17} />
                <span>Explore Portfolio</span>
              </a>

            </div>

          </div>

          {/* Professional Image */}

          <div className="col-lg-5">

            <div className="hero-image-wrapper">

              <div className="hero-image-placeholder">
                <span>PROFESSIONAL</span>
                <span>IMAGE</span>
              </div>

              <div className="hero-image-caption">
                CIVIL & STRUCTURAL ENGINEERING
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;