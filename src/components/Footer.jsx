import { Send, Github, Linkedin, ChevronUp } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal.js";
import { profile, footer } from "../data/content.js";

export default function Footer() {
  const ref = useScrollReveal();
  const year = new Date().getFullYear();

  return (
    <footer id="contact" ref={ref} data-nav-theme="dark" className="bg-black px-6 pt-24 pb-8 text-white sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 sm:flex-row sm:justify-between">
        <div className="reveal max-w-xl">
          <span className="eyebrow text-white/40">{footer.eyebrow}</span>
          <h2 className="mt-4 text-5xl font-extrabold tracking-tight sm:text-6xl">
            {footer.heading}
          </h2>
          <p className="mt-6 text-white/60">{footer.body}</p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex items-center gap-2 border-b border-white/30 pb-1 text-lg font-medium hover:border-white"
          >
            {profile.email} <Send size={16} />
          </a>
        </div>

        <div className="reveal">
          <span className="eyebrow text-white/40">Socials</span>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={profile.linkedin} className="inline-flex items-center gap-2 border-b border-white/30 hover:border-white">
                <Linkedin size={16} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} className="inline-flex items-center gap-2 border-b border-white/30 hover:border-white">
                <Github size={16} /> GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-20 flex max-w-5xl flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold text-white">{profile.name}.</p>
          <p>© {year} All rights reserved.</p>
        </div>
        <p className="text-center">{profile.location}</p>
        <a href="#top" className="inline-flex items-center gap-1 hover:text-white">
          Back to Top <ChevronUp size={14} />
        </a>
      </div>
    </footer>
  );
}
