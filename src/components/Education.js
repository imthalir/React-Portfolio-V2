import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function EducationCard({ icon, title, school, link, description, score, gradientStyle, delay }) {
  return (
    <div
      className="p-4 rounded-4 shadow text-dark"
      style={gradientStyle}
      data-aos={delay % 200 === 0 ? 'fade-left' : 'fade-right'}
      data-aos-delay={delay}
    >
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start">
        <div className="d-flex align-items-start gap-3">
          <div
            className="p-3 rounded-circle d-flex align-items-center justify-content-center"
            style={{
              backgroundColor: 'rgba(0,0,0,0.2)',
              width: '48px',
              height: '48px',
            }}
          >
            <i className={`fas ${icon} text-white fs-5`}></i>
          </div>
          <div>
            <h5 className="fw-bold mb-1">{title}</h5>
            <a href={link} target="_blank" rel="noopener noreferrer" className="text-decoration-none">
              <p className="fw-semibold mb-1 text-white">{school}</p>
            </a>
            <p className="text-white-50">{description}</p>
          </div>
        </div>
        <div className="mt-3 mt-md-0 text-md-end">
          <div className="px-3 py-1 rounded-pill bg-dark text-white fw-semibold">
            {score}
          </div>
        </div>
      </div>
    </div>
  );
}

function Education() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section id="education" className="min-vh-50 max-vh-50 d-flex align-items-center bg-white">
      <div className="container py-2">
        {/* Section Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold display-5 mb-3 text-dark">Education</h2>
          <div className="mx-auto bg-primary" style={{ width: '80px', height: '4px' }}></div>
        </div>

        <div className="d-flex flex-column gap-4">
          <EducationCard
            icon="fa-graduation-cap"
            title="Bachelor of Engineering - Computer Science and Engineering"
            school="United Institute of Technology"
            link="https://uit.ac.in/"
            description="Comprehensive study in computer science fundamentals, software engineering, and modern development practices."
            score="70%"
            gradientStyle={{
              background: 'linear-gradient(to right, #0d6efd, #6610f2)',
              color: 'white',
            }}
            delay={100}
          />
          <EducationCard
            icon="fa-school"
            title="Higher Secondary Certificate (12th Grade)"
            school="Dr. P.G.V Matriculation Hr. Sec. School"
            link="https://www.pgv.edu.in/"
            description="Completed higher secondary education with focus on science and mathematics."
            score="77%"
            gradientStyle={{
              background: 'linear-gradient(to right, #198754, #20c997)',
              color: 'white',
            }}
            delay={200}
          />
          <EducationCard
            icon="fa-book"
            title="Secondary School Certificate (10th Grade)"
            school="Dr. P.G.V Matriculation Hr. Sec. School"
            link="https://www.pgv.edu.in/"
            description="Completed secondary education with strong foundation in core subjects."
            score="64%"
            gradientStyle={{
              background: 'linear-gradient(to right, #6f42c1, #d63384)',
              color: 'white',
            }}
            delay={300}
          />
        </div>
      </div>
    </section>
  );
}

export default Education;
