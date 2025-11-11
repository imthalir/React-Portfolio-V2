import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import useTypingEffect from '../hooks/useTypingEffect';
import ParticleCanvas from './ParticleCanvas';
import Profile from '../assets/Profile.png';

function Hero() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const typingText = useTypingEffect([
    'Full Stack Developer',
    'MERN Stack Expert',
    'Java Developer',
    'Problem Solver'
  ], 150);

  return (
    <section
      id="home"
      className="position-relative d-flex align-items-center justify-content-center text-white overflow-hidden"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}
    >
      {/* Particle Canvas */}
      <ParticleCanvas />

      {/* Hero Content */}
      <div className="text-center px-3 position-relative z-1">
        <div className="pt-5 mb-4" data-aos="zoom-in">
          <div
            className="rounded-circle bg-white bg-opacity-50 mx-auto d-flex align-items-center justify-content-center"
            style={{ width: '16rem', height: '16rem', marginTop: '50px' }}
          >
            <img src={Profile} alt="Thalir" className="rounded-circle img-fluid" />
          </div>
        </div>

        <h1 className="fw-bold display-4 mb-3" data-aos="fade-up" data-aos-delay="200">
          Hi, I'm Thalir
        </h1>

        <div className="fs-4 mb-4" data-aos="fade-up" data-aos-delay="400">
          <span className="typing-animation border-end pe-2">{typingText}</span>
        </div>

        <p
          className="lead mb-4 mx-auto"
          style={{ maxWidth: '700px' }}
          data-aos="fade-up"
          data-aos-delay="600"
        >
          Certified Full Stack Developer specializing in MERN Stack and Java development.
          Passionate about creating innovative web solutions.
        </p>

        <div
          className="d-flex flex-sm-row justify-content-center gap-3 mb-4"
          data-aos="fade-up"
          data-aos-delay="800"
        >
          <a href="#contact">
            <button className="btn btn-light text-primary fw-semibold rounded-pill px-4 py-2">
              Get In Touch
            </button>
          </a>
          <a href="#about">
            <button className="btn btn-outline-light fw-semibold rounded-pill px-4 py-2">
              Learn More
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
