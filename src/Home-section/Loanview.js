import React from 'react';
import { useParams } from 'react-router-dom';
import data from './data';
import Calculation from './Calculation';

function Loanview() {
  const { userid } = useParams();
  const userId = Number(userid);
  const bankdetails = data.find((eachdata) => eachdata.id === userId);

  if (!bankdetails) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Poppins, sans-serif' }}>
        No bank details found.
      </div>
    );
  }

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
    padding: '10px',
    fontFamily: 'Poppins, sans-serif',
  };

  const cardStyle = {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'white',
    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.1)',
    borderRadius: '12px',
    padding: '25px 35px', // ⬅️ Reduced padding (was 40px)
    width: '100%',
    maxWidth: '700px', // keeps it wide
    textAlign: 'center',
    transition: 'transform 0.3s ease',
  };

  const headingStyle = {
    color: '#0d47a1',
    fontSize: '1.8rem',
    marginBottom: '10px', // ⬅️ Reduced spacing
  };

  const detailStyle = {
    color: '#333',
    fontSize: '1.1rem',
    margin: '6px 0', // ⬅️ Reduced vertical margins
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ color: '#1a237e', marginBottom: '20px', fontWeight: '600' }}>BANK DETAILS</h1>

      <div
        style={{
          ...cardStyle,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <h2 style={headingStyle}>{bankdetails.name}</h2>
        <h4 style={detailStyle}>💼Personl: {bankdetails.Personl}%</h4>
        <h4 style={detailStyle}>🏢Bussiness: {bankdetails.Bussiness}%</h4>
        <h4 style={detailStyle}>🎓Education: {bankdetails.Education}%</h4>
        <h4 style={detailStyle}>🚗Automobiles: {bankdetails.Automobiles}%</h4>
         <h4 style={detailStyle}>🏠Home: {bankdetails.Home}%</h4>
          <h4 style={detailStyle}>🏵️ Gold: {bankdetails.gold}%</h4>
           <h4 style={detailStyle}>🌾Farming: {bankdetails.Farming}%</h4>

        <div style={{ marginTop: '15px', width: '100%' }}> {/* Reduced marginTop */}
          <Calculation />
        </div>
      </div>
    </div>
  );
}

export default Loanview;
