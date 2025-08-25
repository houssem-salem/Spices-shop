import  { useState } from 'react'
import { Link } from 'react-router-dom'
import './header.css'
import Login from '../login/Login'
const Header = ({ onSearch }) => {
    const [showLogin, setShowLogin] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = () => {
        onSearch(searchQuery);
        setSearchQuery('');
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

  return (
    <header className="header">
      <div className="logo">
        <Link to={'/'}>
          <img src="./img/spices-logo.png" alt="Spices Shop Logo" />
        </Link>
      </div>
      
      <div className="search">
        <input 
          type="text" 
          placeholder="Search for your favorite spices..." 
          aria-label="Search spices"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button type="button" onClick={handleSearch} aria-label="Search">Search</button>
      </div>
      
      <div className="header-right">
        <Link to={'/favorite'}>
        <button type="button" aria-label="View favorites">
          <img src="./img/favorite-icon.jpg" alt="Favorites" />
        </button>
        </Link>
        <Link to={'/cart'}>
        <button type="button" aria-label="View cart">
          <img src="./img/basket_icon.png" alt="Shopping cart" />
        </button></Link>
        {showLogin && <Login setshowLogin={setShowLogin}/>}
        <button type="button" className="login-btn" onClick={() => setShowLogin(!showLogin)}>Login</button>
      </div>
    </header>
  )
}

export default Header
