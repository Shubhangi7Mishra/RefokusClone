import { motion } from 'motion/react'
import React from 'react'
import { ImGift } from 'react-icons/im'

function Marquee({images,direction}) {
  return (
    <div className='flex overflow-hidden w-full'> 
    <motion.div initial={{x : direction==="left" ? "0" : "-100%" }} animate={{x : direction==="left" ? "-100%" : "0"}} transition={{ repeat : Infinity , ease : "linear" , duration: 15 }} className='flex flex-shrink-0 pr-40 py-8 gap-40'>
      {images.map((url,i)=> <img key={i}  src={url} alt="" className='' /> )}
    </motion.div> 
    <motion.div initial={{x : direction==="left" ? "0" : "-100%" }} animate={{x : direction==="left" ? "-100%" : "0"}} transition={{ repeat : Infinity , ease : "linear" , duration: 15 }} className='flex flex-shrink-0 pr-40 py-8 gap-40'>
      {images.map((url,i)=> <img key={i}  src={url} alt="" className='' /> )}
    </motion.div> 
    </div>
  )
}

export default Marquee