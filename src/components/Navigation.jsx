import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import spiralLogo from '../assets/homepage/Spiral - logo.png';

const ArrowUpRight = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ActiveUnderline = () => (
  <span
    aria-hidden="true"
    className="absolute left-0 right-0 -bottom-[8px] flex items-center gap-[3px]"
  >
    <span className="h-[3.5px] flex-1 rounded-full bg-[#3B261C]" />
    <span className="h-[4px] w-[4px] shrink-0 rounded-full bg-[#3B261C]" />
  </span>
);

const OrganicBrandBackdrop = () => (
  <svg
    viewBox="0 0 180 62"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    preserveAspectRatio="none"
    className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
    style={{
      filter: 'drop-shadow(0 8px 18px rgba(59, 38, 28, 0.08)) drop-shadow(0 2px 6px rgba(59, 38, 28, 0.04))',
    }}
  >
    <defs>
      <linearGradient id="brand-soft-surface" x1="0" y1="0" x2="180" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D4E8D7" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#DCEFF5" stopOpacity="0.82" />
      </linearGradient>
    </defs>
    <path
      d="M32 5C51 5 67 11 93 11C118 11 135 9 152 12C167 14.5 175 23 175 33.5C175 44.5 165 53 147 52C128 51 112 47 87 49.5C64 52 50 57 32 57C14 57 5 46 5 31C5 16 14 5 32 5Z"
      fill="url(#brand-soft-surface)"
      stroke="#FFFFFF"
      strokeOpacity="1"
      strokeWidth="0.5"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

const RESUME_URL = '/resume/ABINAYA%20SRI%20KB_%20Resume.pdf';
const WHATSAPP_URL = 'https://wa.me/917010933667';

export default function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMobileNavClick = () => {
    setIsMenuOpen(false);
  };

  const handleWorkClick = (e) => {
    e.preventDefault();
    handleMobileNavClick();
    setActiveSection('work');
    if (location.pathname === '/') {
      const workEl = document.getElementById('work');
      if (workEl) workEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#work');
    }
  };

  useEffect(() => {
    const updateActiveState = () => {
      if (location.pathname.startsWith('/work')) {
        setActiveSection('work');
        return;
      }
      if (location.pathname === '/about') {
        setActiveSection('about');
        return;
      }
      if (location.pathname === '/') {
        const workEl = document.getElementById('work');
        const isAtOrPastWork = workEl
          ? workEl.getBoundingClientRect().top <= window.innerHeight * 0.45
          : window.scrollY >= window.innerHeight * 0.65;
        setActiveSection(isAtOrPastWork ? 'work' : '');
        return;
      }
      setActiveSection('');
    };

    const initTimer = setTimeout(updateActiveState, 0);

    if (location.pathname !== '/') {
      return () => clearTimeout(initTimer);
    }

    window.addEventListener('scroll', updateActiveState, { passive: true });
    window.addEventListener('resize', updateActiveState, { passive: true });

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener('scroll', updateActiveState);
      window.removeEventListener('resize', updateActiveState);
    };
  }, [location.pathname]);

  const getDesktopLinkClasses = (key) => {
    const isActive = activeSection === key;
    return [
      'relative text-[15px] leading-none transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C] rounded-sm whitespace-nowrap',
      isActive
        ? 'font-semibold text-[#101111]'
        : 'font-normal text-[#2C2A28] hover:text-[#3B261C]',
    ].join(' ');
  };

  const getMobileLinkClasses = (key) => {
    const isActive = activeSection === key;
    return [
      'relative min-h-[44px] w-fit mx-auto px-1 flex items-center justify-center text-[15px] leading-none transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C] rounded-sm',
      isActive
        ? 'font-semibold text-[#101111]'
        : 'font-normal text-[#2C2A28] hover:text-[#3B261C]',
    ].join(' ');
  };

  return (
    <header className="fixed top-[20px] left-0 right-0 z-[9999] pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-[48px] xl:px-[60px] flex items-center justify-between gap-4"
      >
        {/* Left Independent Floating Organic Brand Container */}
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            handleMobileNavClick();
          }}
          aria-label="It's abii. home"
          className="pointer-events-auto relative inline-flex w-fit items-center gap-[10px] h-[52px] md:h-[56px] pl-[18px] md:pl-[20px] pr-[22px] md:pr-[24px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C] rounded-full"
        >
          <OrganicBrandBackdrop />
          <img
            src={spiralLogo}
            alt=""
            width="32"
            height="31"
            className="relative z-10 w-[30px] h-[30px] md:w-[32px] md:h-[32px] object-contain animate-spiral-slow shrink-0"
          />
          <span className="relative z-10 text-[15px] md:text-[16px] leading-none tracking-[-0.01em] italic select-none whitespace-nowrap">
            <span className="font-normal text-[#555555]">It&apos;s </span>
            <span className="font-semibold text-[#2C2A28]">abii.</span>
          </span>
        </Link>

        {/* Right Independent Floating Navigation Container (Desktop & Tablet) */}
        <div className="pointer-events-auto relative hidden md:flex items-center h-[52px] md:h-[56px] pl-6 lg:pl-7 pr-2 gap-[24px] lg:gap-[28px] bg-[#DCEFF5]/70 backdrop-blur-md border border-white/95 shadow-[0_8px_24px_rgba(59,38,28,0.08),0_2px_8px_rgba(59,38,28,0.04)] rounded-full">
          <a href="/#work" onClick={handleWorkClick} className={getDesktopLinkClasses('work')}>
            Work
            {activeSection === 'work' && <ActiveUnderline />}
          </a>
          <Link to="/about" className={getDesktopLinkClasses('about')}>
            About
            {activeSection === 'about' && <ActiveUnderline />}
          </Link>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={getDesktopLinkClasses('resume')}
          >
            Resume
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group/talk inline-flex items-center justify-center gap-1.5 h-[38px] md:h-[40px] px-4 lg:px-5 rounded-full bg-[#3B261C] hover:bg-[#4D3326] text-white text-[14px] lg:text-[15px] font-medium leading-none transition-colors duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B261C]"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/talk:translate-x-0.5 group-hover/talk:-translate-y-0.5" />
          </a>
        </div>

        {/* Right Independent Floating Menu Trigger (Mobile) */}
        <div className="pointer-events-auto md:hidden relative">
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            className="w-[52px] h-[52px] rounded-full bg-[#DCEFF5]/75 backdrop-blur-md border border-white/95 shadow-[0_8px_24px_rgba(59,38,28,0.08),0_2px_8px_rgba(59,38,28,0.04)] text-[#3B261C] text-[20px] flex items-center justify-center transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B261C]"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 top-[62px] w-[220px] p-4 bg-[#DCEFF5]/92 backdrop-blur-md border border-white/95 shadow-[0_12px_32px_rgba(59,38,28,0.12),0_4px_12px_rgba(59,38,28,0.06)] rounded-[24px] flex flex-col items-stretch gap-1">
              <a href="/#work" onClick={handleWorkClick} className={getMobileLinkClasses('work')}>
                <span className="relative">
                  Work
                  {activeSection === 'work' && <ActiveUnderline />}
                </span>
              </a>
              <Link to="/about" onClick={handleMobileNavClick} className={getMobileLinkClasses('about')}>
                <span className="relative">
                  About
                  {activeSection === 'about' && <ActiveUnderline />}
                </span>
              </Link>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleMobileNavClick}
                className={getMobileLinkClasses('resume')}
              >
                Resume
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleMobileNavClick}
                className="mt-2 inline-flex items-center justify-center gap-1.5 h-[40px] px-4 rounded-full bg-[#3B261C] hover:bg-[#4D3326] text-white text-[15px] font-medium leading-none transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B261C]"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
