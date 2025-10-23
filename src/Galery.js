import React from 'react';
import { useState,useNavigate, useEffect, useRef } from 'react';
import Footer from './Footer';
import imageData from './Produkte_Bilder/image.json'; 


const Galery = () => {
  const navigateTo = (path) => {
    window.location.href = path;
  };

  
  const groups = Object.keys(imageData).map(groupName => ({
    groupName,
    preview: imageData[groupName].media.find(file =>
      file.endsWith('.jpg') || file.endsWith('.JPG')
    )
  }));
  

  const firstRow = groups.slice(0, 3); // 2 Bilder oben
  const secondRow = groups.slice(3, 6);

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
      <div className='galery-everything'>
        <div className='horizontal-bar'>
          <img className='logo' src='/Linktofront.png' width={70} alt="Startseite" onClick={() => navigateTo("/")} />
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
          style={{
            top: `${menuPosition.top}px`,
          }}
        >
          <div onClick={() => handleMenuClick("/")}>Home</div>
          <div onClick={() => handleMenuClick("/AboutUs")}>Über uns</div>
          <div onClick={() => handleMenuClick("/Produkte")}>Produkte</div>
          <div onClick={() => handleMenuClick("/Energie")}>Energie</div>
          <div onClick={() => handleMenuClick("/Galery")}>Galerie</div>
        </div>
      )}

        <h2>Übersicht</h2>
            <div className="gallery-wrapper">
        <div className="gallery-row">
          {firstRow.map(({ groupName, preview }) => (
            <div
            key={groupName}
            className="gallery-item"
            onClick={() => navigateTo(`/Galery/${groupName}`)}
            style={{ cursor: 'pointer' }}
          >
            <img src={`/Galerie/${preview}`} alt={groupName} />
            <p>{groupName}</p>
          </div>
          ))}
        </div>
        <div className="gallery-row">
          {secondRow.map(({ groupName, preview }) => (
            <div
            key={groupName}
            className="gallery-item"
            onClick={() => navigateTo(`/Galery/${groupName}`)}
            style={{ cursor: 'pointer' }}
          >
            <img src={`/Galerie/${preview}`} alt={groupName} />
            <p>{groupName}</p>
          </div>
          ))}
        </div>
      </div>
        <Footer />
      </div>
    </div>
  );
};

export default Galery;
