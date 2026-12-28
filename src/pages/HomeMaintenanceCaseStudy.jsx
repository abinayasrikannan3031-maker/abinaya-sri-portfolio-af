import { motion, useReducedMotion } from 'framer-motion';
import CaseStudyMetaGrid from '../components/CaseStudyMetaGrid';

import ui1 from '../assets/home_maintenance_case_study/UI---1.png';
import ui2 from '../assets/home_maintenance_case_study/UI---2.png';
import ui3 from '../assets/home_maintenance_case_study/UI---3.png';
import ui4 from '../assets/home_maintenance_case_study/UI---4.png';
import ui5 from '../assets/home_maintenance_case_study/UI---5.png';

// Note: Existing W-1920.png reference accidentally displayed Autistem category pill labels;
// reusing the original Home Maintenance category tags from the project here.
const TAGS = [
  'Home Repairs',
  'Service Marketplace',
  'Booking System',
  'Location Tracking',
  'Customer Support',
  'Mobile Experience',
];

const METADATA = [
  {
    label: 'MY ROLE',
    lines: ['UX/UI Designer'],
  },
  {
    label: 'DELIVERABLES',
    lines: ['User Flows', 'User Research', 'Wireframes', 'UI Design', 'Interactive Prototype'],
  },
  {
    label: 'PROJECT TYPE',
    lines: ['Individual Case Study'],
  },
  {
    label: 'YEAR',
    lines: ['2025'],
  },
];

const RESIDENT_CHALLENGES_COL_1 = [
  'Difficulty finding reliable service providers.',
  'Delayed communication and service updates.',
  'Lack of maintenance history',
];

const RESIDENT_CHALLENGES_COL_2 = [
  'Limited visibility into booking progress.',
  'Unclear service availability and schedules.',
  'Difficulty accessing emergency services.',
];

const USER_JOURNEY_STEPS = [
  'Discover Services',
  'Select a Service',
  'Schedule & Book',
  'Track Service Progress',
  'Service Completion',
  'Ratings & Feedback',
];

const DISCOVERY_HIGHLIGHTS = [
  {
    title: 'Personalized Home Experience',
    description:
      'A centralized home screen helps residents discover popular services, relevant offers, and essential maintenance options.',
  },
  {
    title: 'Organized Service Categories',
    description: 'Clearly categorized services and recognizable icons make finding the right service easier.',
  },
  {
    title: 'Flexible Service Customization',
    description:
      'Residents can personalize their bookings by selecting additional services based on their individual needs.',
  },
  {
    title: 'Simplified Booking Experience',
    description:
      'Clear pricing, structured service information, and a prominent booking action guide users towards completing their requests.',
  },
];

const FINAL_EXPERIENCE_HIGHLIGHTS = [
  {
    title: 'Detailed Service Information',
    description: 'Rich imagery, clear descriptions, and visible pricing help residents understand services before booking.',
  },
  {
    title: 'Visual Service Discovery',
    description: 'An image-driven browsing experience makes exploring home maintenance services more engaging and intuitive.',
  },
  {
    title: 'Service Provider Profiles',
    description:
      'Structured profiles, ratings, and previous work samples help residents make informed booking decisions.',
  },
  {
    title: 'Seamless Booking',
    description:
      'Prominent booking actions and consistent interactions create a straightforward service selection experience.',
  },
];

const IMPACT_POINTS = [
  'Simplified service discovery and booking.',
  'Clearer service information and pricing.',
  'Improved visual consistency across screens.',
  'Greater visibility into service provider information.',
  'A more organized home maintenance experience.',
];

const Reveal = ({ children, className = '', delay = 0 }) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const TwoColumnRow = ({ heading, children, className = '' }) => (
  <Reveal
    className={`w-full grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 lg:gap-[64px] items-start ${className}`}
  >
    <div className="md:col-span-5">
      <h2 className="text-[26px] sm:text-[30px] md:text-[32px] lg:text-[36px] font-medium text-[#1E1D1B] leading-[1.24] tracking-[-0.015em]">
        {heading}
      </h2>
    </div>
    <div className="md:col-span-7 flex flex-col gap-5 text-[15px] sm:text-[16px] md:text-[17px] font-normal text-[#3F3E3B] leading-[1.72]">
      {children}
    </div>
  </Reveal>
);

const ShowcaseImage = ({ src, alt, width, height, priority = false }) => (
  <Reveal className="w-full">
    <figure className="w-full">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className="w-full h-auto block select-none"
      />
    </figure>
  </Reveal>
);

const TagPill = ({ label }) => (
  <span className="inline-flex items-center justify-center shrink-0 h-[40px] md:h-[44px] px-5 md:px-7 bg-[#66432D] text-[#FFFFFF] text-[14px] md:text-[15px] font-normal tracking-[0.005em] rounded-[8px] shadow-[0_3px_10px_rgba(59,38,28,0.18)] whitespace-nowrap">
    {label}
  </span>
);

const JourneyArrow = () => (
  <svg
    viewBox="0 0 16 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-4 h-5 text-[#66432D]"
  >
    <path
      d="M8 2V17M8 17L3.5 12.5M8 17L12.5 12.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const HomeMaintenanceCaseStudy = () => {
  return (
    <div className="font-sans text-[#1E1D1B] bg-[#F7FAFA] w-full overflow-x-clip">
      <main className="w-full bg-[#F7FAFA] pt-10 sm:pt-12 md:pt-16 lg:pt-[72px] pb-14 sm:pb-16 md:pb-20 lg:pb-[96px]">
        {/* Hero Header */}
        <section className="portfolio-container">
          <h1 className="text-[40px] sm:text-[52px] md:text-[64px] lg:text-[78px] font-normal text-[#1E1D1B] leading-[1.08] tracking-[-0.02em]">
            Home Maintenance
          </h1>
          <p className="mt-4 sm:mt-5 md:mt-6 text-[15px] sm:text-[17px] md:text-[18px] font-normal text-[#5A5752] leading-[1.5]">
            Designing a Smarter Maintenance Experience for Apartment Residents
          </p>

          {/* UI---1: Hero Mockup */}
          <div className="mt-8 sm:mt-10 md:mt-12">
            <ShowcaseImage
              src={ui1}
              alt="HouseUp home maintenance mobile app brand showcase mockup"
              width={2936}
              height={1300}
              priority
            />
          </div>
        </section>

        {/* Seamless Infinite Horizontal Category Pill Marquee */}
        <section aria-label="Project tags" className="portfolio-container mt-10 sm:mt-12 md:mt-14">
          <div
            className="tag-marquee relative overflow-hidden py-3"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            }}
          >
            <div className="tag-marquee-track">
              <div className="flex items-center shrink-0 gap-4 md:gap-6 lg:gap-7 pr-4 md:pr-6 lg:pr-7">
                {TAGS.map((tag) => (
                  <TagPill key={tag} label={tag} />
                ))}
              </div>
              <div
                aria-hidden="true"
                className="flex items-center shrink-0 gap-4 md:gap-6 lg:gap-7 pr-4 md:pr-6 lg:pr-7"
              >
                {TAGS.map((tag) => (
                  <TagPill key={`${tag}-dup`} label={tag} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Shared Project Information Grid */}
        <CaseStudyMetaGrid items={METADATA} />

        {/* Narrative & UI Showcase Sequence */}
        <div className="portfolio-container mt-16 sm:mt-20 md:mt-24 lg:mt-[104px] flex flex-col gap-16 sm:gap-20 md:gap-24 lg:gap-[104px]">
          {/* Project Overview */}
          <TwoColumnRow heading="Project Overview">
            <p>
              HouseUp is a mobile application designed to simplify everyday home maintenance by
              connecting residents with essential home services.
            </p>
            <p>
              The experience brings{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                service discovery, booking, request tracking, and customer support
              </strong>{' '}
              into one centralized platform.
            </p>
          </TwoColumnRow>

          {/* Product Goal */}
          <TwoColumnRow heading="Product Goal">
            <p>
              To create a{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                simple, reliable, and transparent home maintenance experience
              </strong>{' '}
              that helps residents find suitable services, schedule appointments, and manage
              maintenance requests with confidence.
            </p>
          </TwoColumnRow>

          {/* What Was The Challenge? */}
          <TwoColumnRow heading="What Was The Challenge?">
            <p>
              Managing home maintenance can be frustrating when residents struggle to find reliable
              service providers, schedule appointments, and track service progress.
            </p>
            <p>
              Fragmented communication and limited visibility into service requests can create
              unnecessary delays and uncertainty.
            </p>
            <p>
              The challenge was to transform these disconnected processes into a{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                convenient, accessible, and intuitive mobile experience.
              </strong>
            </p>
          </TwoColumnRow>

          {/* UI---2: Onboarding Screens */}
          <ShowcaseImage
            src={ui2}
            alt="HouseUp mobile onboarding screens featuring Welcome to HouseUp, Quick Emergency Bookings, and Tailor Your Experience"
            width={2968}
            height={1332}
          />

          {/* User Research & Insights */}
          <TwoColumnRow heading="User Research & Insights">
            <p>
              The design exploration focused on understanding the everyday challenges residents face
              when managing home maintenance.
            </p>
            <div className="flex flex-col gap-3">
              <h3 className="text-[15px] sm:text-[16px] md:text-[17px] font-semibold text-[#1E1D1B]">
                Everyday Challenges Faced by Residents
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                <ul className="list-disc pl-5 flex flex-col gap-2">
                  {RESIDENT_CHALLENGES_COL_1.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ul className="list-disc pl-5 flex flex-col gap-2">
                  {RESIDENT_CHALLENGES_COL_2.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p>Users needed a solution that provides :</p>
            <p>
              Residents need more than a service booking platform — they need a{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                reliable and convenient way to manage their everyday home maintenance responsibilities.
              </strong>
            </p>
            <p>
              The experience prioritizes easy service discovery, flexible scheduling, transparent
              booking updates, and quick access to emergency assistance.
            </p>
          </TwoColumnRow>

          {/* User Journey */}
          <TwoColumnRow heading="User Journey">
            <div className="w-full md:w-auto flex flex-col items-center md:items-start gap-2.5">
              {USER_JOURNEY_STEPS.map((step, index) => (
                <div key={step} className="flex flex-col items-center gap-2.5 w-[200px]">
                  <span className="text-[15px] sm:text-[16px] md:text-[17px] font-normal text-[#3F3E3B] text-center">
                    {step}
                  </span>
                  {index < USER_JOURNEY_STEPS.length - 1 && <JourneyArrow />}
                </div>
              ))}
            </div>
          </TwoColumnRow>

          {/* Designing the Solution */}
          <TwoColumnRow heading="Designing the Solution">
            <p>
              HouseUp transforms fragmented home maintenance activities into{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                one connected service experience.
              </strong>
            </p>
            <p>
              Personalized onboarding, intuitive service categories, simplified booking workflows, and
              emergency booking options are designed to reduce unnecessary effort.
            </p>
            <p>
              The visual experience combines friendly illustrations, calming colors, and clear
              interactions to make home maintenance feel approachable and manageable.
            </p>
          </TwoColumnRow>

          {/* UI---3: Discovery, Categories & Service Customization */}
          <ShowcaseImage
            src={ui3}
            alt="HouseUp mobile screens showing home discovery, categorized services grid, and service customization flow"
            width={2968}
            height={1332}
          />

          {/* Simplifying Service Discovery & Booking */}
          <TwoColumnRow heading="Simplifying Service Discovery & Booking">
            <div className="flex flex-col gap-6">
              {DISCOVERY_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="flex flex-col gap-2">
                  <h3 className="text-[15px] sm:text-[16px] md:text-[17px] font-semibold text-[#1E1D1B]">
                    {item.title}
                  </h3>
                  <ul className="list-disc pl-5">
                    <li>{item.description}</li>
                  </ul>
                </div>
              ))}
            </div>
          </TwoColumnRow>

          {/* Wireframes & Exploration */}
          <TwoColumnRow heading="Wireframes & Exploration">
            <p>
              Early wireframes helped explore{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                service discovery, navigation patterns, and booking workflows
              </strong>{' '}
              before moving into high-fidelity designs.
            </p>
            <p>
              The exploration focused on organizing information, simplifying interactions, and
              creating a consistent mobile experience.
            </p>
          </TwoColumnRow>

          {/* Visual Design System */}
          <TwoColumnRow heading="Visual Design System">
            <p>
              The visual identity combines{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                muted teal, soft blush tones, expressive imagery, and clean typography
              </strong>{' '}
              to create a welcoming home maintenance experience.
            </p>
            <p>
              Consistent colors, reusable components, recognizable icons, and structured spacing
              establish a cohesive visual language across the application.
            </p>
          </TwoColumnRow>

          {/* UI---4: Service Details, All Services & Provider Profile */}
          <ShowcaseImage
            src={ui4}
            alt="HouseUp mobile screens displaying detailed service booking, visual service browsing, and service provider profile gallery"
            width={2968}
            height={1332}
          />

          {/* Final Experience */}
          <TwoColumnRow heading="Final Experience">
            <div className="flex flex-col gap-6">
              {FINAL_EXPERIENCE_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="flex flex-col gap-1.5">
                  <h3 className="text-[15px] sm:text-[16px] md:text-[17px] font-semibold text-[#1E1D1B]">
                    {item.title}
                  </h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </TwoColumnRow>

          {/* UI---5: Room Selection, Location Map, Profile & In-App Chat */}
          <ShowcaseImage
            src={ui5}
            alt="HouseUp mobile screens showing room-based service selection, interactive location map address form, user profile, and in-app chat support"
            width={2968}
            height={1332}
          />

          {/* Creating a Connected Service Experience */}
          <TwoColumnRow heading="Creating a Connected Service Experience">
            <p>
              HouseUp extends beyond service booking by connecting{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                location-based services, personalized profiles, and in-app communication
              </strong>{' '}
              within one mobile experience.
            </p>
            <p>
              Clear service selection, intuitive location inputs, and direct communication are
              designed to make coordinating home maintenance more convenient and transparent.
            </p>
          </TwoColumnRow>

          {/* Product Impact */}
          <TwoColumnRow heading="Product Impact">
            <p>
              HouseUp brings everyday home maintenance into a{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                connected, approachable, and user-centered mobile experience.
              </strong>
            </p>
            <div className="flex flex-col gap-3">
              <h3 className="text-[15px] sm:text-[16px] md:text-[17px] font-semibold text-[#1E1D1B]">
                Creating a Better Everyday Service Experience
              </h3>
              <ul className="list-disc pl-5 flex flex-col gap-1.5">
                {IMPACT_POINTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <p>
              The design aims to reduce uncertainty and build confidence throughout the service
              booking journey.
            </p>
          </TwoColumnRow>

          {/* Designing for Everyday Life: What I Learned */}
          <TwoColumnRow heading="Designing for Everyday Life: What I Learned">
            <p>
              Working on HouseUp strengthened my understanding of{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                user-centered design, service design, and simplifying everyday user journeys.
              </strong>
            </p>
            <p>
              The project helped me explore how visual hierarchy, intuitive navigation, and
              thoughtful interactions can transform complex service requirements into approachable
              digital experiences.
            </p>
            <p>
              I learned that{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                meaningful design is not just about simplifying tasks — it is about creating
                convenience, confidence, and trust in everyday life.
              </strong>
            </p>
          </TwoColumnRow>
        </div>
      </main>
    </div>
  );
};

export default HomeMaintenanceCaseStudy;
