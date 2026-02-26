import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-blue-600 text-white text-l p-3'>
        <div className="logo font-bold text-xl">
        Taskly
        </div>
        <ul className='flex space-x-3 cursor-pointer '>
            <li className='hover:font-bold'>Home</li>
            <li className='hover:font-bold'>My tasks</li>
            <li className='hover:font-bold'>About us</li>
        </ul>
    </nav>
  )
}

export default Navbar
