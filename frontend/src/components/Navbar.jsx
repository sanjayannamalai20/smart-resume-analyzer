import React from 'react';
import { NavLink } from 'react-router-dom';
import { Container } from 'react-bootstrap';

export default function Navbar() {
  return (
    <nav className="app-navbar">
      <Container>
        <div className="d-flex align-items-center justify-content-between">
          <NavLink to="/" className="navbar-brand">
            resume<span>.</span>ai
          </NavLink>
          <div className="d-flex gap-1">
            <NavLink to="/" end className="nav-link">
              Analyze
            </NavLink>
            <NavLink to="/results" className="nav-link">
              Results
            </NavLink>
            <NavLink to="/history" className="nav-link">
              History
            </NavLink>
          </div>
        </div>
      </Container>
    </nav>
  );
}
