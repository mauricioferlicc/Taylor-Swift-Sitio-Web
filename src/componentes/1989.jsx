import React from 'react';
import '../estilos/general.css';

function Gaviota() {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=FsGdznlfE2U&list=OLAK5uy_mvRgYPh8u-KBTbU6mkGyrg5CBduos_LEY', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/1o59UpKw81iHR0HPiSkJR0', '_blank');
  };

  return (
    <div className='todofondo'>
      <div className="gaviota-container">
        <div className="gaviota-text">
          <img src='./discos/logo1989.webp' className='logogaviota' alt="1989 Logo" />
          <h3 className="gaviota-year">2014 / (Taylor's Version) 2023</h3>
          <div className='botonesmusica'>
            <button className="youtubets" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifyts" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
        </div>
          <img src="/discos/1989.jpg" alt="1989 Album Cover" className="gaviota-image" />
      </div>
    </div>
  );
}

export default Gaviota;