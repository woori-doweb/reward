import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// To use the routed modular app, uncomment below lines
// import { BrowserRouter } from 'react-router-dom';
// import './i18n';
// import App from './pages/App';
import CryptoAppLarge from './CryptoAppLarge';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <>
    {/* Render the single-component version */}
    <CryptoAppLarge />
    {/** To render the routed app instead, uncomment:
    <BrowserRouter>
      <App />
    </BrowserRouter>
    */}
  </>,
);
