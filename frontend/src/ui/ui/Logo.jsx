import { Link } from "react-router-dom";
import dogIcon from "../../assets/dog.png";

export const Logo = ({ size = "md", linkTo = "/", className = "" }) => {
  const sizes = {
    sm: { icon: "w-4 h-4", pad: "p-1", text: "text-sm", gap: "gap-1.5" },
    md: { icon: "w-5 h-5", pad: "p-1.5", text: "text-lg", gap: "gap-2" },
    lg: { icon: "w-6 h-6", pad: "p-1.5", text: "text-xl", gap: "gap-2.5" },
  };

  const s = sizes[size] || sizes.md;

  const content = (
    <div className={`flex items-center ${s.gap} ${className}`}>
      <div className={`bg-[#655CBC] rounded-xl ${s.pad} flex items-center justify-center`}>
        <img src={dogIcon} alt="Petreach" className={`${s.icon} object-contain brightness-200`} />
      </div>
      <span className={`${s.text} font-extrabold tracking-tight`} style={{ fontFamily: "'DM Sans', Inter, sans-serif" }}>
        <span style={{ color: '#655CBC' }}>Pet</span><span style={{ color: '#E8945A' }}>reach</span>
      </span>
    </div>
  );

  if (linkTo) {
    return <Link to={linkTo}>{content}</Link>;
  }
  return content;
};

export default Logo;
