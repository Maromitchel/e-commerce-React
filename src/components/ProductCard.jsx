import React from 'react'
import { useCart } from '../context/CartContext'

function ProductCard({ product }) {
  const { addToCart } = useCart()
  return (
    <div>
        <div className="product-card bg-white border-none rounded-[12px] overflow-hidden ">
                <img className='w-[100%] h-[350px] block '  src={product.image} alt=""/>
                <div className="product-info flex flex-col justify-center items-center">
                    <h3 className='font-bold pt-[10px]'>{product.name}</h3>
                    <p className="price py-[20px] text-[#5C4033]">${product.price.toFixed(2)}</p>
                    <button onClick={() => addToCart(product) } className="add-to-cart bg-[#8B4513] text-white border-none decoration-0 py-[10px] px-[20px] rounded-[20px] cursor-pointer mb-[20px] transition-colors duration-300 ease-in-out font-semibold  hover:bg-[#654321] ">Add to cart</button>
                </div>
        </div>
      
    </div>
  )
}

export default ProductCard
