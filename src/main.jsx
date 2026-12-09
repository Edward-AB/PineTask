import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { SoundProvider } from './context/SoundContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { ConfirmProvider } from './context/ConfirmContext.jsx';
import { MessagingProvider } from './context/MessagingContext.jsx';
import App from './App.jsx';
import './styles/globals.css';
import './styles/animations.css';
import { applyStoredFontPreference } from './utils/fonts.js';

applyStoredFontPreference();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <SoundProvider>
            <ToastProvider>
              <ConfirmProvider>
                <MessagingProvider>
                  <App />
                </MessagingProvider>
              </ConfirmProvider>
            </ToastProvider>
          </SoundProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
