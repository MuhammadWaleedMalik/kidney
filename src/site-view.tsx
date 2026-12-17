'use client';
import { StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
export default function SiteView() {
  return <div id="root"><StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode></div>;
}
