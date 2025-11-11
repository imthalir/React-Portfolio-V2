import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Resume from '../assets/Resume.pdf';

function ContactCard({ icon, label, value, link, delay }) {
  return (
    <div
      className="text-white text-center p-4 rounded-4 shadow h-100 w-100"
      data-aos="zoom-in"
      data-aos-delay={delay}
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(6px)',
      }}
    >
      <a href={link} target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none">
        <i className={`fa-${icon} fa-2x mb-3 d-block`}></i>
        <h5 className="fw-semibold mb-1">{label}</h5>
        <p className="opacity-75">{value}</p>
      </a>
    </div>
  );
}

function Contact() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section
      id="contact"
      className="min-vh-50 max-vh-50 d-flex align-items-center justify-content-center text-white"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}
    >
      <div className="container text-center py-2">
        <h2 className="fw-bold display-5 mb-3" data-aos="fade-up">Let's Work Together</h2>
        <div className="mx-auto bg-white mb-4" style={{ width: '80px', height: '4px' }} data-aos="fade-up" data-aos-delay="100"></div>
        <p className="lead mb-5 opacity-75" data-aos="fade-up" data-aos-delay="200">
          Ready to bring your ideas to life? Let's discuss your next project!
        </p>

        <div className="row g-4 mb-5 justify-content-center align-items-stretch">
        <div className="col-md-4 d-flex justify-content-center">
            <ContactCard
            icon="envelope"
            label="Email"
            value="imthalir@gmail.com"
            link="mailto:imthalir@gmail.com?subject=Inquiry%20from%20the%20Website&body=Hello,%20I%20am%20writing%20to%20you%20about..."
            delay={300}
            />
        </div>
        <div className="col-md-4 d-flex justify-content-center">
            <ContactCard
            icon="linkedin"
            label="LinkedIn"
            value="linkedin.com/in/imthalir"
            link="https://www.linkedin.com/in/imthalir"
            delay={400}
            />
        </div>
        <div className="col-md-4 d-flex justify-content-center">
            <ContactCard
            icon="github"
            label="GitHub"
            value="github.com/imthalir"
            link="https://github.com/imthalir"
            delay={500}
            />
        </div>
        </div>

        <a
          href={Resume}
          download="Resume"
          className="btn btn-light text-primary fw-semibold rounded-pill px-4 py-2"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}

export default Contact;
