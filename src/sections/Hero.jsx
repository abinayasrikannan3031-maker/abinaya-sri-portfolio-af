import heroBgGradient from '../assets/homepage/Home - BG gradient.png';
import profileImage from '../assets/profile-street.jpg';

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
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Hero() {
  const handleExploreClick = () => {
    const workEl = document.getElementById('work');
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="hero-viewport-height relative w-full overflow-hidden bg-[#FFFFFF] bg-no-repeat bg-cover bg-center pt-[92px] pb-[36px] sm:pt-[104px] sm:pb-[40px] md:pt-[124px] md:pb-[84px] lg:pt-[198px] xl:pt-[clamp(182px,11.15vw,214px)] xl:pb-[clamp(88px,8.28vw,159px)] flex items-start"
      style={{
        backgroundImage: `url("${heroBgGradient}")`,
      }}
    >
      <div className="portfolio-container flex flex-col items-start text-left">
        {/* Hero Heading — Exact 2-line proportional layout at 1280px–1920px */}
        <h1 className="w-full text-[25px] sm:text-[28px] md:text-[36px] lg:text-[40px] xl:text-[clamp(28px,calc(3.23vw-14px),48px)] font-normal text-[#555555] leading-[1.42] md:leading-[1.55] xl:leading-[1.8] tracking-[-0.01em]">
          <span className="xl:whitespace-nowrap">
            <span>Meet Abinaya Sri!</span>
            <span className="inline-block align-middle mx-2 sm:mx-2.5 md:mx-3.5 xl:mx-[clamp(12px,1.04vw,20px)] -translate-y-[2px] xl:-translate-y-[4px]">
              <span className="block w-[74px] h-[35px] sm:w-[88px] sm:h-[42px] md:w-[116px] md:h-[55px] lg:w-[132px] lg:h-[62px] xl:w-[clamp(112px,8.85vw,170px)] xl:h-[clamp(53px,4.17vw,80px)] rounded-[10px] sm:rounded-[12px] md:rounded-[16px] xl:rounded-[clamp(14px,1.04vw,20px)] border border-[#2C2A28] overflow-hidden bg-white">
                <img
                  src={profileImage}
                  alt="Abinaya Sri standing on a street"
                  className="w-full h-full object-cover object-center block"
                />
              </span>
            </span>
            <strong className="font-bold text-[#101111]">Product Designer</strong>{' '}
            <span>crafting meaningful digital</span>
          </span>
          <br className="hidden xl:inline" />{' '}
          <span className="xl:whitespace-nowrap">
            experiences and exploring AI, vibe coding, and creative experimentation.
          </span>
        </h1>

        {/* Supporting Description */}
        <p className="mt-4 sm:mt-5 md:mt-7 xl:mt-[clamp(22px,1.875vw,36px)] text-[15px] sm:text-[16px] md:text-[19px] xl:text-[clamp(17px,1.15vw,22px)] font-normal text-[#555555] leading-[1.58] md:leading-[1.55] max-w-[1160px]">
          A <strong className="font-semibold text-[#444444]">Visual Thinker</strong> by nature, an{' '}
          <strong className="font-semibold text-[#444444]">Experience Crafter</strong> by passion, and a
          problem-solver at heart — bringing meaningful
          <br className="hidden xl:inline" />{' '}
          ideas to life through thoughtful design.
        </p>

        {/* Previous Experience */}
        <div className="mt-4 sm:mt-5 md:mt-6 xl:mt-[clamp(22px,2.14vw,41px)] flex flex-col gap-0.5 md:gap-1 text-[15px] md:text-[17px] xl:text-[clamp(15px,0.94vw,18px)] leading-[1.5] md:leading-[1.45]">
          <p className="font-normal text-[#7E7972]">Previously,</p>
          <p className="font-semibold text-[#101111]">Product Designer @ Dexio LabX</p>
        </div>

        {/* CTA Buttons */}
        <div className="mt-5 sm:mt-6 md:mt-7 xl:mt-[clamp(28px,2.34vw,45px)] flex flex-wrap items-center gap-3 sm:gap-4 xl:gap-[20px]">
          <button
            type="button"
            onClick={handleExploreClick}
            className="group/cta inline-flex items-center justify-center gap-2 bg-[#3B261C] hover:bg-[#4D3326] text-white text-[14px] sm:text-[15px] xl:text-[16px] font-normal h-[44px] sm:h-[46px] xl:h-[50px] px-5 sm:px-[26px] rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
          >
            <span>Explore my work</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
          </button>

          <a
            href="/resume/ABINAYA%20SRI%20KB_%20Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-[#3B261C] bg-transparent hover:bg-[#3B261C]/5 text-[#2C2A28] text-[14px] sm:text-[15px] xl:text-[16px] font-normal h-[44px] sm:h-[46px] xl:h-[50px] px-6 sm:px-[28px] rounded-full transition-colors duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
          >
            View Resume
          </a>
        </div>

        {/* Availability Indicator */}
        <div className="mt-4 sm:mt-5 xl:mt-[clamp(18px,1.46vw,28px)] inline-flex items-center gap-2.5 md:gap-3">
          <span className="relative flex items-center justify-center w-[12px] h-[12px] shrink-0" aria-hidden="true">
            <span className="availability-pulse-ring absolute inset-0 rounded-full bg-[#4CAF4F]" />
            <span className="relative w-[12px] h-[12px] rounded-full bg-[#4CAF4F]" />
          </span>
          <span className="text-[14px] sm:text-[15px] xl:text-[16px] font-medium text-[#2C2A28] tracking-[-0.005em]">
            Open to new opportunities
          </span>
        </div>
      </div>
    </section>
  );
}
