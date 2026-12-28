import { useLocation, Routes } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function PageTransition({ children }) {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState('fadeIn');

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isMobile || prefersReducedMotion || location.pathname === displayLocation.pathname) {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      setTransitionStage('fadeOut');
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, displayLocation.pathname]);

  const isDesktopOrReducedMotion =
    typeof window === 'undefined' ||
    window.innerWidth >= 768 ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const activeLocation = isDesktopOrReducedMotion ? location : displayLocation;

  const handleAnimationEnd = () => {
    if (transitionStage === 'fadeOut') {
      setTransitionStage('fadeIn');
      setDisplayLocation(location);
    }
  };

  return (
    <div
      onTransitionEnd={handleAnimationEnd}
      className={`transition-opacity duration-300 ease-in-out ${
        transitionStage === 'fadeIn' ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <Routes location={activeLocation}>
        {children}
      </Routes>
    </div>
  );
}
