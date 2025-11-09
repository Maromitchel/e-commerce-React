import React from 'react'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Contacts from './pages/Contacts'
import Blog from './pages/Blog'
import Lighting from './pages/Lighting'
import Vintage from './pages/Vintage'
import Workspace from './pages/Workspace'
import Cart from './pages/Cart';



import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'


function App() {
  return (
    <>
      
      <Router>
          <ToastContainer
            position="top-right"
            autoClose={1500}
            hideProgressBar={false}
            closeOnClick
            pauseOnHover
            draggable
          />

        <Routes>
          
          <Route index element={<Home/>} />
          <Route path='/products' element={<Products/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/contacts' element={<Contacts/>} />
          <Route path='/blog' element={<Blog/>} />
          <Route path='/lighting_decor' element={<Lighting/>} />
          <Route path='/workspace_decor' element={<Workspace/>} />
          <Route path='/vintage_decor' element={<Vintage/>} />
          <Route path='/cart' element={<Cart/>} /> 

          
          
          
        </Routes>
      </Router>
      
    </>
  )
}

export default App
