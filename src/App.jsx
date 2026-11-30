import React from 'react'
import Header from './components/Header'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from "react";
import Hero from './components/Hero';

const App = () => {

   useEffect(() => {
    AOS.init({
      duration: 1500,
      once: true
    })
  })

  return (
    <div className='bg-[#4E23CF] h-screen'>
      <Header/>
      <Hero/>
    </div>
  )
}

export default App