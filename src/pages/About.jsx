import { motion, useReducedMotion } from 'framer-motion';

import profileImage from '../assets/profile.jpg';
import leafDecoration from '../assets/about/about-leaf-decoration.svg';

import searchIcon from '../assets/about/mindset/search.svg';
import stacksIcon from '../assets/about/mindset/stacks.svg';
import cachedIcon from '../assets/about/mindset/cached.svg';
import starsIcon from '../assets/about/mindset/stars_2.svg';

import figmaLogo from '../assets/about/stack/Figma C-S.svg';
import chatgptLogo from '../assets/about/stack/ChatGPT C-S.svg';
import claudeLogo from '../assets/about/stack/Claude C-S.svg';
import antigravityLogo from '../assets/about/stack/Google Antigravity C-S.svg';
import vscodeLogo from '../assets/about/stack/VS Code C-S.svg';
import photoshopLogo from '../assets/about/stack/Photoshop C-S.svg';
import lovableLogo from '../assets/about/stack/Lovable C-S.svg';

import otc1 from '../assets/about/off-the-clock/off-the-clock-01-coffee.jpg';
import otc2 from '../assets/about/off-the-clock/off-the-clock-02-ocean.jpg';
import otc3 from '../assets/about/off-the-clock/off-the-clock-03-food.jpg';
import otc4 from '../assets/about/off-the-clock/off-the-clock-04-coding.jpg';
import otc5 from '../assets/about/off-the-clock/off-the-clock-05-window.jpg';
import otc6 from '../assets/about/off-the-clock/off-the-clock-06-beach.jpg';
import otc7 from '../assets/about/off-the-clock/off-the-clock-07-photography.jpg';
import otc8 from '../assets/about/off-the-clock/off-the-clock-08-cafe.jpg';
import otc9 from '../assets/about/off-the-clock/off-the-clock-09-reading.jpg';

const RESUME_URL = '/resume/ABINAYA%20SRI%20KB_%20Resume.pdf';
const WHATSAPP_URL = 'https://wa.me/917010933667';

const EXPERIENCE = [
  {
    role: 'Product Designer',
    company: 'Dexio LabX Pvt. Ltd',
    period: 'JAN 2026 – MAY 2026',
    description:
      'Promoted from intern to Product Designer within three months. Designed intuitive fintech and AI-powered experiences across web and mobile platforms, focusing on user flows, high-fidelity interfaces, design systems, and developer collaboration.',
  },
  {
    role: 'Product Design Intern',
    company: 'Dexio LabX Pvt. Ltd',
    period: 'OCT 2025 – DEC 2025',
    description:
      'Contributed to product design through wireframing, prototyping, UI exploration, and design system development, building practical experience in real-world product environments.',
  },
];

const MINDSET = [
  {
    icon: searchIcon,
    title: 'Understand Deeply',
    description: 'Start with real user needs, behaviour, and the bigger “why.”',
  },
  {
    icon: stacksIcon,
    title: 'Simplify with Purpose',
    description: 'Turn complex problems into clear, intuitive, and meaningful experiences.',
  },
  {
    icon: cachedIcon,
    title: 'Iterate & Improve',
    description: 'Test, learn, and refine ideas to create better outcomes.',
  },
  {
    icon: starsIcon,
    title: 'Keep Exploring',
    description: 'Stay curious about new ideas, AI, vibe coding, and creative technologies.',
  },
];

// Deduplicated "Vibe Coding" which appeared twice in the Figma reference screenshot.
const SKILLS = [
  'UX Research',
  'Information Architecture',
  'Wireframing',
  'Usability Testing',
  'Design Systems',
  'Problem Solving',
  'Visual UI Design',
  'High-Fidelity Design',
  'User Flows',
  'Interaction Design',
  'Accessibility',
  'Responsive Design',
  'Prototyping',
  'Vibe Coding',
  'AI-Assisted Design',
];

const STACK_ROW_1 = [
  { icon: figmaLogo, name: 'Figma', desc: 'Design' },
  { icon: chatgptLogo, name: 'ChatGPT', desc: 'Content & Ideation' },
  { icon: claudeLogo, name: 'Claude', desc: 'Research & Vibe coding' },
  { icon: antigravityLogo, name: 'Google Antigravity', desc: 'AI Coding' },
];

const STACK_ROW_2 = [
  { icon: vscodeLogo, name: 'VS Code', desc: 'Coding' },
  { icon: photoshopLogo, name: 'Photoshop', desc: 'Visual Design & Image Editing' },
  { icon: lovableLogo, name: 'Lovable', desc: 'Website Builder' },
];

const EDUCATION = [
  {
    title: 'Advanced UX/UI Design Program',
    period: 'June 2024 — Sep 2024',
    school: 'Aspira Design Institute',
    description:
      'Transitioned from fashion technology to digital product design, combining visual creativity with user-centered problem-solving and interaction design.',
  },
  {
    title: 'B.Sc Fashion Technology & Costume Designing',
    period: '2021 - 2024',
    school: 'Shrimati Indira Gandhi College',
    description:
      'Studied garment construction, textile science, and pattern making. Focused on translating creative fashion concepts into technically precise designs.',
  },
];

const OFF_THE_CLOCK = [
  { src: otc1, alt: 'Coffee cup at a cozy cafe' },
  { src: otc2, alt: 'Ocean waves under soft clouds' },
  { src: otc3, alt: 'Burgers and a drink on a tray' },
  { src: otc4, alt: 'Coding late at night on a laptop' },
  { src: otc5, alt: 'Window view moment' },
  { src: otc6, alt: 'Relaxing day at the beach' },
  { src: otc7, alt: 'Photography moment' },
  { src: otc8, alt: 'Cafe hangout' },
  { src: otc9, alt: 'Reading time' },
];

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
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Reveal = ({ children, className = '', delay = 0 }) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const StackCard = ({ icon, name, desc }) => (
  <div
    className="creative-stack-card inline-flex items-center h-[72px] sm:h-[80px] pl-5 pr-6 sm:pl-[26px] sm:pr-[28px] gap-5 sm:gap-[30px] rounded-full shrink-0 max-w-full"
  >
    <img src={icon} alt="" className="w-[34px] h-[34px] sm:w-[40px] sm:h-[40px] object-contain shrink-0" />
    <div className="flex flex-col leading-[1.2]">
      <span className="text-[17px] sm:text-[20px] font-normal text-[#1E1D1B] whitespace-nowrap">{name}</span>
      <span className="text-[13px] sm:text-[15px] font-normal text-[#4F4D49] mt-[6px] whitespace-nowrap">{desc}</span>
    </div>
  </div>
);

const About = () => {
  return (
    <div className="min-h-screen font-sans text-[#1E1D1B] bg-[#F7FAFA] flex flex-col overflow-x-clip">
      <main className="w-full flex-grow bg-[#F7FAFA]">
        {/* Hero / Introduction Section */}
        <section className="relative w-full pt-4 sm:pt-6 md:pt-16 lg:pt-[72px] pb-4 sm:pb-5 md:pb-24 lg:pb-[112px] overflow-x-clip">
          {/* Decorative leaf artwork flush right edge matching Figma */}
          <img
            src={leafDecoration}
            alt=""
            aria-hidden="true"
            className="hidden lg:block pointer-events-none select-none absolute right-0 top-[110px] xl:top-[120px] w-[200px] xl:w-[260px] h-auto"
          />

          <div className="portfolio-container relative z-10 flex flex-col-reverse md:flex-row items-center md:items-start gap-6 sm:gap-8 md:gap-12 lg:gap-16 xl:gap-[76px]">
            {/* Profile Portrait */}
            <Reveal className="relative w-full max-w-[340px] sm:max-w-[360px] md:w-[300px] lg:w-[360px] xl:w-[392px] shrink-0 overflow-hidden">
              <img
                src={profileImage}
                alt="Abinaya Sri"
                className="w-full aspect-[4/5] md:h-[470px] lg:h-[520px] xl:h-[560px] object-cover object-center block"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[7px] sm:w-[8px] bg-[#EADCCB]"
              />
            </Reveal>

            {/* Bio Content */}
            <Reveal delay={0.08} className="w-full max-w-[660px] flex flex-col items-start text-left md:pt-4 lg:pt-8">
              <div className="inline-flex items-end gap-2.5 mb-5 md:mb-6">
                <span className="italic text-[15px] md:text-[17px] font-normal tracking-[0.06em] uppercase text-[#A17351]">
                  A Little About Me
                </span>
                <span className="w-[46px] h-[1px] bg-[#A17351] mb-[5px]" aria-hidden="true" />
              </div>

              <h1 className="text-[34px] sm:text-[42px] md:text-[46px] lg:text-[52px] font-semibold text-[#1E1D1B] leading-[1.15] tracking-[-0.015em] mb-6 md:mb-7">
                Hi, I&rsquo;m Abinaya Sri!
              </h1>

              <div className="flex flex-col gap-5 text-[15px] sm:text-[16px] md:text-[17px] font-normal text-[#4F4D49] leading-[1.72]">
                <p>
                  I&rsquo;m a Product Designer (UX/UI) with a background in Fashion Technology and a
                  curiosity for how design can make everyday experiences better.
                </p>
                <p>
                  With hands-on experience designing fintech platforms, mobile applications, and
                  AI-powered products, I enjoy transforming complex challenges into simple, intuitive,
                  and human-centered experiences.
                </p>
                <p>
                  Beyond traditional design, I&rsquo;m exploring AI, vibe coding, and creative
                  technologies to bridge the gap between design and development. I believe great
                  design is not just about how things look, but how they work and make people feel.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-[44px] px-7 rounded-full bg-[#3B261C] hover:bg-[#4D3326] text-white text-[14px] md:text-[15px] font-normal transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
                >
                  Download CV
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/cta inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-full border border-[#3B261C] bg-transparent hover:bg-[#3B261C]/5 text-[#1E1D1B] text-[14px] md:text-[15px] font-normal transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
                >
                  <span>Let&rsquo;s talk</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* My Design Path */}
        <section className="portfolio-container pt-5 pb-6 sm:pt-6 sm:pb-7 md:py-14 lg:py-[64px]">
          <Reveal>
            <h2 className="italic text-[30px] sm:text-[34px] md:text-[38px] lg:text-[42px] font-medium text-[#101111] leading-[1.2] tracking-[-0.015em] mb-8 md:mb-10">
              My Design Path
            </h2>

            <div className="border-t border-[#E5EAEA]">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.role}
                  className="py-7 md:py-9 border-b border-[#E5EAEA] flex flex-col gap-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                    <h3 className="text-[18px] md:text-[20px] font-semibold text-[#A17351]">
                      {item.role}
                    </h3>
                    <span className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.04em] text-[#1E1D1B] whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-[16px] md:text-[17px] font-medium text-[#3F3E3B]">
                    {item.company}
                  </p>
                  <p className="mt-1 text-[15px] md:text-[16px] font-normal text-[#4F4D49] leading-[1.68] max-w-[960px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* My Design Mindset */}
        <section className="portfolio-container py-6 sm:py-7 md:py-14 lg:py-[64px]">
          <Reveal>
            <h2 className="italic text-[30px] sm:text-[34px] md:text-[38px] lg:text-[42px] font-medium text-[#101111] leading-[1.2] tracking-[-0.015em] mb-3">
              My Design Mindset
            </h2>
            <p className="text-[16px] md:text-[18px] font-normal text-[#4F4D49] leading-[1.55] mb-8 md:mb-10">
              The approach I bring to every product and experience I design.
            </p>

            <div className="border-t border-[#E5EAEA]">
              {MINDSET.map((item) => (
                <div
                  key={item.title}
                  className="py-6 md:py-8 border-b border-[#E5EAEA] flex flex-col items-start gap-2.5"
                >
                  <img src={item.icon} alt="" className="w-[26px] h-[26px] object-contain" />
                  <h3 className="text-[17px] md:text-[18px] font-semibold text-[#4F4D49]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] font-normal text-[#555555] leading-[1.6]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* What I Enjoy Building */}
        <section className="portfolio-container py-6 sm:py-7 md:py-14 lg:py-[64px]">
          <Reveal>
            <h2 className="italic text-[30px] sm:text-[34px] md:text-[38px] lg:text-[42px] font-medium text-[#101111] leading-[1.2] tracking-[-0.015em] mb-8">
              What I Enjoy Building
            </h2>

            <div className="flex flex-wrap gap-3 md:gap-4 justify-start">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center justify-center h-[40px] px-[20px] rounded-[14px] rounded-br-[4px] bg-[#DCEFE4] border border-[#6F4E37] text-[#1E1D1B] text-[14px] md:text-[15px] font-normal whitespace-nowrap"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* My Creative Stack */}
        <section className="portfolio-container py-6 sm:py-7 md:py-14 lg:py-[64px]">
          <Reveal>
            <h2 className="italic text-[30px] sm:text-[34px] md:text-[38px] lg:text-[42px] font-normal text-[#101111] leading-[1.2] tracking-[-0.015em] mb-8 sm:mb-10 lg:mb-[51px]">
              My Creative Stack
            </h2>

            <div className="flex flex-col gap-[18px] lg:gap-[22px] lg:ml-[41px]">
              <div className="flex flex-wrap gap-x-[20px] lg:gap-x-[32px] gap-y-[18px] lg:gap-y-[22px] items-center">
                {STACK_ROW_1.map((tool) => (
                  <StackCard key={tool.name} {...tool} />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-[20px] lg:gap-x-[32px] gap-y-[18px] lg:gap-y-[22px] items-center">
                {STACK_ROW_2.map((tool) => (
                  <StackCard key={tool.name} {...tool} />
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Education */}
        <section className="portfolio-container py-6 sm:py-7 md:py-14 lg:py-[64px]">
          <Reveal>
            <h2 className="italic text-[30px] sm:text-[34px] md:text-[38px] lg:text-[42px] font-medium text-[#101111] leading-[1.2] tracking-[-0.015em] mb-8 md:mb-10">
              Education
            </h2>

            <div className="flex flex-col gap-10">
              {EDUCATION.map((item) => (
                <div key={item.title} className="flex flex-col gap-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                    <h3 className="text-[18px] md:text-[20px] font-semibold text-[#101111]">
                      {item.title}
                    </h3>
                    <span className="text-[14px] md:text-[15px] font-semibold text-[#1E1D1B] whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-[15px] md:text-[16px] font-medium text-[#555555]">
                    {item.school}
                  </p>
                  <p className="mt-1 text-[15px] md:text-[16px] font-normal text-[#4F4D49] leading-[1.68] max-w-[960px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Off the Clock */}
        <section className="w-full py-6 sm:py-7 md:py-14 lg:py-[64px]">
          <div className="portfolio-container mb-8 md:mb-10">
            <h2 className="italic text-[30px] sm:text-[34px] md:text-[38px] lg:text-[42px] font-medium text-[#101111] leading-[1.2] tracking-[-0.015em] mb-3">
              Off the Clock
            </h2>
            <p className="text-[15px] md:text-[17px] font-normal text-[#A17351] leading-[1.55]">
              A little glimpse into my world beyond design — coffee, creativity, photography, and
              everyday moments that inspire me.
            </p>
          </div>

          <div className="portfolio-container">
            <div className="tag-marquee tag-marquee-no-pause relative overflow-hidden">
              <div
                className="tag-marquee-track"
                style={{ animationDuration: '55s' }}
              >
                <div className="flex flex-row gap-6 md:gap-8 pr-6 md:pr-8 shrink-0">
                  {OFF_THE_CLOCK.map((item) => (
                    <div
                      key={item.alt}
                      className="w-[260px] sm:w-[300px] md:w-[336px] h-[360px] sm:h-[420px] md:h-[464px] shrink-0 overflow-hidden bg-[#EAE8E4]"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center block grayscale hover:grayscale-0 scale-100 hover:scale-[1.04] transition-[filter,transform] duration-500 ease-in-out"
                      />
                    </div>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="flex flex-row gap-6 md:gap-8 pr-6 md:pr-8 shrink-0"
                >
                  {OFF_THE_CLOCK.map((item) => (
                    <div
                      key={`${item.alt}-dup`}
                      className="w-[260px] sm:w-[300px] md:w-[336px] h-[360px] sm:h-[420px] md:h-[464px] shrink-0 overflow-hidden bg-[#EAE8E4]"
                    >
                      <img
                        src={item.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center block grayscale hover:grayscale-0 scale-100 hover:scale-[1.04] transition-[filter,transform] duration-500 ease-in-out"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="portfolio-container pt-6 pb-10 sm:pt-8 sm:pb-12 md:pt-12 md:pb-20 lg:pt-[48px] lg:pb-[88px] flex flex-col items-center text-center">
          <Reveal className="flex flex-col items-center text-center max-w-[780px]">
            <h2 className="text-[27px] sm:text-[32px] md:text-[46px] lg:text-[52px] font-semibold text-[#1E1D1B] leading-[1.2] md:leading-[1.15] tracking-[-0.015em] mb-2.5 md:mb-4">
              Let&rsquo;s create something meaningful.
            </h2>
            <p className="text-[17px] sm:text-[19px] md:text-[26px] font-medium md:font-normal text-[#8D6040] md:text-[#A17351] leading-[1.45] mb-3.5 md:mb-6">
              Good design begins with a conversation.
            </p>
            <p className="text-[15px] md:text-[16px] font-normal text-[#4F4D49] leading-[1.6] md:leading-[1.65] mb-6 md:mb-10 max-w-[340px] sm:max-w-[440px] md:max-w-[640px]">
              Whether it&rsquo;s a new opportunity, a creative collaboration, or an idea waiting to
              come to life, I&rsquo;d love to hear from you.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/cta inline-flex items-center justify-center gap-2 h-[46px] px-7 rounded-full bg-[#3B261C] hover:bg-[#4D3326] text-white text-[15px] font-normal transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B261C]"
            >
              <span>Let&rsquo;s talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
            </a>
          </Reveal>
        </section>
      </main>
    </div>
  );
};

export default About;
