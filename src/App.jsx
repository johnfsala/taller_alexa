import React from 'react'
import { BrowserRouter, Roustes, Route } from 'react-router-dom'
import ReactDOM from "react-dom/client";

import Home from './Home';
import Products from './Products';
import ProductDetail from './ProductDetail';
import Cart from './Cart';
import Login from './Login';
import Register from './Register';
import NotFound from './NotFound(404)';
import Navbar from './Navbar';


function App() {
  

  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail cart={cart} setCart={setCart} />}/>
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />}/>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
