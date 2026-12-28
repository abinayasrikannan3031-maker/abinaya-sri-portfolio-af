import { Link } from 'react-router-dom';
import autistemThumb from '../assets/homepage/project thumbnail - Autistem.png';
import wealthifiedThumb from '../assets/homepage/project thumbnail - Wealthified.png';
import homeMaintenanceThumb from '../assets/homepage/project thumbnail - Home maintenance.png';
import moreCaseStudiesThumb from '../assets/homepage/project thumbnail - case studies.png';

const BEHANCE_URL = 'https://www.behance.net/abinayakannan2';

const ArrowUpRight = ({ className = 'w-4 h-4' }) => (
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

const ProjectArrowButton = ({ to, label }) => (
  <Link
    to={to}
    aria-label={label}
    className="inline-flex items-center justify-center w-[64px] h-[42px] md:w-[68px] md:h-[44px] rounded-full bg-[#3B261C] text-white transition-colors duration-300 group-hover:bg-[#4D3326] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
  >
    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </Link>
);

const SelectedWork = () => {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="w-full bg-[#F7FAFA] pt-[64px] pb-[96px] sm:pt-[80px] sm:pb-[120px] md:pt-[108px] md:pb-[150px] min-[1680px]:pt-[126px] min-[1680px]:pb-[176px]"
    >
      <div className="portfolio-container">
        <h2
          id="selected-work-heading"
          className="italic font-semibold text-[32px] sm:text-[36px] md:text-[42px] leading-[1.2] tracking-[-0.015em] text-[#101111] mb-10 sm:mb-12 md:mb-[64px]"
        >
          Selected Work
        </h2>

        <div className="flex flex-col gap-16 sm:gap-20 md:gap-[112px] min-[1680px]:gap-[132px]">
          {/* Project 01 — Autistem LLM (Image left, Content right) */}
          <article className="group grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-[88px] items-start">
            <div className="md:col-span-7">
              <Link
                to="/work/autistem"
                aria-label="View Autistem LLM case study"
                className="block rounded-[22px] md:rounded-[28px] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
              >
                <img
                  src={autistemThumb}
                  alt="Autistem LLM caregiving platform mobile screens"
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.04]"
                />
              </Link>
            </div>

            <div className="md:col-span-5 flex flex-col items-start md:pt-[36px] lg:pt-[52px]">
              <p className="text-[13px] md:text-[14px] font-normal text-[#585858] tracking-[0.01em] mb-3 md:mb-4">
                Present - 2026
              </p>
              <h3 className="text-[28px] sm:text-[30px] md:text-[32px] font-semibold text-[#2C2A28] leading-[1.2] tracking-[-0.01em] mb-4">
                Autistem LLM
              </h3>
              <p className="text-[17px] sm:text-[19px] md:text-[21px] lg:text-[23px] font-normal text-[#555555] leading-[1.48] mb-7 md:mb-8 max-w-[400px]">
                An AI-powered caregiving platform that helps caregivers manage daily routines, health records,
                schedules, and support networks in one secure place.
              </p>
              <ProjectArrowButton to="/work/autistem" label="Open Autistem LLM case study" />
            </div>
          </article>

          {/* Project 02 — Wealthified (Content left, Image right) */}
          <article className="group grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-[88px] items-start">
            <div className="order-2 md:order-1 md:col-span-5 flex flex-col items-start md:pt-[36px] lg:pt-[52px]">
              <p className="text-[13px] md:text-[14px] font-normal text-[#585858] tracking-[0.01em] mb-3 md:mb-4">
                Live Project - 2025 - 2026
              </p>
              <h3 className="text-[28px] sm:text-[30px] md:text-[32px] font-semibold text-[#2C2A28] leading-[1.2] tracking-[-0.01em] mb-4">
                Wealthified
              </h3>
              <p className="text-[17px] sm:text-[19px] md:text-[21px] lg:text-[23px] font-normal text-[#555555] leading-[1.48] mb-7 md:mb-8 max-w-[400px]">
                Simplifying wealth management through intuitive dashboards, investment insights, portfolio tracking,
                and financial planning experiences.
              </p>
              <ProjectArrowButton to="/work/wealthified" label="Open Wealthified case study" />
            </div>

            <div className="order-1 md:order-2 md:col-span-7">
              <Link
                to="/work/wealthified"
                aria-label="View Wealthified case study"
                className="block rounded-[22px] md:rounded-[28px] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
              >
                <img
                  src={wealthifiedThumb}
                  alt="Wealthified wealth management dashboard screens"
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.04]"
                />
              </Link>
            </div>
          </article>

          {/* Projects 03 & 04 — Two-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 sm:gap-16 md:gap-[48px] lg:gap-[68px] items-start">
            {/* Project 03 — Home Maintenance */}
            <article className="group flex flex-col items-start">
              <Link
                to="/work/home-maintenance"
                aria-label="View Home Maintenance case study"
                className="block w-full rounded-[22px] md:rounded-[28px] overflow-hidden mb-7 md:mb-9 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
              >
                <img
                  src={homeMaintenanceThumb}
                  alt="Home Maintenance on-demand service mobile app screens"
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.04]"
                />
              </Link>

              <p className="text-[13px] md:text-[14px] font-normal text-[#585858] tracking-[0.01em] mb-3 md:mb-4">
                2025
              </p>
              <h3 className="text-[26px] sm:text-[28px] md:text-[32px] font-semibold text-[#2C2A28] leading-[1.2] tracking-[-0.01em] mb-4">
                Home Maintenance
              </h3>
              <p className="text-[17px] sm:text-[19px] md:text-[21px] lg:text-[23px] font-normal text-[#555555] leading-[1.48] mb-7 md:mb-8">
                An on-demand home service platform connecting homeowners with trusted professionals for repairs,
                maintenance, and everyday household needs.
              </p>
              <ProjectArrowButton to="/work/home-maintenance" label="Open Home Maintenance case study" />
            </article>

            {/* Project 04 — More Case Studies */}
            <article className="group flex flex-col items-start">
              <a
                href={BEHANCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View More Case Studies on Behance"
                className="block w-full rounded-[22px] md:rounded-[28px] overflow-hidden mb-7 md:mb-9 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
              >
                <img
                  src={moreCaseStudiesThumb}
                  alt="More UX and UI case studies showcase"
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.04]"
                />
              </a>

              <p className="text-[13px] md:text-[14px] font-normal text-[#585858] tracking-[0.01em] mb-3 md:mb-4">
                2025 - 2026
              </p>
              <h3 className="text-[26px] sm:text-[28px] md:text-[32px] font-semibold text-[#2C2A28] leading-[1.2] tracking-[-0.01em] mb-4">
                More Case Studies
              </h3>
              <p className="text-[17px] sm:text-[19px] md:text-[21px] lg:text-[23px] font-normal text-[#555555] leading-[1.48] mb-7 md:mb-8">
                A collection of UX/UI projects, product design explorations, and creative experiments across web and
                mobile experiences.
              </p>
              <p className="text-[18px] sm:text-[20px] md:text-[22px] font-normal text-[#555555]">
                View on{' '}
                <a
                  href={BEHANCE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#101111] underline underline-offset-4 decoration-[#101111] hover:opacity-75 transition-opacity duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C] rounded-sm"
                >
                  Behance
                </a>
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
