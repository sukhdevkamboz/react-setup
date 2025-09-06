// import logo from './logo.svg';
// import './App.css';

function AboutMe() {
  return (
    <>
      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title fade-in">About Me</h2>
          <div className="about-content">
            <div className="about-image slide-in-left"></div>
            <div className="about-text slide-in-right">
              <h3>Passionate about creating meaningful digital experiences</h3>
              <p>
                With over 5 years of experience in digital design, I specialize in
                creating user-centered solutions that bridge the gap between
                functionality and aesthetics. My approach combines strategic
                thinking with creative execution to deliver impactful results.
              </p>
              <p>
                I believe that great design is not just about how it looks, but how
                it works and how it makes people feel. Every project is an
                opportunity to solve problems and create connections that matter.
              </p>
              <p>
                When I'm not designing, you'll find me exploring new technologies,
                sketching ideas, or seeking inspiration in nature and architecture.
              </p>
              <div className="skills">
                <span className="skill-tag">UI/UX Design</span>
                <span className="skill-tag">Web Development</span>
                <span className="skill-tag">Brand Identity</span>
                <span className="skill-tag">Motion Graphics</span>
                <span className="skill-tag">Prototyping</span>
                <span className="skill-tag">Design Systems</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutMe;
