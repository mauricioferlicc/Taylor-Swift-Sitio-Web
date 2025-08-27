import React from 'react';
import '../estilos/general.css';

function Evermore () {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=RsEZmictANA&list=OLAK5uy_m-vSVOiVeY_z2lPgThmS6Nn0TJExXZtOg', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/6AORtDjduMM3bupSWzbTSG', '_blank');
  };

  return (
    <div className='todofondo'>
      <div className="evermore-container">
        <div className="evermore-text">
          <img src='./discos/logoevermore.png' className='logoevermore' alt="Evermore Logo" />
          <h3 className="evermore-year">2020</h3>
          <div className='botonesmusica'>
            <button className="youtubets" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifyts" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
        </div>
          <img src="/discos/evermore.jpg" alt="Evermore Album Cover" className="evermore-image" />
      </div>
    </div>
  );
}

export default Evermore;