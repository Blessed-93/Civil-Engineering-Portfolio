import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero-section" id="home">

      <div className="container">

        <div className="row align-items-center min-vh-100">

          {/* Introduction */}
          <div className="col-lg-7">

            <div className="hero-content">

              <span className="hero-label">
                <span className="status-dot"></span>
                CIVIL ENGINEERING GRADUATE
              </span>

              <h1>
                Building Ideas.
                <br />
                <span>Engineering</span> the Future.
              </h1>

              <p className="hero-description">
                Passionate about designing, developing and contributing
                to sustainable infrastructure through innovative
                engineering solutions.
              </p>

              <div className="hero-buttons">

                <a href="#projects" className="btn btn-primary-custom">
                  Explore My Work
                  <ArrowUpRight size={18} />
                </a>

                <a
                  href="/documents/cv.pdf"
                  className="btn btn-outline-custom"
                  download
                >
                  Download CV
                  <Download size={18} />
                </a>

              </div>

              <a href="#about" className="scroll-indicator">
                <ArrowDown size={18} />
                <span>Scroll to explore</span>
              </a>

            </div>

          </div>

          {/* Image placeholder */}
          <div className="col-lg-5">

            <div className="hero-image-wrapper">

              <div className="hero-image-placeholder">
                <span>ENGINEERING</span>
                <span>YOUR FUTURE</span>
              </div>

              <div className="hero-image-caption">
                <span>01 / ENGINEERING PORTFOLIO</span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;