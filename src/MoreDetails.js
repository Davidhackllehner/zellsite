import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './App.css';

const MoreDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cleanedName } = location.state || { cleanedName: "Unbekannt" };

  const [allProducts, setAllProducts] = useState([]);
  const [variants, setVariants] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Funktion, um den Basisnamen zu berechnen
  const cleanName = (name) => {
    return name
      .replace(/\s*\d+\s*(g|kg|ml|l|Stk\.?)?/gi, '')
      .replace(/\b(schmal|bunt|fein|grob|groß|klein)\b/gi, '')
      .trim();
  };

  useEffect(() => {
    fetch("http://localhost:8080/api/products", {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    })
      .then(response => {
        if (!response.ok) throw new Error("Fehler beim Laden der Produkte.");
        return response.json();
      })
      .then(data => {
        setAllProducts(data);

        // Filtere alle Produkte, deren bereinigter Name passt
        const matching = data.filter(prod => cleanName(prod.name) === cleanedName);

        setVariants(matching);
        setSelectedVariant(matching[0] || null);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [cleanedName]);

  const handleVariantChange = (e) => {
    const selectedId = parseInt(e.target.value);
    const variant = variants.find(v => v.productid === selectedId);
    setSelectedVariant(variant);
  };
const navigateTo = (path) => {
  window.location.href = path;
};
  return (
    <div className="more-details">
      {/* Obere Leiste */}
      <div className='horizontal-bar'>
        <img className='logo' src='Linktofront.png' width={70} onClick={() => navigate("/")} alt="Logo" />
        <button className="button" style={{ fontWeight: "bold" }} onClick={() => navigate("/")}>Home</button>
        <button className='button' onClick={() => navigate("/AboutUs")}>Über uns</button>
        <button className='button' onClick={() => navigate("/Produkte")}>Produkte</button>
        <button className="button" onClick={() => navigateTo("/Energie")}>Energie</button>
        <button className="button" onClick={() => navigateTo("/Galery")}>Galerie</button>
      </div>

      <div className='new-horizontal-bar'>
        <p className='siteName'>Produktdetails</p>
      </div>

      <div className="detail-container">
        {/* Titelzeile */}
        <div style={{ display: 'flex', alignItems: 'center', marginTop: '2rem' }}>
          <div style={{ flex: '1', textAlign: 'left', paddingLeft: '20px' }}>
            <button className='backtoproducts' onClick={() => navigate("/Produkte")}>
              &#8592; Zurück zu den Produkten
            </button>
          </div>
          <div style={{ flex: '2', textAlign: 'center' }}>
            <h1>{cleanedName}</h1>
          </div>
          <div style={{ flex: '1' }}></div>
        </div>

        {/* Ladezustand oder Fehler */}
        {loading && <p>Lade Daten...</p>}
        {error && <p className="error">{error}</p>}

        {/* Variante auswählen, falls mehrere */}
        <div className='custom-dropdown'>
        {!loading && !error && variants.length > 1 && (
          <div style={{ textAlign: 'center', margin: '1rem' }}>
            <label htmlFor="variant-select">Variante wählen:&nbsp;</label>
            <select
              id="variant-select"
              value={selectedVariant?.productid || ''}
              onChange={handleVariantChange}
            >
              {variants.map(v => (
                <option key={v.productid} value={v.productid}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>
        )}
        </div>
        {/* Gewählte Variante anzeigen */}
        {selectedVariant && (
          <>
            <img
              src={`/Produkte/${cleanName(selectedVariant.name)}.JPG`}
              alt={`Bild von ${selectedVariant.name}`}
              className="detail-image"
            />
            <p>
              <strong>{selectedVariant.name}</strong>
            </p>
            <p>Preis: € {selectedVariant.price.toFixed(2)}</p>
            <p>{selectedVariant.description}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default MoreDetails;
