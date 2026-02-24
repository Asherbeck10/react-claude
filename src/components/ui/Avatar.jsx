function getInitials(name) {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

const sizeClasses = {
  sm: "w-7 h-7 text-xs",
  md: "w-9 h-9 text-sm",
  lg: "w-12 h-12 text-base",
};

export function Avatar({ name, size = "md" }) {
  return (
    <div className={`rounded-full bg-blue-600 text-white flex items-center justify-center font-medium shrink-0 ${sizeClasses[size]}`}>
      {getInitials(name)}
    </div>
  );
}
