export default function Hero() {
  return (
    <section
      id="top"
      className="grid scroll-mt-16 grid-cols-[1.35fr_0.65fr] items-center gap-3 border-b border-slate-200 py-14 pt-20 sm:min-h-[calc(100svh-3.5rem)] sm:grid-cols-[1.2fr_0.8fr] sm:gap-6 sm:pb-12 sm:pt-20 lg:grid-cols-[minmax(0,640px)_auto] lg:justify-center lg:gap-25"
    >
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-blue-700 sm:mb-3 sm:text-sm sm:tracking-[0.16em]">
          Denzel Malik Ibrahim
        </p>
        <p className="mt-2 max-w-2xl text-xs leading-[1.5] text-slate-500 sm:mt-3 sm:text-base sm:leading-5">
          Computer Science student (AI stream) at BINUS University, currently at Apple Developer Academy @BINUS.
        </p>
        <h1 className="mt-2 max-w-2xl text-2xl font-bold leading-[1.04] tracking-tight text-slate-950 sm:text-6xl sm:mt-3">
          I build things, but I ask why they should exist first.
        </h1>
        <p className="mt-3 max-w-2xl text-[13px] leading-[1.55] text-slate-600 sm:mt-5 sm:text-xl sm:leading-6">
          When real people can be affected, I think hard about the trade-offs: an alarm that should ring early rather than late, or a model that should never miss a diagnosis.
        </p>
        <p className="mt-3 flex items-center gap-1.5 text-xs font-medium leading-3 text-slate-700 sm:mt-4 sm:gap-2 sm:text-[15px] sm:leading-normal">
          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-emerald-500 sm:size-2" />
          Open to AI/ML engineering, product, and AI product roles
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
          <a
            href="#bangunin"
            className="rounded-md bg-slate-950 px-2 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 sm:px-3.5 sm:py-2 sm:text-[15px]"
          >
            Read the Bangunin story
          </a>
          <a
            href="#technical"
            className="rounded-md bg-slate-200 px-2 py-1.5 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-300 sm:px-3.5 sm:py-2 sm:text-[15px]"
          >
            See technical work
          </a>
        </div>
      </div>

      <div
        aria-label="Placeholders for two app screens"
        className="flex min-h-0 items-center justify-center gap-1.5 sm:min-h-72 sm:gap-4"
      >
        <div className="relative flex h-[156px] w-[72px] items-center justify-center overflow-hidden rounded-[0.7rem] border-3 border-slate-900 bg-slate-100 text-center text-[11px] leading-4 text-slate-500 sm:h-[217px] sm:w-[100px] sm:rounded-[1rem] lg:h-[434px] lg:w-[200px] lg:rounded-[2rem]">
          <img
            src="/Assets/(B) Scheduled Alarm - destination selected.png"
            alt="Bangunin alarm setting screen"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="relative mt-5 flex h-[156px] w-[72px] items-center justify-center overflow-hidden rounded-[0.7rem] border-3 border-slate-900 bg-slate-100 text-center text-[11px] leading-4 text-slate-500 sm:mt-10 sm:h-[217px] sm:w-[100px] sm:rounded-[1rem] lg:h-[434px] lg:w-[200px] lg:rounded-[2rem]">
          <img
            src="/Assets/(B) Live Notification.png"
            alt="Bangunin alarm ringing screen"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
