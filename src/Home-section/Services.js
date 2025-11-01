import React from "react";
import "./Services.css";

const Services = () => {
  return (
    <div className="services-page">
      <header className="services-header">
        <h1>Our Financial Services</h1>
        <p>
          At <strong>Rupee Save</strong>, we provide secure, transparent, and innovative financial
          solutions — helping you borrow, invest, and grow your wealth with confidence.
        </p>
      </header>

      <div className="services-container">
        {/* Service 1 */}
        <div className="service-card">
          <i className="fas fa-hand-holding-usd"></i>
          <h3>Personal Loans</h3>
          <p>
            Get quick, hassle-free personal loans with flexible repayment options and competitive
            interest rates — designed to meet your financial needs.
          </p>
        </div>

        {/* Service 2 */}
        <div className="service-card">
          <i className="fas fa-building"></i>
          <h3>Business Loans</h3>
          <p>
            Empower your business with easy financing for growth, expansion, or working capital.
            Fast approval and minimal documentation guaranteed.
          </p>
        </div>

        {/* Service 3 */}
        <div className="service-card">
          <i className="fas fa-piggy-bank"></i>
          <h3>Fixed Deposits</h3>
          <p>
            Earn stable and higher returns with our flexible fixed deposit plans. Choose the tenure,
            track your earnings, and grow your savings safely.
          </p>
        </div>

        {/* Service 4 */}
        <div className="service-card">
          <i className="fas fa-chart-line"></i>
          <h3>Investment Plans</h3>
          <p>
            Build wealth the smart way with curated investment opportunities that match your goals
            and risk appetite.
          </p>
        </div>

        {/* Service 5 */}
        <div className="service-card">
          <i className="fas fa-user-shield"></i>
          <h3>Secure Lending</h3>
          <p>
            Your data and transactions are 100% secure with bank-grade encryption and transparent
            lending policies.
          </p>
        </div>

        {/* Service 6 */}
        <div className="service-card">
          <i className="fas fa-mobile-alt"></i>
          <h3>Digital Financial Platform</h3>
          <p>
            Manage loans, deposits, and investments anytime, anywhere — all from our intuitive
            digital platform.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Services;
