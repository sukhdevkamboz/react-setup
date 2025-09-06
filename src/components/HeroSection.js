// import logo from './logo.svg';
// import './App.css';

function HeroSection() {
  return (
    <>
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
          <div className="shape shape-5"></div>
          <div className="shape shape-6"></div>
        </div>
        <div className="hero-content">
          <div className="hero-subtitle">Creative Designer</div>
          <h1>Transforming Ideas Into Beautiful Experiences</h1>
          <p className="subtitle">
            I craft digital experiences that captivate, engage, and inspire through
            thoughtful design and innovative solutions
          </p>
          <a href="#portfolio" className="cta-button">Explore My Work</a>
        </div>
        <div
          className="scroll-indicator"
          onClick={() => document.getElementById("about").scrollIntoView()}
        ></div>
      </section>
    </>
  );
}

export default HeroSection;