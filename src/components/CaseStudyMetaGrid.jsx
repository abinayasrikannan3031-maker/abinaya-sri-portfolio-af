const CaseStudyMetaGrid = ({ items, padded = true, className = '' }) => {
  return (
    <section
      aria-label="Project information"
      className={`w-full ${padded ? 'portfolio-container mt-10 sm:mt-12 md:mt-[52px]' : ''} ${className}`}
    >
      <div className="w-full flex flex-col md:flex-row md:flex-wrap justify-start items-start gap-y-6 md:gap-x-[96px] md:gap-y-8 text-left">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col items-start text-left w-fit">
            <h3 className="text-[13px] md:text-[14px] font-semibold text-[#1E1D1B] uppercase tracking-[0.03em] leading-[1.3] mb-2.5">
              {item.label}
            </h3>
            <div className="flex flex-col gap-1 text-[14px] md:text-[15px] font-normal text-[#4F4D49] leading-[1.55]">
              {item.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudyMetaGrid;
