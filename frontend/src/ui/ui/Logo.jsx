import { Link } from "react-router-dom";

export const Logo = ({ size = "md", linkTo = "/", className = "", showIcon = true }) => {
  const sizes = {
    sm: { icon: "w-7 h-7", text: "text-[18px]", gap: "gap-2" },
    md: { icon: "w-8 h-8", text: "text-[22px]", gap: "gap-2.5" },
    lg: { icon: "w-9 h-9", text: "text-[26px]", gap: "gap-2.5" },
  };

  const s = sizes[size] || sizes.md;

  const content = (
    <div className={`flex items-center ${s.gap} ${className}`}>
      {showIcon && <img src="/images/surfdog-logo.webp" alt="Tailsurf" className={`${s.icon} object-contain`} />}
      <span
        className={`${s.text} font-bold tracking-tight`}
        style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', sans-serif" }}
      >
        <span className="text-gray-900">tail</span>
        <span style={{ color: "#43623D" }}>surf</span>
      </span>
    </div>
  );

  if (linkTo) {
    return <Link to={linkTo}>{content}</Link>;
  }
  return content;
};

export default Logo;
