import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';
import Footer from './Footer';

const Produkte = () => {
  const [produkte, setProdukte] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/products", {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    })
      .then(response => {
        if (!response.ok) throw new Error("Fehler beim Abrufen der Produkte!");
        return response.json();
      })
      .then(data => {
        const produktGruppen = new Map();

        data.forEach(prod => {
          const name = prod.name.trim();

          // Mengenangaben entfernen (z. B. "250ml", "500g")
          const baseName = name
            .replace(/\s*\d+\s*(ml|l|g|kg|Stk\.?)\b/gi, '')
            .trim();

          if (!produktGruppen.has(baseName)) {
            produktGruppen.set(baseName, []);
          }

          produktGruppen.get(baseName).push({
            originalName: name,
            price: prod.price,
            description: prod.description,
            productid: prod.productid,
          });
        });

        const gruppierteProdukte = Array.from(produktGruppen.entries()).map(([baseName, variations]) => ({
          cleanedName: baseName,
          variations: variations
        }));

        setProdukte(gruppierteProdukte);
      })
      .catch(error => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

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
    setMenuOpen(prev => !prev);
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
        <img className='logo' src='/Linktofront.png' width={70} onClick={() => navigate("/")} alt="Startseite" />
        <div className="hamburger-menu" onClick={toggleMenu} ref={hamburgerRef}>☰</div>
        <button className="button bold" onClick={() => navigate("/")}>Home</button>
        <button className='button' onClick={() => navigate("/AboutUs")}>Über uns</button>
        <button className='button' onClick={() => navigate("/Produkte")}>Produkte</button>
        <button className="button" onClick={() => navigateTo("/Energie")}>Energie</button>
        <button className="button" onClick={() => navigateTo("/Galery")}>Galerie</button>
      </div>

      {menuOpen && (
        <div className="mobile-menu" ref={menuRef} style={{ top: `${menuPosition.top}px` }}>
          <div onClick={() => handleMenuClick("/")}>Home</div>
          <div onClick={() => handleMenuClick("/AboutUs")}>Über uns</div>
          <div onClick={() => handleMenuClick("/Produkte")}>Produkte</div>
          <div onClick={() => handleMenuClick("/Energie")}>Energie</div>
          <div onClick={() => handleMenuClick("/Galery")}>Galerie</div>
        </div>
      )}

      {/* Produktliste */}
      <div className="product-list">
        {loading ? (
          <p>Lade Produkte...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : (
          produkte.map((produkt, index) => {
            const { cleanedName, variations } = produkt;
            const firstVar = variations[0];
            const hasMultiple = variations.length > 1;

            const imagePathFallback = `/Product/${encodeURIComponent(cleanedName)}.JPG`;
            const imagePath = `/Product/${encodeURIComponent(firstVar.originalName)}.JPG`;

            return (
              <div
                key={cleanedName}
                className={`product-item ${index % 2 === 0 ? 'row-normal' : 'row-reverse'}`}
              >
                <div className="product-text">
                  <h2 className="product-title">{cleanedName}</h2>
                  <p className="product-description">{firstVar.description}</p>

                  {hasMultiple ? (
                    <>
                      <p className="product-amount">Preisvarianten im Hofladen:</p>
                      <ul className='product-prices'>
                        {variations.map((v, i) => (
                          <li key={i}>{v.originalName}: € {v.price.toFixed(2)}</li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <>
                      <p className="product-amount">Preis in unserem Hofladen für 1 Stk.:</p>
                      <p className="product-price">€ {firstVar.price.toFixed(2)}</p>
                    </>
                  )}
                </div>
                <div className="product-image">
                  <img
                    src={imagePath}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = imagePathFallback;
                    }}
                    alt={`Produktbild von ${cleanedName}`}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Produktverkäufer */}
      <div className='productsellers'>
        <h1>Hier können Sie unsere Produkte erwerben:</h1>
        <div className="seller-grid">
          {[
            "Eigener 24h-Selbstbedienungs Hofladen",
            "Nah und Frisch St. Thomas am Blasenstein",
            "Nah und Frisch Münzbach",
            "Greisinger Amstetten",
            "Greisinger Perg",
            "Greisinger Marchtrenk",
            "Greisinger Steyr",
            "Greisinger Walding"
          ].map((seller, index) => (
            <div key={index} className="seller-card">{seller}</div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Produkte;
