import React, { useState } from 'react'
import Product from './Product'
import { motion } from 'motion/react'

function Products() {
    var products = [
        {title:"arqitel",description:" something something lorem at a the they random etc reuse refokus re render re build swap at the etc etc ",live:true,case:false},
        {title:"TTR",description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta ratione necessitatibus unde in quod, enim eaque a?",live:true,case:false},
        {title:"YIR 2022",description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta ratione necessitatibus unde in quod, enim eaque a?",live:true,case:true},
        {title:"Yahoo!",description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta ratione necessitatibus unde in quod, enim eaque a?",live:true,case:true},
]
  const[position , setposition] = useState(0)

  const mover = (value) => {
      setposition(value*23)
  }

  return (
    <div className='mt-32 relative'>
        {products.map((v,i)=><Product key={i} val={v} mover={mover} i={i} />)}
        <div className='absolute w-full h-full top-0 pointer-events-none'>
          <motion.div initial={{y:position , x: "-50%"  }} animate={{y:position + `rem`}} transition={{ease : [0.76, 0, 0.24, 1],duration: "0.6"}} className='window w-[32rem] h-[23rem] left-[44%] bg-white absolute overflow-hidden rounded'>
                  <motion.div animate={{y : -position + `rem`}} transition={{ease : [0.76, 0, 0.24, 1],duration: "0.5"}} className='w-full h-full bg-sky-100'> <video autoPlay loop muted className='w-full h-full object-cover' src="https://videos.pexels.com/video-files/7170903/7170903-sd_960_506_25fps.mp4"></video> </motion.div>
                  <motion.div animate={{y : -position + `rem`}} transition={{ease : [0.76, 0, 0.24, 1],duration: "0.5"}} className='w-full h-full bg-sky-200'> <video autoPlay loop muted className='w-full h-full object-cover' src="https://videos.pexels.com/video-files/9694238/9694238-sd_640_360_25fps.mp4"></video> </motion.div>
                  <motion.div animate={{y : -position + `rem`}} transition={{ease : [0.76, 0, 0.24, 1],duration: "0.5"}} className='w-full h-full bg-sky-300'> <video autoPlay loop muted className='w-full h-full object-cover' src="https://videos.pexels.com/video-files/7170781/7170781-sd_960_506_25fps.mp4"></video> </motion.div>
                  <motion.div animate={{y : -position + `rem`}} transition={{ease : [0.76, 0, 0.24, 1],duration: "0.5"}} className='w-full h-full bg-sky-400'> <video autoPlay loop muted className='w-full h-full object-cover' src="https://videos.pexels.com/video-files/7565462/7565462-sd_960_506_25fps.mp4"></video> </motion.div>
          </motion.div>
        </div>
    </div>
  ) 
}

export default Products