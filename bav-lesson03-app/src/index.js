import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import BavApp from './BavApp';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('bav-root'));
root.render(
  <React.StrictMode>
    <BavApp />
  </React.StrictMode>
);

reportWebVitals();
