import { contactIcons } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { getContactLinks, site } from "@/site.config";

const LINKS = [
  { href: "#cara-kerja", label: "Cara kerja" },
  { href: "#harga", label: "Harga" },
  { href: "#video", label: "Video" },
  { href: "#kontak", label: "Kontak" },
];

export function Footer() {
  const contacts = getContactLinks();
  return (
    <footer className="relative bg-plum-950 text-white/65">
      <div className="container-site relative z-[2] grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_auto] md:items-start md:py-16">
        <div>
          <Logo tone="onDark" />
          <p className="mt-4 max-w-[28ch] text-[15px]">{site.tagline}</p>
        </div>

        <nav aria-label="Navigasi bawah">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:flex sm:flex-wrap sm:gap-x-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="flex min-h-11 items-center rounded-md text-[15px] font-semibold text-white/75 transition-colors hover:text-white sm:px-2"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {contacts.length > 0 && (
          <ul className="flex gap-2" aria-label="Kontak Mallio">
            {contacts.map((c) => {
              const Icon = contactIcons[c.kind];
              return (
                <li key={c.kind}>
                  <a
                    href={c.href}
                    aria-label={c.label}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-white/75 ring-1 ring-white/20 ring-inset transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Icon size={20} />
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <div className="border-t border-white/10">
        <p className="container-site py-6 text-[13px] text-white/55">© 2026 Mallio · Tangerang</p>
      </div>
    </footer>
  );
}
