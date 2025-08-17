import { Menu, X } from 'lucide-react'
import React, { useState } from 'react'
import { Link, NavLink } from 'react-router'

const Navbar = () => {
  const [isOpen,setIsOpen] = useState(false)
  return (
    <nav className='dark:bg-zinc-800 dark:text-gray-200'>
        <div className='flex justify-between items-center px-8 py-3 '>
            <Link to='/'>
              {/* Logo */}
              <span className='text-2xl font-extrabold'>ShopOn</span>
            </Link>

            {/* Desktop menu */}
            <ul className='font-medium space-x-6 md:flex hidden'>
                <li className='hover:bg-zinc-500 p-2 rounded-md'><NavLink to={'/'} className={({isActive})=>(isActive ?'border-b-2':null)}>Home</NavLink></li>
                <li className='hover:bg-zinc-500 p-2 rounded-md'><NavLink to={'/products'} className={({isActive})=>(isActive ?'border-b-2':null)}>Products</NavLink></li>
                <li className='hover:bg-zinc-500 p-2 rounded-md'><NavLink to={'/cart'} className={({isActive})=>(isActive ?'border-b-2':null)}>Cart</NavLink></li>
                <li className='hover:bg-zinc-500 p-2 rounded-md'><NavLink to={'/dashboard'} className={({isActive})=>(isActive ?'border-b-2':null)}>Dashboard</NavLink></li>
            </ul>

            {/* Mobile Menu Button */}
            <button onClick={()=>setIsOpen(!isOpen)} className='md:hidden text-2xl px-2 py-1 bg-zinc-500 border-2 rounded-md'><span >{isOpen?<X size={24}/>:<Menu size={24}/>}</span></button>
        </div>
        {/* Mobile Menu */}
        {isOpen &&
          <div className='md:hidden dark:bg-zinc-800 dark:text-gray-200 p-4'>
          <ul className='space-y-4'>
                  <li className='text-center font-medium'><Link className='block' onClick={()=>setIsOpen(false)}  to={'/'} >Home</Link></li>
                  <li className='text-center font-medium'><Link className='block' onClick={()=>setIsOpen(false)}  to={'/products'}>Products</Link></li>
                  <li className='text-center font-medium'><Link className='block' onClick={()=>setIsOpen(false)}  to={'/cart'}>Cart</Link></li>
                  <li className='text-center font-medium'><Link className='block' onClick={()=>setIsOpen(false)}  to={'/dashboard'}>Dashboard</Link></li>
              </ul>
          </div>
        }
    </nav>
  )
}

export default Navbar