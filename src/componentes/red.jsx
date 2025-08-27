import React from 'react';
import '../estilos/general.css';

function Red() {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=-mrC5tRkxrY&list=OLAK5uy_kvYl6SDSIWUZ7loEGQlwzF7j04xzWvoZQ', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/6kZ42qRrzov54LcAk4onW9', '_blank');
  };

  return (
    <div className='todofondo'>
      <div className="red-container">
        <div className="red-text">
          <img src='./discos/logored.webp' className='logored' alt="Red Logo" />
          <h3 className="red-year">2012 / (Taylor's Version) 2021</h3>
          <div className='botonesmusica'>
            <button className="youtubets" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifyts" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
        </div>
          <img src="/discos/red.jpg" alt="Red Album Cover" className="red-image" />
      </div>
    </div>
  );
}

export default Red;