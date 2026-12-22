import { FileText, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const MobileMenu = ({ menuOpen, setMenuOpen, onOpenResume }) => {
  return (
    <div
      className={`fixed inset-0 z-50 bg-[#0b0f17] flex flex-col justify-between p-6 transition-opacity duration-200 ${
        menuOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono-code text-xs uppercase tracking-widest text-blue-400">
          Menu
        </span>
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          className="p-2 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Close Menu"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className="py-2.5 border-b border-slate-800 text-xl font-semibold text-slate-100 hover:text-blue-400 transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          setMenuOpen(false);
          onOpenResume();
        }}
        className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm cursor-pointer"
      >
        <FileText className="w-4 h-4" />
        View Resume
      </button>
    </div>
  );
};
