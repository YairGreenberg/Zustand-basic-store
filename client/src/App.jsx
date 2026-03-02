import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import LodeData from './pages/LodeData'
import Navbar from './components/Navbar'
import Cart from './pages/Cart';


function App() {
  return (
    <>     
    <BrowserRouter>
    <Navbar></Navbar>



    <Routes>
      <Route path='/' element={<LodeData></LodeData>}></Route>
      <Route path='/cart' element={<Cart></Cart>}></Route>



    </Routes>
    </BrowserRouter>

      

    </>
  )
}

export default App
