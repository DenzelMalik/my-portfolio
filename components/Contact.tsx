const contactLinks = [
  { label: 'denzelmalik06@gmail.com', href: 'mailto:denzelmalik06@gmail.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/denzelmalik', external: true },
  { label: 'GitHub', href: 'https://github.com/DenzelMalik', external: true },
  { label: 'Resume (CV)', href: '/CV ATS_6.pdf', external: true },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-slate-200 py-12 sm:py-16">
      <div className="grid gap-8 sm:grid-cols-[1.35fr_0.65fr] sm:items-start">
        <div>
          <p className="mb-2 text-base font-bold uppercase tracking-[0.16em] text-blue-700">
            About
          </p>
          <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
            Why something should exist, then building it properly
          </h2>
          <div className="mt-4 max-w-2xl space-y-3 text-lg leading-5 text-slate-600">
            <p>
              I am a final-year Computer Science student specializing in AI/ML. What I enjoy most is understanding why something should exist, then building it properly, from user research and interaction design to the model or the app itself.
            </p>
            <p>
              I am open to roles in AI/ML engineering, product, and AI product. [ISI: kalimat tentang apa yang lagi lu cari, kapan available.]
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-[17px] font-semibold">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="rounded-md bg-slate-200 px-3 py-2.5 text-slate-800 transition-colors hover:bg-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
