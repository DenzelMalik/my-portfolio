import Image from 'next/image';

type ImagePlaceholderProps = {
  label: string;
  className?: string;
};

function ImagePlaceholder({ label, className = '' }: ImagePlaceholderProps) {
  return (
    <div
      aria-label={label}
      className={`flex items-center justify-center rounded-md border border-slate-300 bg-slate-100 px-4 text-center text-base leading-4 text-slate-500 ${className}`}
    >
      {label}
    </div>
  );
}

const productProjects = [
  {
    metric: '93%',
    metricNote: 'positive feedback from 150+ external guests',
    name: 'SonAR',
    role: 'Tech Lead · iOS Engineer',
    description:
      'An AR app that makes ultrasonic sensor sound waves visible, built to help children learn robotics. As Tech Lead and iOS Engineer, I split the work into tasks for the tech team and kept development on schedule. I also built the app with ARKit, RealityKit, Vision, and SwiftUI, using 3D assets created in Reality Composer Pro.',
    placeholder: 'Add SonAR in-app screenshot',
    image: '/Assets/Screenshot%202026-09-10%20at%2023.41.39.png',
  },
  {
    metric: '20/24',
    metricNote: 'Excellent on the Academy evaluation',
    name: 'REFRM',
    role: 'Product Manager · Designer',
    description:
      'A padel training app that tracks users’ body movement and evaluates their form. As Product Manager and Designer, I researched 20+ target users, then turned those findings into user stories, user flows, and an information architecture that shaped the app’s UI/UX.',
    placeholder: 'Add 2-3 Figma frames',
    image: '/Assets/image copy.png',
  },
  {
    metric: '90%',
    metricNote: 'positive feedback from fellow learners',
    name: 'CatchTheGhost!',
    role: 'All-round Developer',
    description:
      'A camera-based AR game for iOS that earned 90% positive feedback from fellow learners at Apple Developer Academy @BINUS. I researched what our fellow learners wanted from an AR game, designed the UI around those findings, and built the app with ARKit and RealityKit.',
    placeholder: 'Add gameplay screenshot',
    image: [
      '/Assets/WhatsApp Image 2026-09-09 at 22.58.04 (1).jpeg',
      '/Assets/WhatsApp Image 2026-09-09 at 22.58.04 (2).jpeg',
      '/Assets/WhatsApp Image 2026-09-09 at 22.58.04.jpeg',
      '/Assets/WhatsApp Image 2026-09-09 at 22.58.18.jpeg'
    ],
  },
];

const technicalProjects = [
  {
    name: 'Stroke Risk Prediction',
    tag: 'Course Project · Machine Learning & Research Methodology',
    description:
      'A binary classification model using several ML and DL architectures on patient symptoms and health metrics. I deliberately prioritized minimal false negatives, because in a medical setting missing a sick patient is the more costly error. The end model uses CatBoost with only 9 false-positives and 1 false-negatives out of 14000 entries.',
    // placeholder: 'Add model evaluation chart',
  },
  {
    name: 'Breast Cancer Image Classification',
    tag: 'Course Project · Deep Learning & Computer Vision',
    description:
      'Transfer learning with MobileNetV2 in PyTorch for early diagnostic support, reaching 98% accuracy. I prioritized minimal false negatives over raw accuracy, for the same medical-context reason as my Stroke Risk Prediction model.',
    // placeholder: 'Add confusion matrix',
  },
  {
    name: 'Soil Organic Content Prediction',
    tag: 'Competition',
    description:
      'A data science competition project scored by leaderboard error. I engineered chemistry-driven features (such as the Ca/Mg ratio and CEC-fine particle ratio), tuned LightGBM with Optuna across 10-fold cross-validation, and blended LightGBM and CatBoost predictions, reaching an OOF RMSE of 11.168.',
  },
  {
    name: 'Lecture Audio Transcription and Summarizer (ASR)',
    tag: 'Course Project · Speech Recognition',
    description:
      'An automated pipeline that transcribes lecture audio using OpenAI Whisper and then creates a summary of the lecture.',
  },
  {
    name: 'Bitcoin Price Prediction',
    tag: 'Certification Project',
    description:
      'A time-series model that forecasts Bitcoin prices using RNN and LSTM. This model can also be applied to other financial instruments such as stocks, bonds, etc.',
  },
  {
    name: 'AI Career Consultant Chatbot',
    tag: 'Competition',
    description:
      'A web-based conversational assistant for career guidance, built by prompt-tuning the Gemini model. This project was initiated to complete an AI-focused Web Development competition.',
  },
];

export default function Projects() {
  return (
    <section className="space-y-12 py-10 sm:space-y-24 sm:py-20">
      <section id="bangunin" className="scroll-mt-24">
        <p className="mb-2 text-base font-bold uppercase tracking-[0.16em] text-blue-700">
          Featured case study
        </p>
        <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-6xl">
          Bangunin: an alarm that wakes you up before your stop, not after it
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-5 text-slate-600 sm:text-xl sm:mt-5">
          A location-based alarm app for daily KRL commuters, so they never miss their stop. I led the product and tech, and built the iOS app with SwiftUI, CoreLocation, and AlarmKit.
        </p>

        <dl className="mt-6 grid gap-4 border-y border-slate-200 py-4 text-[17px] leading-5 sm:grid-cols-3">
          <div>
            <dt className="font-bold uppercase tracking-wide text-slate-500">Role</dt>
            <dd className="mt-1 text-slate-800">Product Manager · Project Manager · iOS Engineer</dd>
          </div>
          <div>
            <dt className="font-bold uppercase tracking-wide text-slate-500">Stack</dt>
            <dd className="mt-1 text-slate-800">SwiftUI, CoreLocation, AlarmKit, ActivityKit, AppIntents</dd>
          </div>
          <div>
            <dt className="font-bold uppercase tracking-wide text-slate-500">Context</dt>
            <dd className="mt-1 text-slate-800">Project at Apple Developer Academy @BINUS</dd>
          </div>
        </dl>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <article>
            <h3 className="text-xl font-bold text-slate-900">The problem</h3>
            <p className="mt-2 text-lg leading-5 text-slate-600">
              Our target user is an office worker in their 20s who takes the KRL (Jakarta&apos;s Commuter Rail) to work every workday. Daily commuters often struggle to stay awake on the train, anxious that falling asleep will cause them to miss their stop.
            </p>
          </article>
          <article>
            <h3 className="text-xl font-bold text-slate-900">What I learned from 30+ commuters</h3>
            <p className="mt-2 text-lg leading-5 text-slate-600">
              I interviewed more than 30 daily commuters before deciding what to build. "I want to sleep, but I don&apos;t want to miss my stop" was a common sentiment. Many commuters had tried existing alarm apps, but they were either too complicated or not reliable enough. The interviews revealed that the problem was not just about waking up on time, but also about having a sense of control and trust in the alarm system.
            </p>
          </article>
        </div>

        <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
          <article className="grid gap-4 py-6 sm:grid-cols-[1fr_0.85fr] sm:items-center sm:gap-8">
            <div>
              <p className="text-[15px] font-bold uppercase tracking-wide text-blue-700">Decision 1</p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">Let users choose when to be woken up</h3>
              <p className="mt-2 text-lg leading-5 text-slate-600">
                Some commuters need more time to get ready before their stop. Instead of guessing for them, the app lets them choose how long before arrival the alarm rings: on arrival, 1 minute before, 2 minutes before, and so on. A simple control the user understands solved the problem before it ever became an &quot;AI problem&quot;.
              </p>
            </div>
            <div className="flex min-h-56 items-center justify-center">
              <Image
                src="/Assets/Pilihan%20bangun%20kapan.png"
                alt="Pilihan waktu alarm Bangunin"
                width={330}
                height={308}
                className="h-56 w-auto max-w-full object-contain"
              />
            </div>
          </article>

          <article className="grid gap-4 py-6 sm:grid-cols-[1fr_0.85fr] sm:items-center sm:gap-8">
            <div>
              <p className="text-[15px] font-bold uppercase tracking-wide text-blue-700">Decision 2</p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">Work offline, not just accurately</h3>
              <p className="mt-2 text-lg leading-5 text-slate-600">
                We first considered MapKit&apos;s public transport ETA. It looked like the safer, more accurate choice, but our research showed two problems. Some stretches of the KRL lines have weak or no signal, and real-time ETA means constantly requesting data over the internet. So we went with CoreLocation plus our own calculation of distance and train speed, because location detection on iOS does not depend only on an internet connection. For an alarm, reliability mattered more than theoretical accuracy.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-base text-slate-700">
              <p className="mb-2 text-[15px] font-bold uppercase tracking-wide text-slate-500">Trade-off</p>
              <div className="grid grid-cols-3 gap-2 border-b border-slate-200 pb-2 font-semibold">
                <span>Approach</span><span>Needs internet</span><span>Works offline</span>
              </div>
              <div className="grid grid-cols-3 gap-2 border-b border-slate-100 py-2">
                <span>Real-time ETA<br></br>(Apple MapKit)</span><span>Often</span><span>No</span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2">
                <span>Distance + speed<br></br>(Manual Calculation)</span><span>No</span><span>Yes</span>
              </div>
            </div>
          </article>

          <article className="grid gap-4 py-6 sm:items-center">
            <div>
              <p className="text-[15px] font-bold uppercase tracking-wide text-blue-700">Decision 3</p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">When in doubt, ring early</h3>
              <p className="mt-2 text-lg leading-5 text-slate-600">
                A manual calculation has a known weakness: trains do not move at a constant speed. If we assumed a slow train and it ran fast, an alarm meant for 2 minutes before arrival could ring at 1 minute. So I used an upper-bound average speed on purpose. A rider who wakes up a little early loses a minute. A rider who wakes up late misses their stop and is late for work. <strong>Those two mistakes do not cost the same, so I designed for the cheaper one.</strong>
              </p>
            </div>
          </article>
        </div>

        <h2 className="mt-8 max-w-3xl text-3xl font-bold leading-snug tracking-tight text-slate-950 sm:text-4xl">
          Missing your station costs more than waking up too early, I designed for the cheaper one.
        </h2>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <article>
            <h3 className="text-lg font-bold text-slate-900">Outcome</h3>
            <p className="mt-2 text-lg leading-5 text-slate-600">
              Upon showcasing this product to our knowledge partners Urun Daya Kota and Karsa Citylab, the solution was validated for effectively solving the core commuter pain point while accounting for secondary user challenges. They also recognized its strong scalability across broader public transit systems and its viable B2B monetization potential, particularly through strategic integrations with platforms like Access by KAI and C-Access.
            </p>
          </article>
          <article>
            <h3 className="text-lg font-bold text-slate-900">What&apos;s next</h3>
            <p className="mt-2 text-lg leading-5 text-slate-600">
              Our team saw a real gap in everyday urban life in Indonesia, and we believe Bangunin can solve it. Our knowledge partner’s feedback supported this. We are now discussing how to take the project further: improving stability on the technical side, refining the design, and developing a business model and marketing plan. We expect to continue the project in 2027.
            </p>
          </article>
        </div>

        <aside className="mx-auto mt-20 max-w-4xl rounded-2xl bg-slate-950 px-6 py-7 text-white sm:px-9 sm:py-9">
          <p className="text-[15px] font-bold uppercase tracking-[0.16em] text-blue-300">How I think</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Which mistake costs more?</h2>
          <p className="mt-3 max-w-3xl text-lg leading-5 text-slate-300">
            In Bangunin, a late alarm means a missed stop, so I tuned the alarm to be early. In my stroke risk and breast cancer classifiers, a false negative means a missed diagnosis, so I prioritized minimizing false negatives over raw accuracy. Different domains, same question.
          </p>
          <p className="mt-3 max-w-3xl text-lg leading-5 text-slate-300">
            Not every project has a real person on the other side. In a Kaggle-style competition the goal is simply the lowest error, so that is what I optimize. I try to know which kind of problem I am looking at.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="#bangunin" className="rounded-md border border-slate-700 px-3 py-2 text-base font-medium text-blue-200 transition-colors hover:bg-slate-800">
              Bangunin story
            </a>
            <a href="#technical" className="rounded-md border border-slate-700 px-3 py-2 text-base font-medium text-blue-200 transition-colors hover:bg-slate-800">
              Medical classifiers
            </a>
          </div>
        </aside>
      </section>

      <section id="products" className="scroll-mt-24">
        <p className="mb-3 text-base font-bold uppercase tracking-[0.16em] text-blue-700">
          Other product work in Apple Developer Academy
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">Apps I built in Apple Developer Academy</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {productProjects.map((project) => (
            <article key={project.name} className="flex flex-col rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">{project.metric}</p>
              <p className="mt-1 text-base leading-4 text-slate-500">{project.metricNote}</p>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{project.name}</h3>
              <p className="mt-1 text-[15px] font-medium text-slate-500">{project.role}</p>
              <p className="mt-3 flex-1 text-[17px] leading-[1.6] text-slate-600">{project.description}</p>
              {Array.isArray(project.image) ? (
                <div className="mt-4 grid grid-cols-4 gap-1">
                  {project.image.map((src, index) => (
                    <div
                      key={src}
                      className="relative aspect-[1206/2622] overflow-hidden rounded-md bg-slate-100"
                    >
                      <Image
                        src={src}
                        alt={`${project.name} screenshot ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) 25vw, 8vw"
                        className="object-contain"
                      />
                    </div>
                  ))}
                </div>
              ) : project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.name} in-app screenshot`}
                  width={1572}
                  height={854}
                  className="mt-4 h-auto max-h-56 w-full rounded-md object-contain"
                />
              ) : (
                <ImagePlaceholder label={project.placeholder} className="mt-4 min-h-20" />
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="technical" className="scroll-mt-24">
        <p className="mb-2 text-base font-bold uppercase tracking-[0.16em] text-blue-700">
          Technical work
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">Where I sharpen the AI/ML side</h2>
        <p className="mt-2 max-w-3xl text-lg leading-5 text-slate-600">
          Each project is labeled by why it exists, so you know what you are looking at.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {technicalProjects.map((project) => (
            <article key={project.name} className="rounded-lg border border-slate-200 bg-white p-4">
              <h3 className="text-xl font-bold text-slate-900">{project.name}</h3>
              <span className="mt-2 inline-flex rounded-full bg-slate-100 px-2 py-1 text-[15px] font-medium leading-4 text-slate-600">
                {project.tag}
              </span>
              <p className="mt-2 text-[17px] leading-[1.6] text-slate-600">{project.description}</p>
              {/* {project.placeholder && (
                <ImagePlaceholder label={project.placeholder} className="mt-3 min-h-14" />
              )} */}
            </article>
          ))}
        </div>
      </section>

    </section>
  );
}
