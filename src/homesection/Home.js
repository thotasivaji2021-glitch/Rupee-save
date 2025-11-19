import React from 'react'
import './home.css'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <h1 className='heading'>Hello, welcome to.. Rupee save</h1>
      <div className='About deposite'><h1>DEPOSIT</h1><p>A deposit is money that you put into a bank for safe-keeping, with the bank offering
        some benefit in return, usually in the form of interest.
        Banks use deposits to fund their operations, including lending money to other customers.
      </p>
        <div className='left'>
          <Link to='/debit'>DEPOSIT</Link>
        </div>
        <h1>LOANS</h1><p>A loan is money borrowed from a bank or financial
          institution that must be repaid with interest over a specific period.
          Loans help individuals and businesses meet financial needs without having the entire cash upfront.</p>
        <div className=' right'>
          <Link to='/loans'>LOANS</Link>
        </div>

        <div className='top'>
          <h1>Queries</h1>
          <p>here we have a chatboat if any Queries ask it.</p>
          <div className='b1'>
            <Link to='/Queries'>Queries</Link>
          </div>
          
            <h1>Updates</h1>
            <p>here we get latest updates of RBI(Reserve bank of india) releated to banks</p>
              <div className='b2'>
            <Link to='/Updates'>Updates</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home