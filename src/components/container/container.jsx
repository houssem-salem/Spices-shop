import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './container.css';

const Container = ({ searchQuery, onClearSearch }) => {
  const [showAllClassic, setShowAllClassic] = useState(false);
  const [showAllBlend, setShowAllBlend] = useState(false);
  const { spices, addToCart, getTotalItems, toggleFavorite } = useCart();
  
  // Filter spices based on search query
  const filteredSpices = searchQuery
    ? spices.filter(spice => 
        spice.name.toLowerCase().includes(searchQuery) ||
        spice.category.toLowerCase().includes(searchQuery)
      )
    : spices;
  
  const classic = filteredSpices.filter(spice => spice.category.includes('classic'));
  const blend = filteredSpices.filter(spice => spice.category.includes('blend'));
  
  const INITIAL_DISPLAY_COUNT = 4;

  const displayedClassic = showAllClassic ? classic : classic.slice(0, INITIAL_DISPLAY_COUNT);
  const displayedBlend = showAllBlend ? blend : blend.slice(0, INITIAL_DISPLAY_COUNT);

  const handleAddToCart = (spice) => {
    addToCart(spice);
  };

  // Reset show all states when search changes
  useEffect(() => {
    setShowAllClassic(false);
    setShowAllBlend(false);
  }, [searchQuery]);

  return (
    <div className="container">
      <div className="cart-link-container">
        <Link to="/cart" className="cart-link">
          🛒 Cart ({getTotalItems()} items)
        </Link>
      </div>

      {searchQuery && (
        <div className="search-results-header">
          <h2>Search Results for "{searchQuery}"</h2>
          <button className="clear-search-btn" onClick={onClearSearch}>
            Clear Search
          </button>
        </div>
      )}

      {!searchQuery ? (
        <>
          <div id='menu' className="classic-section">
            <h2>Classic Spices</h2>
            <div className="spices-grid">
              {displayedClassic.map(spice => (
                <div key={spice.id} className="spice-item">
                  <img src={spice.image} alt={spice.name} />
                  <h3>{spice.name}</h3>
                  <p className="price">${spice.price}</p>
                  <button 
                    className="favorite-btn" 
                    onClick={() => toggleFavorite(spice.id)}
                  >
                    {spice.favorite ? '🖤' : '🤍'}
                  </button>
                  <button 
                    className="add-to-cart-btn" 
                    onClick={() => handleAddToCart(spice)}
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
            {classic.length > INITIAL_DISPLAY_COUNT && (
              <div className="see-more-container">
                <button 
                  className="see-more-btn" 
                  onClick={() => setShowAllClassic(!showAllClassic)}
                >
                  {showAllClassic ? 'See Less' : 'See More'}
                </button>
              </div>
            )}
          </div>

          <div className="blend-section">
            <h2>Our Blends</h2>
            <div className="spices-grid">
              {displayedBlend.map(spice => (
                <div key={spice.id} className="spice-item">
                  <img src={spice.image} alt={spice.name} />
                  <h3>{spice.name}</h3>
                  <p className="price">${spice.price}</p>
                  <button 
                    className="favorite-btn" 
                    onClick={() => toggleFavorite(spice.id)}
                  >
                    {spice.favorite ? '🖤' : '🤍'}
                  </button>
                  <button 
                    className="add-to-cart-btn" 
                    onClick={() => handleAddToCart(spice)}
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
            {blend.length > INITIAL_DISPLAY_COUNT && (
              <div className="see-more-container">
                <button 
                  className="see-more-btn" 
                  onClick={() => setShowAllBlend(!showAllBlend)}
                >
                  {showAllBlend ? 'See Less' : 'See More'}
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="search-results-section">
          <div className="spices-grid">
            {filteredSpices.length > 0 ? (
              filteredSpices.map(spice => (
                <div key={spice.id} className="spice-item">
                  <img src={spice.image} alt={spice.name} />
                  <h3>{spice.name}</h3>
                  <p className="price">${spice.price}</p>
                  <button 
                    className="favorite-btn" 
                    onClick={() => toggleFavorite(spice.id)}
                  >
                    {spice.favorite ? '🖤' : '🤍'}
                  </button>
                  <button 
                    className="add-to-cart-btn" 
                    onClick={() => handleAddToCart(spice)}
                  >
                    Add to Cart
                  </button>
                </div>
              ))
            ) : (
              <div className="no-results">
                <p>No spices found matching "{searchQuery}"</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Container;
