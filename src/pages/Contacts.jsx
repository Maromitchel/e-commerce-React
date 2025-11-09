import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Contacts() {
  return (
    <div>
      <Navbar />

      <header>
        <h1>Contact My Decor</h1>
        <p>We’d love to hear from you. Reach out with questions, feedback, or collaborations.</p>
      </header>

      <section
        id="contact-container"
        className='grid grid-cols-1 md:grid-cols-2 gap-[40px] py-[60px] px-[20px] md:px-[60px] lg:px-[100px]'
      >

        <div className='contact-form bg-white p-[30px] rounded-[10px]'>
          <h2 className='text-[28px] mb-[20px] text-[#4e342e]'>Send Us a Message</h2>
          <form>
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" placeholder="Enter your name" required />

            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="Enter your email" required />

            <label htmlFor="message">Message</label>
            <textarea id="message" placeholder="Type your message here..." required></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

        <div className="contact-info bg-white p-[30px] rounded-[10px]">
          <h2>Get In Touch</h2>

          <div className="info-item">
            <strong>Address:</strong>
            419 Wall Street, Abuja, Nigeria
          </div>

          <div className="info-item">
            <strong>Phone:</strong>
            +234 (901) 803-447
          </div>

          <div className="info-item">
            <strong>Email:</strong>
            support@mydecor.com
          </div>

          <div className="map"></div>
        </div>

      </section>

      <Footer />
    </div>
  )
}

export default Contacts
