import { Sprout, Linkedin, Github, Facebook, Instagram } from "lucide-react";
import { navLinks, services, profile, socialLinks } from "@/lib/data";

const iconMap: Record<string, any> = {
  linkedin: Linkedin,
  github: Github,
  facebook: Facebook,
  instagram: Instagram
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-6 pb-8 pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <a href="#home" className="flex items-center gap-2 font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald/15 text-emerald">
                <Sprout size={16} />
              </span>
              Mizanur.
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              AI-powered virtual assistance and design support for businesses, researchers, and
              entrepreneurs worldwide.
            </p>
            <div className="mt-5 flex gap-3">
              {socialLinks
                .filter((s) => iconMap[s.icon])
                .map((s) => {
                  const Icon = iconMap[s.icon];
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-emerald/40 hover:text-emerald"
                    >
                      <Icon size={15} />
                    </a>
                  );
                })}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted hover:text-emerald">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Services</h4>
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 5).map((s) => (
                <li key={s.title}>
                  <a href="#services" className="text-sm text-muted hover:text-emerald">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>{profile.email}</li>
              <li>{profile.location}</li>
              <li>
                <a href="#contact" className="text-emerald hover:text-white">
                  Start a project →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Designed &amp; built with care.</p>
        </div>
      </div>
    </footer>
  );
}
