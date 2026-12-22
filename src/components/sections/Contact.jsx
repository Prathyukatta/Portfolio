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
    <section id="contact" className="w-full py-14 sm:py-16">
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-blue-400">
                Contact
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1.5">
                Get In Touch
              </h2>
              <p className="text-sm text-slate-400 mt-3 leading-relaxed max-w-md">
                Open to full-stack engineering roles, API &amp; payment
                systems, cloud/DevOps workflows, and Smart TV platforms.
              </p>
            </div>

            <div className="rounded-xl surface-card border border-slate-800 p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3.5 group min-w-0"
                >
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                  <span className="text-sm text-slate-200 group-hover:text-white truncate">
                    {profile.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="p-1.5 rounded-lg border border-slate-700 text-slate-400 hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3.5 text-sm text-slate-200 hover:text-white"
              >
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{profile.phone}</span>
              </a>

              <div className="flex items-center gap-3.5 text-sm text-slate-300">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{profile.location}</span>
              </div>

              <div className="pt-4 border-t border-slate-800 flex gap-3">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#0b0f17] border border-slate-800 text-xs font-medium text-slate-200 hover:border-blue-500/40 transition-colors"
                >
                  <LinkedInIcon className="w-3.5 h-3.5 text-blue-400" />
                  LinkedIn
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#0b0f17] border border-slate-800 text-xs font-medium text-slate-200 hover:border-slate-700 transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="h-full rounded-xl surface-card border border-slate-800 p-6 sm:p-7 space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="from_name"
                      className="block text-xs font-medium text-slate-300 mb-2"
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
                      className="w-full bg-[#0b0f17] border border-slate-800 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-slate-300 mb-2"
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
                      className="w-full bg-[#0b0f17] border border-slate-800 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="w-full bg-[#0b0f17] border border-slate-800 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-y"
                  />
                </div>

                {status.type !== "idle" && (
                  <div
                    className={`flex items-start gap-2.5 rounded-lg px-4 py-3 text-xs sm:text-sm border ${
                      status.type === "success"
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                        : "bg-rose-500/10 border-rose-500/30 text-rose-300"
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
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3.5 px-6 rounded-lg font-semibold text-sm disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
