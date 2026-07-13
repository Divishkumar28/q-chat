import "./Avatar.css";

function Avatar({ name }) {
  const initials = (name||"")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="avatar">
      {initials}
    </div>
  );
}

export default Avatar;