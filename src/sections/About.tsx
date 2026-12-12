import { Building2, Ruler, HardHat } from 'lucide-react';

const About = () => {
  return (
    <section className="about-section section-padding" id="about">

      <div className="container">

        {/* Section Heading */}

        <div className="section-heading">
          <span className="section-label">ABOUT ME</span>
          <h2>Professional <span>Background</span></h2>
        </div>

        <div className="row align-items-center g-5">

          {/* Left Column */}

          <div className="col-lg-5">

            <h3 className="about-highlight">
              Engineering knowledge.
              <br />
              Practical <span>execution.</span>
              <br />
              Lasting impact.
            </h3>

            <p className="about-intro">
              Focused on structural integrity, construction quality
              and effective engineering solutions.
            </p>

            <div className="about-focus-list">

              <div className="about-focus-item">
                <Building2 size={21} />
                <span>Structural Engineering</span>
              </div>

              <div className="about-focus-item">
                <Ruler size={21} />
                <span>Structural Detailing</span>
              </div>

              <div className="about-focus-item">
                <HardHat size={21} />
                <span>Site Engineering</span>
              </div>

            </div>

          </div>

          {/* Right Column */}

          <div className="col-lg-7">

            <div className="about-content">

              <p>
                I am a Civil and Structural Engineering professional
                with an academic foundation in structural analysis,
                reinforced concrete detailing and engineering design
                principles.
              </p>

              <p>
                My practical experience spans building construction,
                infrastructure development and site operations,
                including involvement in high-rise building
                construction, bridge development and road
                reinstatement works.
              </p>

              <p>
                I have developed technical competencies in drawing
                interpretation, rebar inspection, quality control
                and health and safety compliance. I also have
                experience working with engineering software
                including AutoCAD, Civil 3D, Revit Structure
                and Microsoft Excel.
              </p>

              <p>
                I am interested in contributing to engineering
                projects through technical knowledge, practical
                problem-solving and effective collaboration
                with multidisciplinary teams.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;