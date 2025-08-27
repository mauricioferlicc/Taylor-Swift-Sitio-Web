import React from 'react';
import '../estilos/general.css';

function Midnights () {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=h8DLofLM7No&list=OLAK5uy_kn1QevMa4cdaqnn7QI-FdoeGDaies3lAM', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/1fnJ7k0bllNfL1kVdNVW1A', '_blank');
  };

  return (
    <div className='todofondo'>
      <div className="midnights-container">
        <div className="midnights-text">
          <img src='./discos/logomidnights.png' className='logomidnights' alt="Midnights Logo" />
          <h3 className="midnights-year">2022</h3>
          <div className='botonesmusica'>
            <button className="youtubetsblanco" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifytsblanco" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
        </div>
          <img src="/discos/midnights.jpg" alt="Midnights Album Cover" className="midnights-image" />
      </div>
    </div>
  );
}

export default Midnights;