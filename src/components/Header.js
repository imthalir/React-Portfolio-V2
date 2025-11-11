import React from 'react';

function Header() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-md navbar-light bg-white fixed-top shadow-sm">
        <div className="container-fluid px-4">
          <a className="navbar-brand fw-bold text-dark" href="#home">Thalir</a>

          {/* Mobile Toggle Button */}
          <button
            className="navbar-toggler outline-0 border-0"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#mobileMenu"
            aria-controls="mobileMenu"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Desktop Nav */}
          <div className="d-none d-md-flex ms-auto">
            <ul className="navbar-nav gap-3">
              {['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
                <li className="nav-item" key={item}>
                  <a className="nav-link text-secondary" href={`#${item.toLowerCase()}`}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* Offcanvas Menu for Mobile */}
      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="mobileMenu"
        aria-labelledby="mobileMenuLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title fw-bold" id="mobileMenuLabel">Menu</h5>
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body d-flex flex-column justify-content-between">
          <nav className="nav flex-column mb-4">
            {[
              { label: 'Home', icon: 'fa-home' },
              { label: 'About', icon: 'fa-user' },
              { label: 'Skills', icon: 'fa-code' },
              { label: 'Projects', icon: 'fa-briefcase' },
              { label: 'Education', icon: 'fa-graduation-cap' },
              { label: 'Contact', icon: 'fa-envelope' },
            ].map(({ label, icon }) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="nav-link d-flex align-items-center text-dark border-bottom py-2"
                data-bs-dismiss="offcanvas"
              >
                <i className={`fas ${icon} me-3`}></i>
                {label}
              </a>
            ))}
          </nav>

          <div className="text-center border-top pt-3">
            <p className="text-muted small mb-3">Connect with me</p>
            <div className="d-flex justify-content-center gap-3">
              <a href="https://www.linkedin.com/in/imthalir" className="btn btn-outline-primary rounded-circle">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://github.com/imthalir" className="btn btn-outline-dark rounded-circle">
                <i className="fab fa-github"></i>
              </a>
              <a
                href="mailto:imthalir@gmail.com?subject=Inquiry%20from%20the%20Website&body=Hello,%20I%20am%20writing%20to%20you%20about..."
                className="btn btn-outline-danger rounded-circle"
              >
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
