import { motion, useReducedMotion } from 'framer-motion';
import CaseStudyMetaGrid from '../components/CaseStudyMetaGrid';

import ui1 from '../assets/wealthified_case_study/UI--1.png';
import ui2 from '../assets/wealthified_case_study/UI--2.png';
import ui4 from '../assets/wealthified_case_study/UI--4.png';
import ui5 from '../assets/wealthified_case_study/UI--5.png';
import ui6 from '../assets/wealthified_case_study/UI--6.png';
import ui7 from '../assets/wealthified_case_study/UI--7.png';
import ui8 from '../assets/wealthified_case_study/UI--8.png';
import ui9 from '../assets/wealthified_case_study/UI--9.png';
import uiM10 from '../assets/wealthified_case_study/UI--M-10.png';
import uiM11 from '../assets/wealthified_case_study/UI--M-11.png';
import uiM12 from '../assets/wealthified_case_study/UI--M-12.png';
import ui13 from '../assets/wealthified_case_study/UI--13.png';
import ui14 from '../assets/wealthified_case_study/UI--14.png';

const TAGS = [
  'FinTech',
  'Wealth Management',
  'Portfolio Management',
  'Dashboard Design',
  'Financial Analytics',
  'Web Application',
];

const METADATA = [
  {
    label: 'MY ROLE',
    lines: ['Product Designer'],
  },
  {
    label: 'DELIVERABLES',
    lines: [
      'User Flows & Wireframes',
      'High-Fidelity UI Design',
      'Design System',
      'Interactive Prototypes',
      'Developer Handoff',
    ],
  },
  {
    label: 'TEAM',
    lines: ['Senior Product Designer', 'Designers', 'Developers'],
  },
  {
    label: 'YEAR',
    lines: ['Oct 2025 — May 2026'],
  },
];

const DESIGN_IMPROVEMENTS = [
  'Simplified investment transaction workflows.',
  'Centralized order management.',
  'Clearer presentation of financial information.',
  'Expandable transaction details for easy review.',
  'Organized navigation across orders, cancelled transactions, redemptions, and drafts.',
  'Consistent and reusable interface components.',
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

const ShowcaseImage = ({ src, alt, priority = false }) => (
  <Reveal className="w-full">
    <figure className="w-full">
      <img
        src={src}
        alt={alt}
        width="2592"
        height="1432"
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

const WealthifiedCaseStudy = () => {
  return (
    <div className="font-sans text-[#1E1D1B] bg-[#F7FAFA] w-full overflow-x-clip">
      <main className="w-full bg-[#F7FAFA] pt-10 sm:pt-12 md:pt-16 lg:pt-[72px] pb-14 sm:pb-16 md:pb-20 lg:pb-[96px]">
        {/* Hero Header */}
        <section className="portfolio-container">
          <h1 className="text-[40px] sm:text-[52px] md:text-[64px] lg:text-[78px] font-normal text-[#1E1D1B] leading-[1.08] tracking-[-0.02em]">
            Wealthified
          </h1>
          <div className="mt-5 sm:mt-6 md:mt-7 flex flex-col gap-4 max-w-[1160px] text-[15px] sm:text-[17px] md:text-[18px] font-normal text-[#5A5752] leading-[1.6]">
            <p>Designing an intuitive wealth management experience for smarter financial decisions.</p>
            <p>
              Wealthified is a digital wealth management platform designed to help financial advisors and
              investors{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                track investments, monitor portfolio performance, and manage financial information.
              </strong>
            </p>
            <p>
              The design focuses on simplifying complex financial data through intuitive dashboards,
              structured workflows, and meaningful visual insights.
            </p>
          </div>
        </section>

        {/* Seamless Infinite Horizontal Category Pill Marquee with soft edge fade */}
        <section
          aria-label="Project tags"
          className="portfolio-container mt-10 sm:mt-12 md:mt-14"
        >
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

        {/* Metadata Grid — Shared across all case studies, aligned flush with title */}
        <CaseStudyMetaGrid items={METADATA} />

        {/* Narrative & UI Showcase Sequence */}
        <div className="portfolio-container mt-16 sm:mt-20 md:mt-24 lg:mt-[104px] flex flex-col gap-16 sm:gap-20 md:gap-24 lg:gap-[104px]">
          {/* Section 1 — Product Goal */}
          <TwoColumnRow heading="Product Goal">
            <p>
              To simplify wealth management by transforming complex financial data into{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                clear, actionable, and meaningful insights.
              </strong>
            </p>
            <p>
              The platform aims to help financial advisors and investors monitor portfolio performance,
              track investments, and make informed financial decisions through an intuitive digital
              experience.
            </p>
          </TwoColumnRow>

          {/* UI-1 */}
          <ShowcaseImage
            src={ui1}
            alt="VITTAE client overview dashboard showing client status pipeline, call summary, notes, goal planning, and quick financial metrics"
            priority
          />

          {/* Section 2 — Challenge */}
          <TwoColumnRow heading="What Was The Challenge?">
            <p>
              As Wealthified evolved, growing business requirements and new product features introduced
              greater complexity across the platform.
            </p>
            <p>
              The existing interfaces required improvements in{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                visual consistency, information hierarchy, and usability
              </strong>{' '}
              to accommodate complex financial data and workflows.
            </p>
            <p>
              The challenge was to redesign key experiences, introduce new functionalities, and simplify
              financial interactions while maintaining a consistent and scalable product experience.
            </p>
          </TwoColumnRow>

          {/* UI-2 */}
          <ShowcaseImage
            src={ui2}
            alt="VITTAE Executive Cart side panel empty state showing No Plans in Cart Yet over the client overview dashboard"
          />

          {/* Section 3 — Executive Cart */}
          <TwoColumnRow heading="Simplifying Financial Planning with Executive Cart">
            <p>
              The Executive Cart was designed to help financial advisors{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                organize and manage financial plans
              </strong>{' '}
              within the client management experience.
            </p>
            <p>
              The side-panel layout allows advisors to access the cart without leaving the client&apos;s
              profile, maintaining context and minimizing navigation effort.
            </p>
            <p>
              A clear empty state, meaningful illustration, and prominent call-to-action guide advisors
              towards creating a cart, making the experience{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                intuitive, focused, and easy to navigate.
              </strong>
            </p>
          </TwoColumnRow>

          {/* Note: UI--3.png from the source zip is completely blank/transparent (14.2 KB), so it is intentionally omitted rather than rendering an empty block. */}

          {/* Section 4 — Investment Transaction Selection */}
          <TwoColumnRow heading="Simplifying Investment Transaction Selection">
            <p>
              The Executive Cart provides financial advisors with a structured way to initiate different
              investment transactions, including{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                SIP, STP, SWP, and One-Time Investments.
              </strong>
            </p>
            <p>
              A compact dropdown brings these transaction options into a single interaction, allowing
              advisors to select the appropriate investment type without leaving the current workflow.
            </p>
          </TwoColumnRow>

          {/* UI-4 */}
          <ShowcaseImage
            src={ui4}
            alt="VITTAE Executive Cart Create Cart dropdown showing SIP, STP, SWP, and One Time transaction options"
          />

          {/* Section 5 — Streamlining Investment Workflows */}
          <TwoColumnRow heading="Streamlining Investment Transaction Workflows">
            <p>
              The Executive Cart simplifies investment transaction initiation by bringing{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                SIP, STP, SWP, and One-Time Investments
              </strong>{' '}
              into a single workflow.
            </p>
            <p>
              The STP creation form organizes complex financial inputs into structured sections, helping
              advisors configure investment details, transfer frequency, and fund selection.
            </p>
            <p>
              The <strong className="font-semibold text-[#1E1D1B]">Save as Draft and Create</strong>{' '}
              actions provide flexibility to review or complete transactions while maintaining the
              client&apos;s context.
            </p>
          </TwoColumnRow>

          {/* UI-5 */}
          <ShowcaseImage
            src={ui5}
            alt="VITTAE empty Create STP modal form with AMC name, folio number, amount, frequency, dates, bank account, and fund fields"
          />

          {/* Section 6 — Complex Financial Forms */}
          <TwoColumnRow heading="Simplifying Complex Financial Forms">
            <p>
              The STP configuration form transforms complex investment requirements into a{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                structured and manageable data-entry experience.
              </strong>
            </p>
            <p>
              Related fields are grouped logically, allowing financial advisors to configure investment
              amounts, transfer frequency, fund details, and bank account information within a single
              interface.
            </p>
            <p>
              Clear field labels, consistent input components, and distinct action buttons are designed
              to{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                reduce cognitive load and support accurate transaction configuration.
              </strong>
            </p>
          </TwoColumnRow>

          {/* UI-6 */}
          <ShowcaseImage
            src={ui6}
            alt="VITTAE filled Create STP modal form displaying configured investment amount, frequency, dates, bank account, and mutual fund schemes"
          />

          {/* Section 7 — Flexible Investment Configurations */}
          <TwoColumnRow heading="Designing Flexible Investment Configurations">
            <p>
              The STP configuration interface allows financial advisors to define{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                investment amounts, transfer frequency, date ranges, and fund selections
              </strong>{' '}
              within a structured form.
            </p>
            <p>
              The <strong className="font-semibold text-[#1E1D1B]">Add Another</strong> option supports
              additional fund configurations, while Save as Draft and Create actions provide flexibility
              in managing the transaction workflow.
            </p>
            <p>
              The design balances complex financial requirements with clear information hierarchy and
              consistent interactions.
            </p>
          </TwoColumnRow>

          {/* UI-7 */}
          <ShowcaseImage
            src={ui7}
            alt="VITTAE STP investment configuration form highlighting Add Another fund option, Save As Draft, and Create actions"
          />

          {/* Section 8 — Transaction Review & Completion */}
          <TwoColumnRow heading="Supporting Transaction Review & Completion">
            <p>
              The completed STP form allows financial advisors to review investment details before
              proceeding with transaction creation.
            </p>
            <p>
              The <strong className="font-semibold text-[#1E1D1B]">Save as Draft</strong> option
              provides flexibility to continue later, while the{' '}
              <strong className="font-semibold text-[#1E1D1B]">Create</strong> action establishes a
              clear path towards completion.
            </p>
            <p>
              The design prioritizes clarity and user control when handling important financial
              information.
            </p>
          </TwoColumnRow>

          {/* UI-8 */}
          <ShowcaseImage
            src={ui8}
            alt="VITTAE Create STP modal displaying additional fund selection rows for configuring multiple scheme transfers"
          />

          {/* UI-9 */}
          <ShowcaseImage
            src={ui9}
            alt="VITTAE Executive Cart Orders tab listing scheduled STP orders with fund values, expiry tags, and quick action menus"
          />

          {/* Section 9 — Seamless Transaction Management */}
          <TwoColumnRow heading="Creating a Seamless Transaction Management Experience">
            <p>
              Once an investment plan is created, the Executive Cart provides a centralized space for
              financial advisors to{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                view, organize, and manage transactions.
              </strong>
            </p>
            <p>
              The tab-based navigation separates different transaction categories, while structured
              information and clear action controls make individual plans easier to access and manage.
            </p>
            <p>
              The design connects{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                transaction creation and management within a consistent workflow,
              </strong>{' '}
              reducing unnecessary navigation and maintaining client context.
            </p>
          </TwoColumnRow>

          {/* UI-M-10 */}
          <ShowcaseImage
            src={uiM10}
            alt="VITTAE mobile app screens showing Mutual Funds discovery, investment type selection, and empty portfolio state"
          />

          {/* Section 10 — Mobile Investment Experience */}
          <TwoColumnRow heading="Simplifying the Mobile Investment Experience">
            <p>
              The Vittae mobile experience focuses on making investments more approachable through{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                clear financial information, intuitive navigation, and guided investment selection.
              </strong>
            </p>
            <p>
              Structured fund categories, simplified investment options, and meaningful empty states help
              users explore investment opportunities and understand their portfolios with greater
              clarity.
            </p>
          </TwoColumnRow>

          {/* Section 11 — Guided Investment Experience */}
          <TwoColumnRow heading="Creating a Guided Investment Experience">
            <p>
              The mobile investment experience was designed to simplify{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                fund exploration, financial analysis, and payment selection.
              </strong>
            </p>
            <p>
              Clear performance charts, structured fund information, and intuitive payment options help
              users understand investment opportunities and navigate financial decisions with greater
              confidence.
            </p>
            <p>
              The design prioritizes{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                financial clarity, simplicity, and user control
              </strong>{' '}
              throughout the investment experience.
            </p>
          </TwoColumnRow>

          {/* UI-M-11 */}
          <ShowcaseImage
            src={uiM11}
            alt="VITTAE mobile app screens showing one-time investment amount entry, payment method selection, and portfolio holdings"
          />

          {/* Section 12 — Investment & Portfolio Management */}
          <TwoColumnRow heading="Simplifying Investment & Portfolio Management">
            <p>
              The investment experience connects{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                one-time investments, payment selection, and portfolio tracking
              </strong>{' '}
              through a consistent mobile interface.
            </p>
            <p>
              Clear investment inputs and structured payment options guide users through the transaction
              process, while the portfolio dashboard presents investment values and returns in an
              organized format.
            </p>
            <p>
              The design focuses on{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                financial transparency, intuitive interactions, and user confidence
              </strong>{' '}
              throughout the investment journey.
            </p>
          </TwoColumnRow>

          {/* UI-M-12 */}
          <ShowcaseImage
            src={uiM12}
            alt="VITTAE mobile app screens showing financial milestones progress cards and one-time investment action screen"
          />

          {/* Section 13 — Financial Goals & Investment Actions */}
          <TwoColumnRow heading="Connecting Financial Goals with Investment Actions">
            <p>
              The milestone experience helps users{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                visualize financial goals, track progress, and understand their investment requirements
              </strong>{' '}
              through structured information and visual progress indicators.
            </p>
            <p>
              The one-time investment interface simplifies amount selection through predefined options
              and a clear call-to-action.
            </p>
            <p>
              The design aims to bridge the gap between{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                financial planning and investment decisions,
              </strong>{' '}
              making goal-based investing more approachable.
            </p>
          </TwoColumnRow>

          {/* UI-13 */}
          <ShowcaseImage
            src={ui13}
            alt="VITTAE Executive Cart showing expanded STP transaction details including AMC name, folio number, amount, frequency, dates, and bank account"
          />

          {/* Section 14 — Product Impact */}
          <TwoColumnRow heading="Product Impact">
            <p>
              The Executive Cart design established a{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                structured and consistent investment management experience
              </strong>{' '}
              for financial advisors.
            </p>
            <div className="flex flex-col gap-3">
              <p className="font-semibold text-[#1E1D1B]">Design improvements:</p>
              <ul className="list-disc pl-6 flex flex-col gap-1.5 text-[#3F3E3B]">
                {DESIGN_IMPROVEMENTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <p>
              These design improvements aim to reduce operational complexity and support efficient
              financial management.
            </p>
          </TwoColumnRow>

          {/* Section 15 — Reflection & Key Learnings */}
          <TwoColumnRow heading="Reflection & Key Learnings">
            <p>
              Working on Wealthified strengthened my understanding of{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                fintech product design, complex financial workflows, and scalable design solutions.
              </strong>
            </p>
            <p>
              The project helped me improve my requirement analysis, interaction design, and
              collaboration with developers while balancing user needs and evolving business
              requirements.
            </p>
            <p>
              I learned that meaningful financial experiences are built on{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                clarity, consistency, and trust,
              </strong>{' '}
              making complex information easier to understand and navigate.
            </p>
          </TwoColumnRow>

          {/* UI-14 */}
          <ShowcaseImage
            src={ui14}
            alt="VITTAE mobile app screens showing mutual fund performance chart with returns calculator, payment method selection, and tax savings fund list"
          />
        </div>
      </main>
    </div>
  );
};

export default WealthifiedCaseStudy;
