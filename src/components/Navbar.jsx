import { useEffect } from "react";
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
    <header className="fixed top-0 inset-x-0 z-40 bg-[#0b0f17]/90 backdrop-blur-md border-b border-slate-800/80">
      <nav className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white shrink-0"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 font-mono-code text-xs text-blue-400">
            KP
          </span>
          <span>
            Prathyusha<span className="text-blue-400">.dev</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-blue-400"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-slate-800/60 transition-colors"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
          </button>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-slate-800/60 transition-colors cursor-pointer"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </nav>
    </header>
  );
};
