import { ArrowUpRight } from "lucide-react";

const links = [
  ["Services", "#services"],
  ["Expertise", "#expertise"],
  ["Projects", "#projects"],
  ["About", "#about"],
  ["Contact", "#contact"]
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur-sm">
      <div className="container-shell flex min-h-[76px] items-center justify-between gap-5">
        <a href="#home" aria-label="Geoffrey Njihia home" className="shrink-0">
          <span className="block text-sm font-bold tracking-[.13em]">GEOFFREY NJIHIA</span>
          <span className="mt-1 block font-mono text-[9px] tracking-[.18em] text-muted">NETWORK & SYSTEMS ENGINEER</span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="font-bold text-muted transition-colors hover:text-brand">{label}</a>
          ))}
        </nav>
        <a href="#contact" className="inline-flex items-center gap-2 bg-brand px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-brandDark">
          Get in touch <ArrowUpRight size={14} />
        </a>
      </div>
      
      <nav aria-label="Mobile navigation" className="container-shell flex gap-5 overflow-x-auto pb-3 lg:hidden">
        {links.map(([label, href]) => (
          <a key={href} href={href} className="font-bold whitespace-nowrap text-muted hover:text-brand">{label}</a>
        ))}
      </nav>
    </header>
  );
}