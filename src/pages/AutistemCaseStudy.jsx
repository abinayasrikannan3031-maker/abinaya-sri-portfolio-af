import { motion, useReducedMotion } from 'framer-motion';
import CaseStudyMetaGrid from '../components/CaseStudyMetaGrid';

import ui1 from '../assets/autistem_case_study/UI-1.png';
import ui2 from '../assets/autistem_case_study/UI-2.png';
import ui3 from '../assets/autistem_case_study/UI-3.png';
import ui4 from '../assets/autistem_case_study/UI-4-FOLWCHAT.png';
import ui5 from '../assets/autistem_case_study/UI-5.png';
import ui6 from '../assets/autistem_case_study/UI-6.png';
import ui7 from '../assets/autistem_case_study/UI-7.png';
import ui8 from '../assets/autistem_case_study/UI-8.png';

const TAGS = [
  'Autism Care',
  'AI-Powered Platform',
  'Records Management',
  'Daily Planning',
  'Care Coordination',
  'Mobile App',
];

const METADATA = [
  {
    label: 'MY ROLE',
    lines: ['Product Designer', 'Design, Visual Design, User', 'Flows, Rapid Prototyping'],
  },
  {
    label: 'DELIVERABLES',
    lines: ['User Flows', 'Design System', 'Interactive Prototypes', 'Developer Handoff'],
  },
  {
    label: 'TEAM',
    lines: ['Senior Product Designer', 'Designers', 'Product Managers', 'Developers'],
  },
  {
    label: 'YEAR',
    lines: ['2026'],
  },
];

const CHALLENGES = [
  {
    title: 'Fragmented Information',
    description: 'Important records and updates are scattered across multiple sources.',
  },
  {
    title: 'Complex Daily Routines',
    description: 'Managing activities, therapy sessions, and appointments requires continuous planning.',
  },
  {
    title: 'Communication Gaps',
    description: 'Coordinating information between parents, therapists, schools, and caregivers can be challenging.',
  },
  {
    title: 'Cognitive & Emotional Load',
    description: 'Multiple caregiving responsibilities can make everyday planning feel overwhelming.',
  },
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

const TwoColumnRow = ({ heading, uppercaseHeading = false, children, className = '' }) => (
  <Reveal
    className={`w-full grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 lg:gap-[64px] items-start ${className}`}
  >
    <div className="md:col-span-5">
      <h2
        className={`font-medium text-[#1E1D1B] leading-[1.24] tracking-[-0.015em] ${
          uppercaseHeading
            ? 'text-[22px] sm:text-[26px] md:text-[28px] lg:text-[32px] uppercase tracking-[0.01em]'
            : 'text-[26px] sm:text-[30px] md:text-[32px] lg:text-[36px]'
        }`}
      >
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
        width="2936"
        height="1300"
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

const AutistemCaseStudy = () => {
  return (
    <div className="font-sans text-[#1E1D1B] bg-[#F7FAFA] w-full overflow-x-hidden">
      <main className="w-full bg-[#F7FAFA] pt-10 sm:pt-12 md:pt-16 lg:pt-[72px] pb-14 sm:pb-16 md:pb-20 lg:pb-[96px]">
        {/* Hero Header */}
        <section className="portfolio-container">
          <h1 className="text-[40px] sm:text-[52px] md:text-[64px] lg:text-[78px] font-normal text-[#1E1D1B] leading-[1.08] tracking-[-0.02em]">
            Autistem LLM
          </h1>
          <p className="mt-4 sm:mt-5 md:mt-6 text-[15px] sm:text-[17px] md:text-[18px] font-normal text-[#5A5752] leading-[1.5]">
            Designing a Supportive Care Experience for Families with Autistic Children
          </p>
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
          {/* Section 1 — Problem */}
          <TwoColumnRow heading="WHAT WAS THE PROBLEM?" uppercaseHeading>
            <p>
              Parents and caregivers of children with autism often manage daily routines, therapy schedules,
              records, and behavioral observations across multiple disconnected platforms.
            </p>
            <p>
              This fragmented experience can increase{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                emotional stress, cognitive load, and difficulties in care coordination.
              </strong>
            </p>
            <p>
              The challenge was to design a centralized digital experience that simplifies caregiving
              responsibilities and makes essential information easily accessible.
            </p>
          </TwoColumnRow>

          {/* Section 2 — Challenges */}
          <TwoColumnRow heading="Understanding the Challenges of Daily Caregiving">
            <div className="flex flex-col gap-6 md:gap-7">
              {CHALLENGES.map((item) => (
                <div key={item.title} className="flex flex-col gap-1.5">
                  <h3 className="text-[15px] sm:text-[16px] md:text-[17px] font-semibold text-[#1E1D1B]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] sm:text-[16px] md:text-[17px] font-normal text-[#3F3E3B] leading-[1.65]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </TwoColumnRow>

          {/* UI-1 */}
          <ShowcaseImage
            src={ui1}
            alt="Autistem LLM onboarding screens showing child profile creation, welcome screen, and user profile confirmation"
            priority
          />

          {/* Section 3 — Parent & Caregiver Needs */}
          <TwoColumnRow heading="Understanding Parent & Caregiver Needs">
            <p>
              The design process focused on understanding the{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                practical and emotional needs of parents and caregivers
              </strong>{' '}
              managing everyday autism care.
            </p>
            <p>
              Caregivers need quick access to essential information, structured daily routines, organized
              records, and seamless coordination with their support networks.
            </p>
            <p>
              These needs guided the design towards{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                simpler navigation, reduced cognitive load, and accessible interactions,
              </strong>{' '}
              creating a more supportive caregiving experience.
            </p>
          </TwoColumnRow>

          {/* Section 4 — Design System */}
          <TwoColumnRow heading="Building a Consistent Caregiving Design System">
            <p>
              A consistent design system was developed to create a{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                cohesive, accessible, and scalable experience
              </strong>{' '}
              across the caregiving platform.
            </p>
            <p>
              Clear typography, calming colors, structured layouts, and reusable components were used to
              simplify interactions and maintain visual consistency.
            </p>
            <p>
              The design system also supported{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                efficient design iterations and seamless developer handoff,
              </strong>{' '}
              establishing a unified visual foundation across product features.
            </p>
          </TwoColumnRow>

          {/* Section 5 — Simplifying Workflows */}
          <TwoColumnRow heading="Simplifying Complex Caregiving Workflows">
            <p>
              Complex caregiving responsibilities were translated into{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                simple, structured, and intuitive user journeys.
              </strong>
            </p>
            <p>
              By centralizing daily routines, records, scheduling, and caregiver coordination, the
              experience was designed to reduce unnecessary steps and simplify access to essential
              information.
            </p>
            <p>
              Each workflow prioritizes{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                clarity, consistency, and ease of use,
              </strong>{' '}
              helping caregivers navigate their everyday responsibilities with greater confidence.
            </p>
          </TwoColumnRow>

          {/* UI-2 */}
          <ShowcaseImage
            src={ui2}
            alt="Autistem LLM health alerts and sensitivities, add contacts, and daily care plan home dashboard screens"
          />

          {/* Section 6 — Empathy & Accessibility */}
          <TwoColumnRow heading="Designing with Empathy & Accessibility">
            <p>
              Caregiving involves emotional and practical responsibilities that require a thoughtful
              approach to design.
            </p>
            <p>
              The experience prioritizes{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                clear visual hierarchy, readable typography, intuitive navigation, and accessible
                interactions
              </strong>{' '}
              to reduce cognitive load.
            </p>
            <p>
              Every design decision was guided by the goal of creating a calmer, more supportive digital
              experience for parents and caregivers.
            </p>
          </TwoColumnRow>

          {/* UI-3 */}
          <ShowcaseImage
            src={ui3}
            alt="Autistem LLM activity logging modal, Care Circle members list view, and interactive Genogram map view"
          />

          {/* Section 7 — Visualizing Care & Support Network */}
          <TwoColumnRow heading="Visualizing the Child’s Care & Support Network">
            <p>
              The <strong className="font-semibold text-[#1E1D1B]">Care Circle</strong> feature brings
              family members, therapists, and caregivers into one organized support network.
            </p>
            <p>
              The <strong className="font-semibold text-[#1E1D1B]">Genogram</strong> visually represents
              family relationships, while the{' '}
              <strong className="font-semibold text-[#1E1D1B]">Teamogram</strong> maps the broader
              caregiving and professional support network surrounding the child.
            </p>
            <p>
              These visual representations are designed to simplify relationship mapping, improve care
              coordination, and help caregivers understand their child’s support ecosystem.
            </p>
          </TwoColumnRow>

          {/* UI-4 */}
          <ShowcaseImage
            src={ui4}
            alt="Care Circle ecosystem diagram mapping family members, care professionals, and child information inputs to Genogram, Teamogram, and Care Circle outputs"
          />

          {/* UI-5 */}
          <ShowcaseImage
            src={ui5}
            alt="Autistem LLM weekly planner, medical and therapy records list, and add member screens"
          />

          {/* Section 8 — Organizing Everyday Care */}
          <TwoColumnRow heading="Organizing Everyday Care in One Place">
            <p>
              The experience brings{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                daily planning, record management, and caregiver collaboration
              </strong>{' '}
              into one connected platform.
            </p>
            <p>
              Structured layouts and clear interactions help caregivers manage appointments, access
              important documents, and expand their support network with ease.
            </p>
          </TwoColumnRow>

          {/* UI-6 */}
          <ShowcaseImage
            src={ui6}
            alt="Autistem LLM records upload menu, mobile document scanner camera view, and scanned page preview screens"
          />

          {/* Section 9 — Document Management */}
          <TwoColumnRow heading="Simplifying Document Management">
            <p>
              A simplified document upload experience allows caregivers to{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                scan, preview, and organize important records
              </strong>{' '}
              directly within the platform.
            </p>
            <p>
              The guided workflow reduces unnecessary steps and makes managing child-related documents
              more convenient.
            </p>
          </TwoColumnRow>

          {/* Section 10 — Structured Daily Care */}
          <TwoColumnRow heading="Supporting Structured Daily Care">
            <p>
              Autistem LLM brings daily routines, behavioral observations, scheduling, records, and
              caregiver collaboration into{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                one connected caregiving experience.
              </strong>
            </p>
            <p>
              Through structured workflows, intuitive navigation, and accessible information, the design
              aims to{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                reduce cognitive load and simplify everyday caregiving responsibilities,
              </strong>{' '}
              allowing caregivers to focus more on their child’s needs.
            </p>
          </TwoColumnRow>

          {/* Section 11 — Product Impact */}
          <TwoColumnRow heading="Product Impact">
            <p>
              My design contributions transformed complex caregiving requirements into a{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                structured, intuitive, and connected digital experience.
              </strong>
            </p>
            <p>
              Centralized caregiving workflows, visual relationship mapping, and reusable design
              components established a consistent foundation for everyday care management.
            </p>
            <p>
              Collaboration with the development team supported{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                design consistency, structured implementation, and efficient developer handoff.
              </strong>
            </p>
          </TwoColumnRow>

          {/* UI-7 */}
          <ShowcaseImage
            src={ui7}
            alt="Autistem LLM notifications list, emergency SOS countdown triggered screen, and SOS sent emergency contacts screen"
          />

          {/* Section 12 — Critical Moments */}
          <TwoColumnRow heading="Supporting Caregivers During Critical Moments">
            <p>
              The emergency SOS experience is designed to provide caregivers with{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                quick access to essential support during critical situations.
              </strong>
            </p>
            <p>
              Prominent emergency actions, clear visual hierarchy, and simplified interactions aim to
              reduce confusion when immediate assistance is needed.
            </p>
          </TwoColumnRow>

          {/* UI-8 */}
          <ShowcaseImage
            src={ui8}
            alt="Autistem LLM upload document form, admin settings profile, and child profile summary screens"
          />

          {/* Section 13 — Conclusion */}
          <TwoColumnRow heading="Conclusion">
            <p>
              Working on Autistem LLM strengthened my understanding of{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                empathy-driven design, accessibility, and simplifying complex user journeys.
              </strong>
            </p>
            <p>
              This project taught me how to translate real-world caregiving challenges into thoughtful
              digital experiences while balancing user needs, product requirements, and technical
              feasibility.
            </p>
            <p>
              I learned that{' '}
              <strong className="font-semibold text-[#1E1D1B]">
                meaningful design goes beyond visual aesthetics — it reduces complexity and supports
                people in their everyday lives.
              </strong>
            </p>
          </TwoColumnRow>
        </div>
      </main>
    </div>
  );
};

export default AutistemCaseStudy;
