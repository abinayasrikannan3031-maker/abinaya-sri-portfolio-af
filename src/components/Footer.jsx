import { useLocation } from 'react-router-dom';
import { FaBehance, FaLinkedinIn, FaPaperPlane } from 'react-icons/fa';
import { motion } from 'framer-motion';

const PaperPlaneIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-[22px] h-[22px] md:w-[24px] md:h-[24px] shrink-0"
  >
    <path
      d="M21.5 2.5L2.5 10.7L9.7 13.4L18.4 6.1L11.2 14.9L11.1 20.8L14.8 16.5L19.1 19.3L21.5 2.5Z"
      fill="#A67B5B"
    />
  </svg>
);

const BehanceIcon = () => (
  <svg
    width="34"
    height="34"
    viewBox="0 0 34 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-[34px] h-[34px] shrink-0"
  >
    <circle cx="17" cy="17" r="17" fill="#A67B5B" />
    <path
      d="M14.12 16.17C14.74 15.86 15.17 15.32 15.17 14.43C15.17 12.82 13.97 12.1 12.37 12.1H7.9V21.74H12.56C14.43 21.74 15.65 20.82 15.65 18.89C15.65 17.64 15.08 16.58 14.12 16.17ZM10.01 13.86H11.98C12.71 13.86 13.21 14.08 13.21 14.84C13.21 15.56 12.74 15.88 12.06 15.88H10.01V13.86ZM12.14 20H10.01V17.46H12.2C13.06 17.46 13.59 17.81 13.59 18.74C13.59 19.65 12.99 20 12.14 20ZM22.45 12.46H18.49V13.73H22.45V12.46ZM20.53 14.44C18.31 14.44 16.82 16.05 16.82 18.18C16.82 20.55 18.23 21.9 20.53 21.9C22.27 21.9 23.48 21.09 23.98 19.58H22.14C21.88 20.17 21.25 20.47 20.61 20.47C19.5 20.47 18.84 19.83 18.81 18.69H24.1C24.22 16.22 22.97 14.44 20.53 14.44ZM18.83 17.34C18.92 16.44 19.55 15.86 20.49 15.86C21.48 15.86 22.05 16.45 22.11 17.34H18.83Z"
      fill="#FFFFFF"
    />
  </svg>
);

const LinkedInIcon = () => (
  <svg
    width="34"
    height="34"
    viewBox="0 0 34 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-[34px] h-[34px] shrink-0"
  >
    <circle cx="17" cy="17" r="17" fill="#A67B5B" />
    <path
      d="M12.92 14.46H10.17V22.74H12.92V14.46ZM11.55 10.22C10.67 10.22 9.95 10.94 9.95 11.82C9.95 12.7 10.67 13.42 11.55 13.42C12.43 13.42 13.15 12.7 13.15 11.82C13.15 10.94 12.43 10.22 11.55 10.22ZM24.05 17.99C24.05 15.56 22.75 14.23 20.67 14.23C19.34 14.23 18.42 14.96 18.02 15.61H17.98V14.46H15.35V22.74H18.1V18.64C18.1 17.56 18.31 16.51 19.65 16.51C20.97 16.51 21.3 17.74 21.3 18.71V22.74H24.05V17.99Z"
      fill="#FFFFFF"
    />
  </svg>
);

const Footer = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const useRedesignedFooter =
    isHome ||
    location.pathname === '/work/autistem' ||
    location.pathname === '/work/wealthified' ||
    location.pathname === '/work/home-maintenance' ||
    location.pathname === '/about';

  if (useRedesignedFooter) {
    return (
      <footer className="w-full flex flex-col font-sans">
        {/* Main Light Blue Footer */}
        <div className="w-full bg-[#DCEFF5] py-7 md:py-0 md:min-h-[82px] flex items-center">
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-14 lg:px-[116px] flex flex-col md:flex-row justify-between items-center gap-5 md:gap-6">
            {/* Left Side: Paper plane + Say "hello" + email */}
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-7 text-center md:text-left">
              <div className="inline-flex items-center gap-2.5 md:gap-3">
                <PaperPlaneIcon />
                <span className="text-[15px] md:text-[16px] text-[#111111] font-normal">
                  Say <span className="font-semibold text-[#3B261C]">&ldquo;hello&rdquo;</span>
                </span>
              </div>
              <a
                href="mailto:abinaya.sri.uxi@gmail.com"
                className="text-[15px] md:text-[16px] font-semibold text-[#111111] hover:opacity-70 transition-opacity duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C] rounded-sm"
              >
                abinaya.sri.uxi@gmail.com
              </a>
            </div>

            {/* Right Side: Social icons + Copyright */}
            <div className="flex flex-col md:flex-row items-center gap-2.5 md:gap-6">
              <div className="flex items-center justify-center gap-3">
                <a
                  href="https://www.behance.net/abinayakannan2"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance profile"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 rounded-full transition-transform duration-200 hover:scale-105 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
                >
                  <BehanceIcon />
                </a>
                <a
                  href="https://www.linkedin.com/in/abinayasri-designer"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 rounded-full transition-transform duration-200 hover:scale-105 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
                >
                  <LinkedInIcon />
                </a>
              </div>
              <span className="text-[14px] md:text-[15px] font-normal text-[#555555] tracking-[0.005em] whitespace-nowrap">
                &copy; 2026 Abinaya!
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Deep Coffee Bar — Vertical Text Recycling Loop */}
        <div
          className="bottom-bar-loop w-full bg-[#3B261C] min-h-[48px] py-3.5 md:py-0 md:h-[48px] px-5 md:px-4 flex items-center justify-center overflow-hidden"
          title="Hover to pause"
        >
          <p className="bottom-bar-loop-text text-center uppercase text-[11px] sm:text-[12px] md:text-[13px] font-normal text-[#F7FAFA] tracking-[0.025em] md:tracking-[0.08em] leading-[1.6] md:leading-[1.45]">
            From pixels to production &mdash; designed by me, powered by curiosity, and brought to life with Google
            Antigravity.
          </p>
        </div>
      </footer>
    );
  }

  // Existing non-homepage footer preserved unchanged
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full flex flex-col font-sans"
    >
      {/* Main Dark Brown Footer */}
      <div className="w-full bg-[#4B2307] h-auto md:h-[60px] flex items-center">
        <div className="w-full h-full max-w-[1920px] mx-auto px-6 md:px-[80px] flex flex-col md:flex-row justify-between items-center py-4 md:py-0">
          {/* Left Side: Contact */}
          <div className="flex flex-col md:flex-row items-center h-full gap-2 md:gap-6">
            <div className="flex items-center gap-2.5">
              <FaPaperPlane className="text-[#E3A12E] text-lg" />
              <span className="text-[#FFF8DC] text-[14px] tracking-wide font-light">
                Say <span className="font-semibold">&quot;Hello&quot;</span>
              </span>
            </div>
            <a
              href="mailto:abinaya.sri.uxi@gmail.com"
              className="text-[#FFF8DC] text-[13px] font-light md:hover:text-[#E3A12E] transition-colors duration-250"
            >
              abinaya.sri.uxi@gmail.com
            </a>
          </div>

          {/* Right Side: Socials & Copyright */}
          <div className="flex flex-col md:flex-row items-center h-full gap-3 md:gap-6 mt-2 md:mt-0">
            <div className="flex items-center gap-3">
              <a
                href="https://www.behance.net/abinayakannan2"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Behance"
                className="w-[36px] h-[36px] md:w-[28px] md:h-[28px] rounded-full bg-[#E3A12E] flex items-center justify-center text-[#4B2307] md:hover:brightness-110 md:hover:scale-105 transition-all duration-250"
              >
                <FaBehance className="text-[16px] md:text-[14px] md:translate-y-[0.5px]" />
              </a>
              <a
                href="https://www.linkedin.com/in/abinayasri-designer"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-[36px] h-[36px] md:w-[28px] md:h-[28px] rounded-full bg-[#E3A12E] flex items-center justify-center text-[#4B2307] md:hover:brightness-110 md:hover:scale-105 transition-all duration-250"
              >
                <FaLinkedinIn className="text-[15px] md:text-[13px] md:translate-y-[0.5px]" />
              </a>
            </div>
            <span className="text-[#FFF8DC] text-[13px] font-light tracking-wide">
              © 2026 Abinaya
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Gold Strip */}
      <div className="w-full h-[36px] bg-[#E3A12E] flex justify-center items-center">
        <span className="text-[#4B2307] text-[12px] font-semibold">Made with Google Antigravity.</span>
      </div>
    </motion.footer>
  );
};

export default Footer;
