import React from 'react';
import '../estilos/general.css';

function Fearless() {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=7lLigiVgJsE&list=OLAK5uy_lUwH9j_s3ZEeayUSm5o93gtQVz0If_kd8', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/4hDok0OAJd57SGIT8xuWJH', '_blank');
  };

  return (
    <div className='todofondo'>
      <div className="fearless-container">
        <div className="fearless-text">
          <img src='./discos/logofearless.png' className='logofearless' alt="Fearless Logo" />
          <h3 className="fearless-year">2008 / (Taylor's Version) 2021</h3>
          <div className='botonesmusica'>
            <button className="youtubets" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifyts" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
        </div>
          <img src="/discos/fearless.jpg" alt="Fearless Album Cover" className="fearless-image" />
      </div>
    </div>
  );
}

export default Fearless;