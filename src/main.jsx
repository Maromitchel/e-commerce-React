import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CartProvider } from './context/CartContext.js'

import './index.css'
import App from './App.jsx'
import 'remixicon/fonts/remixicon.css';

createRoot(document.getElementById('root')).render(

  <CartProvider>
    <App />
  </CartProvider>
  ,
)
