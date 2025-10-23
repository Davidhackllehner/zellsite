import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import imageData from './Produkte_Bilder/image.json';
import Footer from './Footer';

const GalleryDetail = () => {
  const { groupName } = useParams();
  const navigate = useNavigate();

  const group = imageData[groupName];

  if (!group) {
    return <div>Gruppe nicht gefunden.</div>;
  }

  // Hilfsfunktion für case-insensitive Endungen prüfen
  const isVideo = (file) => file.toLowerCase().endsWith('.mp4');
  const isImage = (file) => !isVideo(file);

  return (
    <div>
      <div className="header-container">
  <img
    className="header-logo"
    src="/Linktofront.png"
    width={70}
    alt="Startseite"
    onClick={() => navigate("/")}
  />
  <button className="back-button" onClick={() => navigate(-1)}>&#8592; Zurück</button>
</div>



      <div>
        {/* Bilder separat */}
        <div className="gallery-detail-wrapper">
          {group.media
            .filter(isImage)
            .map((file, index) => (
              <div key={index} className="gallery-detail-item">
                <img
                  src={`/Galerie/${file}`}
                  alt={`${groupName}_${index + 1}`}
                />
              </div>
            ))}
        </div>

        {/* Videos separat */}
        {group.media.some(isVideo) && (
          <>
            <h3 style={{ textAlign: 'center', marginTop: '40px' }}>Videos</h3>
            <div className="gallery-videos-wrapper">
              {group.media
                .filter(isVideo)
                .map((file, index) => (
                  <div key={index} className="gallery-video-item">
                    <video controls width="320" height="240">
                      <source src={`/Galerie/${file}`} type="video/mp4" />
                      Dein Browser unterstützt kein Video.
                    </video>
                  </div>
                ))}
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default GalleryDetail;
