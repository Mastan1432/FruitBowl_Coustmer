import React from 'react'
import "../styles/Home.css"
import Hero from '../components/Hero'
import Navbar from '../components/Navbar'
import Menu from '../components/Menu'
import Offers from '../components/Offers'

const Home = () => {
  return (
    <> 
    <Hero/>
    <Menu/>
    <Offers/>
    </>
    
  )
}

export default Home