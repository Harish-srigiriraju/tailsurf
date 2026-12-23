import { Link } from "react-router-dom";
import surfDog from "../../assets/surfdog.png";

export const Logo = ({ size = "md", linkTo = "/", className = "" }) => {
  const sizes = {
    sm: { icon: "w-7 h-7", text: "text-lg", gap: "gap-1.5" },
    md: { icon: "w-9 h-9", text: "text-2xl", gap: "gap-2" },
    lg: { icon: "w-11 h-11", text: "text-3xl", gap: "gap-2.5" },
  };

  const s = sizes[size] || sizes.md;

  const content = (
    <div className={`flex items-center ${s.gap} ${className}`}>
      <img src={surfDog} alt="Tailsurf" className={`${s.icon} object-contain`} />
      <span
        className={`${s.text}`}
        style={{
          fontFamily: "'DM Sans', 'Baloo 2', sans-serif",
          fontWeight: 800,
          letterSpacing: "0.5px",
        }}
      >
        <span style={{ color: "#655CBC" }}>tail</span>
        <span style={{ color: "#7BA828" }}>surf</span>
      </span>
    </div>
  );

  if (linkTo) {
    return <Link to={linkTo}>{content}</Link>;
  }
  return content;
};

export default Logo;
