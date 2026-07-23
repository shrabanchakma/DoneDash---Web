function Avatar({ name, size = "lg", src }) {
  console.log("username is->>", name);
  const initials = name
    ? name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  const sizes = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-16 h-16 text-xl",
  };

  if (src)
    return (
      <img
        src={src}
        alt={name}
        className={`${sizes[size]} rounded-full object-cover`}
      />
    );

  return (
    <div
      className={`${sizes[size]} rounded-full bg-donedash-600 flex items-center justify-center font-bold text-white shrink-0`}
    >
      {initials}
    </div>
  );
}

export default Avatar;
