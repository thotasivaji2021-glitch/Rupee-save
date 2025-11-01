import React from "react";
import "./About.css"; 

const About = () => {
  return (
    <div className="about-page">
      <section className="about-header">
        <h1>About Us</h1>
        <p>
          Rupee Save is a financial services company dedicated to helping individuals and businesses
          manage their finances effectively. Our mission is to provide innovative solutions that empower
          our clients to achieve their financial goals.
        </p>
      </section>

      <section className="about-section">
        <h2>Our Story</h2>
        <p>
          Founded in 2020, Rupee Save has quickly established itself as a trusted name in the financial
          services industry. We offer a wide range of services, including savings plans, investment
          advice, and financial planning.
        </p>
        <p>
          At Rupee Save, we believe in transparency, integrity, and customer-centricity. Our team of
          experienced professionals is committed to delivering personalized solutions tailored to each
          client’s unique needs.
        </p>
      </section>

      <section className="about-section">
        <h2>What We Do</h2>
        <p>
          We connect you with the right banking services — whether it’s opening an account, applying
          for a loan, choosing a savings plan, or managing your money. By partnering with multiple
          banks, we offer a curated set of services tailored to your needs, all within one app.
        </p>
        <ul>
          <li>Providing clear choices and transparent terms.</li>
          <li>Enabling speedy digital processes (no tedious paperwork).</li>
          <li>Offering smart tools to compare and select banking products easily.</li>
          <li>Delivering support and guidance for confident financial decisions.</li>
        </ul>
      </section>

      <section className="about-section">
        <h2>Why We Exist</h2>
        <p>
          Banking has grown complex. Many consumers feel overwhelmed by options or trapped by
          one-size-fits-all solutions. We bridge the gap — empowering customers while helping banks
          serve better through clarity, convenience, and innovation.
        </p>
      </section>

      <section className="about-section">
        <h2>Who We Serve</h2>
        <p>
          Whether you’re just starting out, growing your wealth, or optimizing your finances — Rupee
          Save is here for you. From young professionals managing their first salary to business owners
          seeking smarter banking solutions, our platform adapts to your needs and goals.
        </p>
      </section>

      <section className="about-section">
        <h2>Our Vision</h2>
        <p>
          We envision a future where banking is simple, transparent, and empowering — where every
          person has easy access to the right financial tools and banks deliver smarter, customer-friendly
          services at scale. With Rupee Save, we’re making that future a reality.
        </p>
      </section>
    </div>
  );
};

export default About;
