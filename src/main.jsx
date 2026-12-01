import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './ContextAPI/ContextShare.jsx'
import RouteGuard from './ContextAPI/RouteGuard.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId="588771012682-u2lji1k6jcvarmve1bgl7rvpps6k56pf.apps.googleusercontent.com">
        <ContextShare>
        <RouteGuard>
            <App />
        </RouteGuard>
        </ContextShare>
      </GoogleOAuthProvider>;
    </BrowserRouter>
  </StrictMode>,
)
