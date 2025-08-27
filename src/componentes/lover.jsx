import React from 'react';
import '../estilos/general.css';

function Lover() {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=p1cEvNn88jM&list=OLAK5uy_nHHWc9S0Nw7oLyLYBptkJ4DpkQeoL1Igw', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/1NAmidJlEaVgA3MpcPFYGq', '_blank');
  };

  return (
    <div className='todofondo'>
      <div className="lover-container">
        <div className="lover-text">
          <img src='./discos/logolover.png' className='logolover' alt="Lover Logo" />
          <h3 className="lover-year">2019</h3>
          <div className='botonesmusica'>
            <button className="youtubets" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifyts" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
        </div>
          <img src="/discos/lover.jpg" alt="Lover Album Cover" className="lover-image" />
      </div>
    </div>
  );
}

export default Lover;