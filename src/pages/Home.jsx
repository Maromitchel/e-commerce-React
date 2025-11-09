import React from 'react'
import Navbar from '../components/Navbar'
import { Link } from "react-router-dom"
import dul from  '../assets/IMAGES/index_page/image.png'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'


function Home() {
    const homelamps = products.filter(p=> p.category === "Home-lamps")
    const homelatest = products.filter(p=> p.category === "Home-latest")



  return (
    <div>
      <Navbar />
      <section className="bg-[url('/src/assets/IMAGES/index_page/image.png')] bg-center bg-cover bg-no-repeat h-[85vh] w-[100%] relative flex flex-col">
        <div className='bg-[#d2b48c40] absolute h-[85vh] w-[55%]' ></div> 
       
        <div className='mt-[15%] ml-[2%] w-[50%] relative z-2'>
            <h1 className='major-head text-white font-bold text-[48px] mb-[20px]'>DISCOVER UNIQUE LAMPS EVERYDAY</h1>
            <Link to='/products' className="text-[#5c4033] mt-[40px] bg-white p-[15px] w-[180px] border-none rounded-[30px]
             hover:text-white hover:bg-[#5c4033] transform transition-transform  ease-in-out hover:scale-110 ">
              <i class="ri-shopping-bag-2-fill"></i>  View all collections
            </Link>
        </div>
    </section>
    <section class="section-container">
        <div class="section-head flex flex-row justify-between p-[20px] ">
            <h2 className='font-bold'>FEATURED LAMPS</h2>
            <Link to='/products' className='text-[#5c4033]  bg-white p-[10px]  border-none rounded-[30px]
             hover:text-white hover:bg-[#5c4033] transform transition-transform  ease-in-out hover:scale-105'><i class="ri-shopping-bag-2-fill"></i> View More Products </Link>
        </div>
    </section>
        <div className='p-[30px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]'>
            {homelamps.map((product)=>(
                <ProductCard key={product.id} product={product}/>
            ))}

        </div>
        


     <section className="section-info">
        <div className="si-card">
            <p className="si-content">01</p>
            <h2 className="si-heading">Deliver with Quality</h2>
            <p className="si-content">Every product is crafted with care and attention to detail, ensuring the best for your customers.</p>
        </div>
        <div className="si-card">
            <p className="si-content">02</p>
            <h2 className="si-heading">Designed to Impress</h2>
            <p className="si-content">A sleek, modern store that enhances your brand and creates a memorable shopping experience.</p>
        </div>
        <div className="si-card">
            <p className="si-content">03</p>
            <h2 className="si-heading">Curated for You</h2>
            <p className="si-content">Handpicked selections that reflect the latest trends and timeless essentials.</p>
        </div>

    </section>

    <section className="major bg-[url('/src/assets/IMAGES/index_page/image13.png')] bg-center bg-cover bg-no-repeat h-[85vh] w-[100%] relative flex flex-col">
        <div className="overlay"></div>
        <div className="major-content">
            <h1>DECOR FOR HOMES</h1>
            <p>Transform your living space with our stylish furniture and decor</p>
            <Link to='/products' className='text-[#5c4033]  bg-white p-[10px]  border border-none rounded-[30px]
             hover:text-white hover:bg-[#5c4033] transform transition-transform  ease-in-out hover:scale-105'><i class="ri-shopping-bag-2-fill"></i> View all Collections</Link>
        </div>
    </section>

    <section className="section-container">
        <div className="section-head flex flex-row justify-between p-[20px] ">
            <h2 className='font-bold'>LATEST PRODUCTS</h2>
            <Link to='/products' className='text-[#5c4033]  bg-white p-[10px]  border-none rounded-[30px]
             hover:text-white hover:bg-[#5c4033] transform transition-transform  ease-in-out hover:scale-105'><i class="ri-shopping-bag-2-fill"></i>  Shop Now</Link>
        </div>
        
           
    </section>
     <div className='p-[30px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]'>
            {homelatest.map((product)=>(
                <ProductCard key={product.id} product={product}/>
            ))}

        </div>

    <section className="section-info">
        <div className="si-card">
            <p className="si-content text-[40px]"><i class="ri-map-pin-line"></i></p>
            <h2 className="si-heading">Order Tracking</h2>
            <p className="si-content">Track real time your order</p>
        </div>
        <div class="si-card">
            <p className="si-content text-[40px]"><i class="ri-box-3-fill"></i></p>
            <h2 className="si-heading">Free Dropshipping  </h2>
            <p className="si-content">You will love at great low price</p>
        </div>
        <div className="si-card">
            <p className="si-content text-[40px]"><i class="ri-bank-card-line"></i></p>
            <h2 className="si-heading">Flexible Payment</h2>
            <p className="si-content">Pay with Multiple Credit Cards</p>
        </div>
        <div className="si-card">
            <p className="si-content text-[40px]"><i class="ri-truck-line"></i></p>
            <h2 className="si-heading">Fast-track  Delivery</h2>
            <p className="si-content">Experience the joy of fast Shipping</p>
        </div>
        <div className="si-card">
            <p className="si-content text-[40px]"><i class="ri-24-hours-line"></i></p>
            <h2 className="si-heading">Premium Support</h2>
            <p className="si-content">Outstanding premium Support</p>
        </div>


    </section>
        <Footer/>
    </div>
    
  )
}

export default Home
