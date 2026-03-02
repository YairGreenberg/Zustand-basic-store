import React from 'react'
import '../style/Cards.css'
import { useDataStore } from '../store/store';

function Cards({item}) {
    const {cart,addToCart,removeFromCart} = useDataStore((state) => state);
    const isInCart = cart.some(cartItem => cartItem.id === item.id);
  return (
    <div className={isInCart ? 'Cards-in-cart' :  'Cards'}>
        <img src={item.image} alt={item.image} />
        <span>{item.category}</span>
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <p>price: ${item.price}</p>
        <button
        onClick={()=> isInCart ? removeFromCart(item.id)  : addToCart(item)}>{isInCart ? "Remove from Cart" : "Add to Cart"}</button>
        
      
    </div>
  )
}

export default Cards
