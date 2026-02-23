export function Button({ children, variant = "default", onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      data-variant={variant}
      style={{
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      {children}
    </button>
  );
}
