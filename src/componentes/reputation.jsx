import React from 'react';
import '../estilos/general.css';

function Reputation() {
  const handleYouTubeClick = () => {
    window.open('https://www.youtube.com/watch?v=wIft-t-MQuE&list=OLAK5uy_kyYsExXByLh2281MMfi0QvZJF5epEUxbk', '_blank');
  };

  const handleSpotifyClick = () => {
    window.open('https://open.spotify.com/album/6DEjYFkNZh67HP7R9PSZvv', '_blank');
  };

  return (
    <div className='todofondo'>
      <div className="reputation-container">
        <div className="reputation-text">
          <img src='./discos/logoreputation.svg' className='logoreputation' alt="Reputation Logo" />
          <h3 className="reputation-year">2017 / (Taylor's Version) ----</h3>
          <div className='botonesmusica'>
            <button className="youtubetsblanco" onClick={handleYouTubeClick} aria-label="Abrir lista de reproducción de YouTube">
              <i className="fab fa-youtube"></i> YouTube
            </button>
            <button className="spotifytsblanco" onClick={handleSpotifyClick} aria-label="Abrir lista de reproducción de Spotify">
              <i className="fab fa-spotify"></i> Spotify
            </button>
          </div>
          <h2 className='taylorsversion2'> Reputation (Taylor's Version) is coming out soon</h2>
        </div>
          <img src="/discos/reputation.jpg" alt="Reputation Album Cover" className="reputation-image" />
      </div>
    </div>
  );
}

export default Reputation;