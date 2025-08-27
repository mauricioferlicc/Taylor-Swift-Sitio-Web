import React, { useState, useRef } from 'react';
import '../estilos/tour.css';

const TourDate = ({ date, venue, city, link }) => (
  <div className="tour-date">
    <h1>{date}</h1>
    <p>{venue}</p>
    <h2>{city}</h2>
    <button>
      <a href={link} target="_blank" rel="noopener noreferrer">MORE INFO</a>
    </button>
  </div>
);

function Tour() {
  const [visibleCount, setVisibleCount] = useState(6);
  const tourRef = useRef(null);

  const tourDates = [
    { date: <del>August 15, 2024</del>, venue: 'WEMBLEY STADIUM', city: 'London', link: 'https://www.aegpresents.co.uk/event/taylor-swift-the-eras-tour/' },
    { date: 'August 16, 2024', venue: 'WEMBLEY STADIUM', city: 'London', link: 'https://www.aegpresents.co.uk/event/taylor-swift-the-eras-tour/' },
    { date: 'August 17, 2024', venue: 'WEMBLEY STADIUM', city: 'London', link: 'https://www.aegpresents.co.uk/event/taylor-swift-the-eras-tour/' },
    { date: 'August 19, 2024', venue: 'WEMBLEY STADIUM', city: 'London', link: 'https://www.aegpresents.co.uk/event/taylor-swift-the-eras-tour/' },
    { date: 'August 20, 2024', venue: 'WEMBLEY STADIUM', city: 'London', link: 'https://www.aegpresents.co.uk/event/taylor-swift-the-eras-tour/' },
    { date: 'November 14, 2024', venue: 'ROGERS CENTRE', city: 'Toronto', link: 'https://www.ticketmaster.ca/event/10005F01FAA14AE2' },
    { date: 'November 15, 2024', venue: 'ROGERS CENTRE', city: 'Toronto', link: 'https://www.ticketmaster.ca/event/10005F01FB344B30' },
    { date: 'November 16, 2024', venue: 'ROGERS CENTRE', city: 'Toronto', link: 'https://www.ticketmaster.ca/event/10005F01FB654B4B' },
    { date: 'November 21, 2024', venue: 'ROGERS CENTRE', city: 'Toronto', link: 'https://www.ticketmaster.ca/event/10005F01FC4E4BD4' },
    { date: 'November 22, 2024', venue: 'ROGERS CENTRE', city: 'Toronto', link: 'https://www.ticketmaster.ca/event/10005F01FCA54C16' },
    { date: 'November 23, 2024', venue: 'ROGERS CENTRE', city: 'Toronto', link: 'https://www.ticketmaster.ca/event/10005F01FCD24C29' },
    { date: 'December 6, 2024', venue: 'BC PLACE', city: 'Vancouver', link: 'https://registration.ticketmaster.com/taylorswift/finished' },
    { date: 'December 7, 2024', venue: 'BC PLACE', city: 'Vancouver', link: 'https://registration.ticketmaster.com/taylorswift/finished' },
    { date: 'December 8, 2024', venue: 'BC PLACE', city: 'Vancouver', link: 'https://registration.ticketmaster.com/taylorswift/finished' },
    { date: 'December 13, 2024', venue: 'ESTADIO MÂS MONUMENTAL', city: 'Argentina', link: 'https://www.allaccess.com.ar/event/taylor-swift-the-eras-tour' }
  ];

  const handleLoadMore = () => {
    setVisibleCount(prevCount => Math.min(prevCount + 9, tourDates.length));
  };

  const handleShowLess = () => {
    setVisibleCount(prevCount => {
      const newCount = Math.max(prevCount - 9, 6);
      if (newCount === 6 && tourRef.current) {
        tourRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return newCount;
    });
  };

  return (
    <main ref={tourRef}>
      <div className="titulo-tour" id="tour">
        <img src='./logos/TheErasTourLogo.png' className='therastourlogo'></img>
        <h2>INTERNATIONAL DATES</h2>
      </div>
      <div className="container">
        {tourDates.slice(0, visibleCount).map((dateInfo, index) => (
          <TourDate key={index} {...dateInfo} />
        ))}
      </div>
      <div className="button-container">
        {visibleCount > 6 && (
          <button className="ver-menos-button1" onClick={handleShowLess}>SEE LESS</button>
        )}
        {visibleCount < tourDates.length && (
          <button className="ver-mas-button1" onClick={handleLoadMore}>LOAD MORE</button>
        )}
      </div>
    </main>
  );
}

export default Tour;