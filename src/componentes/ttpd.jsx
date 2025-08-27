import React from 'react';
import '../estilos/general.css';

function TTPD () {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=q3zqJs7JUCQ&list=OLAK5uy_lFbfW_UOra8dYRTa69lxR3fxYjogNtiQw', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/1Mo4aZ8pdj6L1jx8zSwJnt', '_blank');
  };

  return (
    <div className='todofondo'>
      <div className="ttpd-container">
        <div className="ttpd-text">
          <img src='./discos/logottpd.jpg' className='logottpd' alt="TTPD Logo" />
          <h3 className="ttpd-year">2024</h3>
          <div className='botonesmusica'>
            <button className="youtubets" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifyts" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
        </div>
          <img src="/discos/ttpd.jpg" alt="TTPD Album Cover" className="ttpd-image" />
      </div>
    </div>
  );
}

export default TTPD;