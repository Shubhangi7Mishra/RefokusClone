import { motion } from 'motion/react';
import React from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";

function Card({width,start,para,hover="false"}) {
  return ( 
    <motion.div whileHover={{backgroundColor : hover === "true" ? "#7443FF" : "#3f3f46" , padding : "25px"}} className={` p-5 rounded-xl bg-zinc-800 ${width} min-h-[30rem] flex flex-col justify-between`}>
        <div className='w-full'>
        <div className='w-full flex justify-between items-center'>
            <h3 className=''>one heading</h3>
            <IoIosArrowRoundForward/>
        </div>
        <h1 className='text-3xl font-medium mt-5'>what ever</h1>
        </div>

        <div className='down w-full'>
            {
                para && (
                    <p className='text-sm text-zinc-500 font-medium'>Lorem ipsum, dolor sit amet consectetur adipisicing.</p>
                )
            }
            {
                start && (
                    <>
                        <h1 className='text-6xl font-semibold tracking-tight leading-none'>start a project</h1>
                        <button className='rounded-full py-2 px-5 border-[1px] mt-5 border-zinc-50'>Contact Us</button>
                    </>
                )
            }
        </div>
    </motion.div>
  )
}

export default Card