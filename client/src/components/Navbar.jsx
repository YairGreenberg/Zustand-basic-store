import React from 'react'
import '../style/Navbar.css'
import { useDataStore } from '../store/store';
import { Navigate } from 'react-router-dom';

function handleShopClick() {
  Navigate('/cart');
}
function Navbar() {

  const {count} = useDataStore((state) => state);
  return (
    <div className='Navbar'>
        <div>
            <p>ZUSTAND DEMO</p>
            <h1>Starter Store</h1>
        </div>
        <div className='buttons'>
          
            <button className='button-shop' >Shop</button>
            <button className='button-cart'>Cart <samp className='count' onClick={handleShopClick}>{count}</samp></button>
        </div>
      
    </div>
  )
}

export default Navbar
