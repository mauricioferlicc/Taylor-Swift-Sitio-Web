import React, { useState, useRef } from 'react';
import '../estilos/merch.css';

const ProductCard = ({ img, SegImg, titulo, precio, link }) => (
  <div className="merchcoleccion">
    <div className="product-image-wrapper">
      <img src={img} alt={titulo} className="productoimagen" />
      <img src={SegImg} alt={`${titulo} Hover`} className="productoimagen-hover" />
    </div>
    <h3 className="productonombre">{titulo}</h3>
    <p className="productoprecio">{precio}</p>
    <a href={link} className="productocomprar">BUY</a>
  </div>
);

function Merch() {
  const [visibleCount, setVisibleCount] = useState(8);
  const ttpdLogoRef = useRef(null);

  const products = [
    { img: './merch/cdttpd.png', SegImg: './merch/tapattpd.jpg', titulo: 'The Tortured Poets Department CD + Bonus Track "The Manuscript"', precio: '$12.99', link: 'https://store.taylorswift.com/' },
    { img: './merch/cassettettpd.png', SegImg: './merch/tapattpd.jpg', titulo: 'The Tortured Poets Department Cassette + Bonus Track “The Manuscript”', precio: '$19.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/digitalttpd.png', SegImg: './merch/tapattpd.jpg', titulo: 'The Tortured Poets Department Standard Digital Album', precio: '$11.99', link: 'https://store.taylorswift.com/' },
    { img: './merch/digitalttpd2.png', SegImg: './merch/tapattpd2.jpg', titulo: 'The Tortured Poets Department: The Anthology Digital Album', precio: '$14.99', link: 'https://store.taylorswift.com/' },
    { img: './merch/vinilottpd.png', SegImg: './merch/vinilottpd2.png', titulo: 'The Tortured Poets Department Vinyl + Bonus Track "The Manuscript"', precio: '$34.99', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch1.png', SegImg: './merch/merch1.2.png', titulo: 'The Tortured Poets Department Black Photo T-Shirt', precio: '$45.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch2.png', SegImg: './merch/merch2.2.png', titulo: 'The Tortured Poets Department: The Manuscript Edition Hoodie', precio: '$75.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch20.png', SegImg: './merch/merch20.2.png', titulo: 'The Tortured Poets Department Gray Photo Long Sleeve T-Shirt', precio: '$55.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch7.png', SegImg: './merch/merch7.2.png', titulo: 'The Tortured Poets Department Black Jacket & 2 Patch Set Bundle', precio: '$95.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch3.png', SegImg: './merch/merch3.2.png', titulo: 'The Tortured Poets Department Black Hoodie', precio: '$75.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch4.png', SegImg: './merch/merch4.2.png', titulo: 'The Tortured Poets Department Beige Sweatpants', precio: '$65.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch5.png', SegImg: './merch/merch5.2.png', titulo: 'The Tortured Poets Department Gray Hoodie', precio: '$75.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch8.png', SegImg: './merch/merch8.2.png', titulo: 'The Tortured Poets Department Beige Hoodie', precio: '$75.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch10.png', SegImg: './merch/merch10.2.jpg', titulo: 'I Chose This Cyclone With You T-Shirt', precio: '$45.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch11.png', SegImg: './merch/merch11.2.png', titulo: 'Down Bad Crying At The Gym Sweatpants', precio: '$65.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch12.png', SegImg: './merch/merch12.2.png', titulo: 'I Can Do It With A Broken Heart T-Shirt', precio: '$45.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch13.png', SegImg: './merch/merch13.2.jpg', titulo: 'They Forgot To Come And Get Me Crewneck', precio: '$65.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch14.png', SegImg: './merch/merch14.2.png', titulo: 'The Tortured Poets Department Black Hat', precio: '$35.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch16.png', SegImg: './merch/merch16.2.jpg', titulo: 'Who Are We To Fight The Alchemy T-Shirt', precio: '$45.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch18.png', SegImg: './merch/merch18.2.png', titulo: 'The Tortured Poets Department Crewneck Sweater', precio: '$65.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch21.png', SegImg: './merch/merch21.2.png', titulo: 'The Tortured Poets Department Black Shorts', precio: '$45.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch22.png', SegImg: './merch/merch22.2.png', titulo: 'The Tortured Poets Department Beige Crewneck', precio: '$65.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch23.png', SegImg: './merch/merch23.2.png', titulo: 'The Tortured Poets Department Black Crewneck', precio: '$65.00', link: 'https://store.taylorswift.com/' },
    { img: './merch/merch24.png', SegImg: './merch/merch24.2.png', titulo: 'The Tortured Poets Department White T-Shirt', precio: '$35.00', link: 'https://store.taylorswift.com/' },    
  ];

  const handleLoadMore = () => {
    setVisibleCount(prevCount => Math.min(prevCount + 16, products.length));
  };

  const handleShowLess = () => {
    setVisibleCount(prevCount => {
      const newCount = Math.max(prevCount - 16, 8);
      if (newCount === 8 && ttpdLogoRef.current) {
        ttpdLogoRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return newCount;
    });
  };

  return (
    <div className="merch-container">
      <div className='imagenestitulomerch'>
        <img src='./logos/TTPDlogo.png' alt='Merch TTPD Logo' className="logomerch" ref={ttpdLogoRef} />
        <img src='./logos/MerchTTPDLogo.png' alt='Merch TTPD Logo' className="logomerch2" id="merch"/>
      </div>
      <div className="productos-container">
        {products.slice(0, visibleCount).map(product => (
          <ProductCard key={product.titulo} {...product} />
        ))}
      </div>
      <div className="button-productos">
        {visibleCount > 8 && (
          <button className="ver-menos-button" onClick={handleShowLess}>SEE LESS</button>
        )}
        {visibleCount < products.length && (
          <button className="ver-mas-button" onClick={handleLoadMore}>LOAD MORE</button>
        )}
      </div>
    </div>
  );
}

export default Merch;