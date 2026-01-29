import React from 'react'
import Button from './Button'

function Navbar() {
  return (
    <div className='max-w-screen-xl mx-auto py-6 flex items-center justify-between border-b-[1px] border-zinc-700 '>
      <div className='leftside flex items-center'> 
       <img src="https://cdn.prod.website-files.com/63b386e70e89095e936cc9c2/63bddf6c495c16eebdb45576_Refokus-w.svg" alt="" />
        <div className='links flex gap-14 ml-20'>
            {["Home","Work","Culture","","News"].map((e,i) => 
            e.length === 0 ? <span key={i} className='w-[2px] h-7 bg-zinc-700'></span> : <a key={i} className='font-thin text-sm flex items-center gap-1' href='#'>
            {i === 1 && <span style={{boxShadow:"0 0 0.45em #00FF19"}} className=' inline-block w-1 h-1 rounded-full bg-green-500 '></span>}
            {e}
            </a> )}
        </div>
        </div>
        <Button />
    </div>
  )
}

export default Navbar