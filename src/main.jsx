import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// 1. Import the Router
import { BrowserRouter } from 'react-router-dom';
// 2. Import the Google Provider
import { GoogleOAuthProvider } from '@react-oauth/google'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Make sure your .env has VITE_GOOGLE_CLIENT_ID */}
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      
      {/* 3. Wrap the App in the Router */}
      <BrowserRouter>
        <App />
      </BrowserRouter>

    </GoogleOAuthProvider>
  </React.StrictMode>,
);