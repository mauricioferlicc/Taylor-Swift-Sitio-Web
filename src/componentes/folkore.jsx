import React from 'react';
import '../estilos/general.css';

function Folkore () {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=_yHn-954iVQ&list=OLAK5uy_nWgO-2lNMsx90439Yx0xTWCGIktUc74e8', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/1pzvBxYgT6OVwJLtHkrdQK', '_blank');
  };

  return (
    <div className='todofondo'>
      <div className="folkore-container">
        <div className="folkore-text">
          <img src='./discos/logofolkore.png' className='logofolkore' alt="Folkore Logo" />
          <h3 className="folkore-year">2020</h3>
          <div className='botonesmusica'>
            <button className="youtubets" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifyts" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
        </div>
          <img src="/discos/folkore.jpg" alt="Folkore Album Cover" className="folkore-image" />
      </div>
    </div>
  );
}

export default Folkore;