import { Link } from "react-router-dom";
import tailIcon from "../../assets/tail.svg";

export const Logo = ({ size = "md", linkTo = "/", className = "" }) => {
  const sizes = {
    sm: { icon: "w-4 h-4", pad: "p-1", text: "text-lg", gap: "gap-1.5" },
    md: { icon: "w-5 h-5", pad: "p-1.5", text: "text-2xl", gap: "gap-2" },
    lg: { icon: "w-6 h-6", pad: "p-1.5", text: "text-3xl", gap: "gap-2.5" },
  };

  const s = sizes[size] || sizes.md;

  const content = (
    <div className={`flex items-center ${s.gap} ${className}`}>
      <div className={`bg-[#655CBC] rounded-xl ${s.pad} flex items-center justify-center`}>
        <img src={tailIcon} alt="Tailsurf" className={`${s.icon} object-contain`} />
      </div>
      <span
        className={`${s.text}`}
        style={{
          fontFamily: "'Baloo 2', sans-serif",
          fontWeight: 800,
          letterSpacing: "0.5px",
        }}
      >
        <span style={{ color: "#655CBC" }}>Tail</span>
        <span style={{ color: "#8ABB2A" }}>surf</span>
      </span>
    </div>
  );

  if (linkTo) {
    return <Link to={linkTo}>{content}</Link>;
  }
  return content;
};

export default Logo;
