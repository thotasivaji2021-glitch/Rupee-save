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
        <div className='left'>
          <Link to='/debit'>DEPOSIT</Link>
        </div></p>
        <h1>LOANS</h1><p>A loan is money borrowed from a bank or financial
          institution that must be repaid with interest over a specific period.
          Loans help individuals and businesses meet financial needs without having the entire cash upfront.
          <div className=' right'>
            <Link to='/loans'>LOANS</Link>
          </div>
          </p>
      </div>

     
      <div className='top'>
        <div className='b1'>
          Queris
        </div>
        <div className=' b2'>
          Other services
        </div>
      </div>

    </div>
  )
}

export default Home