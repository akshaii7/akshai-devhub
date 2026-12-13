export default function MagneticButton({
  as = "button",
  href,
  onClick,
  className = "",
  children,
  ...props
}) {
  const Tag = href ? "a" : as;

  return (
    <Tag
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center transition-colors duration-200 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
