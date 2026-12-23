export type Lang = 'en' | 'pl'

export const SITE = 'https://maciejszulia.github.io'
export const EMAIL = 'maciej.szulia@gmail.com'
export const LINKS = {
  github: 'https://github.com/maciejszulia',
  gitlab: 'https://gitlab.com/maciejszulia',
  linkedin: 'https://www.linkedin.com/in/maciej-szulia',
  campsite: 'https://www.agrocamping.eu',
  grants: 'https://dotacjoner.pl',
  allenstein: 'https://github.com/allenstein-computing',
  siteRepo: 'https://github.com/maciejszulia/maciejszulia.github.io',
}

export type SectionId = 'systems' | 'offer' | 'tools' | 'history' | 'contact'

export type Tool = { name: string; href: string; text: string }
type Shot = { src: string; width: number; height: number; alt: string; note: string }

export type Content = {
  lang: Lang
  path: string
  title: string
  description: string
  ogLocale: string
  role: string
  skip: string
  navLabel: string
  nav: Record<SectionId, string>
  switchTo: { lang: Lang; path: string; name: string }
  headline: string
  lead: string
  cta: { mail: string; systems: string }
  /** Times and intervals of the jobs that run at the campsite, Europe/Warsaw. */
  board: {
    title: string
    /** Shown until src/board.ts replaces it with the clock. */
    zone: string
    clock: string
    next: string
    daily: { at: string; text: string }[]
    cyclic: { every: string; text: string }[]
  }
  headings: Record<SectionId, string>
  systems: { name: string; link?: { href: string; label: string }; text: string[]; shot: Shot }[]
  offer: { columns: [string, string, string]; rows: { now: string; then: string; proof: string; href?: string }[] }
  tools: { intro: string; items: Tool[]; more: { title: string; intro: string; items: Tool[] } }
  history: { intro: string; jobs: { company: string; text: string }[] }
  contact: { text: string; languages: string }
  footer: { place: string; source: string; built: string }
}

const repo = (name: string) => `${LINKS.github}/${name}`

const pl: Content = {
  lang: 'pl',
  path: '/pl/',
  title: 'Maciej Szulia, inżynier systemów informatycznych i AI',
  description:
    'Buduję systemy, które prowadzą firmie rezerwacje, pocztę i rozliczenia. Jeden z nich pracuje przez całą dobę na rodzinnym kempingu w Olsztynie.',
  ogLocale: 'pl_PL',
  role: 'Inżynier systemów informatycznych i AI',
  skip: 'Przejdź do treści',
  navLabel: 'Działy strony',
  nav: { systems: 'Systemy', offer: 'Dla firm', tools: 'Narzędzia', history: 'Doświadczenie', contact: 'Kontakt' },
  switchTo: { lang: 'en', path: '/', name: 'English' },
  headline: 'Buduję systemy, które prowadzą firmie rezerwacje, pocztę i rozliczenia',
  lead: 'Jeden z nich pracuje na rodzinnym kempingu nad jeziorem Ukiel w Olsztynie. Tablica pokazuje, co robi w ciągu doby.',
  cta: { mail: 'Napisz do mnie', systems: 'Zobacz działające systemy' },
  board: {
    title: 'Doba systemu na kempingu',
    zone: 'Godziny według czasu w Olsztynie',
    clock: 'W Olsztynie jest',
    next: 'następne za',
    daily: [
      { at: '05:30', text: 'Zapisuje dane dnia: pogodę, pobyty i stan strony' },
      { at: '06:00', text: 'Robi zdjęcie każdej podstrony i każdego widoku panelu' },
      { at: '06:30', text: 'Sprawdza, czy działa każdy link na stronie' },
      { at: '07:30', text: 'Agent AI przegląda sprawy kempingu i pisze raport' },
      { at: '07:50', text: 'Wysyła na telefon skrót dnia: pogodę, przyjazdy, wyjazdy i wydarzenia' },
      { at: '09:00', text: 'Czyta strony urzędów i zgłasza nowe dotacje' },
    ],
    cyclic: [
      { every: 'co minutę', text: 'Przenosi nowe rezerwacje ze strony do recepcji' },
      { every: 'co 15 minut', text: 'Pobiera pocztę od gości' },
      { every: 'co 30 minut', text: 'Sprawdza ostrzeżenia dla Olsztyna; na telefon wysyła tylko poważne' },
      { every: 'co 6 godzin', text: 'Robi kopię bazy; raz w miesiącu sprawdza, czy da się ją odtworzyć' },
    ],
  },
  headings: {
    systems: 'Systemy, które już pracują',
    offer: 'Co mogę zrobić w Twojej firmie',
    tools: 'Narzędzia do pracy z agentami AI',
    history: 'Doświadczenie',
    contact: 'Kontakt',
  },
  systems: [
    {
      name: 'Strona kempingu',
      link: { href: LINKS.campsite, label: 'www.agrocamping.eu' },
      text: [
        'Gość podaje daty i rodzaj pobytu, widzi cenę i rezerwuje po polsku, angielsku albo niemiecku.',
        'Strona zna wolne miejsca, bo dostaje je z recepcji. Numer rezerwacji i dane do wpłaty gość dostaje e-mailem.',
      ],
      shot: {
        src: '/shots/agrocamping-pl.webp', width: 1440, height: 905,
        alt: 'Strona główna kempingu z formularzem „Oblicz cenę pobytu”: daty, rodzaj pobytu i liczba osób',
        note: 'Stan z 23 grudnia 2026',
      },
    },
    {
      name: 'Panel recepcji',
      text: [
        'Przyjazdy, kalendarz pobytów, mapa stanowisk, zapytania, WhatsApp, płatności i zużycie prądu są w jednym miejscu.',
        'Na pytanie gościa panel przygotowuje odpowiedź po polsku, angielsku albo niemiecku. Recepcja, księgowość i właściciel widzą tylko to, co im potrzebne.',
      ],
      shot: {
        src: '/shots/panel.webp', width: 1440, height: 632,
        alt: 'Pulpit panelu recepcji: menu z przyjazdami, kalendarzem, mapami, finansami i energią oraz skróty dnia',
        note: 'Dane testowe',
      },
    },
    {
      name: 'Dotacjoner',
      link: { href: LINKS.grants, label: 'dotacjoner.pl' },
      text: [
        'Firma wpisuje NIP, a osoba, która dopiero zakłada działalność, opisuje swój plan. Za darmo i bez konta widać, ile programów dotacji i pożyczek pasuje.',
        'Mapa pokazuje otwarte nabory w każdym województwie, a kalendarz najbliższe terminy. Serwis tworzymy we dwie osoby.',
      ],
      shot: {
        src: '/shots/dotacjoner.webp', width: 1440, height: 680,
        alt: 'Strona główna Dotacjonera: pole na NIP, mapa otwartych naborów według województwa i najbliższe terminy',
        note: 'Stan z 23 grudnia 2026',
      },
    },
  ],
  offer: {
    columns: ['Jak jest teraz', 'Co zrobi system', 'Gdzie to już działa'],
    rows: [
      { now: 'Ktoś odpisuje klientom na te same pytania.', then: 'Przygotuje odpowiedź w języku klienta, gotową do wysłania.', proof: 'Panel recepcji' },
      { now: 'Ktoś przepisuje rezerwacje albo zamówienia ze strony.', then: 'Przeniesie je sam i dopilnuje, żeby żadne nie weszło dwa razy.', proof: 'Strona kempingu i panel recepcji' },
      { now: 'Ktoś liczy wpłaty w arkuszu.', then: 'Policzy wpłaty i należności, a co tydzień złoży raport.', proof: 'Panel recepcji' },
      { now: 'Ktoś co rano przegląda strony z ogłoszeniami.', then: 'Przeczyta je o stałej porze i pokaże tylko nowe.', proof: 'Przegląd dotacji na kempingu' },
      { now: 'Nikt nie wie, czy kopię zapasową da się odtworzyć.', then: 'Zrobi kopię co kilka godzin i raz w miesiącu odtworzy ją na próbę.', proof: 'Baza rezerwacji kempingu' },
      { now: 'Dane nie mogą trafić do zewnętrznej usługi AI.', then: 'Użyje modelu AI, który działa na Twoim komputerze.', proof: 'pk-rewriter', href: repo('pk-rewriter') },
      { now: 'Obawiasz się dać AI dostęp do firmy.', then: 'Da agentowi tylko wybrane uprawnienia, a cudzy kod uruchomi w izolacji.', proof: 'pullrequest-sandbox', href: repo('pullrequest-sandbox') },
    ],
  },
  tools: {
    intro: 'Agent AI sam czyta, pisze i uruchamia programy. Te narzędzia pokazują, co robi, i ograniczają szkody, gdy się pomyli. Kod jest publiczny.',
    items: [
      { name: 'pullrequest-sandbox', href: repo('pullrequest-sandbox'), text: 'Uruchamia cudzy kod w kontenerze bez sieci i sprawdza, czy zmiana pasuje do najnowszej wersji projektu.' },
      { name: 'agent-fmri', href: repo('agent-fmri'), text: 'Pokazuje pracę agenta na żywo: każdy krok zapala swój obszar na rysunku mózgu.' },
      { name: 'claude-code-skills', href: repo('claude-code-skills'), text: 'Dwanaście instrukcji dla Claude Code, w tym kontrola odchyleń od zlecenia i przekazanie pracy następnej sesji.' },
      { name: 'polszczyzna-kontrolowana', href: repo('polszczyzna-kontrolowana'), text: 'Reguły, dzięki którym polecenie po polsku ma jedno znaczenie, dla człowieka i dla AI.' },
    ],
    more: {
      title: 'Allenstein Computing',
      intro: 'Pod tą nazwą publikuję programy, z których korzystają inne programy.',
      items: [
        { name: 'grant-matcher', href: `${LINKS.allenstein}/grant-matcher`, text: 'Układa ranking polskich dotacji dla profilu firmy i podaje go przez API.' },
        { name: 'allensteinrouter', href: `${LINKS.allenstein}/allensteinrouter`, text: 'Daje jeden lokalny adres dla kilku dostawców modeli AI, żeby program nie zależał od jednej firmy.' },
      ],
    },
  },
  history: {
    intro: 'Zanim zbudowałem systemy opisane na tej stronie, pracowałem w tych firmach:',
    jobs: [
      { company: 'BEL-POL', text: 'Sklep internetowy, bazy danych i DevOps (PrestaShop, PHP, MySQL), od lutego do października 2022' },
      { company: 'Pakomat.pl', text: 'Sklep internetowy, bazy danych i DevOps (PrestaShop, InsERT Sello), od stycznia do października 2020' },
    ],
  },
  contact: {
    text: 'Napisz, co w Twojej firmie ktoś robi ręcznie i jak często. Odpiszę, co da się zautomatyzować i od czego zacząć.',
    languages: 'Piszę po polsku, angielsku i niemiecku.',
  },
  footer: { place: 'Olsztyn', source: 'Kod tej strony', built: 'Aktualizacja' },
}

const en: Content = {
  lang: 'en',
  path: '/',
  title: 'Maciej Szulia, Information systems & AI Engineer',
  description:
    'I build systems that run a company’s bookings, mail and billing. One of them works around the clock at a family campsite in Olsztyn, Poland.',
  ogLocale: 'en_US',
  role: 'Information systems & AI Engineer',
  skip: 'Skip to content',
  navLabel: 'Page sections',
  nav: { systems: 'Systems', offer: 'For companies', tools: 'Tools', history: 'Experience', contact: 'Contact' },
  switchTo: { lang: 'pl', path: '/pl/', name: 'Polski' },
  headline: 'I build systems that run a company’s bookings, mail and billing',
  lead: 'One of them works at a family campsite by Lake Ukiel in Olsztyn, Poland. The board shows what it does in a day.',
  cta: { mail: 'Write to me', systems: 'See the systems at work' },
  board: {
    title: 'A day of the campsite system',
    zone: 'Times are local time in Olsztyn',
    clock: 'In Olsztyn it is',
    next: 'next in',
    daily: [
      { at: '05:30', text: 'Records the data of the day: weather, stays and website status' },
      { at: '06:00', text: 'Takes a picture of every page and every panel view' },
      { at: '06:30', text: 'Checks that every link on the website works' },
      { at: '07:30', text: 'An AI agent goes through campsite matters and writes a report' },
      { at: '07:50', text: 'Sends the day in brief to a phone: weather, arrivals, departures and events' },
      { at: '09:00', text: 'Reads public grant pages and reports new grants' },
    ],
    cyclic: [
      { every: 'every minute', text: 'Moves new bookings from the website to reception' },
      { every: 'every 15 min', text: 'Collects mail from guests' },
      { every: 'every 30 min', text: 'Checks warnings for Olsztyn; only serious ones go to a phone' },
      { every: 'every 6 hours', text: 'Backs up the database; once a month it tests that the backup restores' },
    ],
  },
  headings: {
    systems: 'Systems already at work',
    offer: 'What I can do in your company',
    tools: 'Tools for working with AI agents',
    history: 'Experience',
    contact: 'Contact',
  },
  systems: [
    {
      name: 'Campsite website',
      link: { href: LINKS.campsite, label: 'www.agrocamping.eu' },
      text: [
        'A guest enters the dates and the type of stay, sees the price and books in English, German or Polish.',
        'The website knows which pitches are free, because reception sends it that data. The booking number and the payment details reach the guest by email.',
      ],
      shot: {
        src: '/shots/agrocamping-en.webp', width: 1440, height: 837,
        alt: 'Campsite home page with the price form: dates, type of stay and number of adults',
        note: 'As of 23 December 2026',
      },
    },
    {
      name: 'Reception panel',
      text: [
        'Arrivals, the stay calendar, the pitch map, enquiries, WhatsApp, payments and electricity use are in one place.',
        'When a guest asks a question, the panel prepares a reply in English, German or Polish. Reception, accounting and the owner each see only what they need.',
      ],
      shot: {
        src: '/shots/panel.webp', width: 1440, height: 632,
        alt: 'Reception panel, in Polish: a menu with arrivals, calendar, maps, finance and energy, and shortcuts for the day',
        note: 'Test data',
      },
    },
    {
      name: 'Dotacjoner',
      link: { href: LINKS.grants, label: 'dotacjoner.pl' },
      text: [
        'A Polish company enters its tax number, and a person who is only starting a business describes the plan. Free of charge and without an account, they see how many grant and loan programmes fit.',
        'A map shows the open calls in every region, and a calendar shows the nearest deadlines. Two of us build the service.',
      ],
      shot: {
        src: '/shots/dotacjoner.webp', width: 1440, height: 680,
        alt: 'Dotacjoner home page, in Polish: a tax number field, a map of open calls by region and the nearest deadlines',
        note: 'As of 23 December 2026',
      },
    },
  ],
  offer: {
    columns: ['How it is now', 'What the system will do', 'Where it already works'],
    rows: [
      { now: 'Someone answers the same customer questions again and again.', then: 'It will prepare a reply in the customer’s language, ready to send.', proof: 'Reception panel' },
      { now: 'Someone copies bookings or orders from the website.', then: 'It will move them by itself and make sure none is entered twice.', proof: 'Campsite website and reception panel' },
      { now: 'Someone adds up payments in a spreadsheet.', then: 'It will add up payments and amounts due, and write a report every week.', proof: 'Reception panel' },
      { now: 'Someone reads announcement pages every morning.', then: 'It will read them at a set time and show only the new ones.', proof: 'Grant watch at the campsite' },
      { now: 'Nobody knows whether the backup can be restored.', then: 'It will back up every few hours and restore the backup as a test once a month.', proof: 'Campsite booking database' },
      { now: 'The data must not go to an outside AI service.', then: 'It will use an AI model that runs on your own computer.', proof: 'pk-rewriter', href: repo('pk-rewriter') },
      { now: 'You hesitate to give AI access to the company.', then: 'It will give the agent selected permissions only and run other people’s code in isolation.', proof: 'pullrequest-sandbox', href: repo('pullrequest-sandbox') },
    ],
  },
  tools: {
    intro: 'An AI agent reads, writes and runs programs by itself. These tools show what it does and limit the damage when it gets something wrong. The code is public.',
    items: [
      { name: 'pullrequest-sandbox', href: repo('pullrequest-sandbox'), text: 'Runs someone else’s code in a container with no network and checks that a change fits the newest version of the project.' },
      { name: 'agent-fmri', href: repo('agent-fmri'), text: 'Shows the work of an agent live: each step lights up its own area on a drawing of the brain.' },
      { name: 'claude-code-skills', href: repo('claude-code-skills'), text: 'Twelve instructions for Claude Code, including a check for drift from the order and a handover to the next session.' },
      { name: 'controlled-english', href: repo('controlled-english'), text: 'Rules that give an instruction in English one meaning, for people and for AI.' },
    ],
    more: {
      title: 'Allenstein Computing',
      intro: 'Under this name I publish programs that other programs use.',
      items: [
        { name: 'grant-matcher', href: `${LINKS.allenstein}/grant-matcher`, text: 'Ranks Polish grants for a company profile and serves the ranking through an API.' },
        { name: 'allensteinrouter', href: `${LINKS.allenstein}/allensteinrouter`, text: 'Gives one local address for several AI model providers, so that a program does not depend on one company.' },
      ],
    },
  },
  history: {
    intro: 'Before I built the systems on this page, I worked for these companies:',
    jobs: [
      { company: 'BEL-POL', text: 'Online shop, databases and DevOps (PrestaShop, PHP, MySQL), February to October 2022' },
      { company: 'Pakomat.pl', text: 'Online shop, databases and DevOps (PrestaShop, InsERT Sello), January to October 2020' },
    ],
  },
  contact: {
    text: 'Tell me what someone in your company does by hand and how often. I will write back with what can be automated and where to start.',
    languages: 'I write in English, German and Polish.',
  },
  footer: { place: 'Olsztyn, Poland', source: 'Source of this page', built: 'Updated' },
}

/** Polish typography: a one-letter word stays on the line of the word after it. */
const bind = (c: Content): Content => JSON.parse(JSON.stringify(c).replace(/(?<=[\s("„])([aiouwz]) /gi, '$1\u00a0'))

export const CONTENT: Record<Lang, Content> = { en, pl: bind(pl) }
