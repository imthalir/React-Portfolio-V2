import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function SkillCard({ title, iconClass, color, skills, delay }) {
  return (
    <div
    className="bg-white p-4 rounded-4 shadow h-100 w-100"
    data-aos="fade-up"
    data-aos-delay={delay}
    >

      <div className="text-center mb-4">
        <i className={`${iconClass} fa-2x mb-3`} style={{ color }}></i>
        <h5 className="fw-bold">{title}</h5>
      </div>
      {skills.map(({ name, percent }, idx) => (
        <div key={idx} className="mb-3">
          <div className="d-flex justify-content-between mb-1">
            <span className="text-dark">{name}</span>
            <span className="text-muted">{percent}%</span>
          </div>
          <div className="progress" style={{ height: '6px' }}>
            <div
              className="progress-bar"
              role="progressbar"
              style={{ width: `${percent}%`, backgroundColor: color }}
              aria-valuenow={percent}
              aria-valuemin="0"
              aria-valuemax="100"
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Skills() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section id="skills" className="min-vh-50 max-vh-50 d-flex align-items-center bg-white">
      <div className="container py-2">
        {/* Section Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold display-5 mb-3 text-dark">Technical Skills</h2>
          <div className="mx-auto bg-primary" style={{ width: '80px', height: '4px' }}></div>
        </div>

        {/* Skill Cards */}
        <div className="row g-4 justify-content-center align-items-stretch text-dark">
        <div className="col-md-6 col-lg-4 d-flex justify-content-center">
            <SkillCard
            title="Frontend"
            iconClass="fas fa-palette"
            color="#0d6efd"
            delay="100"
            skills={[
                { name: 'React.js', percent: 90 },
                { name: 'HTML/CSS', percent: 95 },
                { name: 'JavaScript', percent: 88 },
            ]}
            />
        </div>
        <div className="col-md-6 col-lg-4 d-flex justify-content-center">
            <SkillCard
            title="Backend"
            iconClass="fas fa-server"
            color="#198754"
            delay="200"
            skills={[
                { name: 'Node.js', percent: 85 },
                { name: 'Express.js', percent: 82 },
                { name: 'Java', percent: 80 },
            ]}
            />
        </div>
        <div className="col-md-6 col-lg-4 d-flex justify-content-center">
            <SkillCard
            title="Database"
            iconClass="fas fa-database"
            color="#6f42c1"
            delay="300"
            skills={[
                { name: 'MongoDB', percent: 85 },
                { name: 'MySQL', percent: 78 },
                { name: 'Firebase', percent: 75 },
            ]}
            />
        </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
