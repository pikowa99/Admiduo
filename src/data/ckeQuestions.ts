import { Question } from '../types';

/**
 * Pytania z oficjalnych arkuszy pisemnych CKE dla równoważnych kwalifikacji
 * A.68 i AU.68 (Obsługa klienta w jednostkach administracji) oraz zagadnienia
 * oparte na oficjalnych arkuszach praktycznych EKA.01 / AU.68 (2022–2024).
 *
 * Uwaga: CKE nie publikuje plików PDF części pisemnej kwalifikacji EKA.01,
 * ponieważ odbywa się ona elektronicznie na komputerze.
 */
export const CKE_QUESTIONS: Question[] = [
  // =========================================================================
  // u7-l1: Akty i wady decyzji (CKE)
  // =========================================================================
  {
    id: 'cke-l1-q1',
    unitId: 'u7',
    lessonId: 'u7-l1',
    type: 'multiple_choice',
    prompt: 'Która z wymienionych wad aktu administracyjnego jest wadą nieistotną?',
    options: [
      'Akt administracyjny został wydany bez podstawy prawnej.',
      'Akt administracyjny zawiera błąd w pisowni nazwiska strony.',
      'Akt administracyjny skierowano do osoby będącej krewnym strony.',
      'Akt administracyjny został wydany przez organ niewłaściwy rzeczowo.',
    ],
    correctIndex: 1,
    explanation:
      'Błąd w pisowni nazwiska to oczywista omyłka pisarska (wada nieistotna), którą można sprostować bez stwierdzania nieważności decyzji. Pozostałe sytuacje to wady istotne z art. 156 § 1 KPA.',
    legalRef: 'Art. 113 i art. 156 § 1 KPA',
    source: 'CKE A.68-SG-25.01 · Zad. 1',
  },
  {
    id: 'cke-l1-q2',
    unitId: 'u7',
    lessonId: 'u7-l1',
    type: 'multiple_choice',
    prompt:
      'Akt administracyjny, który dotyczy kwestii wynikających w toku postępowania administracyjnego i co do zasady nie rozstrzyga sprawy co do istoty, to',
    options: ['decyzja.', 'ugoda.', 'postanowienie.', 'zaświadczenie.'],
    correctIndex: 2,
    explanation:
      'Postanowienia rozstrzygają poszczególne kwestie proceduralne wynikające w toku postępowania, lecz nie kończą sprawy co do jej istoty (chyba że przepisy KPA stanowią inaczej).',
    legalRef: 'Art. 123 KPA',
    source: 'CKE AU.68-SG-22.06 · Zad. 1',
  },
  {
    id: 'cke-l1-q3',
    unitId: 'u7',
    lessonId: 'u7-l1',
    type: 'multiple_choice',
    prompt:
      'Wydanie postanowienia o odmowie zatwierdzenia ugody w postępowaniu administracyjnym jest przykładem',
    options: [
      'aktu normatywnego.',
      'aktu administracyjnego.',
      'czynności materialno-technicznej.',
      'umowy cywilnoprawnej.',
    ],
    correctIndex: 1,
    explanation:
      'Zgodnie z art. 119 § 1 KPA zatwierdzenie lub odmowa zatwierdzenia ugody następuje w drodze postanowienia, które jest indywidualnym aktem administracyjnym o charakterze władczym.',
    legalRef: 'Art. 119 § 1 KPA',
    source: 'CKE AU.68-SG-22.06 · Zad. 2',
  },
  {
    id: 'cke-l1-q4',
    unitId: 'u7',
    lessonId: 'u7-l1',
    type: 'multiple_choice',
    prompt:
      'Akt administracyjny upoważniający do prowadzenia ściśle określonej działalności gospodarczej, która ma szczególne znaczenie ze względu na bezpieczeństwo państwa lub obywateli, to',
    options: ['licencja.', 'zezwolenie.', 'koncesja.', 'wpis do rejestru działalności regulowanej.'],
    correctIndex: 2,
    explanation:
      'Koncesja dotyczy dziedzin strategicznych i szczególnie istotnych dla bezpieczeństwa państwa, obywateli lub ważnego interesu publicznego (np. energetyka, ochrona osób i mienia, obrót bronią).',
    legalRef: 'Art. 37 ustawy Prawo przedsiębiorców',
    source: 'CKE A.68 / AU.68 · czerwiec 2025',
  },
  {
    id: 'cke-l1-q5',
    unitId: 'u7',
    lessonId: 'u7-l1',
    type: 'multiple_choice',
    prompt:
      'Po upływie ilu lat od dnia doręczenia lub ogłoszenia decyzji NIE stwierdza się jej nieważności z powodu m.in. wydania bez podstawy prawnej lub rażącego naruszenia prawa?',
    options: ['3 lat', '5 lat', '10 lat', '25 lat'],
    correctIndex: 2,
    explanation:
      'Zgodnie z art. 156 § 2 KPA nie stwierdza się nieważności decyzji z określonych przyczyn, jeżeli od dnia jej doręczenia lub ogłoszenia upłynęło 10 lat (a także gdy wywołała nieodwracalne skutki prawne).',
    legalRef: 'Art. 156 § 2 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },
  {
    id: 'cke-l1-q6',
    unitId: 'u7',
    lessonId: 'u7-l1',
    type: 'multiple_choice',
    prompt:
      'Która z poniższych sytuacji stanowi przesłankę WZNOWIENIA postępowania administracyjnego, a nie stwierdzenia nieważności decyzji?',
    options: [
      'Wydanie decyzji z naruszeniem przepisów o właściwości.',
      'Strona bez własnej winy nie brała udziału w postępowaniu.',
      'Skierowanie decyzji do osoby niebędącej stroną w sprawie.',
      'Trwała niewykonalność decyzji w dniu jej wydania.',
    ],
    correctIndex: 1,
    explanation:
      'Brak udziału strony bez jej winy lub oparcie decyzji na fałszywych dowodach to przesłanki wznowienia postępowania (art. 145 KPA). Pozostałe to podstawy nieważności z art. 156 § 1 KPA.',
    legalRef: 'Art. 145 § 1 pkt 4 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },
  {
    id: 'cke-l1-q7',
    unitId: 'u7',
    lessonId: 'u7-l1',
    type: 'match_pairs',
    prompt: 'Dopasuj rodzaj trybu nadzwyczajnego lub aktu do właściwego przykładu:',
    pairs: [
      { left: 'Wznowienie postępowania', right: 'Fałszywe dowody w sprawie' },
      { left: 'Nieważność decyzji', right: 'Wydanie bez podstawy prawnej' },
      { left: 'Sprostowanie omyłki', right: 'Literówka w nazwisku strony' },
      { left: 'Postanowienie', right: 'Odmowa zatwierdzenia ugody' },
    ],
    explanation:
      'Rozróżnienie wad nieistotnych (sprostowanie), wad postępowania (wznowienie) oraz najcięższych wad materialnych (stwierdzenie nieważności) to jeden z najczęstszych tematów na egzaminie.',
    legalRef: 'Art. 113, 119, 145, 156 KPA',
    source: 'CKE A.68 / AU.68 · powtórka aktów',
  },
  {
    id: 'cke-l1-q8',
    unitId: 'u7',
    lessonId: 'u7-l1',
    type: 'true_false',
    prompt:
      'Sprostowanie oczywistej omyłki pisarskiej w decyzji następuje w formie postanowienia, na które służy zażalenie.',
    correct: true,
    explanation:
      'Zgodnie z art. 113 § 1 i § 3 KPA organ może z urzędu lub na żądanie strony prostować błędy pisarskie i rachunkowe w drodze postanowienia, na które przysługuje zażalenie.',
    legalRef: 'Art. 113 § 1 i § 3 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },

  // =========================================================================
  // u7-l2: Ustrój i organy (CKE)
  // =========================================================================
  {
    id: 'cke-l2-q1',
    unitId: 'u7',
    lessonId: 'u7-l2',
    type: 'multiple_choice',
    prompt: 'Który z wymienionych organów jest organem stanowiącym samorządu województwa?',
    options: [
      'Zarząd województwa.',
      'Wojewoda.',
      'Sejmik województwa.',
      'Marszałek województwa.',
    ],
    correctIndex: 2,
    explanation:
      'Sejmik województwa jest organem stanowiącym i kontrolnym samorządu województwa. Zarząd (z marszałkiem na czele) jest organem wykonawczym, a wojewoda reprezentuje rząd.',
    legalRef: 'Art. 15 ustawy o samorządzie województwa',
    source: 'CKE A.68-SG-25.01 · Zad. 2',
  },
  {
    id: 'cke-l2-q2',
    unitId: 'u7',
    lessonId: 'u7-l2',
    type: 'multiple_choice',
    prompt: 'Jednostką pomocniczą gminy może być:',
    options: [
      'Urząd gminy.',
      'Powiat ziemski.',
      'Sołectwo, dzielnica lub osiedle.',
      'Samorządowe kolegium odwoławcze.',
    ],
    correctIndex: 2,
    explanation:
      'Rada gminy tworzy jednostki pomocnicze (sołectwa, dzielnice, osiedla) w drodze uchwały po przeprowadzeniu konsultacji z mieszkańcami. Urząd gminy to aparat pomocniczy wójta, nie jednostka pomocnicza.',
    legalRef: 'Art. 5 ustawy o samorządzie gminnym',
    source: 'CKE A.68 / AU.68 · zakres ustroju',
  },
  {
    id: 'cke-l2-q3',
    unitId: 'u7',
    lessonId: 'u7-l2',
    type: 'multiple_choice',
    prompt: 'Przykładem aktu prawa miejscowego uchwalanego przez radę gminy jest:',
    options: [
      'Ustawa o samorządzie gminnym.',
      'Miejscowy plan zagospodarowania przestrzennego.',
      'Zarządzenie wewnętrzne kierownika urzędu.',
      'Rozporządzenie Prezesa Rady Ministrów.',
    ],
    correctIndex: 1,
    explanation:
      'Miejscowy plan zagospodarowania przestrzennego (MPZP) jest aktem prawa miejscowego — powszechnie obowiązującym na terenie danej gminy.',
    legalRef: 'Art. 87 ust. 2 Konstytucji RP',
    source: 'CKE A.68 / AU.68 · źródła prawa',
  },
  {
    id: 'cke-l2-q4',
    unitId: 'u7',
    lessonId: 'u7-l2',
    type: 'multiple_choice',
    prompt:
      'Organem odwoławczym od decyzji wydawanych w sprawach z zakresu zadań własnych przez wójta, burmistrza lub prezydenta miasta jest zazwyczaj:',
    options: [
      'Wojewoda.',
      'Prezes Rady Ministrów.',
      'Samorządowe kolegium odwoławcze (SKO).',
      'Sąd rejonowy.',
    ],
    correctIndex: 2,
    explanation:
      'W stosunku do organów jednostek samorządu terytorialnego organami wyższego stopnia w rozumieniu KPA są co do zasady samorządowe kolegia odwoławcze (chyba że ustawy szczególne stanowią inaczej).',
    legalRef: 'Art. 17 pkt 1 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },
  {
    id: 'cke-l2-q5',
    unitId: 'u7',
    lessonId: 'u7-l2',
    type: 'fill_blank',
    prompt: 'Uzupełnij zdanie zgodnie z Konstytucją RP:',
    before: 'Nadzór nad działalnością samorządu terytorialnego sprawowany jest wyłącznie z punktu widzenia kryterium',
    after: '.',
    options: ['celowości', 'legalności', 'gospodarności', 'rzetelności'],
    correctOption: 'legalności',
    explanation:
      'Zgodnie z art. 171 ust. 1 Konstytucji RP działalność samorządu terytorialnego podlega nadzorowi wyłącznie z punktu widzenia legalności (zgodności z prawem).',
    legalRef: 'Art. 171 ust. 1 Konstytucji RP',
    source: 'CKE A.68 / AU.68 · zakres ustroju',
  },
  {
    id: 'cke-l2-q6',
    unitId: 'u7',
    lessonId: 'u7-l2',
    type: 'multiple_choice',
    prompt:
      'Właściwość organu administracji publicznej ustalana na podstawie przepisów o zakresie jego działania (np. sprawy podatkowe, budowlane, komunikacyjne) to właściwość:',
    options: ['miejscowa.', 'rzeczowa.', 'instancyjna.', 'delegacyjna.'],
    correctIndex: 1,
    explanation:
      'Właściwość rzeczowa wskazuje kategorię spraw powierzonych danemu organowi. Właściwość miejscowa dotyczy obszaru działania, a instancyjna określa stopień organu.',
    legalRef: 'Art. 20 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },
  {
    id: 'cke-l2-q7',
    unitId: 'u7',
    lessonId: 'u7-l2',
    type: 'match_pairs',
    prompt: 'Połącz organ z właściwym rodzajem aktu lub funkcją:',
    pairs: [
      { left: 'Rada Ministrów', right: 'Rozporządzenie wykonawcze' },
      { left: 'Rada gminy', right: 'Uchwała w sprawie MPZP' },
      { left: 'Wojewoda', right: 'Przedstawiciel rządu w terenie' },
      { left: 'RIO', right: 'Nadzór finansowy nad JST' },
    ],
    explanation:
      'Na egzaminach z administracji regularnie sprawdzane jest przypisanie organów rządowych, samorządowych i nadzorczych do właściwych aktów prawnych.',
    legalRef: 'Konstytucja RP · ustawy samorządowe',
    source: 'CKE A.68 / AU.68 · powtórka ustroju',
  },
  {
    id: 'cke-l2-q8',
    unitId: 'u7',
    lessonId: 'u7-l2',
    type: 'true_false',
    prompt:
      'Sejm może uchwalać akty prawa miejscowego obowiązujące wyłącznie na terenie wybranego województwa.',
    correct: false,
    explanation:
      'Sejm uchwala ustawy obowiązujące na terenie całego kraju. Akty prawa miejscowego stanowią organy samorządu terytorialnego oraz terenowe organy administracji rządowej (np. wojewoda).',
    legalRef: 'Art. 87 i 94 Konstytucji RP',
    source: 'CKE A.68 / AU.68 · źródła prawa',
  },

  // =========================================================================
  // u7-l3: Procedura i terminy KPA (CKE)
  // =========================================================================
  {
    id: 'cke-l3-q1',
    unitId: 'u7',
    lessonId: 'u7-l3',
    type: 'multiple_choice',
    prompt:
      'W razie niemożności doręczenia pisma adresatowi ani dorosłemu domownikowi operator pocztowy przechowuje je w placówce (doręczenie zastępcze / awizo) przez okres:',
    options: ['7 dni.', '10 dni.', '14 dni.', '30 dni.'],
    correctIndex: 2,
    explanation:
      'Zgodnie z art. 44 § 1 i § 4 KPA pismo przechowuje się przez 14 dni (z powtórnym zawiadomieniem po 7 dniach). Po upływie ostatniego dnia tego okresu doręczenie uważa się za dokonane.',
    legalRef: 'Art. 44 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },
  {
    id: 'cke-l3-q2',
    unitId: 'u7',
    lessonId: 'u7-l3',
    type: 'multiple_choice',
    prompt:
      'Jeżeli podanie zawiera braki formalne (np. brak podpisu lub załączników), organ wzywa wnoszącego do ich usunięcia w wyznaczonym terminie, NIE krótszym niż:',
    options: ['3 dni.', '7 dni.', '14 dni.', '1 miesiąc.'],
    correctIndex: 1,
    explanation:
      'Art. 64 § 2 KPA nakazuje wyznaczyć termin nie krótszy niż 7 dni z pouczeniem, że nieusunięcie braków spowoduje pozostawienie podania bez rozpoznania.',
    legalRef: 'Art. 64 § 2 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },
  {
    id: 'cke-l3-q3',
    unitId: 'u7',
    lessonId: 'u7-l3',
    type: 'multiple_choice',
    prompt:
      'Jak postępuje organ administracji, gdy w podaniu nie wskazano adresu wnoszącego i nie można go ustalić na podstawie posiadanych danych?',
    options: [
      'Wydaje decyzję o umorzeniu postępowania.',
      'Pozostawia podanie bez rozpoznania.',
      'Ogłasza wezwanie w prasie lokalnej.',
      'Przekazuje sprawę do sądu administracyjnego.',
    ],
    correctIndex: 1,
    explanation:
      'Na podstawie art. 64 § 1 KPA brak adresu, którego nie da się ustalić z urzędu, skutkuje pozostawieniem podania bez rozpoznania — bez wzywania do uzupełnienia.',
    legalRef: 'Art. 64 § 1 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },
  {
    id: 'cke-l3-q4',
    unitId: 'u7',
    lessonId: 'u7-l3',
    type: 'multiple_choice',
    prompt:
      'Kiedy strona może skutecznie złożyć oświadczenie o zrzeczeniu się prawa do wniesienia odwołania (art. 127a KPA)?',
    options: [
      'Jeszcze we wniosku wszczynającym postępowanie.',
      'W trakcie biegu 14-dniowego terminu do wniesienia odwołania.',
      'Dopiero po upływie terminu na wniesienie odwołania.',
      'Wyłącznie przed sądem administracyjnym.',
    ],
    correctIndex: 1,
    explanation:
      'Oświadczenie o zrzeczeniu się odwołania składa się wobec organu I instancji wyłącznie w trakcie biegu terminu na odwołanie. Z dniem złożenia go przez ostatnią ze stron decyzja staje się ostateczna i prawomocna.',
    legalRef: 'Art. 127a § 1 i § 2 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },
  {
    id: 'cke-l3-q5',
    unitId: 'u7',
    lessonId: 'u7-l3',
    type: 'true_false',
    prompt:
      'Wniesienie odwołania w terminie wstrzymuje wykonanie decyzji, chyba że decyzji nadano rygor natychmiastowej wykonalności lub podlega ona natychmiastowemu wykonaniu z mocy ustawy.',
    correct: true,
    explanation:
      'Zgodnie z art. 130 § 2 i § 3 KPA odwołanie ma skutek suspensywny (wstrzymujący), jednak wyjątkiem jest rygor natychmiastowej wykonalności (art. 108 KPA) lub przepis ustawy.',
    legalRef: 'Art. 130 § 2 i § 3 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },
  {
    id: 'cke-l3-q6',
    unitId: 'u7',
    lessonId: 'u7-l3',
    type: 'fill_blank',
    prompt: 'Uzupełnij przepis dotyczący zrzeczenia się odwołania:',
    before: 'Z dniem doręczenia organowi oświadczenia o zrzeczeniu się odwołania przez ostatnią ze stron decyzja staje się ostateczna i',
    after: '.',
    options: ['nieważna', 'prawomocna', 'nieostateczna', 'zawieszona'],
    correctOption: 'prawomocna',
    explanation:
      'Oświadczenie o zrzeczeniu się odwołania jest nieodwracalne i powoduje, że decyzja uzyskuje jednocześnie walor ostateczności oraz prawomocności (brak możliwości skargi do WSA).',
    legalRef: 'Art. 127a § 2 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },
  {
    id: 'cke-l3-q7',
    unitId: 'u7',
    lessonId: 'u7-l3',
    type: 'order_steps',
    prompt: 'Ułóż w kolejności etapy postępowania z podaniem zawierającym brak formalny (np. brak podpisu):',
    steps: [
      'Przyjęcie podania i nadanie daty wpływu',
      'Stwierdzenie braku formalnego przez referenta',
      'Wysłanie wezwania na min. 7 dni z pouczeniem',
      'Pozostawienie podania bez rozpoznania w razie nieuzupełnienia braków',
    ],
    explanation:
      'Najpierw podanie jest rejestrowane, potem weryfikowane pod kątem wymogów z art. 63 KPA. Organ wzywa do uzupełnienia w trybie art. 64 § 2 KPA; brak reakcji skutkuje pozostawieniem bez rozpoznania.',
    legalRef: 'Art. 63 i art. 64 § 2 KPA',
    source: 'CKE EKA.01 · procedura KPA',
  },
  {
    id: 'cke-l3-q8',
    unitId: 'u7',
    lessonId: 'u7-l3',
    type: 'multiple_choice',
    prompt:
      'Jakie skutki prawne wywołuje decyzja, od której strona nie może już wnieść odwołania w administracyjnym toku instancji?',
    options: [
      'Jest decyzją ostateczną.',
      'Jest decyzją tymczasową.',
      'Jest decyzją nieistniejącą.',
      'Jest wyłącznie projektem rozstrzygnięcia.',
    ],
    correctIndex: 0,
    explanation:
      'Zgodnie z art. 16 § 1 KPA decyzje, od których nie służy odwołanie w administracyjnym toku instancji lub wniosek o ponowne rozpatrzenie sprawy, są ostateczne.',
    legalRef: 'Art. 16 § 1 KPA',
    source: 'CKE A.68 / AU.68 · zakres KPA',
  },

  // =========================================================================
  // u7-l4: Zadania praktyczne EKA.01 (2022–2024)
  // =========================================================================
  {
    id: 'cke-l4-q1',
    unitId: 'u7',
    lessonId: 'u7-l4',
    type: 'multiple_choice',
    prompt:
      'W arkuszu praktycznym z czerwca 2024 r. (zgłoszenie niepublicznego przedszkola „Promyczek słońca” do ewidencji) jakie dokumenty sporządzał zdający po wykryciu braków w zgłoszeniu?',
    options: [
      'Akt oskarżenia i pozew cywilny.',
      'Spis spraw, wezwanie do usunięcia braków, zaświadczenie i metrykę sprawy.',
      'Wyłącznie listę płac i deklarację PIT-11.',
      'Umowę o pracę i świadectwo pracy.',
    ],
    correctIndex: 1,
    explanation:
      'W zadaniu EKA.01-01-24.06-SG rejestrowano sprawę w spisie spraw, wzywano wnioskodawcę do uzupełnienia braków formalnych, przygotowywano zaświadczenie o wpisie oraz aktualizowano metrykę sprawy.',
    legalRef: 'Art. 64 § 2 i art. 66a KPA',
    source: 'CKE EKA.01-01-24.06-SG (praktyczny)',
  },
  {
    id: 'cke-l4-q2',
    unitId: 'u7',
    lessonId: 'u7-l4',
    type: 'multiple_choice',
    prompt:
      'W arkuszu EKA.01 z czerwca 2023 r. (licencja na krajowy transport drogowy osób taksówką w UM Siedlce) symbol komórki to WSO, a symbol teczki z JRWA to 7344. Jaki jest prawidłowy znak 5. sprawy z 2023 r.?',
    options: [
      '7344.WSO.2023.5',
      'WSO.7344.5.2023',
      '2023.5.7344.WSO',
      '5.WSO.7344.2023',
    ],
    correctIndex: 1,
    explanation:
      'Według instrukcji kancelaryjnej znak sprawy ma stałą kolejność: [symbol komórki].[symbol JRWA].[nr sprawy ze spisu].[rok], czyli WSO.7344.5.2023.',
    legalRef: 'Instrukcja kancelaryjna (§ 5)',
    source: 'CKE EKA.01-01-23.06-SG (praktyczny)',
  },
  {
    id: 'cke-l4-q3',
    unitId: 'u7',
    lessonId: 'u7-l4',
    type: 'multiple_choice',
    prompt:
      'Który organ rozpatrywał w arkuszu praktycznym z czerwca 2022 r. wniosek o wpis podmiotu do rejestru agencji zatrudnienia?',
    options: [
      'Urząd Stanu Cywilnego.',
      'Wojewódzki Urząd Pracy.',
      'Zakład Ubezpieczeń Społecznych.',
      'Powiatowy Inspektorat Nadzoru Budowlanego.',
    ],
    correctIndex: 1,
    explanation:
      'W arkuszu EKA.01-01-22.06-SG sprawę prowadził Wojewódzki Urząd Pracy w Szczecinie (działając z upoważnienia marszałka województwa, który prowadzi rejestr agencji zatrudnienia).',
    legalRef: 'Ustawa o promocji zatrudnienia',
    source: 'CKE EKA.01-01-22.06-SG (praktyczny)',
  },
  {
    id: 'cke-l4-q4',
    unitId: 'u7',
    lessonId: 'u7-l4',
    type: 'multiple_choice',
    prompt:
      'W zadaniu dotyczącym udzielenia licencji na przewóz osób taksówką jaki specjalistyczny dokument pojazdu podlega weryfikacji przy wniosku?',
    options: [
      'Karta szczepień kierowcy.',
      'Dowód rejestracyjny z adnotacją TAXI oraz świadectwo legalizacji taksometru.',
      'Certyfikat energetyczny garażu.',
      'Wypis z księgi wieczystej mieszkania.',
    ],
    correctIndex: 1,
    explanation:
      'Przy wniosku o licencję na transport drogowy taksówką weryfikuje się m.in. prawo do dysponowania pojazdem, wpis TAXI w dowodzie rejestracyjnym oraz legalizację taksometru.',
    legalRef: 'Ustawa o transporcie drogowym',
    source: 'CKE EKA.01-01-23.06-SG (praktyczny)',
  },
  {
    id: 'cke-l4-q5',
    unitId: 'u7',
    lessonId: 'u7-l4',
    type: 'multiple_choice',
    prompt: 'Jaki jest główny cel prowadzenia metryki sprawy (art. 66a KPA) w aktach postępowania?',
    options: [
      'Zastępuje podpis kierownika na decyzji administracyjnej.',
      'Wskazuje wszystkie osoby uczestniczące w podejmowaniu czynności w sprawie wraz z datą i określeniem tych czynności.',
      'Zawiera cennik opłat pocztowych stosowanych przez urząd.',
      'Służy wyłącznie do naliczania premii kwartalnych pracownikom.',
    ],
    correctIndex: 1,
    explanation:
      'Metryka sprawy stanowi obowiązkową część akt (chyba że przepis wyłącza jej obowiązek) i zapewnia przejrzystość, kto i kiedy podjął daną czynność w toku postępowania.',
    legalRef: 'Art. 66a KPA',
    source: 'CKE EKA.01 · część praktyczna',
  },
  {
    id: 'cke-l4-q6',
    unitId: 'u7',
    lessonId: 'u7-l4',
    type: 'match_pairs',
    prompt: 'Dopasuj oficjalny arkusz praktyczny CKE do sprawy administracyjnej:',
    pairs: [
      { left: 'EKA.01-01-24.06-SG', right: 'Wpis przedszkola do ewidencji (Ustka)' },
      { left: 'EKA.01-01-23.06-SG', right: 'Licencja taxi (UM Siedlce)' },
      { left: 'EKA.01-01-22.06-SG', right: 'Rejestr agencji zatrudnienia (WUP Szczecin)' },
      { left: 'AU.68-01-22.06-SG', right: 'Sprostowanie aktu urodzenia (USC Inowrocław)' },
    ],
    explanation:
      'Wszystkie oficjalne arkusze praktyczne z lat 2022–2024 ćwiczą ten sam rdzeń: rejestrację w spisie spraw, badanie braków formalnych, wezwanie oraz wydanie decyzji lub zaświadczenia.',
    source: 'Arkusze praktyczne CKE 2022–2024',
  },
  {
    id: 'cke-l4-q7',
    unitId: 'u7',
    lessonId: 'u7-l4',
    type: 'true_false',
    prompt:
      'W spisie spraw w kolumnie „Data wszczęcia sprawy” wpisuje się datę wydania decyzji kończącej postępowanie.',
    correct: false,
    explanation:
      'Data wszczęcia to dzień wpłynięcia wniosku do urzędu (lub podjęcia pierwszej czynności z urzędu). Data zakończenia trafia do osobnej kolumny „Data ostatecznego załatwienia sprawy”.',
    legalRef: 'Instrukcja kancelaryjna',
    source: 'CKE EKA.01 · część praktyczna',
  },
  {
    id: 'cke-l4-q8',
    unitId: 'u7',
    lessonId: 'u7-l4',
    type: 'order_steps',
    prompt: 'Ułóż prawidłową kolejność czynności zdającego w typowym arkuszu praktycznym EKA.01:',
    steps: [
      'Sprawdzenie kompletności wniosku i załączników',
      'Zarejestrowanie sprawy w spisie spraw i nadanie znaku sprawy',
      'Sporządzenie wezwania do uzupełnienia braków formalnych (jeśli występują)',
      'Przygotowanie projektu decyzji lub zaświadczenia oraz uzupełnienie metryki sprawy',
    ],
    explanation:
      'Tak wygląda standardowy schemat oceniania CKE dla części praktycznej kwalifikacji EKA.01 (180 minut, próg zdawalności 75%).',
    source: 'CKE EKA.01 · schemat oceniania',
  },
];
