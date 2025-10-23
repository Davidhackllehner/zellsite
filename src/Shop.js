import React, { useState, useEffect } from 'react';
import './App.css'; // CSS-Datei importieren
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';

const Shop = () => {

  

  const navigateTo = (path) => {
    window.location.href = path;
  };
  const sitename = "Shop";

  useEffect(() => {
    const instagram = document.getElementById("instagram");
    if (instagram){
      instagram.addEventListener("click", () => {
        window.open("https://www.instagram.com/dein_profilname", "_blank");
      });
    }
  }, []);

  return (
    <div>
      <div className='horizontal-bar'>
        <img className='logo' src='/Linktofront.png' width={70} onClick={() => navigateTo("/")}></img>
        <button className='button' onClick={() => navigateTo("/AboutUs")}>Über uns</button>
        <button className='button' onClick={() => navigateTo("/Produkte")}>Produkte</button>
        <button className='button' onClick={() => navigateTo("/Shop")}>Shop</button>
        <button className='button' onClick={() => navigateTo("/Impressum")}>Impressum</button>
      </div>
      <img className='Luftbild' src='/Luftbild neu.jpg' />
      <div className='new-horizontal-bar'>
        <p className='siteName'>{sitename}</p>
      </div>

      {/*Footer*/}
      <Footer/>
    </div>
  );
};

export default Shop;

