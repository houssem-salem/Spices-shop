import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Container from "./components/container/container";
import Explore from "./components/exploremenu/explore";
import Header from "./components/header/header";
import Cart from "./pages/cart/Cart";
import Favorite from "./pages/favorite/favorite";


function App() {
  const [searchResults, setSearchResults] = useState(null);

  const handleSearch = (query) => {
    if (query.trim() === '') {
      setSearchResults(null);
      return;
    }
    
    // This will be handled by the Container component using the CartContext
    setSearchResults(query.toLowerCase());
  };

  const clearSearch = () => {
    setSearchResults(null);
  };

  return (
    <div className="app">
      <Header onSearch={handleSearch} />
      <Routes>
        <Route path="/" element={
          <>
            <Explore />
            <Container searchQuery={searchResults} onClearSearch={clearSearch} />
          </>
        } />
        <Route path="/favorite" element={<Favorite />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;
