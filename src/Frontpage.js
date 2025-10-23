import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './App.css';
import Footer from './Footer';
import { useEffect, useState, useRef } from 'react';



const customIcon = new L.Icon({
  iconUrl: '/Standort_Frontpage.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});




const navigateTo = (path) => {
  window.location.href = path;
};
const fixedPosition = [48.285354272596436, 14.759662567499152];
const Frontpage = () => {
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
    <div className='frontpage-everything'>
      <div className='horizontal-bar'>

        <img className='logo' src='Linktofront.png' width={70} onClick={() => window.location.href = "/"}></img>
        <div className="hamburger-menu" onClick={toggleMenu} ref={hamburgerRef}>☰</div>
        <button className="button" style={{ fontWeight: "bold" }} onClick={() => navigateTo('/')}>Home</button>
        <button className='button' onClick={() => navigateTo("/AboutUs")}>Über uns</button>
        <button className='button' onClick={() => navigateTo("/Produkte")}>Produkte</button>
        <button className='button' onClick={() => navigateTo("/Energie")}>Energie</button>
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


      <img className='Luftbild' src='/Luftbild_zellhofer.JPG' />
      <div className='new-horizontal-bar'>
        <p className='siteName'>Willkommen beim Zellhofer</p>
      </div>



      {/* Frontpage Feature Section */}
      <div>
        <div className='frontpage-feature-heading'>
          <h2>Erhalten Sie einen Einblick in unseren Betrieb!</h2>
        </div>

        <div className='frontpage-feature-list'>
          {[0, 1, 2].map((i) => {
            let content;

            switch (i) {
              case 0:
                content = (
                  <>
                    <img
                      src="/Frontpage_Pictures1.JPG"
                      alt="Feature 1"
                      className="frontpage-feature-image"
                    />
                    <p className="frontpage-feature-text">
                      Willkommen in unserem Betrieb! Hier treffen modernste Technik und handwerkliche Sorgfalt aufeinander. Unsere Produkte werden mit klaren Standards, die nicht nur Effizienz, sondern auch Frische und Geschmack garantieren, hergestellt.

                      Entdecken Sie, wie täglich mit Leidenschaft und Verantwortung gearbeitet wird, um Produkte zu schaffen, auf die Sie sich verlassen können.
                    </p>
                  </>
                );
                break;
              case 1:
                content = (
                  <>
                    <iframe
                      width="100%"
                      height="50%"
                      src="/Greisinger.mp4"
                      title="Betriebsvideo"
                      frameBorder="0"
                      allow="stop ;accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                    <p className="frontpage-feature-text">
                      Mit diesem Video erhalten Sie einen exklusiven Einblick in unseren Betrieb, und die Herstellung unserer Produkte.
                    </p>
                  </>
                );
                break;
              case 2:
                content = (
                  <>
                    <img
                      src="/Frontpage_Pictures3.JPG"
                      alt="Feature 3"
                      className="frontpage-feature-image"
                    />
                    <p className="frontpage-feature-text">
                      Als traditioneller Familienbetrieb leben und arbeiten wir im Einklang mit der Natur und den Tieren. Unsere Freilandhühner genießen viel Platz und frische Luft – das schmeckt man auch in unseren Produkten.

                      Ob handgemachte Nudeln, aromatischer Mohn, Popcornmais oder würziger Kümmel – bei uns stammt alles direkt vom Hof und wird mit Sorgfalt verarbeitet.
                      Qualität beginnt für uns am Feld und endet erst dann, wenn ein echtes, ehrliches Produkt bei Ihnen zu Hause auf dem Tisch steht.
                    </p>
                  </>
                );
                break;
              default:
                content = null;
            }

            return (
              <div className="frontpage-feature" key={i}>
                {content}
              </div>
            );
          })}
        </div>
      </div>

      {/* Frontpage Info Section */}
      <div className='frontpage-info-section'>
        <div className='frontpage-info-text'>
          <h2>Über uns</h2>
          <p>
            Wir verbinden Tradition mit Innovation. Auf unserem Hof setzen wir auf Transparenz, Qualität und nachhaltige Landwirtschaft.
          </p>
          <button className="frontpage-infosection-button" onClick={() => navigateTo('AboutUs')}>Mehr Über uns</button>
        </div>
        <img src='/Frontpage_LinkAboutUs.JPG' alt='Über uns' className='frontpage-info-image' />
      </div>



      <div className='frontpage-map-section'>
        <div className='frontpage-map-heading'>
          <h2>So findest du uns</h2>
          <p>Unser Hof liegt eingebettet im Herzen der Natur – schau vorbei!</p>
        </div>

        <div className='frontpage-map-wrapper'>
          <MapContainer center={fixedPosition} zoom={15} className='frontpage-map-container'>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={fixedPosition} icon={customIcon}>
              <Popup>
                Zellhofer's Feldwiesner <br />
                Thomasreit 9 / 4364
              </Popup>
            </Marker>
          </MapContainer>

        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Frontpage;