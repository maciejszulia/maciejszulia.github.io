export type Lang = 'en' | 'pl'

export const SITE = 'https://maciejszulia.github.io'
export const EMAIL = 'maciej.szulia@gmail.com'
export const LINKS = {
  github: 'https://github.com/maciejszulia',
  gitlab: 'https://gitlab.com/maciejszulia',
  linkedin: 'https://www.linkedin.com/in/maciej-szulia',
  booking: 'https://www.agrocamping.eu',
  skills: 'https://github.com/maciejszulia/claude-code-skills',
  siteRepo: 'https://github.com/maciejszulia/maciejszulia.github.io',
}

export type SectionId = 'work' | 'method' | 'code' | 'stack' | 'experience' | 'education' | 'contact'
export const SECTION_IDS: SectionId[] = ['work', 'method', 'code', 'stack', 'experience', 'education', 'contact']

type Fact = { value: number; group: boolean; suffix: string; label: string }
type Repo = { name: string; description: string }
type Job = { company: string; role: string; period: string; place: string; text: string; tech: string }

export type Content = {
  lang: Lang
  path: string
  title: string
  description: string
  ogLocale: string
  role: string
  manifesto: string[]
  intro: string
  availability: string
  cta: { email: string; github: string; pdf: string }
  nav: Record<SectionId, string>
  navLabel: string
  switchTo: { lang: Lang; label: string; name: string }
  themeLabel: string
  facts: Fact[]
  work: { name: string; href?: string; tag: string; text: string; points: string[] }[]
  method: { step: string; title: string; text: string }[]
  methodLink: string
  repos: Repo[]
  stackGroups: { name: string; items: string }[]
  marquee: string[]
  jobs: Job[]
  education: { degree: string; school: string; years: string; extra: string }
  languages: string[]
  languagesLabel: string
  certificate: string
  contact: { heading: string; text: string; copy: string; copied: string; print: string }
  footer: { tools: string; built: string; source: string }
  skip: string
}

const marquee = [
  'Python', 'NumPy', 'pandas', 'Java', 'C', 'SQL', 'TypeScript', 'Next.js', 'Node.js', 'HTML', 'CSS',
  'Git', 'Docker', 'GitLab CI/CD', 'Linux', 'Claude Code', 'Codex', 'Hermes', 'MCP',
]

const en: Content = {
  lang: 'en',
  path: '/',
  title: 'Maciej Szulia | Mid-level Full-Stack Developer & AI Engineer',
  description:
    'Mid-level full-stack developer and AI engineer. I write the requirements, AI agents write the code, and I accept the result on tests: a booking website and a reception panel in production.',
  ogLocale: 'en_US',
  role: 'Mid-level Full-Stack Developer & AI Engineer',
  manifesto: ['I write the requirements.', 'AI agents write the code.', 'I accept the result on tests.'],
  intro:
    'That is how I built the agrocamping.eu booking website and the reception panel that a 40-bed accommodation business runs on: over 2,200 commits since July 2026. At university I wrote code by hand in Python, Java and C; the repositories are public.',
  availability: 'Poland; remote, hybrid or on-site; open to relocation',
  cta: { email: 'Email me', github: 'GitHub', pdf: 'Save as PDF' },
  nav: {
    work: 'Work',
    method: 'Method',
    code: 'Open source',
    stack: 'Stack',
    experience: 'Experience',
    education: 'Education and languages',
    contact: 'Contact',
  },
  navLabel: 'Sections',
  switchTo: { lang: 'pl', label: 'PL', name: 'Polski' },
  themeLabel: 'Switch colour theme',
  facts: [
    { value: 2200, group: true, suffix: '+', label: 'commits since July 2026' },
    { value: 2, group: false, suffix: '', label: 'products in production' },
    { value: 3, group: false, suffix: '', label: 'languages on the booking site (PL, EN, DE)' },
    { value: 2015, group: false, suffix: '', label: 'running the IT since' },
  ],
  work: [
    {
      name: 'www.agrocamping.eu',
      href: LINKS.booking,
      tag: 'in production',
      text: 'Public booking website in three languages (PL/EN/DE), in production.',
      points: ['Booking', 'PL / EN / DE', 'Releases on tests'],
    },
    {
      name: 'Reception panel',
      tag: 'private repository',
      text: 'The system the front desk works in: bookings, stay calendar, settlements, mail, WhatsApp.',
      points: ['Bookings', 'Stay calendar', 'Settlements', 'Mail and WhatsApp'],
    },
  ],
  method: [
    {
      step: '01',
      title: 'Requirements',
      text: 'I write tasks for AI agents. I also wrote Controlled Polish (PK): rules that give a requirement one meaning, with a linter in Python.',
    },
    {
      step: '02',
      title: 'Agents',
      text: 'AI agents write the code: Claude Code, Codex, Hermes and MCP servers, several agents at once.',
    },
    {
      step: '03',
      title: 'Tests',
      text: 'I accept the result on tests and release it: over 2,200 commits across both products since July 2026.',
    },
  ],
  methodLink: 'Skills and diagrams of this workflow: claude-code-skills',
  repos: [
    {
      name: 'polszczyzna-kontrolowana',
      description:
        'Polszczyzna Kontrolowana (PK): controlled Polish that leaves every sentence exactly one meaning; a rule set and a Claude skill.',
    },
    {
      name: 'controlled-english',
      description:
        'Controlled English (CE): controlled English that leaves every sentence one meaning, with a Tractatus truth-table module; a rule set and a Claude skill.',
    },
    {
      name: 'claude-code-skills',
      description:
        'Nine Claude Code skills with diagrams: Markdown session memory, subagent team, drift check, lead handoff, README rules.',
    },
    {
      name: 'pullrequest-sandbox',
      description:
        'Run untrusted repository code and merge-check open pull requests in throwaway Docker containers with no network.',
    },
    {
      name: 'tractatus-skills',
      description:
        "Claude Code skills based on Wittgenstein's Tractatus: truth-conditions of a request, truth table for a claim.",
    },
    {
      name: 'AiSD',
      description:
        'Algorithms and data structures in Python (UWM coursework, 2021-2022): linked list, queue, stack, trees, binary search tree, with tests.',
    },
    {
      name: 'po-bitbucket-copy',
      description: 'Object-oriented programming in Java (UWM coursework, 2021-2022): exercise lists, a test and exam tasks.',
    },
    {
      name: 'C-prace-domowa',
      description: 'Structured programming in C (UWM coursework, 2021): exercises in 3 chapters, including pointers.',
    },
  ],
  stackGroups: [
    { name: 'Programming', items: 'Python (NumPy, pandas, Tkinter), Java (object-oriented programming), C (pointers), algorithms and data structures, SQL' },
    { name: 'Web and tools', items: 'TypeScript, Next.js, Node.js, HTML, CSS, Git, Docker, GitLab CI/CD, Linux' },
    { name: 'AI in practice', items: 'Claude Code, Codex, Hermes, MCP servers; working with several agents at once' },
  ],
  marquee,
  jobs: [
    {
      company: 'AgroCamping Olsztyn-Allenstein',
      role: 'IT and operations',
      period: '06.2015 – present',
      place: 'Olsztyn',
      text: 'Run IT: requirements, AI agent coordination, acceptance and releases; guest service, settlements, statistical reports (GUS).',
      tech: '',
    },
    {
      company: 'CoreMedia AG project (outsourced)',
      role: 'Frontend Developer',
      period: '08.2022 – 11.2023',
      place: 'Remote',
      text: 'Frontend for CoreMedia, a German enterprise CMS vendor.',
      tech: 'HTML, SCSS, JavaScript, TypeScript, FreeMarker',
    },
    {
      company: 'BEL-POL Sp. z o.o. / P.H.U. BELFLOOR',
      role: 'Front-end Dev & E-commerce & CMS (PrestaShop)',
      period: '02.2022 – 10.2022',
      place: 'Olsztyn',
      text: 'Frontend, e-commerce and CMS on PrestaShop: store front end, product templates, training of 2 employees; reference letter available.',
      tech: 'PrestaShop, PHP, Smarty, HTML, CSS, JavaScript, MySQL, Syncthing',
    },
    {
      company: 'Pakomat.pl',
      role: 'IT executive & E-commerce & CMS systems (InsERT Sello & PrestaShop)',
      period: '01.2020 – 10.2020',
      place: 'Olsztyn',
      text: 'PrestaShop store integrated with InsERT Sello.',
      tech: 'PrestaShop, InsERT Sello, HTML, CSS',
    },
  ],
  education: {
    degree: "Computer Science, engineer's degree, general computer science",
    school: 'University of Warmia and Mazury in Olsztyn, Faculty of Mathematics and Computer Science',
    years: '2020 – 2024',
    extra: 'Year group representative.',
  },
  languages: ['Polish: native.', 'English: C1.', 'German: B2.'],
  languagesLabel: 'Languages',
  certificate: 'Cambridge FCE certificate, 2015',
  contact: {
    heading: "Let's talk.",
    text: 'Write to me about a role or a project.',
    copy: 'Copy email',
    copied: 'Copied',
    print: 'Print or save as PDF',
  },
  footer: {
    tools: 'Built with React 19, TypeScript, Vite, Tailwind CSS 4, Motion, Lenis and three.js.',
    built: 'Build',
    source: 'Source of this site',
  },
  skip: 'Skip to content',
}

const pl: Content = {
  lang: 'pl',
  path: '/pl/',
  title: 'Maciej Szulia | Full-stack developer poziomu mid i inżynier AI',
  description:
    'Full-stack developer poziomu mid i inżynier AI. Piszę wymagania, agenci AI piszą kod, a ja odbieram wynik na testach: serwis rezerwacji i panel recepcji w produkcji.',
  ogLocale: 'pl_PL',
  role: 'Full-stack developer poziomu mid i inżynier AI',
  manifesto: ['Piszę wymagania.', 'Agenci AI piszą kod.', 'Odbieram wynik na testach.'],
  intro:
    'Tak zbudowałem serwis rezerwacji agrocamping.eu i panel recepcji, na którym pracuje obiekt na 40 miejsc noclegowych: ponad 2200 commitów od lipca 2026. Na studiach pisałem kod ręcznie w Pythonie, Javie i C; repozytoria są publiczne.',
  availability: 'Polska; praca zdalna, hybrydowa albo stacjonarna; gotowość do relokacji',
  cta: { email: 'Napisz e-mail', github: 'GitHub', pdf: 'Zapisz PDF' },
  nav: {
    work: 'W produkcji',
    method: 'Jak pracuję',
    code: 'Kod publiczny',
    stack: 'Technologie',
    experience: 'Doświadczenie',
    education: 'Wykształcenie i języki',
    contact: 'Kontakt',
  },
  navLabel: 'Sekcje',
  switchTo: { lang: 'en', label: 'EN', name: 'English' },
  themeLabel: 'Zmień motyw kolorów',
  facts: [
    { value: 2200, group: true, suffix: '+', label: 'commitów od lipca 2026' },
    { value: 2, group: false, suffix: '', label: 'produkty w produkcji' },
    { value: 3, group: false, suffix: '', label: 'języki serwisu rezerwacji (PL, EN, DE)' },
    { value: 2015, group: false, suffix: '', label: 'od tego roku prowadzę IT' },
  ],
  work: [
    {
      name: 'www.agrocamping.eu',
      href: LINKS.booking,
      tag: 'w produkcji',
      text: 'Publiczny serwis rezerwacyjny w trzech językach (PL/EN/DE), w produkcji.',
      points: ['Rezerwacje', 'PL / EN / DE', 'Wydania po testach'],
    },
    {
      name: 'Panel recepcji',
      tag: 'repozytorium prywatne',
      text: 'System, na którym pracuje recepcja: rezerwacje, kalendarz pobytów, rozliczenia, poczta, WhatsApp.',
      points: ['Rezerwacje', 'Kalendarz pobytów', 'Rozliczenia', 'Poczta i WhatsApp'],
    },
  ],
  method: [
    {
      step: '01',
      title: 'Wymagania',
      text: 'Rozpisuję zadania dla agentów AI. Napisałem też Polszczyznę Kontrolowaną (PK): reguły, po których wymaganie ma jedno znaczenie, z linterem w Pythonie.',
    },
    {
      step: '02',
      title: 'Agenci',
      text: 'Kod piszą agenci AI: Claude Code, Codex, Hermes i serwery MCP, wiele agentów naraz.',
    },
    {
      step: '03',
      title: 'Testy',
      text: 'Wynik odbieram na testach i wydaję: ponad 2200 commitów w obu produktach od lipca 2026.',
    },
  ],
  methodLink: 'Skille i diagramy tego sposobu pracy: claude-code-skills',
  repos: [
    {
      name: 'polszczyzna-kontrolowana',
      description:
        'Polszczyzna Kontrolowana (PK): kontrolowana polszczyzna, w której każde zdanie ma dokładnie jedno znaczenie; zbiór reguł i skill dla Claude.',
    },
    {
      name: 'controlled-english',
      description:
        'Controlled English (CE): kontrolowany angielski, w którym każde zdanie ma jedno znaczenie, z modułem tablic prawdy z Traktatu; zbiór reguł i skill dla Claude.',
    },
    {
      name: 'claude-code-skills',
      description:
        'Dziewięć skilli Claude Code z diagramami: pamięć sesji w Markdownie, zespół subagentów, kontrola odchyleń, przekazanie roli lidera, reguły README.',
    },
    {
      name: 'pullrequest-sandbox',
      description:
        'Uruchamianie kodu z niezaufanych repozytoriów i sprawdzanie scalania otwartych pull requestów w jednorazowych kontenerach Docker bez sieci.',
    },
    {
      name: 'tractatus-skills',
      description:
        'Skille Claude Code oparte na Traktacie Wittgensteina: warunki prawdziwości prośby, tablica prawdy twierdzenia.',
    },
    {
      name: 'AiSD',
      description:
        'Algorytmy i struktury danych w Pythonie (zajęcia na UWM, 2021-2022): lista wiązana, kolejka, stos, drzewa, binarne drzewo poszukiwań, z testami.',
    },
    {
      name: 'po-bitbucket-copy',
      description: 'Programowanie obiektowe w Javie (zajęcia na UWM, 2021-2022): listy zadań, test i zadania egzaminacyjne.',
    },
    {
      name: 'C-prace-domowa',
      description: 'Programowanie strukturalne w C (zajęcia na UWM, 2021): ćwiczenia w 3 rozdziałach, w tym wskaźniki.',
    },
  ],
  stackGroups: [
    { name: 'Programowanie', items: 'Python (NumPy, pandas, Tkinter), Java (programowanie obiektowe), C (wskaźniki), algorytmy i struktury danych, SQL' },
    { name: 'Web i narzędzia', items: 'TypeScript, Next.js, Node.js, HTML, CSS, Git, Docker, GitLab CI/CD, Linux' },
    { name: 'AI w praktyce', items: 'Claude Code, Codex, Hermes, serwery MCP; praca z wieloma agentami naraz' },
  ],
  marquee,
  jobs: [
    {
      company: 'AgroCamping Olsztyn-Allenstein',
      role: 'IT i obsługa operacyjna',
      period: '06.2015 – obecnie',
      place: 'Olsztyn',
      text: 'Prowadzę IT: wymagania, koordynacja agentów AI, odbiór i wydania; obsługa gości, rozliczenia, sprawozdania GUS.',
      tech: '',
    },
    {
      company: 'CoreMedia AG (projekt w outsourcingu)',
      role: 'Frontend Developer',
      period: '08.2022 – 11.2023',
      place: 'Zdalnie',
      text: 'Frontend dla CoreMedia, niemieckiego producenta systemu CMS klasy enterprise.',
      tech: 'HTML, SCSS, JavaScript, TypeScript, FreeMarker',
    },
    {
      company: 'BEL-POL Sp. z o.o. / P.H.U. BELFLOOR',
      role: 'Front-end Dev, e-commerce i CMS (PrestaShop)',
      period: '02.2022 – 10.2022',
      place: 'Olsztyn',
      text: 'Frontend, e-commerce i CMS na PrestaShop: strona wizualna sklepu, wzorce produktów, przeszkolenie 2 pracowników; list rekomendacyjny do wglądu.',
      tech: 'PrestaShop, PHP, Smarty, HTML, CSS, JavaScript, MySQL, Syncthing',
    },
    {
      company: 'Pakomat.pl',
      role: 'IT executive & E-commerce & CMS systems (InsERT Sello & PrestaShop)',
      period: '01.2020 – 10.2020',
      place: 'Olsztyn',
      text: 'Sklep PrestaShop i integracja z InsERT Sello.',
      tech: 'PrestaShop, InsERT Sello, HTML, CSS',
    },
  ],
  education: {
    degree: 'Informatyka, tytuł inżyniera, specjalność informatyka ogólna',
    school: 'Uniwersytet Warmińsko-Mazurski w Olsztynie, Wydział Matematyki i Informatyki',
    years: '2020 – 2024',
    extra: 'Starosta roku.',
  },
  languages: ['Polski: ojczysty.', 'Angielski: C1.', 'Niemiecki: B2.'],
  languagesLabel: 'Języki',
  certificate: 'Certyfikat FCE, Cambridge, 2015',
  contact: {
    heading: 'Porozmawiajmy.',
    text: 'Napisz do mnie w sprawie pracy albo projektu.',
    copy: 'Kopiuj adres',
    copied: 'Skopiowano',
    print: 'Drukuj albo zapisz PDF',
  },
  footer: {
    tools: 'Strona: React 19, TypeScript, Vite, Tailwind CSS 4, Motion, Lenis i three.js.',
    built: 'Build',
    source: 'Kod źródłowy strony',
  },
  skip: 'Przejdź do treści',
}

export const CONTENT: Record<Lang, Content> = { en, pl }
