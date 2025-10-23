import React from "react";
import { useNavigate } from "react-router-dom";
 
const Footer = () => {
  const navigate = useNavigate();
 
  const openInNewTab = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };
 
  return (
    <div className="footer">
      <img className="footer-image" src="/Footer_neu.png" alt="Footer Hintergrund" />
 
      <div className="footer-content">
        <div className="footer-column">
          <button
            className="footerButton"
            onClick={() => navigate("/Impressum")}
          >
            Impressum
          </button>
          <div onClick={() => openInNewTab("https://www.instagram.com/zellhofers_feldwiesneier/")}>
            <img
              src="/Insta.png"
              alt="Instagram"
              className="footer-logo"
              style={{ pointerEvents: "auto" }}
            />
          </div>
        </div>
 
        <div className="footer-column">
          <button
            className="footerButton"
            onClick={() => navigate("/PrivacyPolicy")}
          >
            Datenschutzerklärung
          </button>
          <div onClick={() => openInNewTab("https://www.facebook.com/profile.php?id=61575965807837")}>
            <img
              src="/Facebook.png"
              alt="Facebook"
              className="footer-logo"
              style={{ pointerEvents: "auto" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default Footer;