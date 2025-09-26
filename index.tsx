import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// Fix: Importing 'types.ts' here ensures that global type declarations, like for the 'ion-icon' custom element, are available project-wide.
import './types';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);