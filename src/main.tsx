// Safeguard against window.fetch being read-only in iframe or restricted environments.
try {
  let currentFetch = window.fetch;
  Object.defineProperty(window, 'fetch', {
    get() {
      return currentFetch;
    },
    set(newValue) {
      currentFetch = newValue;
    },
    configurable: true,
    enumerable: true,
  });
} catch (error) {
  console.warn('Unable to redefine window.fetch:', error);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

