import React from 'react'
import myHero from '../assets/hero.jpg' 

const Herosection = () => {
  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{fontSize:"64px", fontWeight:"900"}}> Here is my Hero section</div>
      <img src={myHero} alt="" />
    </div>
  )
}

export default Herosection