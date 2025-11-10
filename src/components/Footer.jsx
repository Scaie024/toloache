import React from 'react';
import { TEXTS } from '../utils/constants.js';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-about">
        <h3>Sobre scAIe</h3>
        <p>{TEXTS.footer.about}</p>
      </div>

      <div className="footer-products">
        {TEXTS.footer.products.map((product, index) => (
          <div key={index} className="product-card">
            <h4>{product.title}</h4>
            <p>{product.description}</p>
            <div className="product-card-benefit">{product.benefit}</div>
            <button>{product.cta}</button>
          </div>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
