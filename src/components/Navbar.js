import React from 'react'
import {Link} from "react-router-dom"
import "../styles/Navbar.css"
import {easeOut, motion} from "framer-motion"
import logo from "../images/logo.png";

const Navbar = () => {
    const MotioLink=motion(Link);

  return (
    <motion.div 
        className='nav-container'
        initial={{opacity:0,y:-100}}
        animate={{opacity:1,y:0}}
        transition={{delay:0.25,ease:"easeOut"}}
    >
        <motion.div 
            className='logo'
            initial={{rotate:0}}
            animate={{rotate:-20}}
            transition={{delay:0.85}}
        >
            <img src={logo} alt='Fruit Bowl'/>
        </motion.div>

        <div className='nav-options'>
            <MotioLink to='/'>Home</MotioLink>
            <MotioLink to='/login' >Login</MotioLink>
            <MotioLink to='/profile'>Profile</MotioLink>
        </div>
    </motion.div>
  )
}

export default Navbar