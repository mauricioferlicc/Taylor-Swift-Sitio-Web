import React from 'react';
import '../estilos/general.css';

function SpeakNow() {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=oxNLRqMJMZk&list=OLAK5uy_n8xJHj0rL3zyol9oYHsVTBHm-L_eY-3gY', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/5AEDGbliTTfjOB8TSm1sxt', '_blank');
  };

  return (
    <div className='todofondo'>
      <div className="speaknow-container">
        <div className="speaknow-text">
          <img src='./discos/logospeaknow.png' className='logospeaknow' alt="SpeakNow Logo" />
          <h3 className="speaknow-year">2010 / (Taylor's Version) 2023</h3>
          <div className='botonesmusica'>
            <button className="youtubets" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifyts" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
        </div>
          <img src="/discos/speaknow.jpg" alt="SpeakNow Album Cover" className="speaknow-image" />
      </div>
    </div>
  );
}

export default SpeakNow;