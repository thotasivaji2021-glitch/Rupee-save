import React from 'react';
import './App.css';
import Navbar from './homesection/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './homesection/Home';
import About from './homesection/About';
import Services from './homesection/Services';
import Terms from './homesection/Terms';
import Contact from './homesection/Contact';
import Footer from './homesection/Footer';
import Debit from './homesection/Debit';
import Loan from './homesection/Loan';
import Deposites from './homesection/Deposites';
import Loanview from './homesection/Loanview';
import Queries from './homesection/Queries';
import Updates from './homesection/Updates';
function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/debit' element={<Debit />} />
          <Route path='/debit/:userid' element={<Deposites />} />
          <Route path='/loans' element={<Loan />} />
          <Route path='/loans/:userid' element={<Loanview />} />
          <Route path='/about' element={<About />} />
          <Route path='/services' element={<Services />} />
          <Route path='/terms' element={<Terms />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/Queries' element={<Queries />} />
          <Route path='/Updates' element={<Updates />} />
        </Routes>
      </BrowserRouter>
      <Footer />

    </div>
  );
}

export default App;
