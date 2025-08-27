import React, { useState, useRef } from 'react';
import TaylorSwift from './componentes/taylorswift';
import Fearless from './componentes/fearless';
import SpeakNow from './componentes/speaknow';
import RED from './componentes/red';
import Gaviota from './componentes/1989';
import Reputation from './componentes/reputation';
import Lover from './componentes/lover';
import Folkore from './componentes/folkore';
import Evermore from './componentes/evermore';
import Midnights from './componentes/midnights';
import TTPD from './componentes/ttpd';
import './App.css';
import Eras from './componentes/Eras';
import Tour from './componentes/Tour';
import Header from './componentes/Header';
import Merch from './componentes/Merch';
import TTPD2 from './componentes/ttpd2';
import Footer from './componentes/Footer';

function App() {
  const [showMore, setShowMore] = useState(false);
  const taylorSwiftRef = useRef(null);

  const toggleShowMore = () => {
    setShowMore(prevState => {
      const newState = !prevState;
      
      if (!newState && taylorSwiftRef.current) {
        taylorSwiftRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      return newState;
    });
  };

  return (
    <>
      <Header/>
      <Eras/>
      <Merch/>
      <TaylorSwift ref={taylorSwiftRef} />
      <Fearless/>
      <SpeakNow/>
      
      {showMore && (
        <>
          <RED/>
          <Gaviota/>
          <Reputation/>
          <Lover/>
          <Folkore/>
          <Evermore/>
          <Midnights/>
          <TTPD/>
          <TTPD2/>
        </>
      )}

      <div className='fondodiscosboton'>
        <button onClick={toggleShowMore} className='botondiscos'>
          {showMore ? 'SEE LESS' : 'LOAD MORE'}
        </button>
      </div>
      
      <Tour/>
      <Footer/>
    </>
  );
}

export default App;