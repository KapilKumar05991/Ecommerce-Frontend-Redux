import React from 'react'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router'
import Products from './pages/Products'
import Product from './pages/Product'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='products' element={<Products/>} />
        <Route path='product/:id' element={<Product/>} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App