import React from 'react'
import workspace from '../assets/IMAGES/blog_page/workspace2.webp'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Workspace() {
  return (
    <div>
      <Navbar/>
      <section id="about" className="about-section flex flex-col items-center ">
    <div className="about-container">
        <h2 className='font-bold'>5 Ways to Create a Cozy Workspace</h2>
        <p className="tagline">Your workspace should inspire productivity and comfort. </p>
        
        <p>
        Your workspace should be more than functional — it should feel inspiring. 
        Start with natural light, which boosts your mood and reduces stress.
        </p>
        
        <p>
        Add a desk lamp with a warm glow for evenings when you need to stay productive.
        </p>
        <p>
        Keep the area clutter-free with shelves or organizers to maintain focus. 
        </p>
        
        <p>
        Bring in a little nature — a small plant or fresh flowers can instantly refresh the atmosphere.
        </p>

        
        <p>
        Finally, personalize your space with touches like framed photos, a favorite candle, or wall art. 
        By blending comfort with productivity, your workspace becomes a place you’ll actually look forward to using every day.
        </p>



        <div className="about-image">
        <img  src={workspace} alt="MY DECOR Team and Products" />
        </div>
    </div>
    </section>
    <Footer/>
    </div>
  )
}

export default Workspace
