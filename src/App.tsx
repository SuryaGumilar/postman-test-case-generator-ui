import { useState } from 'react';
import './index.css';
import NavBar from './layout/NavBar';
import Footer from './layout/Footer';
import HomePage from './pages/HomePage';
import HowToUsePage from './pages/HowToUsePage';

type Page = 'home' | 'how-to-use';

/**
 * Application shell.
 * Owns only the active page state; all other state lives inside pages/hooks.
 */
export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  return (
    <div className="hero-gradient min-h-screen flex flex-col items-center px-4 pt-4 pb-10">
      <NavBar currentPage={currentPage} onNavigate={setCurrentPage} />

      {currentPage === 'home' && <HomePage />}
      {currentPage === 'how-to-use' && <HowToUsePage />}

      <Footer />
    </div>
  );
}
