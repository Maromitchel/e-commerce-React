import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div>
         <footer>
        <div className="footer-container">
           
            <div className="footer-about">
            <h3>My Decor</h3>
            <p>Bringing timeless design and modern elegance into your home.  
                Explore our collection of décor, lighting, and furniture.</p>
            </div>

            
            <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
                <li><Link to='/' >Home</Link></li>
                <li><Link to='/products' >Products</Link></li>
                <li><Link to='/blog' >Blogs</Link></li>
                <li><Link to='/about' >About Us</Link></li>
                <li><Link to='/contacts' >Contact</Link></li>
            </ul>
            </div>

           
            <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <form id="footer-newsletter-form">
                <input className='bg-white text-black' type="email" id="footer-newsletter-email" placeholder="Enter your email" required />
                <button type="submit">Subscribe</button>
            </form>
            </div>
        </div>

        <div className="footer-bottom">
            <p>© 2025 My Decor. All Rights Reserved.</p>
        </div>
    </footer>
    
      
    </div>
  )
}

export default Footer
