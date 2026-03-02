import "./home.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import logo from "../assets/logo.png";
import bg from "../assets/bg.png";
import homeImage from "../assets/homeimage.png";
import leftImg from "../assets/left.png";
import rightImg from "../assets/right.png";
import menu1 from "../assets/menu-1.png";
import menu2 from "../assets/menu-2.png";
import menu3 from "../assets/menu-3.png";

import gal1 from "../assets/gal-1.png";
import gal2 from "../assets/gal-2.png";
import gal3 from "../assets/gal-3.png";
import gal4 from "../assets/gal-4.png";
import gal5 from "../assets/gal-5.png";

// Profile images from Unsplash
const p1 = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face";
const p2 = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face";
const p3 = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face";

import { useEffect, useState } from "react";

const Home = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileNavOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileNavOpen(false);
    }
  };

  return (
    <>
      {/* ================= HERO ================= */}
      <div className="hero-wrapper">
        <nav className="navbar">
          <div className="logo">
            <img src={logo} alt="logo" />
          </div>

          <ul className="nav-links">
            <li onClick={() => scrollToSection("home")}>Home</li>
            <li onClick={() => scrollToSection("about")}>About Us</li>
            <li onClick={() => scrollToSection("menu")}>Menu</li>
            <li onClick={() => scrollToSection("services")}>Services</li>
            <li onClick={() => scrollToSection("contact")}>Contact Us</li>
          </ul>

          <button className="order-btn">Order Online</button>

          {/* Mobile hamburger */}
          <button
            className="hamburger-btn"
            type="button"
            aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((v) => !v)}
          >
            <span className="hamburger-lines" />
          </button>

          {/* Mobile menu */}
          <div className={`mobile-nav ${mobileNavOpen ? "open" : ""}`}>
            <ul>
              <li onClick={() => scrollToSection("home")}>Home</li>
              <li onClick={() => scrollToSection("about")}>About Us</li>
              <li onClick={() => scrollToSection("menu")}>Menu</li>
              <li onClick={() => scrollToSection("services")}>Services</li>
              <li onClick={() => scrollToSection("contact")}>Contact Us</li>
            </ul>
            <button className="order-btn mobile-order" onClick={() => setMobileNavOpen(false)}>
              Order Online
            </button>
          </div>
        </nav>

        <div className="hero">
          <div className="hero-content">
            <h1>
              Taste India's Soul,
              <br />
              Right Here in
              <br />
              America
            </h1>
            <button className="menu-btn" onClick={() => scrollToSection("menu")}>Explore Menu</button>
          </div>

          <div className="hero-image">
            <img src={homeImage} alt="food" />
          </div>
        </div>
      </div>

      {/* ================= ABOUT ================= */}
      <section id="about" className="about-section">
  <div className="about-inner">

    {/* LEFT IMAGE */}
    <div className="about-image left">
      <img src={leftImg} alt="Indian curry" />
    </div>

    {/* CENTER TEXT */}
    <div className="about-text">
      <h2>About Us</h2>
      <p>
        We started Food King with one goal to bring genuine Indian
        cuisine to the U.S. without losing its original charm. Our chefs
        come from different parts of India, each bringing their own
        regional expertise—so you’ll find a rich variety of dishes
        inspired by the streets, homes, and festivals of India.
      </p>
    </div>

    {/* RIGHT IMAGE */}
    <div className="about-image right">
      <img src={rightImg} alt="Grilled chicken" />
    </div>

  </div>
</section>


      {/* ================= MENU ================= */}
      <section id="menu" className="menu-section">
  <h2 className="menu-title">Menu</h2>

  <div className="menu-cards">
    <div className="menu-card light">
      <h3>Appetizers →</h3>
      <img src={menu1} alt="Appetizers" className="menu-img" />
    </div>

    <div className="menu-card dark">
      <h3>Entrees →</h3>
      <img src={menu2} alt="Entrees" className="menu-img" />
    </div>

    <div className="menu-card medium">
      <h3>Desserts →</h3>
      <img src={menu3} alt="Desserts" className="menu-img" />
    </div>
  </div>
</section>


      {/* ================= SERVICES ================= */}
      <section id="services" className="services-section">
        <div className="services-wrapper">
          <h2 className="services-title">Services</h2>

          <div className="services-list">
            <div className="service-card">
              <i className="fa-solid fa-wifi"></i>
              <span>Free Wifi</span>
            </div>

            <div className="service-card">
              <i className="fa-solid fa-parking"></i>
              <span>Parking</span>
            </div>

            <div className="service-card">
              <i className="fa-solid fa-tv"></i>
              <span>Live TV</span>
            </div>

            <div className="service-card">
              <i className="fa-solid fa-champagne-glasses"></i>
              <span>Party</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="gallery-section">
        <div className="gallery-wrapper">
          <div className="gallery-grid">
            <div className="gallery-item big">
              <img src={gal1} />
            </div>

            <div className="gallery-item">
              <img src={gal2} />
            </div>

            <div className="gallery-item">
              <img src={gal3} />
            </div>

            <div className="gallery-item">
              <img src={gal4} />
            </div>

            <div className="gallery-item">
              <img src={gal5} />
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
      <div className="testimonials-wrapper">

        {/* CARD 1 */}
        <div className="testimonial-card">
          <div className="card-bg"></div>

          <div className="profile-img">
            <img src={p1} alt="Jane" />
          </div>

          <h3>Jane</h3>
          <p>
            Authentic Indian taste
            <br />
            — just like home
          </p>

          <div className="stars">
            ★★★★☆
          </div>
        </div>

        {/* CARD 2 */}
        <div className="testimonial-card active">
          <div className="card-bg"></div>

          <div className="profile-img">
            <img src={p2} alt="Max" />
          </div>

          <h3>Max</h3>
          <p>
            Amazing food and
            <br />
            excellent hospitality.
          </p>

          <div className="stars">
            ★★★★★
          </div>
        </div>

        {/* CARD 3 */}
        <div className="testimonial-card">
          <div className="card-bg"></div>

          <div className="profile-img">
            <img src={p3} alt="Jonny" />
          </div>

          <h3>Jonny</h3>
          <p>
            My go-to place for
            <br />
            Indian comfort food
            <br />
            in the U.S.
          </p>

          <div className="stars">
            ★★★★☆
          </div>
        </div>

      </div>

      {/* DOTS */}
      <div className="testimonial-dots">
        <span></span>
        <span className="active"></span>
        <span></span>
      </div>
    </section>

    
    <footer id="contact" className="footer">
      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-left">
          <img src={logo} alt="Eat Street" className="footer-logo" />
          <h4>Quick Link</h4>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Menu</li>
            <li>Blog</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* CENTER MAP */}
        <div className="footer-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.1234567890123!2d78.1194!3d9.9252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwNTUnMzAuNiJOIDc4wrAwNycwOS44IkU!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: "15px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Chocolate Room Cafe Madurai Location"
          ></iframe>
        </div>

        {/* RIGHT */}
        <div className="footer-right">
          <h4>Lets Stay In Touch</h4>
          <button className="order-btn">Order Online</button>

          <div className="social-icons">
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-facebook-f"></i>
            <i className="fa-brands fa-x-twitter"></i>
            <i className="fa-brands fa-youtube"></i>
          </div>
        </div>

      </div>

      <p className="footer-copy">© Eat Street 2025</p>
    </footer>


    </>
  );
};

export default Home;
