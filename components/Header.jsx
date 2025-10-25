import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import style from './style/Header.module.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={style.container}>
      <h1 className={style.heading}>Jai Kumar</h1>

      {/* Hamburger Menu Button */}
      <div className={style.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
        <span className={menuOpen ? style.barOpen : ''}></span>
        <span className={menuOpen ? style.barOpen : ''}></span>
        <span className={menuOpen ? style.barOpen : ''}></span>
      </div>

      {/* Navigation Menu */}
      <ul className={`${style.ul} ${menuOpen ? style.showMenu : ''}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
        <li><Link to="/project" onClick={() => setMenuOpen(false)}>Project</Link></li>
        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        <li><Link to="/projecturl" onClick={() => setMenuOpen(false)}>Project url</Link></li>
      </ul>
    </nav>
  );
};

export default Header;
