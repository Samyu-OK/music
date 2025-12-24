import React from 'react'
import './Cards.css';


export default function Cards({imgs,cardsline}) {
  return (
    <div>
    <img src={imgs} alt="images" className='images-card'></img>
    <h3 className='cards-text'>{cardsline}</h3>
    </div>
  )
}
