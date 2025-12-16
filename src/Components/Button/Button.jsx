import "./Button.css";

export default function Button({
  // Props del boton
  children,
  onClick,
  type = "button",
  variant = "primary",
  disable = false,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disable}
      className={`btn btn-${variant} ${className}`}
    >
      {children}
    </button>
  );
}
