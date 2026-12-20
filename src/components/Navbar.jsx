import { useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Menu } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { profile } from "../data/resumeData";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const Navbar = ({
  menuOpen,
  setMenuOpen,
  onOpenResume,
  activeSection,
}) => {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-40 glass-panel border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
      <nav className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="font-mono-code text-base font-bold tracking-tight text-white flex items-center gap-3 group shrink-0"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500/25 via-sky-400/15 to-violet-500/25 border border-sky-400/35 text-sky-300 text-xs group-hover:border-violet-400/60 transition-colors">
            KP
          </span>
          <span className="hidden sm:inline">
            Prathyusha<span className="text-sky-400">.</span>
            <span className="text-violet-400">dev</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-1 bg-white/[0.03] p-1 rounded-xl border border-white/[0.07]">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600/35 to-violet-600/35 border border-sky-400/30"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-xl text-slate-400 hover:text-sky-300 hover:bg-white/[0.06] transition-colors"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="ml-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/20 hover:shadow-violet-600/30 hover:opacity-95 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
          </button>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 rounded-xl text-slate-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </nav>
    </header>
  );
};
