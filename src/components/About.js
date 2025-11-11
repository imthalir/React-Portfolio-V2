import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function About() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section id="about" className="min-vh-50 max-vh-50 d-flex align-items-center bg-white text-dark">
      <div className="container py-2">
        {/* Section Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold display-5 mb-3">About Me</h2>
          <div className="mx-auto bg-primary" style={{ width: '80px', height: '4px' }}></div>
        </div>

        {/* Grid Layout */}
        <div className="row g-5 justify-content-center align-items-center">
          {/* Left Card */}
          <div className="col-md-6" data-aos="fade-right">
            <div
              className="p-4 rounded-4 text-center border"
              style={{
                background: 'linear-gradient(to bottom right, #e0f2ff, #f3e8ff)',
              }}
            >
              <i className="fas fa-laptop-code fa-4x text-primary mb-3"></i>
              <h3 className="fw-bold fs-4 mb-3">Full Stack Developer</h3>
              <p className="text-muted">
                Specialized in modern web technologies with expertise in both frontend and backend development.
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div className="col-md-6" data-aos="fade-left">
            <h3 className="fw-bold fs-4 mb-3">Professional Overview</h3>
            <p className="text-muted mb-4">
              I'm a passionate Full Stack Developer with certifications in MERN Stack and Java development.
              I love building scalable web applications and solving complex problems through clean, efficient code.
            </p>

            <div className="row g-3 justify-content-center">
              <div className="col-6" data-aos="zoom-in" data-aos-delay="200">
                <div className="bg-light p-3 rounded-3 text-center border">
                  <i className="fas fa-certificate text-primary mb-2"></i>
                  <div className="fw-semibold">MERN Stack</div>
                  <small className="text-muted">Certified</small>
                </div>
              </div>
              <div className="col-6" data-aos="zoom-in" data-aos-delay="400">
                <div className="bg-light p-3 rounded-3 text-center border">
                  <i className="fab fa-java text-warning mb-2"></i>
                  <div className="fw-semibold">Java</div>
                  <small className="text-muted">Certified</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
