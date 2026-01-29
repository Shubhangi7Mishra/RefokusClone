import React from 'react'

function Footer() {
  return (
    <div className='w-full'>
        <div className='max-w-screen-xl mx-auto py-10 flex gap-32'>
            <div className='basis-1/2'>
                <h1 className='text-[11.5rem] font-semibold leading-none tracking-tight mb-14'>refokus.</h1>
                {["privacy policy" , " cookie policy" , " impressum" , " terms"].map((items,i)=> <a key={i} className=' mt-2 m-3 text-zinc-600 capitalize'>{items}</a>)}
            </div>
            <div className='basis-1/2  flex gap-4'>
                <div className='basis-1/3'>
                    <h4 className='mb-10 text-zinc-500 capitalize '>socials</h4>
                    {["instagram","twitter (x?)","linkedIn"].map((items,i)=> <a key={i} className='block mt-2 text-zinc-600 capitalize' href='#'>{items}</a>)}
                </div>
                <div className='basis-1/3'>
                    <h4 className='mb-10 text-zinc-500 capitalize '>sitemap</h4>
                    {["home","work","careers","contact"].map((items,i)=> <a key={i} className='block mt-2 text-zinc-600 capitalize' href='#'>{items}</a>)}
                </div>
                 <div className='basis-1/2 text-right flex flex-col items-end'>
                    <p>Refokus is a pioneering digital agency driven by design and empowered by technology.</p>
                    <img src="https://cdn.prod.website-files.com/664dc8b6bc52b504509197e4/66bd4a1138d6a32addf4b6b2_premium_partner_badge_enterprise_blue.webp" className='mt-10' alt="" />
                </div>

            </div>
        </div>

    </div>
  )
}

export default Footer