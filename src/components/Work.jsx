import { useMotionValueEvent, useScroll } from 'motion/react'
import React, { useState } from 'react'

function Work() {
  const [images , setimages] = useState([
    {url:"https://images.unsplash.com/photo-1732869415090-179de017b6d6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8",top:"50%",left:"50%",isActive: true},
    {url:"https://images.unsplash.com/photo-1674803335439-7e8b843c6d4e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8",top:"56%",left:"44%",isActive: false},
    {url:"https://plus.unsplash.com/premium_photo-1732706751151-ddc9e1b8773f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Nnx8fGVufDB8fHx8fA%3D%3D",top:"45%",left:"56%",isActive: false},
    {url:"https://images.unsplash.com/photo-1732740986005-73e5b33f70d8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMDd8fHxlbnwwfHx8fHw%3D",top:"60%",left:"53%",isActive: false},
    {url:"https://images.unsplash.com/photo-1732823170284-0d3da1fce106?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMDZ8fHxlbnwwfHx8fHw%3D",top:"43%",left:"40%",isActive: false},
    {url:"https://images.unsplash.com/photo-1732831627964-f6fc7157aebd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMTd8fHxlbnwwfHx8fHw%3D",top:"65%",left:"55%",isActive: false},
  ])

          const { scrollYProgress } = useScroll()
          scrollYProgress.on("change",(data)=>{
            function imagescroll(arr){
              setimages(prev => (
                prev.map((items,i)=>(
                  arr.indexOf(i)=== -1 ? (
                    {...items,isActive:false}
                  ):(
                    {...items,isActive:true}
                  )
                ))
              ))
            }
            switch(Math.floor(data*100)){
              case 0 :
                imagescroll([])
                break;
                case 1 :
                imagescroll([0])
                break;
                case 2 :
                imagescroll([0,1])
                break;
                case 3 :
                imagescroll([0,1,2])
                break;
                case 4 :
                imagescroll([0,1,2,3])
                break;
                case 5 :
                imagescroll([0,1,2,3,4])
                break;
                case 6 :
                imagescroll([0,1,2,3,4,5])
                break;
            }
          })

      

  return (
    <div className='w-full mt-10'>
        <div className='relative max-w-screen-xl mx-auto text-center'>
            <h1 className='text-[30vw] leading-none text-medium tracking-tight select-none'>work</h1>
        <div className='absolute w-full h-full top-0'>
          {images.map((e,i)=>(e.isActive && (<img key={i} className='absolute w-60 rounded-lg -translate-x-[50%] -translate-y-[50%]' src={e.url} style={{top: e.top , left: e.left}} alt="" />)))}
        </div>
        </div>
    </div>
  )
}

export default Work