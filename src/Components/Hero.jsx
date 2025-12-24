import React from 'react'
import './Hero.css';

export default function Hero({contacts}) {
  return (
    <div className='hero-section'>
        <h1 className='text-center p-5 hero-texts'>{contacts}</h1>
    </div>
  )
}
