import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function ProjectCard({ title, icon, gradientStyle, description, features, tech, delay }) {
  return (
    <div
      className="bg-white rounded-4 shadow h-100 w-100 overflow-hidden"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="p-4 text-white" style={gradientStyle}>
        <i className={`fas ${icon} fa-2x mb-3`}></i>
        <h4 className="fw-bold">{title}</h4>
      </div>
      <div className="p-4">
        <p className="text-muted mb-3">{description}</p>
        <ul className="list-unstyled mb-4">
          {features.map((text, idx) => (
            <li key={idx} className="d-flex align-items-start mb-2">
              <i className="fas fa-check-circle text-success me-2 mt-1"></i>
              <span className="text-dark">{text}</span>
            </li>
          ))}
        </ul>
        <div className="d-flex flex-wrap gap-2">
          {tech.map((tag, idx) => (
            <span key={idx} className="badge rounded-pill bg-light text-dark fw-semibold px-3 py-1">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Projects() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section id="projects" className="min-vh-50 max-vh-50 d-flex align-items-center bg-white">
      <div className="container py-2">
        {/* Section Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold display-5 mb-3 text-dark">Featured Projects</h2>
          <div className="mx-auto bg-primary" style={{ width: '80px', height: '4px' }}></div>
        </div>

        {/* Project Grid */}
        <div className="row g-4 justify-content-center align-items-stretch">
          <div className="col-md-6 col-lg-4 d-flex justify-content-center">
            <ProjectCard
              title="E-Commerce Web Application"
              icon="fa-shopping-cart"
              gradientStyle={{
                background: 'linear-gradient(to right, #667eea, #764ba2)',
              }}
              delay="100"
              description="Full-stack e-commerce solution with user authentication, shopping cart, and payment processing"
              features={[
                'Admin dashboard for inventory management and order tracking',
                'Responsive design for mobile and desktop',
                'Stripe payment gateway integration',
              ]}
              tech={['React.js', 'Node.js', 'MySQL', 'Stripe API', 'JWT', 'Render']}
            />
          </div>

          <div className="col-md-6 col-lg-4 d-flex justify-content-center">
            <ProjectCard
              title="Task Management System"
              icon="fa-tasks"
              gradientStyle={{
                background: 'linear-gradient(to right, #20c997, #0dcaf0)',
              }}
              delay="200"
              description="Real-time task management system with full CRUD operations"
              features={[
                'Add, edit, and delete tasks functionality',
                'Responsive UI for seamless experience',
                'Backend API with MySQL database',
              ]}
              tech={['React.js', 'Node.js', 'MySQL']}
            />
          </div>

          <div className="col-md-6 col-lg-4 d-flex justify-content-center">
            <ProjectCard
              title="React Portfolio Website"
              icon="fa-user-circle"
              gradientStyle={{
                background: 'linear-gradient(to right, #d63384, #6f42c1)',
              }}
              delay="300"
              description="Personal portfolio website showcasing projects and skills"
              features={[
                'Responsive design for all devices',
                'Modern UI with smooth animations',
                'Optimized for performance',
              ]}
              tech={['React.js', 'Bootstrap CSS']}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
