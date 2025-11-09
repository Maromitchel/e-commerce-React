import React from 'react'
import vintage from '../assets/IMAGES/blog_page/oher2.jpg'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Vintage() {
  return (
    <div>
      <Navbar/>
   <section id="about" className="about-section flex flex-col items-center">
  <div className="about-container">
    <h2 className='font-bold'>The Art of Mixing Modern and Vintage Décor</h2>
    <p className="tagline">Modern pieces with timeless vintage finds creates a stylish home. </p>
    
    <p>
      Mixing modern and vintage elements is an art that adds depth and personality to your home. 
      Modern décor offers clean lines, simplicity, and functionality, while vintage pieces bring 
      warmth, history, and character. Together, they create a unique balance that feels timeless.
    </p>
    
    <p>
      Imagine a sleek sofa paired with an antique wooden coffee table, or a minimalist desk illuminated by a 
      classic vintage lamp. The trick is harmony — let one style take the lead, and use the other as an accent. 
      When balanced well, the result is a home that feels both stylish and personal, telling your story through 
      every detail.
    </p>

   
    <div className="about-image">
      <img  src={vintage} alt="MY DECOR Team and Products"/>
    </div>
  </div>
</section>
    <Footer/>
    </div>
  )
}

export default Vintage
