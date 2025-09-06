// import logo from './logo.svg';
// import './App.css';

function PortfolioSection() {
  return (
    <>
       {/* Portfolio Section */}
      <section id="portfolio" className="portfolio">
        <div className="container">
          <h2 className="section-title fade-in">Featured Work</h2>
          <div className="portfolio-grid">

            {/* Portfolio Item */}
            <div className="portfolio-item">
              <div className="portfolio-image"></div>
              <div className="portfolio-content">
                <h4>E-commerce Platform</h4>
                <p>
                  A modern, responsive e-commerce solution with focus on user
                  experience and conversion optimization. Built with scalability and
                  performance in mind.
                </p>
                <div className="portfolio-tech">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">MongoDB</span>
                  <span className="tech-tag">Stripe</span>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image"></div>
              <div className="portfolio-content">
                <h4>Brand Identity System</h4>
                <p>
                  Complete visual identity redesign for a tech startup, including
                  logo, guidelines, and digital assets. Creating a cohesive brand
                  experience across all touchpoints.
                </p>
                <div className="portfolio-tech">
                  <span className="tech-tag">Illustrator</span>
                  <span className="tech-tag">Photoshop</span>
                  <span className="tech-tag">Figma</span>
                  <span className="tech-tag">After Effects</span>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image"></div>
              <div className="portfolio-content">
                <h4>Mobile App Design</h4>
                <p>
                  Intuitive mobile app interface for a fitness tracking application
                  with focus on accessibility and user engagement through
                  gamification.
                </p>
                <div className="portfolio-tech">
                  <span className="tech-tag">Figma</span>
                  <span className="tech-tag">Principle</span>
                  <span className="tech-tag">React Native</span>
                  <span className="tech-tag">Lottie</span>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image"></div>
              <div className="portfolio-content">
                <h4>Dashboard Interface</h4>
                <p>
                  Clean and functional dashboard design for data analytics platform
                  with complex information architecture and real-time data
                  visualization.
                </p>
                <div className="portfolio-tech">
                  <span className="tech-tag">Vue.js</span>
                  <span className="tech-tag">D3.js</span>
                  <span className="tech-tag">SCSS</span>
                  <span className="tech-tag">Chart.js</span>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image"></div>
              <div className="portfolio-content">
                <h4>Marketing Website</h4>
                <p>
                  Modern marketing website with interactive animations and optimized
                  conversion funnels. Built for maximum performance and SEO.
                </p>
                <div className="portfolio-tech">
                  <span className="tech-tag">Next.js</span>
                  <span className="tech-tag">Framer Motion</span>
                  <span className="tech-tag">Tailwind CSS</span>
                  <span className="tech-tag">Vercel</span>
                </div>
              </div>
            </div>

            <div className="portfolio-item">
              <div className="portfolio-image"></div>
              <div className="portfolio-content">
                <h4>Creative Portfolio</h4>
                <p>
                  Artistic portfolio website featuring immersive galleries, smooth
                  transitions, and creative storytelling for a digital artist.
                </p>
                <div className="portfolio-tech">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">Three.js</span>
                  <span className="tech-tag">GSAP</span>
                  <span className="tech-tag">WebGL</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default PortfolioSection;
