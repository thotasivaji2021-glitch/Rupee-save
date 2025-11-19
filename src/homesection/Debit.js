import React from 'react'
import data from './data'
import { Link } from 'react-router-dom';
import './debit.css'


function Debit() {
  return (
    <div>
      <h1>DEPOSITES</h1>
      <div className='depostie-section'>
        {data.map((eachbank) => {
         const{id,name,Fixed,Saving,Recurring,Certificate}=eachbank;
         return(
          <div className='data'>
         <Link to={`/debit/${id}`} key={id}>
         <article >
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

export default Debit