import React from 'react'
import './NewsLetters.css'
const Newsletter = () => {
  return (
    <div className='newsletter'> 
      <h1>Get Exclusive Offers On Your Email</h1>
      <p>Subscribe to our newsletter</p>
      <div>
        <input type="email" placeholder='Enter your email' />
        <button>Subscribe</button>
      </div>
    </div>
  )
}

export default Newsletter
