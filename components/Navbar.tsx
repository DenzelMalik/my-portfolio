const navLinkClass =
  'transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700';

export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-[#f7f9fc]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
        <a href="#top" className="shrink-0 text-base font-bold text-slate-900 sm:text-lg">
          Denzel Malik Ibrahim
        </a>

        <div className="flex items-center gap-2.5 text-[15px] font-medium text-slate-600 sm:gap-5 sm:text-lg">
          <a href="#bangunin" className={navLinkClass}>Bangunin</a>
          <a href="#technical" className={navLinkClass}>Work</a>
          <a href="#contact" className={navLinkClass}>About</a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-slate-300 px-2 py-1 text-slate-800 transition-colors hover:bg-slate-900 hover:text-white sm:px-3"
          >
            Resume (CV)
          </a>
        </div>
      </div>
    </nav>
  );
}
