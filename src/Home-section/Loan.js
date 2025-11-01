import React from 'react'
import data from './data'
import { Link } from 'react-router-dom';
import './Navbar.css';


function Loan() {
    return (
        <div>
            <h1>LOANS</h1>
            <div className='depostie-section'>
                {data.map((eachbank) => {
                    const { id, name } = eachbank;
                    return (
                        <div className='data'>
                            <Link to={`/loans/${id}`}  key={id}>
                                <article>
                                    <h2>{name}</h2>
                                </article>
                            </Link>
                            <div className='maindata'>
                              

                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    )
}

export default Loan