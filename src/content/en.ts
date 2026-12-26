import { images, site, videos } from './site'
import type { Content } from './types'

// Traducción provisional fiel al español, pendiente de revisión.
const P = '[pending]'

export const en: Content = {
  seo: {
    home: {
      title: 'Alejandro Sánchez Cuétara · Full Stack Developer',
      description:
        'Full Stack developer with a business mindset: web apps with Django, React and PostgreSQL, from data model to deployment.',
    },
    privacy: {
      title: 'Privacy policy · Alejandro Sánchez Cuétara',
      description: 'How I handle the data you send me through the contact form.',
    },
    notFound: {
      title: 'Página no encontrada · Page not found · Alejandro Sánchez Cuétara',
      description: 'La página que buscas no existe. · The page you are looking for does not exist.',
    },
    caseSuffix: 'Case study · Alejandro Sánchez Cuétara',
    jobTitle: 'Full Stack Developer',
  },
  ui: {
    skip: 'Skip to content',
    logoLabel: 'Alejandro Sánchez Cuétara, go to the home page',
    navLabel: 'Main',
    menu: 'Menu',
    langLabel: 'Language',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    downloadCv: 'Download CV',
    sections: {
      proyectos: 'Projects',
      'sobre-mi': 'About me',
      trayectoria: 'Background',
      'que-necesitas': 'What do you need?',
      contacto: 'Contact',
    },
  },
  hero: {
    kicker: 'Alejandro Sánchez Cuétara · Madrid',
    titleBefore: 'Full Stack developer with a ',
    titleAccent: 'business',
    titleAfter: ' mindset.',
    lead: 'I build web applications with Django, React and PostgreSQL, from the data model to deployment, and before writing any code I ask who it is for and what problem it solves.',
    ctaProjects: 'See projects',
    codeLabel: 'Profile summary written as code',
    codeName: 'profile',
    code: [
      { key: 'stack', value: 'Django · React · PostgreSQL' },
      { key: 'before', value: 'Business · marketing · finance' },
      { key: 'focus', value: 'problem → product' },
      { key: 'in_production', value: 3 },
      { key: 'languages', value: ['es', 'en'] },
    ],
  },
  projects: {
    title: 'Case studies',
    aside:
      'Three projects in production, told the way a company would tell them: problem, decisions and outcome.',
    viewCase: 'View case study',
    soonLabel: 'Coming soon',
    soonName: 'Iris',
    soonText: 'a personal voice assistant that keeps track of my projects.',
    moreTitle: 'More projects on GitHub',
  },
  about: {
    title: 'From business to code',
    photoAlt: 'Alejandro Sánchez Cuétara',
    paragraphs: [
      'I have always been passionate about companies, business and projects. That is why I started with Business Administration, Marketing and Sales Management, and then completed a Master’s in Digital Marketing. Today I add Full Stack and Blockchain development to that foundation: I understand what a business needs and I know how to build it.',
      'Along the way I have worked in finance, events, sales and operations, and now I build real, deployed projects, such as the website of the clinic where I work or a social network that shields you from spoilers based on your progress in each series.',
    ],
    cta: {
      before: 'Take a look at ',
      projects: 'my projects',
      middle: ' or ',
      need: 'tell me what you need built',
      after: '.',
    },
    beforeTitle: 'Before code',
    before: [
      { title: 'Finance', desc: 'accounting, reconciliations, reports' },
      { title: 'Events and content', desc: '@slan, enerTIC, WordPress' },
      { title: 'Sales', desc: 'also in English, in London' },
      { title: 'Operations', desc: 'day-to-day running of a clinic' },
    ],
    stackTitle: 'Stack',
    stack: [
      { label: 'Backend', value: 'Python · Django · Django Channels' },
      { label: 'Frontend', value: 'React · TypeScript · JavaScript · HTML/CSS' },
      { label: 'Data', value: 'PostgreSQL · SQLite · SQL · Redis' },
      { label: 'Tools', value: 'Git/GitHub · Docker · Linux' },
      { label: 'CMS and SEO', value: 'WordPress · Elementor · SEO' },
      { label: 'AI', value: 'Generative AI · agents · automation' },
    ],
  },
  timeline: {
    title: 'Experience and education',
    kinds: { work: 'Work', edu: 'Education' },
    items: [
      {
        when: 'Dec 2026',
        kind: 'edu',
        title: 'Master’s in Full Stack Web Development',
        place: 'Conquer Blocks',
        desc: 'Master’s thesis (RevealLess) defended and passed.',
      },
      {
        when: 'Dec 2026',
        kind: 'edu',
        title: 'Master’s in Blockchain Development',
        place: 'Conquer Blocks',
        desc: 'Solidity, EVM, Ethers.js, Rust, Go and Solana.',
      },
      {
        when: 'Mar 2024 – now',
        kind: 'work',
        title: 'Administration, front desk and surgical assistance',
        place: 'Madrid Hand Surgery Center',
        desc: 'Scheduling, appointments and records; coordination with patients and practitioners; billing, authorisations and insurers.',
      },
      {
        when: 'Apr – Oct 2021',
        kind: 'work',
        title: 'Sales and logistics support',
        place: 'JEMED Importaciones',
        desc: 'Surgical supplies for orthopaedic and trauma professionals.',
      },
      {
        when: '2018 – 2019',
        kind: 'work',
        title: 'Event and content management',
        place: 'AMPLIATEC',
        desc: 'Events for @slan and enerTIC; web content in WordPress; email marketing with Mailchimp.',
      },
      {
        when: '2016 – 2017',
        kind: 'edu',
        title: 'Master’s in Digital Marketing',
        place: 'ICEMD',
        desc: 'SEO, digital strategy, CRM, analytics and e-commerce.',
      },
      {
        when: 'Jan – May 2016',
        kind: 'work',
        title: 'Sales agent',
        place: 'CREDICO · London',
        desc: 'Direct sales and customer service in English.',
      },
      {
        when: '2013 – 2015',
        kind: 'work',
        title: 'Administration, accounting and finance',
        place: 'BORMarket',
        desc: 'Invoicing, reconciliations, reports and Excel automation.',
      },
      {
        when: '2014 – 2015',
        kind: 'edu',
        title: 'Higher Diploma in Marketing Management and Sales',
        place: 'ESIC',
        desc: 'Market research, product, brands and pricing.',
      },
      {
        when: '2010 – 2015',
        kind: 'edu',
        title: 'Degree in Business Administration and Management',
        place: 'URJC (taken at ESIC)',
        desc: 'Strategic management, finance and accounting.',
      },
    ],
    languages: 'Languages: Spanish (native) · English (intermediate)',
  },
  need: {
    title: 'Tell me about your case and I’ll tell you how I would solve it.',
    intro:
      'Whether you are looking for someone to join your team or you have a project or a process to improve, I always start the same way: by understanding the problem and what your business needs.',
    steps: [
      { title: 'You tell me what you need', desc: 'In a few lines, no jargon.' },
      { title: 'I analyse it', desc: 'Problem, users, constraints and options.' },
      {
        title: 'I reply with a first proposal',
        desc: 'How I would approach it and what it would take.',
      },
    ],
    form: {
      label: 'Tell me about your case',
      needLegend: 'What are you looking for?',
      needs: {
        equipo: {
          title: 'A profile for my team',
          desc: 'I’m looking for a Full Stack or backend developer.',
        },
        proyecto: { title: 'A web project', desc: 'A website, an app or an MVP.' },
        proceso: {
          title: 'Improve a process',
          desc: 'Automate or digitise something in my business.',
        },
      },
      name: 'Name',
      email: 'Email',
      company: 'Company',
      optional: '(optional)',
      timeline: 'Timeline',
      timelines: ['As soon as possible', 'Within 1–3 months', 'No rush, just exploring'],
      message: 'Tell me about the case',
      messagePlaceholder: 'What problem you want to solve, for whom, and what you have now.',
      consentBefore: 'I have read and accept the ',
      consentLink: 'privacy policy',
      consentAfter: '. I will only use your data to reply to you.',
      submit: 'Send my case',
      sending: 'Sending…',
      errors: {
        name: 'Please enter your name.',
        email: 'Please enter a valid email, for example name@company.com.',
        message: 'Tell me in a few lines what you need.',
        consent: 'Please accept the privacy policy so I can reply to you.',
      },
      successTitle: 'Received!',
      successText:
        'Thanks for telling me about your case. I’ll write to the email you left me with a first proposal.',
      again: 'Send another case',
      failureTitle: 'Your message could not be sent.',
      failureText: 'Please try again in a moment or write to me directly at',
    },
  },
  contact: {
    title: 'Shall we talk?',
    copyright: '© 2026 Alejandro Sánchez Cuétara',
    builtWith: 'React · TypeScript · Vite',
  },
  caseStudy: {
    kicker: 'Case study',
    allProjects: 'All projects',
    allProjectsShort: 'Projects',
    meta: { role: 'Role', context: 'Context', stack: 'Stack', links: 'Links' },
    sections: {
      problem: 'Problem',
      constraints: 'Context and constraints',
      decisions: 'Decisions and trade-offs',
      shots: 'Screenshots',
      result: 'Outcome',
      next: 'What I would do next',
    },
    decision: { choice: 'What I chose', why: 'Why', cost: 'What I gave up' },
    zoom: 'Enlarge image',
    prev: 'Previous image',
    next: 'Next image',
    show: 'Show image',
    close: 'Close',
    play: 'Play',
    videoNote: 'Playing it loads the YouTube player (youtube-nocookie.com).',
    navLabel: 'Case studies',
    back: 'Back to projects',
    nextCase: 'Next case',
  },
  privacy: {
    title: 'Privacy policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        title: 'Who handles your data',
        body: [`Alejandro Sánchez Cuétara, who runs this website. Contact: ${site.email}.`],
      },
      {
        title: 'What data I collect',
        body: [
          'Only what you send through the “What do you need?” form: your name, email, company (if you give it), the type of enquiry, the timeline and your message.',
        ],
      },
      {
        title: 'What I use it for',
        body: [
          'To reply to you and, depending on what you choose, to consider a job offer or prepare a proposal for your project. I don’t use it to send you advertising, and I don’t share it with anyone for commercial purposes.',
        ],
      },
      {
        title: 'Legal basis',
        body: [
          'Your consent, which you give by ticking the box before sending, and taking pre-contractual steps when you ask me for a proposal.',
        ],
      },
      {
        title: 'How long I keep it',
        body: [
          'As long as needed to deal with your enquiry. If we don’t end up working together, I delete it no later than 12 months after our last contact. If we do work together, I will keep it for as long as the law requires.',
        ],
      },
      {
        title: 'Who else is involved',
        body: [
          'To run the website I use these providers, which process the data only on my behalf:',
          [
            'Formspree (USA): receives the form and forwards it to me by email.',
            'Google (Gmail): where I receive and keep the messages.',
            'Cloudflare: hosts the website and, to serve and protect it, processes technical data such as your IP address.',
          ],
          'Some of them are outside the European Economic Area. In those cases, transfers are made with the safeguards provided for in the GDPR, such as the European Commission’s standard contractual clauses or the EU-US Data Privacy Framework.',
        ],
      },
      {
        title: 'YouTube videos',
        body: [
          'Videos use privacy-enhanced mode, and nothing is loaded from YouTube until you click to play them. When you do, Google may use cookies under its own privacy policy.',
        ],
      },
      {
        title: 'Cookies',
        body: [
          'This website does not use its own cookies or any analytics tools. It only stores in your browser the language and theme (light or dark) you choose, to remember them on your next visit.',
        ],
      },
      {
        title: 'Your rights',
        body: [
          `You can ask to access, correct or delete your data, object to or restrict its processing, request its portability or withdraw your consent at any time. Write to me at ${site.email}. If you think I haven’t handled your request properly, you can lodge a complaint with the Spanish Data Protection Agency (aepd.es).`,
        ],
      },
    ],
    back: 'Back to home',
  },
  notFound: {
    kicker: 'Error 404',
    title: 'This page does not exist.',
    text: 'The link may be mistyped or the page may have moved.',
    cta: 'Back to home',
  },
  cases: [
    {
      slug: 'revealless',
      published: true,
      name: 'RevealLess',
      tag: 'Own product · Master’s thesis',
      year: '2026',
      summary:
        'A social network that hides spoilers based on how far you are into each series, book or manga.',
      tagline:
        'A social network that hides spoilers based on how far you are into each series, book or manga.',
      chips: ['Django', 'React', 'PostgreSQL', 'Channels', 'AI'],
      tint: 'blue',
      role: 'Own project, end to end',
      context: 'Master’s thesis · defended and passed · 2026',
      stack: ['Django', 'React', 'PostgreSQL', 'Channels', 'AI'],
      links: [
        { label: 'revealless.es', href: 'https://revealless.es' },
        { label: 'GitHub', href: 'https://github.com/ASCiiLex/RevealLess' },
      ],
      cover: { alt: 'Main RevealLess screenshot: feed with a hidden spoiler' },
      card: '/img/proyectos/revealless/portada',
      video: {
        id: videos.revealless,
        title: 'RevealLess presentation video',
        poster: images.revealless.poster,
      },
      problem:
        'On social networks you cannot talk about a series without risking spoiling it for others, or having it spoiled for you.',
      constraints:
        'A master’s thesis whose rubric required a Django backend, React integration and a public deployment. Tight deadline, working alone.',
      decisions: [
        {
          choice: 'Visibility tied to progress by chapter or episode',
          why: 'It filters precisely for each user, instead of a generic “spoiler” tag.',
          cost: 'A more complex data model and a catalogue to import.',
        },
        {
          choice: 'AI as an assistant that suggests tags and warns',
          why: 'More reliable and cheaper than an oracle that reads everything.',
          cost: 'The final decision is still human.',
        },
        {
          choice: 'React only where it adds value; Django templates everywhere else',
          why: 'It meets the rubric without building a full SPA.',
          cost: 'Two ways of rendering UI in the same project.',
        },
        {
          choice: 'Isolation between continuities (manga and anime)',
          why: 'The same story moves differently in each format.',
          cost: 'More rules to test: 259 tests.',
        },
      ],
      shots: [
        {
          alt: 'The Lord of the Rings (Films) page seen by three users at 33%, 66% and 100% progress: Frodo’s description goes from “Ring-bearer” to “Left the Fellowship” and to “Sailed to the Grey Havens”. The interface is in Spanish.',
          caption:
            'As you progress, even the character cards change: Frodo goes from “Ring-bearer” to “Sailed to the Grey Havens”.',
          image: images.revealless.characters,
        },
        {
          alt: 'RevealLess post form: a comparison post between The Lord of the Rings and Star Wars, with the notice “Crossover: only people who have reached it in both works will see it”, a newly proposed topic and the part of each work it covers. The interface is in Spanish.',
          caption:
            'Posting with a spoiler boundary: the AI suggests it and, in a crossover, only people who have reached it in both works see it.',
          image: images.revealless.publish,
        },
        {
          alt: 'RevealLess feed with One Piece posts: one compares a manga panel with the same anime scene and shows the Arabasta saga and the Whisky Peak arc; others pit Usopp against Sogeking and Katakuri against King. The interface is in Spanish.',
          caption:
            'Linked continuities: a post comparing the One Piece manga and anime, with its saga and arc.',
          image: images.revealless.continuities,
        },
        {
          alt: 'One Piece (Anime) page seen by two users: at episode 313 Luffy’s bounty is 300,000,000 ฿ and at episode 72 it is 30,000,000 ฿, and Zoro and Nami show none yet. The interface is in Spanish.',
          caption: 'One Piece character bounties change depending on the episode you are on.',
          image: images.revealless.bounties,
        },
        {
          alt: 'Three RevealLess users side by side: the first two see a post about Smaug’s death in The Hobbit in their feed; the third, who has not reached that part yet, has an empty feed.',
          caption:
            'The same post seen by three users: whoever has not reached that part yet does not see it.',
          image: images.revealless.feed,
        },
      ],
      result: 'Deployed to production and passed as a master’s thesis. Not yet open to the public.',
      metrics: [
        { value: '259', label: 'tests for isolation between continuities' },
        { value: '47', label: 'works in the catalogue, across films, series, books and manga' },
      ],
      next: 'Open it to a closed group of users to measure how much content they tag and how many AI warnings they accept, before growing the catalogue.',
    },
    {
      slug: 'sistema-inventario',
      published: true,
      name: 'SistemaInventario',
      tag: 'Own product',
      year: '2026',
      summary: 'Inventory management with a dashboard, low-stock alerts and multi-user auditing.',
      tagline: 'Inventory management with a dashboard, alerts and auditing.',
      chips: ['Django', 'Python', 'PostgreSQL', 'HTMX', 'Docker'],
      tint: 'green',
      role: 'Own project',
      context: 'Master’s assignment turned into a product · 2026',
      stack: ['Django', 'Python', 'PostgreSQL', 'HTMX', 'Docker'],
      links: [
        {
          label: 'Try the demo',
          href: 'https://sistemainventario.up.railway.app',
          primary: true,
          note: 'No sign-up. If it hasn’t had visitors for a while, it may take a moment to start.',
        },
        { label: 'GitHub', href: 'https://github.com/ASCiiLex/SistemaInventario_Django' },
      ],
      // Portada de marca, decorativa: el nombre del caso ya está en el h1.
      cover: { alt: '', image: images.sistemaInventario.head },
      card: '/img/proyectos/sistema-inventario/portada',
      problem:
        'A small business needs to know what stock it has, what it is worth and when to restock, without relying on spreadsheets.',
      constraints: 'It started as a master’s assignment and has grown into a real product.',
      decisions: [
        {
          choice: 'Server-side rendering with Django instead of an SPA',
          why: 'Less complexity and faster development.',
          cost: 'Less interactivity.',
        },
        {
          choice: 'Low-stock alerts and inventory value on the dashboard',
          why: 'What matters to the business, at a glance.',
          cost: 'Alerts have to be worked out on every stock change without slowing the app down.',
        },
        {
          choice: 'Multi-user with permissions and an audit log',
          why: 'Knowing who changed what.',
          cost: 'More work on models and tests.',
        },
        {
          choice: 'Locks and unique keys on every stock movement',
          why: 'So that two people at once, or a double click, can’t throw the inventory off.',
          cost: 'More complexity, and concurrency tests.',
        },
        {
          choice: 'A test company for every demo visitor',
          why: 'Nobody sees or breaks anyone else’s data.',
          cost: 'The data loading had to be rebuilt: from 2,524 queries down to 46.',
        },
      ],
      shots: [
        {
          alt: 'SistemaInventario dashboard at 1440 px for the fictitious company “Ferretería Demo”: indicators for 1,288 units in stock, an inventory value of €5,161.65, 2 pending orders and 0 products at risk; a bar chart of stock by category (electrical, fixings, tools and paint) and the table of products below minimum, such as an E27 LED bulb with 8 units at the town-centre shop against a minimum of 20. The app is in Spanish.',
          caption: 'Main dashboard: inventory value, stock by category and products below minimum.',
          image: images.sistemaInventario.dashboard,
        },
        {
          alt: 'SistemaInventario notification list filtered by low stock: five new alerts with “Warning” priority, such as low stock of 15 L white emulsion paint at the central warehouse or of a 750 W hammer drill at the north warehouse, each with its product, date and a button to mark it as read. The app is in Spanish.',
          caption: 'Low-stock alerts to restock before running out.',
          image: images.sistemaInventario.alerts,
        },
        {
          alt: 'SistemaInventario audit log with 308 entries and filters by date, user, action and model: each row shows the date, the demo user, the action (Create or Update), the model (StockTransfer, StockMovement or StockItem) and the field-by-field changes, such as an item’s quantity going from 39 to 8. The app is in Spanish.',
          caption: 'Audit log: who changed what and when, with over 300 demo entries.',
          image: images.sistemaInventario.audit,
        },
      ],
      result:
        'Deployed, with a public demo and no sign-up. It includes orders, transfers between warehouses, CSV import and an audit log.',
      metrics: [
        { value: 'Over 180', label: 'automated tests' },
        { value: '46', label: 'queries to create a full demo, down from 2,524' },
      ],
      next: 'Export the audit log, per-user notification preferences and bulk product editing.',
    },
    {
      slug: 'madrid-hand',
      published: true,
      name: 'Madrid Hand Surgery',
      tag: 'Real client',
      year: '2026',
      summary:
        'Corporate website and online booking for a clinic. Appointments come in through SEO alone.',
      tagline: 'Corporate website and online booking for a hand surgery clinic.',
      chips: ['WordPress', 'Elementor Pro', 'SEO', 'Amelia'],
      tint: 'orange',
      role: 'Everything, from analysis to deployment',
      context: 'Real client · July 2026',
      stack: [
        'WordPress',
        'Elementor Pro',
        'Rank Math',
        'Amelia',
        'Fluent Forms',
        'Wordfence',
        'Members',
      ],
      links: [{ label: 'madridhand.es', href: 'https://madridhand.es' }],
      // Portada de marca, decorativa: el nombre del caso ya está en el h1.
      cover: { alt: '', image: images.madridHand.head },
      card: '/img/proyectos/madrid-hand/portada',
      problem:
        'The clinic needed an online presence and a way to attract patients without relying on the phone.',
      constraints:
        'I work at the clinic, so I knew the front desk’s day-to-day from the inside. The staff are not technical and had to be able to edit the site on their own.',
      decisions: [
        {
          choice: 'WordPress instead of a custom React site',
          why: 'The clinic can edit and maintain it on its own.',
          cost: 'Less control over the code in exchange for client autonomy.',
        },
        {
          choice: 'Amelia for appointments instead of a form',
          why: 'Patients book directly, without going through the phone.',
          cost: 'A paid plugin, chosen after client approval.',
        },
        {
          choice: 'Rank Math with local SEO',
          why: 'Capture local searches without spending on ads.',
          cost: P,
        },
        {
          choice: 'Roles with Members and security with Wordfence',
          why: 'Each person edits only their own content and the site is protected.',
          cost: P,
        },
      ],
      shots: [
        {
          alt: 'madridhand.es home page at 1440 px: logo, menu and a “Pide tu cita aquí” (book an appointment) button; below, the headline about hand and peripheral nerve surgery in Madrid, the San Francisco de Asís location, Tuesday and Wednesday opening hours and a button to book at that location. The site is in Spanish.',
          caption: 'Home page: specialty, locations and opening hours at a glance.',
          image: images.madridHand.home,
        },
        {
          alt: 'Section of the madridhand.es home page about advanced hand surgery techniques: eight cards with icons for hand surgery, peripheral nerve, carpal tunnel, prostheses and plates, arthroscopy, fractures, microsurgery and injuries. The site is in Spanish.',
          caption: 'Treatments organised so patients can find their case.',
          image: images.madridHand.treatments,
        },
        {
          alt: 'madridhand.es booking page: a “Consulte con Madrid Hand Surgery Center” headline and the empty online booking wizard, with steps for consultation type, date and time and personal details, and a drop-down to choose the service. The site is in Spanish.',
          caption: 'Online appointment booking, no phone call needed.',
          image: images.madridHand.booking,
        },
        {
          alt: 'madridhand.es home page on a 390 px phone: collapsed menu, logo, a “Pide tu cita aquí” button and the headline, location and opening hours stacked in a single column. The site is in Spanish.',
          caption: 'Mobile-friendly design.',
          image: images.madridHand.mobile,
        },
      ],
      result:
        'Appointments come in through organic search alone, with no promotion. [pending: Search Console and booking figures]',
      metrics: [],
      next: P,
    },
    {
      slug: 'iris',
      published: false,
      name: 'Iris',
      tag: 'Own product',
      year: '2026',
      summary: 'A personal voice assistant that keeps track of my projects.',
      tagline: 'A personal voice assistant that keeps track of my projects.',
      chips: [],
      tint: 'neutral',
      role: P,
      context: P,
      stack: [],
      links: [],
      cover: { alt: 'Main Iris screenshot' },
      problem: P,
      constraints: P,
      decisions: [],
      shots: [],
      result: P,
      metrics: [],
      next: P,
    },
  ],
}
