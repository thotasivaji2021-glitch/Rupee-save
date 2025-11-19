import React, { useState } from "react";

const InterestCalculator = () => {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [period, setPeriod] = useState("Quarterly"); // Default period
  const [interest, setInterest] = useState(null);
  const [totalAmount, setTotalAmount] = useState(null);

  const handleCalculate = () => {
    if (!principal || !rate) {
      setInterest(null);
      setTotalAmount(null);
      return;
    }

    let calculatedInterest;
    if (period === "Quarterly") {
      // Simple interest for 1 quarter (3 months)
      calculatedInterest = (parseFloat(principal) * parseFloat(rate) * 3) / 1200;
    } else {
      // Simple interest for 1 year
      calculatedInterest = (parseFloat(principal) * parseFloat(rate)) / 100;
    }

    setInterest(calculatedInterest.toFixed(2));
    setTotalAmount((parseFloat(principal) + calculatedInterest).toFixed(2));
  };

  

  const handleReset = () => {
    setPrincipal("");
    setRate("");
    setPeriod("Quarterly");
    setInterest(null);
    setTotalAmount(null);
  };

  // Inline styles
  const containerStyle = {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "30px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f9f9f9",
    borderRadius: "10px",
    boxShadow: "0 0 15px rgba(0,0,0,0.1)",
   
  };

  const titleStyle = {
    textAlign: "center",
    fontSize: "2rem",
    marginBottom: "30px",
    color: "#333",
  };

  const formGroupStyle = {
    display: "flex",
    flexDirection: "column",
    marginBottom: "20px",
  };

  const labelStyle = {
    marginBottom: "5px",
    fontWeight: "600",
  };

  const inputStyle = {
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
  };

  const selectStyle = {
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
    marginTop: "5px",
  };

  const buttonStyle = {
    flex: 1,
    padding: "10px 15px",
    fontSize: "1rem",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    color: "#fff",
    backgroundColor: "#007bff",
    marginRight: "10px",
  };

  const resetButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#6c757d",
    marginRight: "0",
  };

  const buttonContainerStyle = {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "20px",
  };

  const resultStyle = {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#e9f7ef",
    borderLeft: "5px solid #28a745",
    borderRadius: "6px",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Interest Calculator</h1>

      <div>
        <div style={formGroupStyle}>
          <label style={labelStyle}>Principal Amount (₹):</label>
          <input
            style={inputStyle}
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            placeholder="Enter principal amount"
          />
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Annual Interest Rate (%):</label>
          <input
            style={inputStyle}
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="Enter interest rate"
          />
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Select Period:</label>
          <select
            style={selectStyle}
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="Quarterly">Quarterly</option>
            <option value="Yearly">Yearly</option>
          </select>
        </div>

        <div style={buttonContainerStyle}>
          <button style={buttonStyle} onClick={handleCalculate}>Calculate</button>
          <button style={resetButtonStyle} onClick={handleReset}>Reset</button>
        </div>

        {interest !== null && totalAmount !== null && (
          <div style={resultStyle}>
            <h2>Results:</h2>
            <p>Interest: ₹ {interest}</p>
            <p>Total Amount: ₹ {totalAmount}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterestCalculator;
