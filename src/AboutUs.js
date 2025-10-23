import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

const AboutUs = () => {
  const navigate = useNavigate();
  const sitename = "Über uns";

  const navigateTo = (path) => {
    window.location.href = path;
  };

  const imageRefs = useRef({});
  const [visibleImages, setVisibleImages] = useState({});

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.3,
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisibleImages((prev) => ({
            ...prev,
            [entry.target.dataset.index]: true,
          }));
        }
      });
    }, observerOptions);

    Object.values(imageRefs.current).forEach((imgRef) => {
      if (imgRef) observer.observe(imgRef);
    });

    return () => observer.disconnect();
  }, []);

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
    <div className="aboutus-page">
      {/* Navigation */}
      <div className="horizontal-bar">
        <img
          className="logo"
          src="/Linktofront.png"
          width={70}
          onClick={() => navigate("/")}
          alt="Logo"
          />
          
        <div className="hamburger-menu" onClick={toggleMenu} ref={hamburgerRef}>☰</div>

        {menuOpen && (
          <div className="mobile-menu">
            <div onClick={() => handleMenuClick("/")}>Home</div>
            <div onClick={() => handleMenuClick("/AboutUs")}>Über uns</div>
            <div onClick={() => handleMenuClick("/Produkte")}>Produkte</div>
            <div onClick={() => handleMenuClick("/Energie")}>Energie</div>
            <div onClick={() => handleMenuClick("/Galery")}>Galerie</div>
          </div>
        )}

        <button className="button bold" onClick={() => navigate("/")}>Home</button>
        <button className="button" onClick={() => navigateTo("/AboutUs")}>Über uns</button>
        <button className="button" onClick={() => navigateTo("/Produkte")}>Produkte</button>
        <button className="button" onClick={() => navigateTo("/Energie")}>Energie</button>
        <button className="button" onClick={() => navigateTo("/Galery")}>Galerie</button>
      </div>

      {/* Mobile menu mit Positionierung */}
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

      {/* Header */}
      <div className="header-image-container">
        <img className="Hühnerbild" src="/ÜberUns_Edited.png" alt="Über uns" />
        <div className="site-header-title">{sitename}</div>
      </div>

      {/* Content */}
      <div className="image-grid">
        {[
          {
            src: "HühnerVorBaum.jpg",
            text: "Unser landwirtschaftlicher Betrieb liegt in der schönen Gemeinde St. Thomas am Blasenstein auf etwa 500 Metern Seehöhe. Auf rund 27 Hektar bewirtschaften wir mit viel Leidenschaft unseren Hof, den wir im Jahr 2006 übernommen haben. Ursprünglich war der Betrieb auf Milchkühe und Rindermast ausgerichtet, doch 2016 haben wir uns entschieden, einen neuen Weg einzuschlagen: Seitdem kümmern wir uns mit Hingabe um unsere 8000 Hühner in Freilandhaltung.",
          },
          {
            src: "HühnerVorStall.jpg",
            text: "Die Landwirtschaft ist für uns nicht nur ein Beruf, sondern eine Lebenseinstellung. Wir sind mit der Arbeit auf dem Hof aufgewachsen und schätzen den Umgang mit den Tieren, die Arbeit auf den Feldern und die enge Verbindung zur Natur. Unser Ziel ist es, hochwertige, regionale Lebensmittel nachhaltig zu produzieren. Unsere Hühner genießen viel Platz und Auslauf im Freien, denn das Wohl der Tiere steht für uns an erster Stelle.",
          },
          {
            src: "HühnerVorFeld.jpg",
            text: "Als Familie legen wir großen Wert auf Verlässlichkeit, Zusammenhalt und Freude an unserer Arbeit. Wir stehen für ehrliche Landwirtschaft, hochwertige Produkte und eine nachhaltige Bewirtschaftung im Einklang mit der Natur. Wir freuen uns, dass Sie sich für unseren Betrieb interessieren, und laden Sie ein, mehr über uns und unsere Freilandeier zu erfahren!",
          },
        ].map((item, index, array) => (
          <React.Fragment key={index}>
            <div className={`image-text-container ${index % 2 === 0 ? "image-left" : "image-right"}`}>
              <img
                ref={(el) => (imageRefs.current[index] = el)}
                src={`/${item.src}`}
                alt={`Bild ${index + 1}`}
                data-index={index}
                className={`image image-${index + 1} ${visibleImages[index] ? "visible" : ""}`}
              />
              <div className="image-text">{item.text}</div>
            </div>
            {index < array.length - 1 && <div className="image-separator" />}
          </React.Fragment>
        ))}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AboutUs;
