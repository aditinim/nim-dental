import { useState } from 'react'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Contact from './components/Contact'
import Reviews from './components/Reviews'
import Gallery from './components/Gallery'
import Partners from './components/Partners'
import Navbar from './components/Navbar'
import StatsBar from './components/StatsBar'


function App() {

  return (
    <>
    <Navbar/>
    <Hero/>
    <StatsBar />
    <Services/>
    <About/>
    <Reviews/>
    <Gallery/>
    <Partners/>

    <Contact/>
    </>
  )
}

export default App
