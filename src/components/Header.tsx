import { useState } from 'react';
import { FiSearch, FiMenu, FiX } from 'react-icons/fi';
import '../styles/Header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="netflix-logo">NETFLIX</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="nav-desktop">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#tvshows">TV Shows</a></li>
            <li><a href="#movies">Movies</a></li>
            <li><a href="#new">New & Popular</a></li>
            <li><a href="#mylist">My List</a></li>
          </ul>
        </nav>

        {/* Right Side Icons */}
        <div className="header-right">
          <button className="search-btn">
            <FiSearch size={20} />
          </button>
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="nav-mobile">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#tvshows">TV Shows</a></li>
            <li><a href="#movies">Movies</a></li>
            <li><a href="#new">New & Popular</a></li>
            <li><a href="#mylist">My List</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
