import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { profile } from "../data/resumeData";

export const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-800/80 py-8 text-xs sm:text-sm text-slate-400 bg-[#0b0f17]">
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.role}
        </p>

        <div className="flex items-center gap-5">
          <a href="#home" className="hover:text-white transition-colors">
            Top
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 hover:text-blue-400 transition-colors"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
