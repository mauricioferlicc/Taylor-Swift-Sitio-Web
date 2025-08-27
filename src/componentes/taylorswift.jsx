import '@fortawesome/fontawesome-free/css/all.min.css';
import React from 'react';
import '../estilos/general.css';

function TaylorSwift() {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=GkD20ajVxnY&list=OLAK5uy_lJwzwxyNv7m0OZyURM5L1bw7SKX7si190', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/5eyZZoQEFQWRHkV2xgAeBw', '_blank');
  };

  return (
    <div className='todofondo' id="discos">
    <h1 className='titulodiscos'>TAYLOR SWIFT | ALBUMS</h1>
      <div className="taylor-container">
        <div className="taylor-text">
          <img src='./discos/logodebut.png' className='logodebut' alt="Debut Logo" />
          <h3 className="taylor-year">2006 / (Taylor's Version) ----</h3>
          <div className='botonesmusica'>
            <button className="youtubets" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifyts" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
          <h2 className='taylorsversion'> Taylor Swift (Taylor's Version) is coming out soon</h2>
        </div>
          <img src="/discos/debut.jpg" alt="Debut Album Cover" className="taylor-image" />
      </div>
    </div>
  );
}

export default TaylorSwift;