import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { MotionSection } from "../ui/MotionSection";
import { SectionHeading } from "../ui/SectionHeading";
import { GitHubIcon, LinkedInIcon } from "../SocialIcons";
import { profile } from "../../data/resumeData";

export const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    from_name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const SERVICE_ID = "service_auicm9h";
  const TEMPLATE_ID = "template_7bc9nbs";
  const PUBLIC_KEY = "VtSfhkV89AbfW9QHW";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "idle", message: "" });

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });
      setFormData({ from_name: "", email: "", message: "" });
    } catch (error) {
      setStatus({
        type: "error",
        message: `Could not send message via form (${error?.text || "network error"}). Please email directly at ${profile.email}.`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">
        <MotionSection>
          <SectionHeading
            kicker="06 · Get In Touch"
            title="Let's Build Something Extraordinary"
            subtitle="Open to full-stack engineering roles, payment & API architecture, cloud/DevOps workflows, and Smart TV solutions."
            className="mb-10"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full rounded-3xl glass-panel border border-white/15 p-7 sm:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-6">
                  <h3 className="text-xl font-display font-bold text-white">
                    Direct Channels
                  </h3>

                  <div className="flex items-start justify-between gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="flex items-start gap-4 group min-w-0"
                    >
                      <div className="w-11 h-11 rounded-xl bg-blue-500/20 border border-sky-400/30 text-sky-300 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">Email</p>
                        <p className="text-sm sm:text-base font-medium text-white group-hover:text-sky-300 transition-colors break-all">
                          {profile.email}
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="p-2 rounded-lg bg-white/[0.05] border border-white/15 text-slate-300 hover:text-sky-300 hover:border-sky-400/45 transition-colors shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-violet-500/20 border border-violet-400/30 text-violet-300 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Phone</p>
                      <p className="text-sm sm:text-base font-medium text-white group-hover:text-violet-300 transition-colors">
                        {profile.phone}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Location</p>
                      <p className="text-sm sm:text-base font-medium text-white">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-center gap-3">
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#03050c]/85 border border-white/15 text-xs sm:text-sm font-medium text-slate-100 hover:border-sky-400/45 hover:text-sky-300 transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4 text-sky-400" />
                    LinkedIn
                  </a>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#03050c]/85 border border-white/15 text-xs sm:text-sm font-medium text-slate-100 hover:border-violet-400/45 hover:text-violet-300 transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4 text-slate-200" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="h-full rounded-3xl glass-panel border border-white/15 p-7 sm:p-9 space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="from_name"
                        className="block text-xs font-medium text-slate-200 mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="from_name"
                        name="from_name"
                        required
                        value={formData.from_name}
                        onChange={(e) =>
                          setFormData({ ...formData, from_name: e.target.value })
                        }
                        placeholder="John Doe"
                        className="w-full bg-[#03050c]/85 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-slate-200 mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="w-full bg-[#03050c]/85 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-slate-200 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell me about the role, project, or collaboration..."
                      className="w-full bg-[#03050c]/85 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 transition-colors resize-y"
                    />
                  </div>

                  {status.type !== "idle" && (
                    <div
                      className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-xs sm:text-sm border ${
                        status.type === "success"
                          ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-300"
                          : "bg-rose-500/15 border-rose-400/35 text-rose-300"
                      }`}
                    >
                      {status.type === "success" ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      )}
                      <span>{status.message}</span>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white py-4 px-6 rounded-xl font-semibold text-sm shadow-lg shadow-blue-600/25 hover:shadow-violet-600/40 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </MotionSection>
      </div>
    </section>
  );
};
