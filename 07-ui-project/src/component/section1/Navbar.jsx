import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-6 px-16'>
        <h4 className='bg-black text-white uppercase px-6 py-2 rounded-full text-xs'>target audience</h4>
        <button className='bg-gray-500 px-6 py-2 rounded-full uppercase text-sm tracking-widest'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar
