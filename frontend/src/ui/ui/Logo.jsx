import { Link } from "react-router-dom";
import tailIcon from "../../assets/tail.svg";

export const Logo = ({ size = "md", linkTo = "/", className = "" }) => {
  const sizes = {
    sm: { icon: "w-8 h-8", text: "text-lg", gap: "gap-1" },
    md: { icon: "w-10 h-10", text: "text-2xl", gap: "gap-1.5" },
    lg: { icon: "w-12 h-12", text: "text-3xl", gap: "gap-2" },
  };

  const s = sizes[size] || sizes.md;

  const content = (
    <div className={`flex items-center ${s.gap} ${className}`}>
      <img src={tailIcon} alt="Tailsurf" className={`${s.icon} object-contain`} />
      <span
        className={`${s.text}`}
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 900,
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
