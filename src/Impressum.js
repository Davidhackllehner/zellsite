import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import './ImpressDesign.css'
import { useNavigate } from 'react-router-dom';

const Impressum = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState('A');
  const sitename = "Impressum";


  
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
    <div style={{ backgroundColor: '#fff' }}>
      {/* Navigation */}
      <div className='horizontal-bar'>
        <img className='logo' src='/Linktofront.png' width={70} onClick={() => navigateTo("/")} alt="Logo" />
        <div className="hamburger-menu" onClick={toggleMenu} ref={hamburgerRef}>☰</div>
        <button className='button' onClick={() => navigateTo("/")} style={{ fontWeight: 'bold' }}>Home</button>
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
      

      <div className='impress-horizontal-bar'></div>
      <h1 style={{fontSize: '90%'}}>Impressum</h1>
      {/* Hauptinhalt */}
      <div className='fontdesign'>  
        <table>
          <tbody>
  <tr>
    <td data-label="Website-Inhaber">
      <strong>Website-Inhaber</strong><br />
      Familie Hackl-Lehner<br />
      Thomasreit 9<br />
      4364 St. Thomas am Blasenstein<br />
      Tel.: +43 680 1222737<br />
      E-Mail: zellhofer@epmail.at
    </td>
    <td data-label="Website-Designer">
      <strong>Website-Designer</strong><br />
      HTL-Perg<br />
      Machlandstraße 48<br />
      4320 Perg
    </td>
  </tr>
</tbody>
        </table>
      </div>

      {/* Optionaler Footer */}
    </div>
  );
};

export default Impressum;
