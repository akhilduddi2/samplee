// Home.jsx
import React from 'react';
import '../styles/home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Self Care Team</h1>
          <p className="hero-subtitle">Strengthening Teacher Community Through Mutual Support</p>
          <p className="hero-description">
            A community-driven initiative supporting educators during life's most significant moments - 
            through solidarity, compassion, and collective care.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Join Our Community</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-element">
            <i className="fas fa-hands-helping"></i>
            <span>Community Support</span>
          </div>
          <div className="visual-element">
            <i className="fas fa-hand-holding-heart"></i>
            <span>Financial Assistance</span>
          </div>
          <div className="visual-element">
            <i className="fas fa-users"></i>
            <span>Teacher Unity</span>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <h2>Our Mission</h2>
          <div className="mission-content">
            <div className="mission-text">
              <p>
                The Self Care Team is dedicated to fostering unity among educators and providing 
                financial support during two significant life events: the passing of a member and 
                the marriage of a member's daughter.
              </p>
              <p>
                We believe in the power of community and collective support to ease burdens 
                and celebrate joys together as one educational family.
              </p>
            </div>
            <div className="mission-stats">
              <div className="stat">
                <h3>500+</h3>
                <p>Members</p>
              </div>
              <div className="stat">
                <h3>₹2,00,000+</h3>
                <p>Donated</p>
              </div>
              <div className="stat">
                <h3>25+</h3>
                <p>Families Supported</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Register</h3>
              <p>Join our community with a yearly subscription of ₹365</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Nominate</h3>
              <p>Add your beneficiaries for both support scenarios</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Support</h3>
              <p>Contribute to members in need through our transparent system</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Receive</h3>
              <p>Access support when you need it most</p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Types */}
      <section className="support-types">
        <div className="container">
          <h2>Our Support Programs</h2>
          <div className="support-cards">
            <div className="support-card">
              <div className="card-icon">
                <i className="fas fa-ribbon"></i>
              </div>
              <h3>Marriage Support</h3>
              <p>Celebrating the marriage of a member's daughter with financial contributions from our community</p>
            </div>
            <div className="support-card">
              <div className="card-icon">
                <i className="fas fa-memory"></i>
              </div>
              <h3>Bereavement Support</h3>
              <p>Providing financial assistance to nominees when a member passes away</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Join Our Community of Educators</h2>
          <p>Become part of a supportive network that stands together through life's challenges and celebrations</p>
          <button className="btn btn-large">Register Now</button>
        </div>
      </section>

      {/* Sticky Icons */}
      <div className="sticky-icons">
        <a href="tel:+1234567890" className="sticky-icon call-icon">
          <i className="fas fa-phone"></i>
        </a>
        <a href="https://wa.me/1234567890" className="sticky-icon whatsapp-icon">
          <i className="fab fa-whatsapp"></i>
        </a>
      </div>
    </div>
  );
};

export default Home;