import React from 'react'
import Navbar from '../components/Navbar'
import about_img from '../assets/IMAGES/about_page/about_2.jpg'
import Footer from '../components/Footer'

function About() {
  return (
    <div>
      <Navbar />
      <section id="about-section" className='py-[64px] px-[32px] bg-[#f9f6f1] text-center flex flex-col items-center text-[#3e2f1c]  '>
  <div className='about-section'>
    <h2 className='text-[40px] mb-[8px] font-bold text-[#2c1d0e] tracking-wide'>MY DECOR</h2>
    <p className= 'block text-[19px] italic text-[#5a4633] mb-[32px]' >Lighting up homes, one décor piece at a time </p>
    
    <p>
      At <strong>MY DECOR</strong>, we believe that every home deserves a touch of beauty, warmth, 
      and personality. Our carefully curated collection of lamps and home décor pieces 
      is designed to bring style and comfort into your everyday living.
    </p>
    <p>
      We are passionate about blending <em>modern design</em> with <em>timeless elegance</em>. 
      Each product is crafted with attention to detail and quality, ensuring 
      that your space doesn’t just look good — it feels like home.
    </p>
    <p>
      Whether you’re refreshing a single room or creating a brand-new look, 
      <strong>MY DECOR</strong> is here to inspire, guide, and light your way.
    </p>


    <div id='about-image' className='mt-[32px]'>
     <img src={about_img} alt="" />
    </div>
  </div>
</section>
<Footer/>
    </div>
  )
}

export default About
