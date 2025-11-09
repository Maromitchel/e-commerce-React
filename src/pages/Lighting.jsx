import React from 'react'
import lighting from '../assets/IMAGES/blog_page/light2.jpg'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Lighting() {
  return (
    <div>
      <Navbar/>
      <section id="about" className="about-section  ">
  <div className="about-container flex flex-col justify-center items-center">
    <h2 className='font-bold'>How Lighting Transforms Your Home</h2>
    <p className="tagline">Lighting up homes, one décor piece at a time </p>
    
    <p>
      Lighting is one of the most powerful tools in home décor. It doesn’t just brighten a 
      room — it changes the way you feel in it. Warm tones instantly create a sense of comfort
       and relaxation, while cool lighting adds energy and freshness.
    </p>
    
    <p>
      The secret is layering: ambient lighting for the overall glow, task lighting for focus, 
      and accent lights to highlight your favorite décor pieces. A carefully chosen lamp can even 
      act as a statement piece, tying the whole room together. With the right lighting, your home 
      can shift from cozy retreat to lively gathering space with just a flick of a switch.
    </p>

  
    <div className="about-image">
      <img  src={lighting} alt="MY DECOR Team and Products" />
    </div>
  </div>
</section>
    <Footer/>
    </div>
  )
}

export default Lighting
