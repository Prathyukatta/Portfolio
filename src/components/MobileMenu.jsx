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
      className={`fixed inset-0 z-50 bg-[#03050c]/95 backdrop-blur-2xl flex flex-col justify-between p-6 transition-all duration-300 ${
        menuOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono-code text-xs uppercase tracking-widest text-sky-400">
          Navigation
        </span>
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close Menu"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {navItems.map((item, idx) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-between py-2.5 border-b border-white/10 text-xl font-display font-semibold text-slate-100 hover:text-sky-400 transition-colors"
          >
            <span>{item.label}</span>
            <span className="font-mono-code text-xs text-slate-500">
              0{idx + 1}
            </span>
          </a>
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          setMenuOpen(false);
          onOpenResume();
        }}
        className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 cursor-pointer"
      >
        <FileText className="w-4 h-4" />
        View Resume
      </button>
    </div>
  );
};
