import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "./api/axiosConfig";
import "./App.css";

function Home() {
  const navigate = useNavigate();

  // Check whether a user is logged in
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  // Logout functionality
  const handleLogout = async () => {
    const token = localStorage.getItem("token");

    try {
      if (token) {
        await api.post(
          "logout/",
          {},
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          },
        );
      }
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      setUser(null);
      navigate("/");
    }
  };

  // Navigate to rescue report pages
  const handleHumanReport = () => {
    if (!localStorage.getItem("token")) {
      alert("Please login to submit a rescue report.");
      navigate("/login");
      return;
    }

    navigate("/report/human");
  };

  const handleAnimalReport = () => {
    if (!localStorage.getItem("token")) {
      alert("Please login to submit a rescue report.");
      navigate("/login");
      return;
    }

    navigate("/report/animal");
  };

  return (
    <div className="app">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          Rescue<span>Aid</span>
        </div>

        <ul className="nav-links">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>

          {user && (
            <li>
              <Link to="/my-reports">My Reports</Link>
            </li>
          )}

          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <div className="nav-buttons">
          {!user ? (
            <>
              <Link to="/login">
                <button className="login-btn">Login</button>
              </Link>

              <Link to="/register">
                <button className="signup-btn">Sign Up</button>
              </Link>
            </>
          ) : (
            <>
              <span className="welcome-user">Welcome, {user.username}</span>

              <Link to="/profile">
                <button className="login-btn">My Profile</button>
              </Link>

              <button className="signup-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-new" id="home">
        <div className="hero-content-new">
          <span className="hero-tag">TOGETHER, WE CAN MAKE A DIFFERENCE</span>

          <h1>
            Be the Reason
            <span> Someone Gets a Second Chance.</span>
          </h1>

          <p>
            Every day, people and animals need someone to care. RescueAid
            connects those in need with compassionate volunteers ready to make a
            difference.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn" onClick={handleHumanReport}>
              Report a Human
            </button>

            <button className="secondary-btn" onClick={handleAnimalReport}>
              Report an Animal
            </button>
          </div>

          <div className="hero-note">
            Every report matters. Every helping hand counts.
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="section-heading">
          <h2>About RescueAid</h2>

          <p>
            We believe every human and animal deserves safety, care and a chance
            at a better life.
          </p>
        </div>

        <div className="about-content">
          <div className="about-card">
            <h3>Our Mission</h3>

            <p>
              To connect people who need rescue with volunteers who are willing
              to help and make a positive difference.
            </p>
          </div>

          <div className="about-card">
            <h3>Our Vision</h3>

            <p>
              To create a compassionate community where no person or animal is
              left without help.
            </p>
          </div>
        </div>
      </section>

      {/* Rescue Categories */}
      <section className="categories" id="services">
        <div className="section-heading">
          <h2>Who Needs Your Help?</h2>

          <p>Choose a rescue category to report an emergency.</p>
        </div>

        <div className="category-container">
          <div className="category-card">
            <div className="category-icon">🤝</div>

            <h3>Human Rescue</h3>

            <p>
              Help homeless, injured or abandoned people who need immediate
              assistance.
            </p>

            <button className="primary-btn" onClick={handleHumanReport}>
              Report a Human
            </button>
          </div>

          <div className="category-card">
            <div className="category-icon">🐾</div>

            <h3>Animal Rescue</h3>

            <p>
              Report injured, abandoned or stray animals that need care and
              protection.
            </p>

            <button className="primary-btn" onClick={handleAnimalReport}>
              Report an Animal
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="section-heading">
          <h2>Get in Touch</h2>

          <p>
            Have questions or want to contribute? We'd love to hear from you.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Contact RescueAid</h3>

            <p>
              Together, we can make a difference. Reach out to us for support,
              volunteering or general enquiries.
            </p>

            <div className="contact-item">
              <strong>Email:</strong>
              <p>support@rescueaid.com</p>
            </div>

            <div className="contact-item">
              <strong>Phone:</strong>
              <p>+91 98765 43210</p>
            </div>

            <div className="contact-item">
              <strong>Location:</strong>
              <p>Kerala, India</p>
            </div>
          </div>

          <div className="contact-form">
            <h3>Send Us a Message</h3>

            <form>
              <input type="text" placeholder="Your Name" required />

              <input type="email" placeholder="Your Email" required />

              <input type="text" placeholder="Subject" required />

              <textarea placeholder="Your Message" rows="5" required />

              <button type="submit" className="primary-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <h2>
            Rescue<span>Aid</span>
          </h2>

          <p>Every life matters. Every rescue counts.</p>

          <p className="copyright">© 2026 RescueAid. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
