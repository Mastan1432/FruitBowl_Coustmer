import React from 'react'
import hero from "../images/hero.png"
import "../styles/Hero.css"
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <motion.div 
      className='hero-container'
      initial={{opacity:0,x:-100}}
      animate={{opacity:1,x:0}}
      transition={{delay:0.25,ease:"easeOut"}}
    >
        <div className='hero-title'>

              <motion.h1
                initial={{opacity:0,y:10}}
                animate={{opacity:1,y:0}}
                transition={{delay:0.85}}
              >
                  FRUIT BOWL
              </motion.h1>

              <motion.h4 
                initial={{opacity:0}}
                animate={{opacity:1}}
                transition={{delay:0.85}}
              >
                EAT ALL FRUITS EVERY DAY
              </motion.h4>


                <motion.p
                  initial={{opacity:0}}
                  animate={{opacity:1}}
                  transition={{delay:0.85}}
                >
                  Colorful fruit bowls packed with freshness, flavor, and nutrition—made fresh every single day just for you.
                </motion.p>
          </div>

        <motion.div
          className='hero-image'
        >  
            <motion.img 
              animate={{rotate:360}}
              transition={{
              repeat:Infinity,
              duration:12,
              ease:"linear"}}
              src={hero}
            />
        </motion.div>
    </motion.div>
  )
}

export default Hero