import React from 'react';
import './App.css';
import Navbar from './Home-section/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home-section/Home';
import About from './Home-section/About';
import Services from './Home-section/Services';
import Terms from './Home-section/Terms';
import Contact from './Home-section/Contact';
import Footer from './Home-section/Footer';
import Debit from './Home-section/Debit';
import Loan from './Home-section/Loan';
import Deposites from './Home-section/Deposites';
import Loanview from './Home-section/Loanview';
function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/debit' element={<Debit/>}/>
          <Route path='/debit/:userid' element={<Deposites/>}/>
          <Route path='/loans' element={<Loan/>}/>
          <Route path='/loans/:userid' element={<Loanview/>}/>
          <Route path='/about' element={<About />} />
          <Route path='/services' element={<Services />} />
          <Route path='/terms' element={<Terms />} />
          <Route path='/contact' element={<Contact />} />
         

        </Routes>
      </BrowserRouter>
      <Footer/>

    </div>
  );
}

export default App;
