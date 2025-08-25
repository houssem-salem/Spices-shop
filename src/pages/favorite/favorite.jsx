import React from 'react'
import './favorite.css'
import { useCart } from '../../context/CartContext';
const Favorite = () => {
const {spices,toggleFavorite} = useCart();
const favorite = spices.filter(spice => spice.favorite);

  return (
    <div className="favorite">
        {favorite.map(spice =>(
          
          <div className="fav">
            <button onClick={() => toggleFavorite(spice.id)}>
            {spice.favorite ? '❤️' : ''}
          </button>
             <img src={spice.image} alt={spice.name} />
             <p>{spice.name}</p>
          </div>
         
        ))}
        
    </div>
)
}

export default Favorite