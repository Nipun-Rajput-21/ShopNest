import React from "react";
import "../styles/about.css";

const About = () => {
  const socialLinks = [
    {
      name: "LinkedIn",
      icon: "💼",
      link: "https://www.linkedin.com/in/nipun-kumar-693909292/",
    },
    {
      name: "GitHub",
      icon: "💻",
      link: "https://github.com/Nipun-Rajput-21",
    },
    {
      name: "WhatsApp",
      icon: "💬",
      link: "https://wa.me/916284195734",
    },
  ];

  return (
    <section className="about-section">
      <div className="about-card">
        <div className="about-glow" />

        <img src="/dp.png" alt="Nipun Kumar" className="about-avatar" />

        <h1 className="about-title">About Me</h1>
        <h2 className="about-name">Nipun Kumar</h2>
        <p className="about-bio">
          Full-Stack Developer passionate about building modern web experiences.
          Creator of ShopNest — a complete MERN e-commerce platform.
        </p>

        <div className="about-links">
          {socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="about-link-btn"
            >
              <span>{item.icon}</span>
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
