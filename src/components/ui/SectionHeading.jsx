export const SectionHeading = ({ kicker, title, subtitle, className = "" }) => {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.22em] text-sky-400 mb-3">
        <span className="w-6 h-px bg-gradient-to-r from-sky-400 to-violet-500" />
        {kicker}
      </p>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
