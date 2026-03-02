import React from 'react'
import { useDataStore } from '../store/store';

function Cart() {
  const count = useDataStore((state) => state.count);
  const cart = useDataStore((state) => state.cart);
  return (
    <div>
      <h2>Cart Items: {count}</h2>
      {cart.map(item => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>Price: ${item.price}</p>
        </div>
      ))}
    </div>
  )
}

export default Cart
