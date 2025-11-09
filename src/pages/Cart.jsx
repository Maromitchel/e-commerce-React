import React from 'react'
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';


function Cart() {
      const { cart, increaseQuantity, decreaseQuantity, clearCart, checkout, total } = useCart();
      
  return (
    <div>
      <Navbar />
       <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Your Cart</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item) => (
        <div key={item.id} className="flex justify-between items-center border-b py-3">
          <span>{item.name} - ${item.price}</span>

          <div className="flex items-center gap-2">
            <button onClick={() => decreaseQuantity(item.id)} className="px-2 bg-gray-300">-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQuantity(item.id)} className="px-2 bg-gray-300">+</button>
          </div>

          <span>${item.price * item.quantity}</span>
        </div>
      ))}

      <div className="text-right text-xl font-semibold mt-4">Your Overall Total: ${total}</div>

      <div className="flex gap-4 mt-6">
        <button onClick={clearCart} className="bg-red-600 text-white px-4 py-2">Clear Cart</button>
        <button onClick={checkout} className="bg-green-600 text-white px-4 py-2">Proceed to Checkout</button>
      </div>
      </div>
       <Footer/>
    </div>
  )
}

export default Cart
