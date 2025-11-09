import React from 'react'
import blog1 from '../assets/IMAGES/about_page/abt_3.jpg'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'


function Blog() {
  return (
    <div>
        <Navbar />
     <section className="product-major bg-[url('/src/assets/IMAGES/about_page/abt_3.jpg')]"  >
        
        <div className="overlay bg-[#228B2280] ">
            <h1 className="section-title font-bold">BLOGS</h1>
            <p class="section-tagline">Get the latest tips, trends, and inspiration for decorating your space.</p>
        </div>
    </section>


    <div className="blog-container">
        <div className="blog-image bg-[url('/src/assets/IMAGES/blog_page/light1.jpg')] ">
            
        </div>
        <div className ="blog-list">
            <div className ="blog-content">
                <h2 className='font-bold text-[24px]'>How Lighting Transforms Your Home</h2>
                <p>Lighting is more than functionality — it creates moods. Learn how to use lamps, pendants, and warm tones to change the vibe of any room.</p>
                <Link to= '/lighting_decor' >Read More →</Link>
            </div>
        </div>
     </div>


    <div  className="blog-container flex-row-reverse" >
        <div  className ="blog-image bg-[url('/src/assets/IMAGES/blog_page/wkpce1.jpeg')]">
            
        </div>
        <div className="blog-list">
            <div className="blog-content mr-[30px]" >
                <h2 className='font-bold text-[24px]'>5 Ways to Create a Cozy Workspace</h2>
                <p>Your workspace should inspire productivity and comfort. Here are 5 affordable ways to upgrade your desk with style.</p>
                 <Link to="/workspace_decor">Read More →</Link>
            </div>
        </div>
     </div>

    <div className="blog-container">
        <div className="blog-image bg-[url('/src/assets/IMAGES/blog_page/oher1.webp')]">
            
        </div>
        <div className="blog-list">
            <div className="blog-content">
                <h2 className='font-bold text-[24px]'>The Art of Mixing Modern and Vintage Décor</h2>
                <p>Discover how to balance sleek modern pieces with timeless vintage finds to create a stylish and personal home.</p>
                <Link to="/vintage_decor" >Read More →</Link>
            </div>
        </div>
     </div>
     <Footer/>
    </div>
  )
}

export default Blog
