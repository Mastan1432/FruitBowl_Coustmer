import React from 'react'
import "../styles/Menu.css"
import basic from "../images/Basic.png"
import standard from "../images/standard.png"
import premium from "../images/premium.png"
import { motion } from 'framer-motion'

const Menu = () => {
  return (
    <div className='menu-container'>
        <h1>OUR MENU</h1>
       <div className='card-container'>

            <div className='card'>
                <div className='img-container'>
                    <motion.img 
                    animate={{rotate:360}}
                    transition={{
                    repeat:Infinity,
                    duration:12,
                    ease:"linear"}}
                     src={basic}/>
                </div>
                <h1>Basic</h1>
                <p>
                    4 Types of fruits<br/>
                    2 Types of sprouts<br/>
                    2 Types of  vegetables<br/>
                    QTY = 500gm
                </p>
            </div>

            <div className='card'>
                <div className='img-container'>
                    <motion.img 
                    animate={{rotate:360}}
                    transition={{
                    repeat:Infinity,
                    duration:12,
                    ease:"linear"}}
                    src={standard}/>
                </div>
                <h1>Standard</h1>
                <p>
                    4 Types of fruits<br/>
                    2 Types of sprouts<br/>
                    2 Types of  vegetables<br/>
                    QTY = 500gm
                </p>
            </div>

            <div className='card'>
                <div className='img-container'>
                    <motion.img 
                    animate={{rotate:360}}
                    transition={{
                    repeat:Infinity,
                    duration:12,
                    ease:"linear"}}
                    src={premium}/>
                </div>
                <h1>Premium</h1>
                <p>
                    4 Types of fruits<br/>
                    2 Types of sprouts<br/>
                    2 Types of  vegetables<br/>
                    QTY = 500gm
                </p>
            </div>

       </div>
    </div>

)
}

export default Menu