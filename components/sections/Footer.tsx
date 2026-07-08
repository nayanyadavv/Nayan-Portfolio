import { navLinks, site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-[15px] font-semibold tracking-tight text-white">
            Nayan<span className="text-gradient-brand"> Yadav</span>
          </p>
          <p className="mt-1.5 text-sm text-muted">
            {site.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-muted transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="mt-10 text-center text-xs text-white/30">
        © {new Date().getFullYear()} {site.name}. Designed & built with intent.
      </p>
    </footer>
  );
}
