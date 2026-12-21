import { Link } from "react-router";

function Button({
  children,
  to,
  variant = "primary",
  className = "",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

  const variants = {
    primary:
      "bg-primary !text-white hover:bg-primary-light focus-visible:outline-primary",

    secondary:
      "bg-accent !text-primary hover:bg-yellow-400 focus-visible:outline-accent",

    outline:
      "border-2 border-primary !text-primary hover:bg-primary hover:!text-white focus-visible:outline-primary",
  };

  const styles = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={styles} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}

export default Button;
