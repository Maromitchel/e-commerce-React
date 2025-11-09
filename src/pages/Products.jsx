import React from 'react'
import Navbar from '../components/Navbar'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'


function Products() {
    const lamps= products.filter(p => p.category === 'Lamps');
    const tables= products.filter(p => p.category === 'Tables');
    const sofas = products.filter(p => p.category === 'Sofas');
    const beds= products.filter(p => p.category === 'Beds');
    

  return (
    <div>
      <Navbar />
      <section className="product-major bg-[url('/src/assets/IMAGES/products_page/lamps/lamp_cover.webp')]" >
        
        <div className="overlay bg-[rgba(210,180,140,0.25)]">
            <h1 className="section-title"> LAMPS </h1>
            <p className="section-tagline">lluminate Your Space with Timeless Elegance.</p>
        </div>
    </section>
        <div className='p-[30px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px]'>
            {lamps.map((product) => (
                <ProductCard key={product.id} product={product}/>
            ))}

        </div>

    <section className="product-major bg-[url('/src/assets/IMAGES/products_page/tables/table_cover.jpg')]">
        
        <div className="overlay bg-[rgba(33,33,33,0.6)]">
            <h1 className="section-title"> TABLES</h1>
            <p className="section-tagline">Where Function Meets Artful Design.</p>
        </div>
    </section>
         <div className='p-[30px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px]'>
            {tables.map((product) => (
                <ProductCard key={product.id} product={product}/>
            ))}

        </div>

    <section className="product-major bg-[url('/src/assets/IMAGES/products_page/sofas/sofa_cover.jpg')]" >
        
        <div className="overlay bg-[rgba(10,25,47,0.7)]">
            <h1 className="section-title"> SOFAS</h1>
            <p className="section-tagline">Unwind in Style, Relax in Luxury.</p>
        </div>
    </section>
            <div className='p-[30px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px]'>
            {sofas.map((product) => (
                <ProductCard key={product.id} product={product}/>
            ))}

        </div>

    <section className="product-major bg-[url('/src/assets/IMAGES/products_page/beds/bed_cover.jpg')]" >
        
        <div className="overlay bg-[rgba(90,0,30,0.6)]">
            <h1 className="section-title"> BEDS</h1>
            <p className="section-tagline">Dream Better. Rest Deeper.</p>
        </div>
    </section>
        <div className='p-[30px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px]'>
            {beds.map((product) => (
                <ProductCard key={product.id} product={product}/>
            ))}

        </div>

            <Footer/>
    </div>
  )
}

export default Products
