export default function SectionLabel({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-primary ${className}`}
    >
      <span aria-hidden="true" className="h-[2px] w-7 bg-accent" />
      {children}
    </span>
  );
}