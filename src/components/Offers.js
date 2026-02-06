import React from 'react'
import "../styles/Offers.css"
import freedelivery from "../images/freedelivery.png"
import { MotionConfig } from 'framer-motion'
import { motion } from "framer-motion"

const Offers = () => {
  return (
    <div className='offers-container'>
      <h1>Offers</h1>
        <motion.div 
        className='offers-card'
        initial={{opacity:0,x:600}}
        animate={{opacity:1,x:0}}>
           <h1>Free Delivery Upto 3KM</h1>
           <img src={freedelivery}/>
        </motion.div>


        <motion.div className='offers-card'>
           <h1>1<sup>st</sup> Bowl Free For New Customers</h1>
        </motion.div>


        <motion.div className='offers-card'>
            <h1>Demo Trail Week - 7Days+1Free @649</h1>
        </motion.div>

    </div>
  )
}

export default Offers