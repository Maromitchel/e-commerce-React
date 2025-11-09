import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { cart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className='flex justify-between items-center p-[30px] bg-[#D2B48C]/25 relative z-50'>
      <div>
        <h2 className='nav-head text-[24px] font-bold'>MY DECOR</h2>
      </div>

      <div className='md:hidden cursor-pointer text-[28px]' onClick={() => setMenuOpen(!menuOpen)}>
        <i className="ri-menu-line"></i>
      </div>

      <div className={`md:mr-[100px] md:block ${menuOpen ? 'block' : 'hidden'} absolute md:static top-[80px] left-0 w-full md:w-auto bg-[#D2B48C]/97 md:bg-transparent p-6 md:p-0 shadow-md md:shadow-none transition-all`}>
        <div className='flex flex-col md:flex-row gap-[30px] text-white md:text-gray-500 text-[18px]'>
          <Link to='/' className="hover:text-[#5C4033] transition-colors duration-200">Home</Link>   
          <Link to='/products' className="hover:text-[#5C4033] transition-colors duration-200">Products</Link> 
          <Link to='/about' className="hover:text-[#5C4033] transition-colors duration-200">About Us</Link>
          <Link to='/contacts' className="hover:text-[#5C4033] transition-colors duration-200">Contacts</Link>  
          <Link to='/blog' className="hover:text-[#5C4033] transition-colors duration-200">Blog</Link>    
        </div>
      </div>

      <div className="cart-icon text-[22px]">
        <Link to='/cart'>
          <i className="ri-shopping-cart-2-fill">{cart.length}</i>
        </Link>
      </div>
    </div>
  )
}

export default Navbar
