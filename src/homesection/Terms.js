import React from "react";
import "./Terms.css";

const TermsAndConditions = () => {
  return (
    <div className="terms-container">
      <h1 className="terms-title">Terms and Conditions</h1>
      <p className="last-updated">Last Updated: October 31, 2025</p>

      <section className="terms-section">
        <h2>1. Introduction</h2>
        <p>
          Welcome to our Private Loan Application website (“we,” “our,” or “us”).
          By using our services, you agree to comply with these Terms and Conditions.
        </p>
      </section>

      <section className="terms-section">
        <h2>2. Eligibility</h2>
        <p>
          You must be at least 18 years old and a resident of the country in which
          our services are offered. You represent that all information you provide is accurate.
        </p>
      </section>

      <section className="terms-section">
        <h2>3. Loan Application</h2>
        <p>
          Submission of a loan application does not guarantee approval. Approval
          is subject to verification and internal lending criteria.
        </p>
      </section>

      <section className="terms-section">
        <h2>4. Privacy Policy</h2>
        <p>
          Your privacy is important to us. Please review our 
          <a href="/privacy"> Privacy Policy</a> for details on how we protect your information.
        </p>
      </section>

      <section className="terms-section">
        <h2>5. User Responsibilities</h2>
        <p>
          You agree not to misuse this platform or provide false information.
          Fraudulent use may result in legal action.
        </p>
      </section>

      <section className="terms-section">
        <h2>6. Limitation of Liability</h2>
        <p>
          We are not responsible for indirect or consequential damages from use of our services.
        </p>
      </section>

      <section className="terms-section">
        <h2>7. Changes to Terms</h2>
        <p>
          We may update these Terms at any time. Continued use means you accept the updated terms.
        </p>
      </section>

      <section className="terms-section">
        <h2>8. Contact Us</h2>
        <p>
          For questions, contact us at: <strong>Rupee-save@gmail.com.</strong>
        </p>
      </section>
    </div>
  );
};

export default TermsAndConditions;
