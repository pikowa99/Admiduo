import { Flashcard, Question, Unit, UserState } from '../types';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';
import { CKE_QUESTIONS } from './ckeQuestions';
import { getTodayActivity } from '../utils/storage';

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...CKE_QUESTIONS,
];

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export const UNITS: Unit[] = [
  {
    id: 'u1',
    number: 1,
    title: 'Ustrój administracji publicznej',
    shortTitle: 'Ustrój',
    description: 'Rząd, wojewoda, gmina, powiat, województwo i nadzór',
    color: {
      primary: '#1CB0F6',
      dark: '#1899D6',
      soft: '#EAF8FF',
      text: '#1174A5',
      ring: '#1CB0F6',
    },
    lessons: [
      {
        id: 'u1-l1',
        unitId: 'u1',
        title: 'Rządowa i samorządowa',
        subtitle: 'Podział administracji i zadania zlecone',
        questionIds: ['u1-l1-q1', 'u1-l1-q2', 'u1-l1-q3', 'u1-l1-q4', 'u1-l1-q5'],
        xpReward: 20,
        icon: 'building',
      },
      {
        id: 'u1-l2',
        unitId: 'u1',
        title: 'Organy JST',
        subtitle: 'Wójt, rada, zarząd powiatu i sejmik',
        questionIds: ['u1-l2-q1', 'u1-l2-q2', 'u1-l2-q3', 'u1-l2-q4', 'u1-l2-q5'],
        xpReward: 20,
        icon: 'compass',
      },
      {
        id: 'u1-l3',
        unitId: 'u1',
        title: 'Nadzór i zadania',
        subtitle: 'Legalność, RIO i właściwość urzędów',
        questionIds: ['u1-l3-q1', 'u1-l3-q2', 'u1-l3-q3', 'u1-l3-q4', 'u1-l3-q5'],
        xpReward: 25,
        icon: 'scale',
      },
    ],
    guideSections: [
      {
        title: 'Trzy szczeble samorządu terytorialnego',
        summary: 'Od 1999 r. w Polsce działa trójstopniowy podział samorządu. Kadencja organów stanowiących trwa 5 lat.',
        rows: [
          { label: 'Gmina', value: 'Rada gminy · Wójt / Burmistrz / Prezydent miasta', note: 'Dowody, meldunek, śmieci, wodociągi' },
          { label: 'Powiat', value: 'Rada powiatu · Zarząd powiatu (ze starostą)', note: 'Prawa jazdy, rejestracja aut, PUP' },
          { label: 'Województwo', value: 'Sejmik · Zarząd województwa (z marszałkiem)', note: 'Rozwój regionu, koleje regionalne' },
        ],
        tip: 'Starosta i marszałek NIE są jednoosobowymi organami wykonawczymi — rządzi kolegialny zarząd!',
      },
      {
        title: 'Administracja rządowa i nadzór',
        summary: 'Nadzór nad samorządem opiera się wyłącznie na kryterium legalności (zgodności z prawem).',
        rows: [
          { label: 'Rada Ministrów', value: 'Naczelny organ wykonawczy', note: 'Kieruje administracją rządową' },
          { label: 'Wojewoda', value: 'Terenowy organ rządowy w województwie', note: 'Paszporty, nadzór ogólny nad JST' },
          { label: 'RIO', value: 'Regionalna Izba Obrachunkowa', note: 'Nadzór finansowy nad JST' },
        ],
      },
    ],
  },
  {
    id: 'u2',
    number: 2,
    title: 'Kodeks postępowania administracyjnego',
    shortTitle: 'KPA',
    description: 'Zasady ogólne, terminy, decyzje, odwołania i skargi',
    color: {
      primary: '#58CC02',
      dark: '#46A302',
      soft: '#EEFAD9',
      text: '#3B7D00',
      ring: '#58CC02',
    },
    lessons: [
      {
        id: 'u2-l1',
        unitId: 'u2',
        title: 'Zasady ogólne KPA',
        subtitle: 'Dwuinstancyjność, informowanie i praworządność',
        questionIds: ['u2-l1-q1', 'u2-l1-q2', 'u2-l1-q3', 'u2-l1-q4', 'u2-l1-q5'],
        xpReward: 20,
        icon: 'book',
      },
      {
        id: 'u2-l2',
        unitId: 'u2',
        title: 'Terminy i doręczenia',
        subtitle: 'Art. 35, 36, 57 KPA i obliczanie dni',
        questionIds: ['u2-l2-q1', 'u2-l2-q2', 'u2-l2-q3', 'u2-l2-q4', 'u2-l2-q5'],
        xpReward: 25,
        icon: 'clock',
      },
      {
        id: 'u2-l3',
        unitId: 'u2',
        title: 'Decyzje i odwołania',
        subtitle: 'Art. 107 KPA, 14 dni vs 7 dni',
        questionIds: ['u2-l3-q1', 'u2-l3-q2', 'u2-l3-q3', 'u2-l3-q4', 'u2-l3-q5'],
        xpReward: 25,
        icon: 'stamp',
      },
      {
        id: 'u2-l4',
        unitId: 'u2',
        title: 'Strona, skargi i wnioski',
        subtitle: 'Pełnomocnik, ponaglenie i art. 237',
        questionIds: ['u2-l4-q1', 'u2-l4-q2', 'u2-l4-q3', 'u2-l4-q4', 'u2-l4-q5'],
        xpReward: 25,
        icon: 'users',
      },
    ],
    guideSections: [
      {
        title: 'Złote terminy KPA (musisz znać na pamięć!)',
        summary: 'Dnia doręczenia pisma nie wlicza się do biegu terminu. Jeśli koniec wypada w sobotę lub dzień wolny, przesuwa się na najbliższy dzień roboczy.',
        rows: [
          { label: 'Niezwłocznie', value: 'Dowody znane z urzędu lub przedłożone', note: 'art. 35 § 2 KPA' },
          { label: '7 dni', value: 'Zażalenie na postanowienie · Zaświadczenie', note: 'art. 141 i 217 KPA' },
          { label: '14 dni', value: 'Odwołanie od decyzji', note: 'art. 129 KPA (za pośrednictwem I inst.)' },
          { label: '1 miesiąc', value: 'Postępowanie wyjaśniające · Odwołanie · Skarga', note: 'art. 35 § 3 i 237 KPA' },
          { label: '2 miesiące', value: 'Sprawa szczególnie skomplikowana', note: 'art. 35 § 3 KPA' },
        ],
        tip: 'Na bezczynność lub przewlekłość służy ponaglenie (art. 37 KPA).',
      },
      {
        title: 'Elementy decyzji administracyjnej (art. 107 KPA)',
        summary: 'Często występują w części praktycznej egzaminu.',
        bullets: [
          'Oznaczenie organu i data wydania',
          'Oznaczenie strony lub stron',
          'Podstawa prawna i rozstrzygnięcie (osnowa)',
          'Uzasadnienie faktyczne i prawne',
          'Pouczenie o możliwości i terminie odwołania',
          'Podpis osoby upoważnionej z imieniem, nazwiskiem i stanowiskiem',
        ],
      },
    ],
  },
  {
    id: 'u3',
    number: 3,
    title: 'Obsługa klienta i praca biurowa',
    shortTitle: 'Obsługa',
    description: 'Komunikacja, dostępność, EZD, ePUAP i pisma urzędowe',
    color: {
      primary: '#A55EEA',
      dark: '#8842CC',
      soft: '#F5ECFF',
      text: '#7231B0',
      ring: '#A55EEA',
    },
    lessons: [
      {
        id: 'u3-l1',
        unitId: 'u3',
        title: 'Obsługa interesanta',
        subtitle: 'Trudny klient, PJM i prosty język',
        questionIds: ['u3-l1-q1', 'u3-l1-q2', 'u3-l1-q3', 'u3-l1-q4', 'u3-l1-q5'],
        xpReward: 20,
        icon: 'users',
      },
      {
        id: 'u3-l2',
        unitId: 'u3',
        title: 'Obieg dokumentów i EZD',
        subtitle: 'Dekretacja, pieczęć wpływu i UPO',
        questionIds: ['u3-l2-q1', 'u3-l2-q2', 'u3-l2-q3', 'u3-l2-q4', 'u3-l2-q5'],
        xpReward: 20,
        icon: 'file',
      },
      {
        id: 'u3-l3',
        unitId: 'u3',
        title: 'Pisma urzędowe',
        subtitle: 'Protokół, zaświadczenie, notatka i rozdzielnik',
        questionIds: ['u3-l3-q1', 'u3-l3-q2', 'u3-l3-q3', 'u3-l3-q4', 'u3-l3-q5'],
        xpReward: 25,
        icon: 'stamp',
      },
    ],
    guideSections: [
      {
        title: 'Obieg przesyłki wpływającej',
        summary: 'Standardowa ścieżka pisma według instrukcji kancelaryjnej.',
        bullets: [
          '1. Przyjęcie przesyłki w punkcie kancelaryjnym',
          '2. Otwarcie (poza poufnymi/zastrzeżonymi) i weryfikacja załączników',
          '3. Pieczęć wpływu (data, liczba załączników) i rejestracja',
          '4. Dekretacja kierownika — wskazanie prowadzącego sprawę',
          '5. Przekazanie do pracownika merytorycznego',
        ],
      },
      {
        title: 'Najczęstsze pisma w urzędzie',
        summary: 'Rozróżnij funkcje pism wewnętrznych i zewnętrznych.',
        rows: [
          { label: 'Protokół', value: 'Przebieg zebrania, kontroli lub czynności' },
          { label: 'Zaświadczenie', value: 'Potwierdzenie faktów (termin: do 7 dni)' },
          { label: 'Notatka służbowa', value: 'Krótkie wewnętrzne utrwalenie informacji' },
          { label: 'Rozdzielnik (a/a)', value: 'Lista adresatów; „a/a” zostaje w aktach sprawy' },
        ],
      },
    ],
  },
  {
    id: 'u4',
    number: 4,
    title: 'Archiwizacja i JRWA',
    shortTitle: 'Archiwum',
    description: 'Kategorie A, B, BE, Bc, znak sprawy i brakowanie',
    color: {
      primary: '#0D9488',
      dark: '#0F766E',
      soft: '#E6F7F5',
      text: '#0C655D',
      ring: '#0D9488',
    },
    lessons: [
      {
        id: 'u4-l1',
        unitId: 'u4',
        title: 'Kategorie archiwalne',
        subtitle: 'A, B10, BE oraz Bc bez pomyłek',
        questionIds: ['u4-l1-q1', 'u4-l1-q2', 'u4-l1-q3', 'u4-l1-q4', 'u4-l1-q5'],
        xpReward: 20,
        icon: 'archive',
      },
      {
        id: 'u4-l2',
        unitId: 'u4',
        title: 'Znak sprawy i JRWA',
        subtitle: 'Budowa symbolu i spisy spraw',
        questionIds: ['u4-l2-q1', 'u4-l2-q2', 'u4-l2-q3', 'u4-l2-q4', 'u4-l2-q5'],
        xpReward: 25,
        icon: 'file',
      },
      {
        id: 'u4-l3',
        unitId: 'u4',
        title: 'Teczki i archiwum',
        subtitle: 'Opis okładki, paginacja i warunki',
        questionIds: ['u4-l3-q1', 'u4-l3-q2', 'u4-l3-q3', 'u4-l3-q4', 'u4-l3-q5'],
        xpReward: 25,
        icon: 'award',
      },
    ],
    guideSections: [
      {
        title: 'Kategorie archiwalne',
        summary: 'Określają okres przechowywania oraz dalsze losy dokumentacji.',
        rows: [
          { label: 'Kat. A', value: 'Materiały archiwalne (wieczyste)', note: 'Do archiwum państwowego po 25 latach' },
          { label: 'Kat. B (np. B5, B10)', value: 'Niearchiwalna — określona liczba lat', note: 'Brakowanie za zgodą AP' },
          { label: 'Kat. BE', value: 'Ekspertyza archiwalna po upływie okresu', note: 'AP decyduje: zniszczyć czy kat. A' },
          { label: 'Kat. Bc', value: 'Krótkotrwałe znaczenie praktyczne', note: 'Zniszczenie bez zgody AP' },
        ],
      },
      {
        title: 'Schemat znaku sprawy',
        summary: 'Przykład: OR.1431.5.2026',
        bullets: [
          'OR — oznaczenie komórki organizacyjnej',
          '1431 — symbol klasyfikacyjny z JRWA',
          '5 — kolejny numer sprawy ze spisu spraw w danym roku',
          '2026 — czterocyfrowy rok wszczęcia sprawy',
        ],
        tip: 'Akta załatwione trafiają do archiwum zakładowego po 2 pełnych latach na podstawie spisu zdawczo-odbiorczego.',
      },
    ],
  },
  {
    id: 'u5',
    number: 5,
    title: 'Prawo pracy i akta osobowe',
    shortTitle: 'Kadry',
    description: 'Części A–E, wypowiedzenia, umowy i urlopy',
    color: {
      primary: '#F59E0B',
      dark: '#D97706',
      soft: '#FFF7E0',
      text: '#B45309',
      ring: '#F59E0B',
    },
    lessons: [
      {
        id: 'u5-l1',
        unitId: 'u5',
        title: 'Akta osobowe A–E',
        subtitle: 'Komplet 5 części włącznie z kontrolą trzeźwości',
        questionIds: ['u5-l1-q1', 'u5-l1-q2', 'u5-l1-q3', 'u5-l1-q4', 'u5-l1-q5'],
        xpReward: 25,
        icon: 'briefcase',
      },
      {
        id: 'u5-l2',
        unitId: 'u5',
        title: 'Umowy i wypowiedzenia',
        subtitle: 'Zasada 33/3 oraz okresy wypowiedzenia',
        questionIds: ['u5-l2-q1', 'u5-l2-q2', 'u5-l2-q3', 'u5-l2-q4', 'u5-l2-q5'],
        xpReward: 25,
        icon: 'scale',
      },
      {
        id: 'u5-l3',
        unitId: 'u5',
        title: 'Czas pracy i urlopy',
        subtitle: '20/26 dni, urlop na żądanie i odpoczynek',
        questionIds: ['u5-l3-q1', 'u5-l3-q2', 'u5-l3-q3', 'u5-l3-q4', 'u5-l3-q5'],
        xpReward: 20,
        icon: 'clock',
      },
    ],
    guideSections: [
      {
        title: 'Akta osobowe pracownika (części A–E)',
        summary: 'Dla zatrudnionych od 2019 r. dokumentację przechowuje się 10 lat od końca roku ustania pracy.',
        rows: [
          { label: 'Część A', value: 'Rekrutacja i ubieganie się o pracę', note: 'Poprzednie świadectwa, dyplomy' },
          { label: 'Część B', value: 'Nawiązanie i przebieg zatrudnienia', note: 'Umowa, BHP, awanse, urlopy' },
          { label: 'Część C', value: 'Ustanie zatrudnienia', note: 'Wypowiedzenie, wydane świadectwo' },
          { label: 'Część D', value: 'Odpowiedzialność porządkowa', note: 'Upomnienie, nagana (zatarcie po 1 r.)' },
          { label: 'Część E', value: 'Kontrola trzeźwości', note: 'Dodana nowelizacją w 2023 r.' },
        ],
      },
      {
        title: 'Okresy wypowiedzenia i urlopy',
        summary: 'Najważniejsze progi liczbowe z Kodeksu pracy.',
        rows: [
          { label: 'Staż < 6 mies.', value: '2 tygodnie wypowiedzenia' },
          { label: '6 mies. – < 3 lata', value: '1 miesiąc wypowiedzenia' },
          { label: 'Staż ≥ 3 lata', value: '3 miesiące wypowiedzenia' },
          { label: 'Urlop wypoczynkowy', value: '20 dni (< 10 l.) / 26 dni (≥ 10 l.)', note: 'W tym max 4 dni na żądanie' },
        ],
      },
    ],
  },
  {
    id: 'u6',
    number: 6,
    title: 'Finanse, PZP, RODO i BHP',
    shortTitle: 'RODO/BHP',
    description: 'Budżet JST, zamówienia publiczne, 72h RODO i ergonomia',
    color: {
      primary: '#F43F5E',
      dark: '#E11D48',
      soft: '#FFF0F3',
      text: '#BE123C',
      ring: '#F43F5E',
    },
    lessons: [
      {
        id: 'u6-l1',
        unitId: 'u6',
        title: 'Budżet i PZP',
        subtitle: 'Dochody gminy, skarbnik i próg PZP',
        questionIds: ['u6-l1-q1', 'u6-l1-q2', 'u6-l1-q3', 'u6-l1-q4', 'u6-l1-q5'],
        xpReward: 25,
        icon: 'award',
      },
      {
        id: 'u6-l2',
        unitId: 'u6',
        title: 'RODO w urzędzie',
        subtitle: '72 godziny, PUODO, IOD i czyste biurko',
        questionIds: ['u6-l2-q1', 'u6-l2-q2', 'u6-l2-q3', 'u6-l2-q4', 'u6-l2-q5'],
        xpReward: 20,
        icon: 'shield',
      },
      {
        id: 'u6-l3',
        unitId: 'u6',
        title: 'BHP i ergonomia',
        subtitle: 'Monitor, przerwa 5 min i szkolenia',
        questionIds: ['u6-l3-q1', 'u6-l3-q2', 'u6-l3-q3', 'u6-l3-q4', 'u6-l3-q5'],
        xpReward: 20,
        icon: 'shield',
      },
    ],
    guideSections: [
      {
        title: 'Budżet JST i RODO',
        summary: 'Skarbnik jest głównym księgowym budżetu, a rada gminy uchwala budżet.',
        rows: [
          { label: 'Dochody JST', value: 'Własne · Subwencja ogólna · Dotacje celowe' },
          { label: 'Klasyczny próg PZP', value: '130 000 zł netto', note: 'art. 2 ust. 1 ustawy PZP' },
          { label: 'Zgłoszenie naruszenia RODO', value: 'Do 72 godzin do PUODO', note: 'Obowiązkowy IOD w urzędach' },
        ],
      },
      {
        title: 'Ergonomia przy monitorze (BHP)',
        summary: 'Obowiązkowe parametry stanowiska biurowego.',
        rows: [
          { label: 'Odległość oczu od ekranu', value: '400–750 mm' },
          { label: 'Przerwa po 1 godz. pracy', value: 'Min. 5 minut (wliczana do czasu pracy)' },
          { label: 'Ustawienie do okna', value: 'Bokiem do okna (bez olśnień)' },
        ],
      },
    ],
  },
  {
    id: 'u7',
    number: 7,
    title: 'Arkusze CKE (A.68 / AU.68 / EKA.01)',
    shortTitle: 'CKE',
    description: 'Oficjalne pytania A.68/AU.68 i zadania praktyczne EKA.01 (2022–2025)',
    color: {
      primary: '#4F46E5',
      dark: '#3730A3',
      soft: '#EEF2FF',
      text: '#3730A3',
      ring: '#4F46E5',
    },
    lessons: [
      {
        id: 'u7-l1',
        unitId: 'u7',
        title: 'Akty i wady decyzji',
        subtitle: 'A.68-SG-25.01, AU.68-SG-22.06 i art. 156 KPA',
        questionIds: [
          'cke-l1-q1',
          'cke-l1-q2',
          'cke-l1-q3',
          'cke-l1-q4',
          'cke-l1-q5',
          'cke-l1-q6',
          'cke-l1-q7',
          'cke-l1-q8',
        ],
        xpReward: 30,
        icon: 'stamp',
      },
      {
        id: 'u7-l2',
        unitId: 'u7',
        title: 'Ustrój i organy',
        subtitle: 'Sejmik, sołectwo, MPZP, SKO i nadzór',
        questionIds: [
          'cke-l2-q1',
          'cke-l2-q2',
          'cke-l2-q3',
          'cke-l2-q4',
          'cke-l2-q5',
          'cke-l2-q6',
          'cke-l2-q7',
          'cke-l2-q8',
        ],
        xpReward: 30,
        icon: 'building',
      },
      {
        id: 'u7-l3',
        unitId: 'u7',
        title: 'Procedura i terminy KPA',
        subtitle: 'Awizo art. 44, braki art. 64 i zrzeczenie art. 127a',
        questionIds: [
          'cke-l3-q1',
          'cke-l3-q2',
          'cke-l3-q3',
          'cke-l3-q4',
          'cke-l3-q5',
          'cke-l3-q6',
          'cke-l3-q7',
          'cke-l3-q8',
        ],
        xpReward: 30,
        icon: 'clock',
      },
      {
        id: 'u7-l4',
        unitId: 'u7',
        title: 'Zadania praktyczne EKA.01',
        subtitle: 'Oficjalne arkusze 2022–2024: WUP, taxi, przedszkole',
        questionIds: [
          'cke-l4-q1',
          'cke-l4-q2',
          'cke-l4-q3',
          'cke-l4-q4',
          'cke-l4-q5',
          'cke-l4-q6',
          'cke-l4-q7',
          'cke-l4-q8',
        ],
        xpReward: 35,
        icon: 'award',
      },
    ],
    guideSections: [
      {
        title: 'Skąd pochodzą pytania w tym dziale?',
        summary:
          'CKE nie publikuje plików PDF części pisemnej kwalifikacji EKA.01, ponieważ egzamin pisemny odbywa się elektronicznie na komputerze. Równoważne kwalifikacje A.68 i AU.68 mają dokładnie ten sam zakres (Obsługa klienta w jednostkach administracji).',
        rows: [
          {
            label: 'A.68 / AU.68 (pisemne PDF)',
            value: 'Oficjalne arkusze testowe CKE z kluczami odpowiedzi',
            note: 'Np. A.68-SG-25.01, AU.68-SG-22.06',
          },
          {
            label: 'EKA.01 (praktyczne PDF)',
            value: 'Oficjalne arkusze praktyczne CKE/OKE (180 min, próg 75%)',
            note: 'Czerwiec 2022, 2023, 2024',
          },
          {
            label: 'Próg zdawalności',
            value: '50% część pisemna · 75% część praktyczna',
            note: '40 pytań w 60 min (test)',
          },
        ],
        tip: 'Każde pytanie w tym dziale ma podpisane dokładne źródło (arkusz lub dział podstawy CKE).',
      },
      {
        title: 'Najczęstsze zagadnienia z sesji praktycznych EKA.01',
        summary: 'W każdym arkuszu praktycznym pojawiają się podobne dokumenty urzędowe:',
        bullets: [
          'Spis spraw i poprawny znak sprawy: [komórka].[JRWA].[nr].[rok]',
          'Weryfikacja kompletności wniosku i załączników (np. legalizacja taksometru, statut przedszkola)',
          'Wezwanie do usunięcia braków formalnych (art. 64 § 2 KPA, min. 7 dni)',
          'Projekt decyzji administracyjnej (art. 107 KPA) lub zaświadczenia',
          'Metryka sprawy (art. 66a KPA) — kto, kiedy i jaką czynność wykonał',
        ],
      },
    ],
  },
];

export const ALL_LESSONS = UNITS.flatMap((u) => u.lessons);

export const FLASHCARDS: Flashcard[] = [
  { id: 'fc1', unitId: 'u1', front: 'Kto jest przedstawicielem rządu w województwie?', back: 'Wojewoda (powoływany przez Prezesa Rady Ministrów).', legalRef: 'Ustawa o wojewodzie' },
  { id: 'fc2', unitId: 'u1', front: 'Kryterium nadzoru nad samorządem terytorialnym', back: 'Wyłącznie kryterium legalności (zgodności z prawem).', legalRef: 'Art. 171 Konstytucji RP' },
  { id: 'fc3', unitId: 'u1', front: 'Organ stanowiący województwa samorządowego', back: 'Sejmik województwa (kadencja 5 lat). Organ wykonawczy: zarząd województwa z marszałkiem.' },
  { id: 'fc4', unitId: 'u2', front: 'Termin na odwołanie od decyzji', back: '14 dni od dnia doręczenia decyzji (za pośrednictwem organu I instancji).', legalRef: 'Art. 129 KPA' },
  { id: 'fc5', unitId: 'u2', front: 'Termin na zażalenie na postanowienie', back: '7 dni od dnia doręczenia postanowienia.', legalRef: 'Art. 141 KPA' },
  { id: 'fc6', unitId: 'u2', front: 'Sprawa szczególnie skomplikowana w KPA', back: 'Załatwiana nie później niż w ciągu 2 miesięcy.', legalRef: 'Art. 35 § 3 KPA' },
  { id: 'fc7', unitId: 'u2', front: 'Termin rozpatrzenia skargi lub wniosku', back: 'Bez zbędnej zwłoki, nie później niż w ciągu miesiąca.', legalRef: 'Art. 237 KPA' },
  { id: 'fc8', unitId: 'u2', front: 'Środek na bezczynność lub przewlekłość organu', back: 'Ponaglenie (wnoszone za pośrednictwem organu prowadzącego).', legalRef: 'Art. 37 KPA' },
  { id: 'fc9', unitId: 'u3', front: 'Termin wydania zaświadczenia', back: 'Bez zbędnej zwłoki, maksymalnie 7 dni.', legalRef: 'Art. 217 KPA' },
  { id: 'fc10', unitId: 'u3', front: 'Co oznacza skrót „a/a” w rozdzielniku?', back: '„Ad acta” — egzemplarz pisma pozostający w aktach sprawy.' },
  { id: 'fc11', unitId: 'u3', front: 'Czym jest dekretacja pisma?', back: 'Pisemna adnotacja kierownika wskazująca pracownika odpowiedzialnego za załatwienie sprawy.' },
  { id: 'fc12', unitId: 'u4', front: 'Kategoria archiwalna A vs Bc', back: 'A — wieczyste przechowywanie (do archiwum państwowego). Bc — krótkotrwałe znaczenie (brakowanie bez zgody AP).' },
  { id: 'fc13', unitId: 'u4', front: 'Co oznacza symbol BE w JRWA?', back: 'Dokumentacja niearchiwalna podlegająca ekspertyzie archiwalnej po upływie okresu przechowywania.' },
  { id: 'fc14', unitId: 'u4', front: 'Struktura znaku sprawy', back: '[komórka].[symbol JRWA].[nr sprawy].[rok] — np. OR.1431.5.2026.' },
  { id: 'fc15', unitId: 'u5', front: 'Co zawiera część D i część E akt osobowych?', back: 'D — kary porządkowe (zatarcie po 1 roku). E — dokumenty z kontroli trzeźwości (od 2023 r.).' },
  { id: 'fc16', unitId: 'u5', front: 'Okres przechowywania akt osobowych (od 2019 r.)', back: '10 lat od końca roku kalendarzowego, w którym ustał stosunek pracy.' },
  { id: 'fc17', unitId: 'u5', front: 'Zasada 33/3 w umowach o pracę', back: 'Umowy na czas określony: max 33 miesiące łącznie i max 3 umowy u jednego pracodawcy.' },
  { id: 'fc18', unitId: 'u6', front: 'Termin zgłoszenia naruszenia RODO', back: '72 godziny od stwierdzenia naruszenia do Prezesa UODO.', legalRef: 'Art. 33 RODO' },
  { id: 'fc19', unitId: 'u6', front: 'Przerwa przy monitorze ekranowym (BHP)', back: 'Co najmniej 5 minut po każdej godzinie pracy, wliczana do czasu pracy.' },
  { id: 'fc20', unitId: 'u6', front: 'Odległość oczu od monitora (BHP)', back: '400–750 mm, monitor ustawiony bokiem do okna.' },
];

export interface DailyQuestDef {
  id: string;
  title: string;
  target: number;
  rewardGems: number;
  getCurrent: (state: UserState) => number;
}

export const DAILY_QUESTS: DailyQuestDef[] = [
  {
    id: 'quest-xp-30',
    title: 'Zdobądź 30 XP',
    target: 30,
    rewardGems: 25,
    getCurrent: (state) => getTodayActivity(state).xp,
  },
  {
    id: 'quest-lessons-2',
    title: 'Ukończ 2 lekcje',
    target: 2,
    rewardGems: 30,
    getCurrent: (state) => getTodayActivity(state).lessons,
  },
  {
    id: 'quest-correct-8',
    title: '8 poprawnych odpowiedzi',
    target: 8,
    rewardGems: 20,
    getCurrent: (state) => getTodayActivity(state).correctAnswers,
  },
];

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  target: number;
  getCurrent: (state: UserState) => number;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach-first',
    title: 'Pierwszy podpis',
    description: 'Ukończ swoją pierwszą lekcję',
    target: 1,
    getCurrent: (s) => s.totalLessonsCompleted,
  },
  {
    id: 'ach-perfect',
    title: 'Bez błędu w protokole',
    description: 'Ukończ 3 lekcje ze 100% skutecznością',
    target: 3,
    getCurrent: (s) => s.totalPerfectLessons,
  },
  {
    id: 'ach-streak',
    title: 'Urzędnicza systematyczność',
    description: 'Osiągnij serię 7 dni nauki',
    target: 7,
    getCurrent: (s) => s.longestStreak,
  },
  {
    id: 'ach-xp',
    title: 'Mistrz KPA',
    description: 'Zdobądź łącznie 500 XP',
    target: 500,
    getCurrent: (s) => s.xp,
  },
  {
    id: 'ach-exam',
    title: 'Zdany egzamin próbny',
    description: 'Uzyskaj min. 50% w symulatorze CKE',
    target: 1,
    getCurrent: (s) => s.examHistory.filter((e) => e.passed).length,
  },
  {
    id: 'ach-answers',
    title: 'Biegły w przepisach',
    description: 'Udziel 50 poprawnych odpowiedzi',
    target: 50,
    getCurrent: (s) => s.totalCorrectAnswers,
  },
];

export function getQuestionDisplayAnswer(q: Question): string {
  switch (q.type) {
    case 'multiple_choice':
      return q.options[q.correctIndex];
    case 'true_false':
      return q.correct ? 'Prawda' : 'Fałsz';
    case 'fill_blank':
      return q.correctOption;
    case 'match_pairs':
      return q.pairs.map((p) => `${p.left} → ${p.right}`).join('; ');
    case 'order_steps':
      return q.steps.map((s, idx) => `${idx + 1}. ${s}`).join(' → ');
  }
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
