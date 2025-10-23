import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Footer from './Footer';

const Energie = () => {
  const navigateTo = (path) => {
    window.location.href = path;
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const hamburgerRef = useRef(null);
  const menuRef = useRef(null);

  const toggleMenu = () => {
    if (!menuOpen && hamburgerRef.current) {
      const rect = hamburgerRef.current.getBoundingClientRect();
      setMenuPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
      });
    }
    setMenuOpen((prev) => !prev);
  };

  const handleClickOutside = (event) => {
    if (
      menuRef.current &&
      !menuRef.current.contains(event.target) &&
      !hamburgerRef.current.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  const handleMenuClick = (path) => {
    setMenuOpen(false);
    navigateTo(path);
  };

  return (
    <div>
      {/* Navigation */}
      <div className='horizontal-bar'>
        <img className='logo' src='/Linktofront.png' width={70} onClick={() => navigateTo("/")} alt="Startseite" />
        <div className="hamburger-menu" onClick={toggleMenu} ref={hamburgerRef}>☰</div>
        <button className="button bold" onClick={() => navigateTo("/")}>Home</button>
        <button className='button' onClick={() => navigateTo("/AboutUs")}>Über uns</button>
        <button className='button' onClick={() => navigateTo("/Produkte")}>Produkte</button>
        <button className="button" onClick={() => navigateTo("/Energie")}>Energie</button>
        <button className="button" onClick={() => navigateTo("/Galery")}>Galerie</button>
      </div>

      {menuOpen && (
        <div
          className="mobile-menu"
          ref={menuRef}
          style={{ top: `${menuPosition.top}px` }}
        >
          <div onClick={() => handleMenuClick("/")}>Home</div>
          <div onClick={() => handleMenuClick("/AboutUs")}>Über uns</div>
          <div onClick={() => handleMenuClick("/Produkte")}>Produkte</div>
          <div onClick={() => handleMenuClick("/Energie")}>Energie</div>
          <div onClick={() => handleMenuClick("/Galery")}>Galerie</div>
        </div>
      )}

      {/* Energie-Inhalte */}
      <div className="energie-container">
        <h1 className="energie-title">Unsere Energieprojekte</h1>

        <div className="energie-section">
          <h2 className="energie-heading">Photovoltaik-Anlagen</h2>
          <p className="energie-text">
            Bereits im Jahr <strong>2020</strong> wurde unsere erste Photovoltaik-Anlage mit einer Leistung von 100 kWp auf der südlichen Dachseite des Hühnerstalls installiert.
          </p>
          <p className="energie-text">
            Im Jahr <strong>2022</strong> folgte eine Erweiterung: Weitere 100 kWp wurden auf den restlichen geeigneten Dachflächen installiert.
          </p>
          <img className="energie-image" src="/Photovoltaik.JPG" alt="Photovoltaik-Anlage" />
        </div>

        <div className="energie-section">
          <h2 className="energie-heading">Nachhaltige Heubelüftung</h2>
          <p className="energie-text">
            Im Jahr <strong>2024</strong> wurde im ehemaligen Rinderstall eine moderne Rundballenbelüftung errichtet. Diese dient zur optimalen Trocknung von <strong>Pferdeheu</strong>.
          </p>
          <p className="energie-text">
            Die Belüftung wird durch Warmwasser betrieben, welches aus einer umweltfreundlichen <strong>Hackschnitzelheizung</strong> gewonnen wird.
          </p>
          <img className="energie-image" src="/Rundballenbelüftung.jpg" alt="Rundballenbelüftung" />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Energie;
