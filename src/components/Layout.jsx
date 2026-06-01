/**
 * Main layout wrapper component providing header, navigation, and status banner.
 * Manages offline/online status detection and theme toggle.
 *
 * Features:
 * - Header with logo, navigation links, and action buttons
 * - Offline status banner with automatic dismissal
 * - Theme toggle button (light/dark mode)
 * - Add Recipe button for quick access to recipe creation
 * - Responsive navigation
 */

import { Link, NavLink } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import heroImg from '../assets/images/cooking_cat.png';
import offlineImg from '../assets/images/offline.png'
import { ThemeContext } from './ThemeContext';

/**
 * Layout component that wraps all pages with header and offline awareness.
 * Uses Context API to access and toggle theme.
 */
export default function Layout({ children }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showStatusBanner, setShowStatusBanner] = useState(!navigator.onLine);

  // Monitor browser online/offline status and show dismissable banner
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowStatusBanner(true);
      setTimeout(() => setShowStatusBanner(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowStatusBanner(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="app-container">
      {showStatusBanner && (
        <div className={`offline-banner ${isOnline ? 'online' : 'offline'}`} role="alert">
          {isOnline ? (
              <span>Back online! Syncing recipe data...</span>
          ) : (
            <>
              <img src={offlineImg} alt="Offline" className="mini-icon" />
              <span>You are currently offline. Using offline mode with saved recipes.</span>
            </>
          )}
        </div>
      )}

      <header className="header-banner">
        <div className="header-content">
          <Link to="/" className="logo-link">
            <img src={heroImg} alt="Cookbook logo" className="hero-image-mini" />
            <span>CookBook</span>
          </Link>

          <nav className="nav-links">
            <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
              Home
            </NavLink>
            <NavLink to="/catalogue" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              Catalogue
            </NavLink>
            <NavLink to="/favourites" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              Favourites
            </NavLink>
          </nav>

          <div className="actions"> 
            <button
              className="theme-toggle-btn"
              onClick={() => {toggleTheme()}}
            >
              {theme === 'light' ? (
                /* Moon icon displayed in light theme mode */
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="lucide lucide-moon-icon lucide-moon" className='svg-icon'>
                  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
                </svg>
              ) : (
                /* Sun icon displayed in dark theme mode */
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="lucide lucide-sun-icon lucide-sun" className='svg-icon'>
                  <circle cx="12" cy="12" r="4" />
                  <path className='svg-icon' d="M12 2v2" />
                  <path className='svg-icon' d="M12 20v2" />
                  <path className='svg-icon' d="m4.93 4.93 1.41 1.41" />
                  <path className='svg-icon' d="m17.66 17.66 1.41 1.41" />
                  <path className='svg-icon' d="M2 12h2" />
                  <path className='svg-icon' d="M20 12h2" />
                  <path className='svg-icon' d="m6.34 17.66-1.41 1.41" />
                  <path className='svg-icon' d="m19.07 4.93-1.41 1.41" />
                </svg>
              )}
            </button>
            <Link to="/recipe/new" className="btn btn-primary">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='svg-icon'>
                <path d="M5 12h14" /><path d="M12 5v14" />
              </svg>
              Add Recipe
            </Link>
          </div>
        </div>
      </header>

      <main className="main-content">
        {children}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} CookBook SPA. Powered by React + Vite.</p>        
      </footer>
    </div>
  );
}