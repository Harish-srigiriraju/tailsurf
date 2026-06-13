import { Logo } from "../../ui/ui/Logo";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div className="bg-[#655CBC] w-full h-[80px] flex">
      <div className="max-w-6xl mx-auto w-full px-6 flex items-center justify-between">
        <Logo size="sm" />
        <p className="text-xs text-white/60">&copy; {year} Petreach. All Rights Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
