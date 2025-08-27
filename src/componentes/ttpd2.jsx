import React from 'react';
import '../estilos/general.css';

function TTPD2 () {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=q3zqJs7JUCQ&list=OLAK5uy_nHp0eyey7jk72rkbes6rVYFLohYBEkFFQ', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/5H7ixXZfsNMGbIE5OBSpcb', '_blank');
  };

  return (
    <div className='todofondounico'>
      <div className="ttpd2-container">
        <div className="ttpd2-text">
          <img src='./discos/logottpd2.png' className='logottpd2' alt="TTPD2 Logo" />
          <h2 className='h2ttpd2'>The Tortured Poets Department: The Anthology<br/>(Double Album)</h2>
          <h3 className="ttpd2-year">2024</h3>
          <div className='botonesmusica'>
            <button className="youtubets" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifyts" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
        </div>
          <img src="/discos/ttpd2.jpg" alt="TTPD2 Album Cover" className="ttpd2-image" />
      </div>
    </div>
  );
}

export default TTPD2;