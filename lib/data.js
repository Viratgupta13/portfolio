export const site = {
  name: 'Virat Gupta',
  email: 'viratkumargupta1313@gmail.com',
  github: 'https://github.com/Viratgupta13',
  linkedin: 'https://www.linkedin.com/in/viratgupta0913/',
  resume: '/Virat-Gupta-Resume.pdf',
  resumes: [
    { label: 'AI / ML', note: 'Machine learning and LLM work first', file: '/Virat-Gupta-Resume-AI-ML.pdf', name: 'Virat-Gupta-Resume-AI-ML.pdf' },
    { label: 'SDE', note: 'Full-stack and software engineering first', file: '/Virat-Gupta-Resume-SDE.pdf', name: 'Virat-Gupta-Resume-SDE.pdf' },
  ],
  location: 'Bareilly, India',
};

const dev = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons';
const logo = (n) => `${dev}/${n}/${n}-original.svg`;

export const skills = [
  { group: 'Languages', tools: [
    { n: 'Python', l: logo('python') }, { n: 'TypeScript', l: logo('typescript') },
    { n: 'JavaScript', l: logo('javascript') }, { n: 'C++', l: logo('cplusplus') },
    { n: 'SQL' },
  ] },
  { group: 'Frontend & Mobile', tools: [
    { n: 'React', l: logo('react') }, { n: 'Next.js', l: logo('nextjs') },
    { n: 'React Native', l: logo('react') }, { n: 'Expo' },
    { n: 'Tailwind CSS', l: logo('tailwindcss') }, { n: 'HTML5', l: logo('html5') }, { n: 'CSS3', l: logo('css3') },
  ] },
  { group: 'Backend', tools: [
    { n: 'Node.js', l: logo('nodejs') }, { n: 'Express.js', l: logo('express') },
    { n: 'FastAPI', l: logo('fastapi') }, { n: 'Flask', l: logo('flask') },
    { n: 'REST APIs' }, { n: 'WebSockets' }, { n: 'WebRTC' }, { n: 'Zod' },
  ] },
  { group: 'Databases', tools: [
    { n: 'PostgreSQL', l: logo('postgresql') }, { n: 'Supabase', l: logo('supabase') },
    { n: 'MongoDB', l: logo('mongodb') }, { n: 'MySQL', l: logo('mysql') },
    { n: 'Firebase', l: logo('firebase') },
  ] },
  { group: 'AI/ML', tools: [
    { n: 'TensorFlow / Keras', l: logo('tensorflow') }, { n: 'scikit-learn', l: logo('scikitlearn') },
    { n: 'OpenCV', l: logo('opencv') }, { n: 'NumPy', l: logo('numpy') }, { n: 'MobileNetV2' }, { n: 'TFLite' },
  ] },
  { group: 'LLMs & GenAI', tools: [
    { n: 'RAG' }, { n: 'Prompt engineering' }, { n: 'Structured outputs (Pydantic)' },
    { n: 'Claude API' }, { n: 'Groq API' }, { n: 'Gemini API' },
  ] },
  { group: 'Cloud & DevOps', tools: [
    { n: 'Docker', l: logo('docker') }, { n: 'Git', l: logo('git') },
    { n: 'GitHub Actions', l: logo('githubactions') },
    { n: 'Cloudflare Workers', l: logo('cloudflareworkers') }, { n: 'Stripe API' },
  ] },
  { group: 'Testing', tools: [{ n: 'Jest', l: logo('jest') }, { n: 'pytest', l: logo('pytest') }] },
];

export const jobs = [
  {
    id: 'job-homlyhouse', short: 'HomlyHouse', role: 'Software Engineer Intern', year: '2026',
    when: 'Jun – Oct 2026', where: 'Remote, Canada',
    lede: 'Built a multi-role marketplace where money changes hands safely.',
    points: [
      'Built a marketplace serving <strong>2,000+ customers and 1,000+ vendors daily</strong>, with vendor, agent, customer and admin panels, Stripe subscription billing and dual checkout (Stripe + cash on delivery).',
      'Designed an <strong>escrow-based service payment flow</strong> with OTP and GPS verification.',
      'Hardened the backend: <strong>Helmet, rate limiting</strong> and environment-based CORS.',
      'Automated <strong>1,000+ emails a month</strong> with Nodemailer and Gmail OAuth, and integrated Cloudinary for media.',
      'Gave non-technical admins control of a dynamic blog and the landing-page hero carousel.',
    ],
    chips: ['Next.js', 'Node.js', 'Stripe', 'Cloudinary'],
    stats: [['2,000+', 'customers'], ['1,000+', 'vendors'], ['4', 'role-based panels']],
  },
  {
    id: 'job-collegepur', short: 'CollegePur', role: 'Full-Stack Developer Intern', year: '2026',
    when: 'Apr – May 2026', where: 'Ghaziabad, Onsite',
    lede: 'Replacing copy-pasted pages with one system, and rescuing a broken build.',
    points: [
      'Rebuilt the Study Abroad module (<strong>~3,000 monthly visitors</strong>) on Next.js App Router with dynamic routes and shared layouts, cutting page code by <strong>~60%</strong>.',
      'Built a Career Insights page with multi-criteria filtering, search and sorting.',
      'Cleaned, de-duplicated and schema-mapped scraped education data, ready for database ingestion (<strong>ETL</strong>).',
      'Fixed a <strong>broken 140-page production build</strong>, restoring CI/CD and taking build time from ~12 to ~4 minutes (<strong>67% faster</strong>).',
    ],
    chips: ['Next.js', 'App Router', 'ETL'],
    stats: [['140', 'pages, build restored'], ['~12→4 min', 'build time'], ['~60%', 'less page code']],
  },
  {
    id: 'job-eccura', short: 'Eccura Technologies', role: 'Full-Stack Developer Intern', year: '2025',
    when: 'Mar – Apr 2025', where: 'Bareilly, Onsite',
    lede: 'Turned a static HTML company site into a typed Next.js 14 app.',
    points: [
      'Rebuilt the company site as a <strong>50+ page</strong> Next.js 14 and TypeScript app, with product and service pages, a career portal and demo booking. Lighthouse score went from ~45 to <strong>92</strong>.',
      'Created a reusable <strong>product-page template</strong>, cutting per-page code by ~80% and onboarding from days to hours.',
      'Added a review carousel, scroll-triggered stat counters (IntersectionObserver) and AOS reveal animations.',
      'Integrated the <strong>Easebuzz and SabPaisa payment gateways</strong> with an animated UI, reducing bounce rate by ~25%.',
    ],
    chips: ['Next.js 14', 'TypeScript', 'Tailwind CSS'],
    stats: [['~45→92', 'Lighthouse score'], ['~80%', 'less code per page'], ['~25%', 'lower bounce rate']],
  },
];

export const cases = [
  {
    slug: 'sentinel', no: '01', kind: 'AI engineering', title: 'Sentinel',
    tag: 'Know which pull requests can hurt you before you merge',
    lede: 'A GitHub App that risk-scores every pull request, comments on the exact risky line, and remembers why your team made past decisions.',
    award: null,
    chips: ['Python', 'FastAPI', 'LLMs', 'Postgres'],
    video: null,
    shots: ['/assets/sentinel-home.jpg'],
    links: [
      { t: 'Live site', u: 'https://sentinel-us50.onrender.com/' },
      { t: 'Install on GitHub', u: 'https://github.com/apps/sentinel-review-viratgupta13' },
      { t: 'GitHub', u: 'https://github.com/Viratgupta13/sentinel' },
    ],
    nums: [['2×', 'bugs caught by deep review (24% → 48%)'], ['25', 'reverted PRs backtested'], ['85', 'automated tests'], ['3', 'model tiers per review']],
    highlights: [
      'Built a <strong>GitHub App</strong> that reviews every pull request on its own: free static rules drop lockfiles and generated code, a fast model scores each changed hunk, and only the risky hunks reach the strong model. The result lands as one PR summary plus <strong>inline comments on the exact line</strong>.',
      'Measured it instead of demoing it: a <strong>time-travel backtest</strong> on 25 merged PRs from home-assistant/core that were later reverted. Deep review doubled recall over triage alone, from 24% to 48%.',
      'Added <strong>decision memory</strong>: it mines merged PRs for the team&apos;s decisions and their reasons (SQLite FTS5), then flags a new change that undoes one and cites the PR it came from. On a test repo it pulled &quot;never parse money with float&quot; out of a merged PR at 96% confidence.',
      'Shipped it as a <strong>multi-tenant product</strong>: Sign in with GitHub, short-lived per-installation tokens (private repos work, no personal tokens), Postgres on Neon, background jobs, and an &quot;Ask this repo&quot; chat whose answers link to exact GitHub line ranges.',
      'Closed the loop with <strong>👍 / 👎 reactions</strong> on inline comments, synced back to the dashboard as a useful-rate, and made re-reviews never post the same finding twice.',
      'Caught my own security bug while testing: a provider error echoed a misplaced API key onto the page. Errors shown in the UI now pass through a <strong>secret redactor</strong>.',
    ],
    gallery: ['/assets/sentinel-repo-dark.jpg', '/assets/sentinel-usage.jpg'],
    note: 'Measured on free models (Groq), and noise is still high: 70% of clean PRs get flagged. Labels count only explicit reverts, so recall is a lower bound. Screenshots come from a seeded demo instance, and the free Render tier takes about 50 s to wake.',
  },
  {
    slug: 'study-room', no: '02', kind: 'Real-time web app', title: 'Study Room',
    tag: 'Watch a coding lecture with friends and code beside it',
    lede: 'A room where friends in different homes watch the same YouTube lecture in sync, talk on webcam, and code in VS Code on the same screen.',
    award: null,
    chips: ['JavaScript', 'WebRTC', 'WebSockets', 'Cloudflare Workers', 'Gemini'],
    video: '/assets/study-room-demo.mp4',
    shots: [],
    links: [
      { t: 'Live site', u: 'https://study-room.viratgupta.workers.dev/' },
      { t: 'GitHub', u: 'https://github.com/Viratgupta13/study-room' },
    ],
    nums: [['0.13 s', 'largest video gap in the live two-person test'], ['6', 'people per room'], ['0', 'accounts needed'], ['$0', 'hosting, on the free tier']],
    highlights: [
      'Kept every player on the <strong>same second</strong>: each browser takes 8 clock samples and trusts the one with the quickest round trip, closes small gaps by playing slightly faster or slower, and only skips when the gap is over 1.5 s.',
      'Put <strong>VS Code inside the room</strong>. A small extension connects the VS Code on your own laptop, with your files and languages. With nothing installed, VS Code for the web runs Python in the browser.',
      'Added a <strong>Gemini AI tutor</strong> that explains the last 3 minutes of a lecture, writes quizzes and checks coding exercises. <strong>10+ students</strong> use the app daily.',
      'Added <strong>checkpoints</strong>: the lecture pauses for everyone with a small task, shows who is done, and goes on when all are finished.',
      'Ran each room as one <strong>Cloudflare Durable Object</strong> that sleeps when nobody is talking to it and deletes itself after 30 empty days. Webcams, voice and screens go directly between friends over WebRTC.',
      'Tested it the way it is used: 11 server tests, plus a script that drives <strong>two real Chrome windows</strong> through calls, sync, checkpoints and a lost connection, also on a simulated bad network.',
      'Found that one clock sample could be about <strong>0.6 s wrong</strong> on my own slow route to the server, and friends ended up 1.5 s apart. Taking several samples fixed it.',
    ],
    gallery: ['/assets/study-room-room.jpg', '/assets/study-room-task.jpg', '/assets/study-room-home.jpg'],
    note: 'The sync number comes from two people on one laptop, not two homes. There is no relay server, so on some strict networks webcams and screen sharing may not connect. The faces in the demo are drawings, and the lecture is from MIT OpenCourseWare.',
  },
  {
    slug: 'saabi', no: '03', kind: 'Machine learning', title: 'SAABI',
    tag: 'Identify cattle and buffalo breeds from a photo',
    lede: 'A 38-breed classifier with calibrated confidence that also flags uncertain or non-cattle images.',
    award: '🏆 ICAR Shitij Innovation Program — Winner',
    chips: ['Python', 'Keras', 'TFLite', 'Flask'],
    video: null,
    shots: ['/assets/work-saabi-1.jpg'],
    links: [
      { t: 'Live demo', u: 'https://saabi-qhel.onrender.com/' },
      { t: 'GitHub', u: 'https://github.com/Viratgupta13/saabi-cattle-breed-classifier' },
    ],
    nums: [['79.9%', 'top-1 accuracy'], ['92.7%', 'top-3 accuracy'], ['8×', 'less server RAM'], ['11 ms', 'latency']],
    highlights: [
      'Trained a <strong>38-breed</strong> Indian cattle and buffalo classifier with MobileNetV2 transfer learning and mixup augmentation: 79.9% top-1, 92.7% top-3 on 2,636 held-out images.',
      'Assembled <strong>17,572 images</strong> from two public Kaggle datasets via an automated pipeline (breed-name normalisation, MD5 dedup, corrupt-image filtering).',
      'Found and fixed a <strong>BGR/RGB preprocessing mismatch</strong> that cut live accuracy from 88% to 69%, by moving preprocessing into the model.',
      'Tried max-softmax rejection first; it accepted a temple photo as "Gir" at 83%. Replaced it with a <strong>feature-space (cosine to class centroid)</strong> check.',
      'Added confidence calibration (<strong>ECE 3.3% → 2.1%</strong>); selective accuracy 91.9% on the 69% most confident predictions.',
      'Exported to <strong>TFLite</strong>: model 23.5 MB to 9.1 MB, server RAM ~628 MB to ~75 MB, latency 43 ms to 11 ms, identical predictions. Deployed with Docker and GitHub Actions CI on a free tier.',
    ],
    gallery: ['/assets/work-saabi-2.jpg', '/assets/work-saabi-3.jpg', '/assets/saabi-confusion.jpg'],
    note: 'Look-alike animals were not tested for non-cattle rejection, and the free Render tier takes 30–60 s to wake after idle.',
  },
  {
    slug: 'ledgerly', no: '04', kind: 'Mobile app', title: 'Ledgerly',
    tag: 'An expense tracker that reads bank and UPI SMS on your phone',
    lede: 'Pre-sorts each payment into the category you used before, then asks you to review it once. SMS never leave the device.',
    award: null,
    chips: ['React Native', 'TypeScript', 'Supabase', 'Postgres'],
    video: null,
    shots: ['/assets/ledgerly-02-home.jpg', '/assets/ledgerly-04-inbox-scanned.jpg', '/assets/ledgerly-06-review-confirm.jpg'],
    links: [
      { t: 'Live site', u: 'https://ledgerly-virat12.vercel.app/' },
      { t: 'APK + demo video', u: 'https://github.com/Viratgupta13/ledgerly/releases/latest' },
      { t: 'GitHub', u: 'https://github.com/Viratgupta13/ledgerly' },
    ],
    nums: [['94', 'Jest tests'], ['12', 'RLS policies'], ['46 / 50', 'demo payments found'], ['38', 'known brands']],
    highlights: [
      'Wrote a pure-TypeScript <strong>SMS parser</strong> (classifier plus amount, payee, bank-reference and time extractors) that rejects OTPs, promos, recharge offers, failed payments and bill reminders. 94 Jest tests, 48 of them on the parser, run in GitHub Actions CI.',
      'The only SMS-reading library for React Native failed on Gradle 9. Instead of dropping it, I <strong>patched its build files</strong> with patch-package and verified it on a real phone.',
      'Designed a Supabase/Postgres schema with <strong>3 tables and 12 Row Level Security policies</strong>, idempotent imports via unique(user_id, bank_ref), and email-OTP sign-up.',
      'Redesigned from auto-confirm to <strong>review-first</strong>: categories are predicted from rules, learned history and 38 known brands, everything stays pending, and one Review &amp; Confirm screen shows the batch.',
      'Built a native swipeable tab pager (PanResponder, then raw touch events, then PagerView with a live-following tab bar) after a tab swipe fought the scroll views.',
      '"Try demo" swaps only the data layer for an in-memory store and runs 50 fake SMS through the same parser and pre-fill logic as production.',
    ],
    gallery: [],
    note: 'Tested on fixtures, not against labelled data, so there is no accuracy percentage. The release APK is signed with the debug key, fine for testers, not for the Play Store.',
  },
  {
    slug: 'herbal-garden', no: '05', kind: 'Mobile & web app', title: 'Herbal Garden',
    tag: 'Browse Ayurvedic herbs, track what you grow, quiz yourself',
    lede: 'One React Native codebase that runs on Android, iOS and the browser, with a live demo that needs no install.',
    award: null,
    chips: ['React Native', 'Expo', 'React Navigation', 'Reanimated'],
    video: null,
    shots: ['/assets/herbify-1-welcome.jpg', '/assets/herbify-2-home.jpg', '/assets/herbify-4-quiz.jpg'],
    links: [
      { t: 'Live demo', u: 'https://viratgupta13.github.io/herbal-garden/' },
      { t: 'GitHub', u: 'https://github.com/Viratgupta13/herbal-garden' },
    ],
    nums: [['15', 'herbs'], ['18', 'screens'], ['3', 'platforms, 1 codebase'], ['1.31 MB', 'web bundle']],
    highlights: [
      'Built search and filters, <strong>15 detailed herb pages</strong>, a personal garden tracker with care tasks, and an Ayurvedic quiz.',
      'Shipped the same codebase to <strong>Android, iOS and the web</strong>; the recruiter demo is the static web build on GitHub Pages, so nobody has to install an APK.',
      'Turned a <strong>33,000-file repo</strong> (node_modules had been committed) into a clean 88-file repo with one commit.',
      'Reduced image assets from 33 MB to 24 MB by downscaling oversized PNGs to 900 px wide.',
    ],
    gallery: [],
    note: 'Login and garden data live only on the device (AsyncStorage / localStorage). There is no backend, no tests and no users.',
  },
  {
    slug: 'recallos', no: '06', kind: 'Full-stack web app', title: 'RecallOS',
    tag: 'A spaced-repetition app that flags what you are about to forget',
    lede: 'Turns your notes into questions, grades what you type, and brings each topic back just before you lose it. Wrong answers in a placement mock test go straight into the next revision.',
    award: null,
    chips: ['React 19', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Gemini'],
    video: null,
    shots: ['/assets/recallos-02-dashboard.jpg'],
    links: [
      { t: 'Live site', u: 'https://recallos-self.vercel.app/' },
      { t: 'GitHub', u: 'https://github.com/Viratgupta13/recallos' },
    ],
    nums: [['120', 'placement questions, 10 timed tests'], ['30', 'API endpoints'], ['47', 'automated tests'], ['2', 'graders: Gemini, plus my own fallback']],
    highlights: [
      'Built the whole loop: paste notes or import a PDF, get topics and questions, type an answer, see <strong>what you remembered and what you missed</strong>. An SM-2 scheduler then sets the next review date.',
      'Grades answers <strong>by meaning with Gemini</strong>. If Gemini fails or has no key, a grader I wrote takes over (65% key concepts, 35% TF-IDF similarity), so the app keeps working.',
      'Closed the loop between testing and revising: every wrong answer in a mock test is matched to your own topics, which <strong>lose memory strength and become due now</strong>.',
      'Wrote the <strong>Forgetting Radar</strong> model by hand, with no ML library: a logistic regression that estimates the chance you have forgotten each topic.',
      'Moved the database from SQLite to <strong>PostgreSQL</strong> and deployed the site and API on Vercel with Neon, with rate limits on login and on the AI routes.',
      'Found that one strange character in a pasted note could <strong>crash the whole server</strong>. Upgraded to Express 5, which catches the error, and stripped the character from every request.',
    ],
    gallery: ['/assets/recallos-13-recall-score.jpg', '/assets/recallos-09-forgetting-radar.jpg', '/assets/recallos-14-placement.jpg'],
    note: 'The forgetting model is trained on simulated reviews, because there are no real users yet: 81% accuracy on 2,000 held-out simulated reviews, not on real people. My fallback grader is much stricter than Gemini when an answer is reworded. To look around, sign in with the demo login in the GitHub README.',
  },
];

export const creds = {
  education: [
    { b: 'B.Tech in Information Technology', s: 'Shri Ram Murti Smarak College of Engineering and Technology', s2: '2023 – 2027 · Bareilly, Uttar Pradesh' },
  ],
  awards: [
    { b: 'Winner', s: 'PRARAMBH Hackathon (with IBM)' },
    { b: 'Winner', s: 'ICAR Shitij Innovation Program' },
    { b: 'Startup incubator', s: 'SAABI and Heat Relief Mist Spray, both selected for the ICAR-IVRI (ABI) incubator' },
  ],
  certs: [
    { b: 'Oracle Cloud Infrastructure 2024', s: 'Certified Foundations Associate' },
    { b: 'Artificial Intelligence Fundamentals', s: 'IBM SkillsBuild' },
    { b: 'DevOps Fundamentals', s: 'TechVision Technologies' },
  ],
};
