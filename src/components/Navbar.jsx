import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-blue-950 text-white flex justify-around p-3'>
      <div className="logo mx-7 text-xl font-bold">DoTodo</div>
      <ul className='flex gap-5 mx-9'>
        <li className='cursor-pointer hover:font-bold transform duration-300 hover:text-xl'>Home</li>
        <li className='cursor-pointer hover:font-bold transform duration-300 hover:text-xl'>About</li>
      </ul>
    </nav>
  )
}

export default Navbar