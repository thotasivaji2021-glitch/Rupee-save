import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import Rupee from './Rupee.png'

function Navbar() {
    return (
        <div className='Navbar'>
            <img src={Rupee} alt="logo" />
            <h1 className='about'>Rupee save</h1>
            <ul>
                <Link to='/'><li>Home </li></Link>
                <Link to='/about'><li>About </li></Link>
                <Link to='/services'><li>Services </li></Link>
                <Link to='/terms'><li>Terms &Conditions </li></Link>
                <Link to='/contact'><li>Contact </li></Link>
            </ul>
        </div>
    )
}

export default Navbar