export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-white/20";

  const styles = {
    primary: "bg-white text-slate-950 hover:bg-slate-200",
    ghost: "bg-white/10 text-white hover:bg-white/15 border border-white/10",
    link: "px-0 py-0 text-white underline underline-offset-4 hover:text-slate-200",
  };

  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}