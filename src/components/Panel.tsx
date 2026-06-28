export default function Panel({
  title,
  subtitle,
  action,
  children,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-surface border border-line rounded-lg ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-line">
          <div>
            {title && <h2 className="font-serif text-base text-foreground">{title}</h2>}
            {subtitle && <p className="text-[12px] text-muted mt-0.5">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}
