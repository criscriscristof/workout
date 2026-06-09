/* ══════════════════════════════════════════
   Street Workout Foundation — PWA App Logic
   Theme Toggle + Workout Tracker
   ══════════════════════════════════════════ */

// ── SERVICE WORKER ──
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

// ══════════════════════════════════════════
// THEME
// ══════════════════════════════════════════

function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('swf-theme', next);

  // Update meta theme-color for mobile
  const meta = document.getElementById('metaThemeColor');
  meta.setAttribute('content', next === 'dark' ? '#0d0f15' : '#f0f2f7');
}

function initTheme() {
  const saved = localStorage.getItem('swf-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
    const meta = document.getElementById('metaThemeColor');
    meta.setAttribute('content', saved === 'dark' ? '#0d0f15' : '#f0f2f7');
  }
}

// ══════════════════════════════════════════
// TRACKING TYPE: 'weight' | 'bodyweight' | 'isometric'
// ══════════════════════════════════════════

const EXERCISES_A_MAIN = [
  {
    num: '1', name: 'Przysiad ze sztangą', sets: '4', reps: '6–10', rest: '2–3 min',
    note: 'Fundament siły nóg',
    trackType: 'weight', defaultSets: 4,
    technique: {
      start: 'Sztanga na górnej części trapezów (high bar). Stopy na szerokość barków, palce lekko na zewnątrz (15–30°). Klatka uniesiona, łopatki ściągnięte. Głęboki wdech → bracing core.',
      movement: '<strong>W dół (2–3s):</strong> Inicjuj od bioder — wypchnij pośladki do tyłu. Kolana w kierunku palców stóp. Schodź do minimum równoległej.<br><strong>W górę:</strong> Wypchnij podłogę stopami. Biodra i barki wstają jednocześnie. Wydech w najtrudniejszej fazie.',
      end: 'Pełne wyprostowanie kolan i bioder. Klatka uniesiona.',
      pause: 'Na dole: bez pauzy (odruch rozciągania) lub 1s pauza (trudniejsza wersja)',
      cues: ['Kolana w linii palców stóp — nie zapadają do wewnątrz', 'Pięty na podłodze przez cały ruch', 'Core napięty — wdech na górze, napnij jak na cios', 'Sztanga porusza się w linii prostej (pionowo)'],
      mistakes: ['Butt wink (zaokrąglenie lędźwi na dole) — zmniejsz głębokość', 'Kolana do wewnątrz — aktywnie wypychaj na zewnątrz', 'Przechylanie do przodu — klatka do góry', 'Unoszenie pięt — podkładki lub buty do przysiadów']
    }
  },
  {
    num: '2', name: 'Podciąganie negatywne → progresja', sets: '4', reps: '4–6 neg. (5s)', rest: '2–3 min',
    note: 'Priorytet #1. Gdy 4×6 z 5s → próba pełnego',
    trackType: 'bodyweight', defaultSets: 4,
    technique: {
      start: '<strong>Na górze:</strong> Podskocz lub użyj podwyższenia. Broda nad drążkiem, chwyt pronowany nieco szerzej niż barki. Łopatki ściągnięte w dół i do tyłu.',
      movement: '<strong>Opuszczanie (5s!):</strong> Powoli opuszczaj się — kontroluj każdy centymetr. Prostuj ramiona stopniowo.',
      end: 'Ramiona w pełni wyprostowane (dead hang). Puść drążek, wróć na podwyższenie.',
      pause: 'Bez pauzy na dole — przejdź do kolejnego powtórzenia',
      cues: ['Tempo 5s jest KLUCZOWE — odliczaj w głowie', 'Nie kipuj', 'Łopatki aktywne przez cały ruch'],
      mistakes: ['Zbyt szybkie opuszczanie (brak kontroli)', 'Puszczanie nagle na dole', 'Kipowanie (bujanie ciałem)']
    }
  },
  {
    num: '3', name: 'Dipy na poręczach', sets: '3–4', reps: '4–8', rest: '2 min',
    note: 'Jeśli <4 → pompki klasyczne 4×8–12',
    trackType: 'weight', defaultSets: 4,
    technique: {
      start: 'Uchwyć poręcze, ramiona wyprostowane. Barki w dół (depresja). Core napięty, lekki pochył tułowia do przodu (10–15°).',
      movement: '<strong>W dół (2–3s):</strong> Łokcie do tyłu (nie na boki!). Schodź aż ramiona równolegle (~90° łokieć).<br><strong>W górę (1–2s):</strong> Wypchnij ciało, prostując łokcie.',
      end: 'Pełne wyprostowanie ramion, barki w dół.',
      pause: '1s na dole — eliminuje momentum',
      cues: ['Min. 90° w łokciach', 'Barki W DÓŁ przez cały ruch'],
      mistakes: ['Zbyt płytki zakres ruchu', 'Barki uniesione do uszu', 'Łokcie na boki'],
      regression: '<strong>Regresja:</strong> Pompki klasyczne — łokcie ~45° do tułowia, 1s pauza na dole.'
    }
  },
  {
    num: '4', name: 'Wiosłowanie sztangą w opadzie', sets: '3', reps: '8–10', rest: '90s',
    note: 'Siła ciągnięcia horyzontalnego',
    trackType: 'weight', defaultSets: 3,
    technique: {
      start: 'Stopy na szerokość bioder, kolana lekko zgięte. Pochyl tułów ~45°. Plecy proste. Sztanga w wyciągniętych ramionach.',
      movement: '<strong>W górę (1–2s):</strong> Ciągnij do dolnej klatki. Inicjuj od łopatek.<br><strong>W dół (2–3s):</strong> Powoli opuść do pełnego wyprostowania.',
      end: 'Ramiona wyprostowane, rozciągnięcie latissimus.',
      pause: '1–2s na górze — poczuj pracę pleców',
      cues: ['Plecy PROSTE przez cały ruch', 'Kąt tułowia STAŁY', 'Ciągnij do klatki, nie do barków'],
      mistakes: ['Zaokrąglanie pleców', 'Prostowanie tułowia', 'Ciągnięcie do barków', 'Brak pauzy na górze']
    }
  },
  {
    num: '5', name: 'Scapular pull-ups', sets: '3', reps: '8–12', rest: '60s',
    note: 'Pełna retrakcja + depresja łopatek',
    trackType: 'bodyweight', defaultSets: 3,
    technique: {
      start: 'Dead hang na drążku, chwyt pronowany. Ciało rozluźnione — passive hang.',
      movement: '<strong>BEZ zginania łokci:</strong> Ściągnij łopatki w dół i do siebie. Ciało uniesie się o kilka cm.',
      end: 'Łopatki w depresji i retrakcji. Ramiona NADAL proste.',
      pause: '2s na górze — poczuj dolne trapezy',
      cues: ['Łokcie MUSZĄ być proste', 'Ruch mały ale kontrolowany', '"Wciągaj łopatki do tylnych kieszeni"'],
      mistakes: ['Zginanie łokci', 'Wzruszanie barkami', 'Brak pauzy', 'Bujanie ciałem']
    }
  },
  {
    num: '6', name: 'Planche lean', sets: '3', reps: '15–30s', rest: '60s',
    note: 'Na paralletkach. Ramiona przed nadgarstkami',
    trackType: 'isometric', defaultSets: 3,
    technique: {
      start: 'Pozycja podporu na paralletkach. Ramiona PROSTE, zablokowane. Core napięty — hollow body. Stopy razem.',
      movement: 'Przenieś ciężar do przodu — barki przechodzą PRZED nadgarstki. Ramiona proste! Utrzymaj 15–30s.',
      end: 'Barki wyraźnie przed nadgarstkami. Ciało w hollow.',
      pause: 'Hold: 15–30s',
      cues: ['NIGDY nie zginaj łokci', 'Napięcie w bicepsach = normalne', 'Hollow body!', 'Zaczynaj małe pochylenie'],
      mistakes: ['Zgięte łokcie', 'Przeprostowane plecy', 'Zbyt duże pochylenie za szybko', 'Brak rozgrzewki nadgarstków']
    }
  }
];

const EXERCISES_A_CORE = [
  {
    num: 'C1', name: 'Hollow body hold', sets: '3', reps: '20–40s', rest: '45s',
    note: 'Fundamentalna pozycja gimnastyczna',
    trackType: 'isometric', defaultSets: 3,
    technique: {
      start: 'Połóż się na plecach. Dociśnij dolną część pleców do podłogi.',
      movement: 'Unieś nogi ~15–20 cm (proste). Ramiona nad głowę. Głowę i barki lekko od podłogi. Ciało = banana.',
      end: 'Dolne plecy DOCIŚNIĘTE. Nogi proste nisko. Ramiona proste nad głową.',
      pause: 'Hold: 20–40s. Oddychaj!',
      cues: ['Dolne plecy MUSZĄ być na podłodze', 'Napnij pośladki', 'Ciało drży = normalne'],
      mistakes: ['Dolne plecy odchodzą od podłogi', 'Nogi zbyt wysoko', 'Wstrzymywanie oddechu'],
      regression: '<strong>Regresje:</strong> 1) Ręce wzdłuż ciała  2) Tuck hollow  3) Jedna noga zgięta'
    }
  },
  {
    num: 'C2', name: 'Wznosy nóg w zwisie (leg raises)', sets: '3', reps: '8–12', rest: '60s',
    note: 'Kompresja + core dynamiczny',
    trackType: 'bodyweight', defaultSets: 3,
    technique: {
      start: 'Dead hang na drążku. Ciało stabilne. Lekka aktywacja łopatek.',
      movement: '<strong>W górę (2s):</strong> Podnieś proste nogi. INICJUJ OD MIEDNICY.<br><strong>W dół (2–3s):</strong> Powoli opuść.',
      end: 'Nogi na poziomie. Miednica podwinięta.',
      pause: '1–2s na górze',
      cues: ['Podwinięcie miednicy = KLUCZ', 'Nie bujaj się', 'Chwyt limituje = normalne'],
      mistakes: ['Bujanie (kip)', 'Brak podwinięcia miednicy', 'Rzucanie nóg w dół'],
      regression: '<strong>Regresja:</strong> Knee raises (kolana do klatki)'
    }
  },
  {
    num: 'C3', name: 'Handstand (chest-to-wall)', sets: '3', reps: '20–30s', rest: '60s',
    note: 'Skill work — nie do upadku',
    trackType: 'isometric', defaultSets: 3,
    technique: {
      start: 'Stań przodem do ściany, dłonie ~20 cm. Wejdź stopami po ścianie.',
      movement: 'Klatka prawie dotyka ściany. Ramiona proste, barki "wypchnięte". Hollow — miednica podwinięta.',
      end: 'Dłonie 10–15 cm od ściany. Ciało w jednej linii.',
      pause: 'Hold: 20–30s. NIGDY do awarii.',
      cues: ['Barki wypychaj od podłogi', 'Palce rozstawione', 'Oddychaj spokojnie', 'To skill, nie siła'],
      mistakes: ['Banana handstand', 'Barki wpadnięte', 'Trzymanie ze złą formą', 'Wstrzymywanie oddechu'],
      regression: '<strong>Regresja:</strong> Większa odległość od ściany lub pike handstand'
    }
  }
];

const EXERCISES_B_MAIN = [
  {
    num: '1', name: 'Martwy ciąg rumuński (RDL)', sets: '4', reps: '6–8', rest: '2–3 min',
    note: 'Siła tylnego łańcucha',
    trackType: 'weight', defaultSets: 4,
    technique: {
      start: 'Stopy na szerokość bioder. Sztanga w wyprostowanych ramionach. Lekkie ugięcie kolan (stałe). Klatka uniesiona.',
      movement: '<strong>W dół (3s):</strong> Biodra DO TYŁU. Sztanga wzdłuż ud.<br><strong>W górę (1–2s):</strong> Biodra DO PRZODU. Napnij pośladki na górze.',
      end: 'Pełne wyprostowanie bioder. Pośladki napięte.',
      pause: '1s na dole — poczuj stretch hamstringów',
      cues: ['Hip hinge, NIE squat!', 'Sztanga BLISKO ciała', 'Plecy proste', 'Pośladki agresywnie na górze'],
      mistakes: ['Zaokrąglanie pleców', 'Zginanie kolan', 'Sztanga oddalona od ciała', 'Brak napięcia pośladków']
    }
  },
  {
    num: '2', name: 'Podciąganie — progresja', sets: '4–5', reps: 'wg fazy', rest: '2–3 min',
    note: 'Priorytet #1 — więcej objętości niż w A',
    trackType: 'bodyweight', defaultSets: 5,
    technique: {
      start: 'Chwyt pronowany nieco szerzej niż barki. Aktywuj łopatki. Ciało w hollow.',
      movement: '<strong>W górę (1–2s):</strong> Inicjuj od łopatek. Łokcie W DÓŁ. Broda nad drążkiem.<br><strong>W dół (2–3s):</strong> Kontroluj, szczególnie ostatnie 20%.',
      end: 'Broda nad drążkiem. Łopatki ściągnięte. Klatka blisko drążka.',
      pause: '1s na górze',
      cues: ['Pełny zakres ruchu!', 'Hollow body', 'Łokcie w dół, nie do tyłu', 'Nie wyciągaj szyi'],
      mistakes: ['Half reps', 'Kipowanie', 'Wyciąganie szyi', 'Brak aktywacji łopatek']
    }
  },
  {
    num: '3', name: 'Australian pull-ups', sets: '4', reps: '8–12', rest: '90s',
    note: 'Stopy wyżej = trudniej',
    trackType: 'bodyweight', defaultSets: 4,
    technique: {
      start: 'Drążek na wysokości bioder. Ciało proste jak deska pod drążkiem. Pięty na podłodze.',
      movement: '<strong>W górę (1–2s):</strong> Klatką do drążka. Łopatki ściągnięte.<br><strong>W dół (2–3s):</strong> Powoli opuść.',
      end: 'Klatka dotyka drążka. Łopatki ściągnięte.',
      pause: '1–2s na górze',
      cues: ['Ciało proste', 'To ćwiczenie na plecy, nie biceps', 'Klatka do drążka, nie broda'],
      mistakes: ['Biodra w dół', 'Brak pauzy na górze', 'Ciągnięcie brodą']
    }
  },
  {
    num: '4', name: 'Bulgarian split squat z hantlami', sets: '3', reps: '8–10/n', rest: '90s',
    note: 'Stabilność, równowaga',
    trackType: 'weight', defaultSets: 3,
    technique: {
      start: 'Tyłem do ławki (~60–80 cm). Grzbiet stopy na ławce. Hantle w rękach. Tułów pionowy.',
      movement: '<strong>W dół (2–3s):</strong> Zginaj przednie kolano. Tylne kolano do podłogi.<br><strong>W górę (1–2s):</strong> Wypchnij przednią stopą — przez piętę.',
      end: 'Przednie udo min. równolegle. Tylne kolano ~2–5 cm nad podłogą.',
      pause: '1s na dole',
      cues: ['80–90% ciężaru na PRZEDNIEJ nodze', 'Kolano nie przed palcami', 'Tułów pionowy'],
      mistakes: ['Za dużo ciężaru na tylnej nodze', 'Kolano do wewnątrz', 'Pochylanie tułowia']
    }
  },
  {
    num: '5', name: 'Wyciskanie hantli na ławce skośnej', sets: '3', reps: '8–10', rest: '2 min',
    note: 'Górna część klatki',
    trackType: 'weight', defaultSets: 3,
    technique: {
      start: 'Ławka 30–45°. 5 punktów kontaktu. Hantle na wysokości barków, łokcie ~45°.',
      movement: '<strong>W górę (1–2s):</strong> Wypchnij do góry i lekko do siebie.<br><strong>W dół (2–3s):</strong> Opuść — łokcie ~45°.',
      end: 'Hantle nad górną klatką. Ramiona prawie proste.',
      pause: '1s na dole eliminuje momentum',
      cues: ['Łokcie ~45° — nie 90°', 'Łopatki ściągnięte i dociśnięte', 'Stopy stabilnie'],
      mistakes: ['Za duży kąt ławki', 'Łokcie na boki', 'Łopatki nie ściągnięte']
    }
  },
  {
    num: '6', name: 'Pompki / PPPU', sets: '3', reps: '10–15 / 5–10', rest: '90s',
    note: '🔓 Przy 5+ podciągań → PPPU',
    trackType: 'bodyweight', defaultSets: 3,
    technique: {
      start: '<strong>Pompki:</strong> Dłonie szerzej niż barki. Hollow body.<br><strong>PPPU:</strong> Ręce przy biodrach. Pochylenie do przodu — barki PRZED nadgarstkami.',
      movement: '<strong>W dół (2–3s):</strong> Klatka 2–3 cm od podłogi. W PPPU: utrzymuj pochylenie!<br><strong>W górę (1–2s):</strong> Pełny wyprost.',
      end: 'Ramiona proste. W PPPU: barki nadal przed nadgarstkami.',
      pause: '1s na dole',
      cues: ['PPPU: pochylenie = klucz', 'Hollow body', 'Rozgrzewka nadgarstków OBOWIĄZKOWA dla PPPU'],
      mistakes: ['Brak pochylenia w PPPU', 'Łokcie na boki', 'Przeprostowane plecy']
    }
  }
];

const EXERCISES_B_CORE = [
  {
    num: 'C1', name: 'Dragon flag negatives (tuck)', sets: '3', reps: '5–8', rest: '60s',
    note: 'Tempo 3–5s w dół',
    trackType: 'bodyweight', defaultSets: 3,
    technique: {
      start: 'Na ławce, chwyć krawędź za głową. Unieś ciało do pionu (tuck). Ciężar na BARKACH — nie szyi!',
      movement: '<strong>Opuszczanie (3–5s):</strong> Powoli jak sztywna deska (tuck). Dolne plecy NIE dotykają ławki.',
      end: 'Ciało na ławce. Wróć do pozycji startowej.',
      pause: 'Bez pauzy — kolejne powtórzenie',
      cues: ['Dolne plecy NIE dotykają ławki = KLUCZ', 'Nie ciągnij szyją', 'Tylko negatywy na start'],
      mistakes: ['Ciężar na szyi (kontuzja!)', 'Zapadanie w biodrach', 'Za szybko', 'Plecy opadają za wcześnie'],
      regression: '<strong>Progresja:</strong> Tuck neg. → tuck full → single leg → straddle → full'
    }
  },
  {
    num: 'C2', name: 'L-sit hold (na paralletkach)', sets: '3', reps: 'MAX (cel: 10s+)', rest: '60s',
    note: 'Za trudne → tuck L-sit',
    trackType: 'isometric', defaultSets: 3,
    technique: {
      start: 'Między paralletkami, nogi proste. Chwyć, wypchnij ciało. Ramiona proste. Barki W DÓŁ.',
      movement: 'Utrzymaj "L" — nogi proste, równolegle do podłogi.',
      end: 'Ramiona proste, barki w dół, nogi na poziomie.',
      pause: 'Hold: MAX. Cel → 10s, 15s, 20s, 30s.',
      cues: ['Depresja barków = KLUCZ', 'Nogi proste', 'Oddychaj!'],
      mistakes: ['Barki przy uszach', 'Zgięte kolana', 'Pochylanie do tyłu', 'Wstrzymywanie oddechu'],
      regression: '<strong>Regresje:</strong> 1) Tuck L-sit  2) Jedno kolano proste  3) Pełny L-sit'
    }
  },
  {
    num: 'C3', name: 'Handstand (chest-to-wall)', sets: '3', reps: '20–30s', rest: '60s',
    note: 'Skill work',
    trackType: 'isometric', defaultSets: 3,
    technique: {
      start: 'Jak w Treningu A — wejdź stopami po ścianie.',
      movement: 'Klatka prawie dotyka ściany. Ramiona proste, barki wypchnięte. Hollow.',
      end: 'Dłonie 10–15 cm od ściany. Ciało w linii.',
      pause: 'Hold: 20–30s. NIGDY do awarii.',
      cues: ['Barki wypychaj od podłogi', 'Oddychaj', 'Wzrok między dłońmi'],
      mistakes: ['Banana handstand', 'Barki wpadnięte', 'Trzymanie ze złą formą']
    }
  }
];

// ── MILESTONES DATA ──
const MILESTONES = {
  pullups: [
    { id: 'pu-neg', text: 'Negatyw 4×6 z tempem 5s' },
    { id: 'pu-first', text: 'Pierwsze czyste podciągnięcie' },
    { id: 'pu-5', text: '5 czystych podciągań', unlock: '🔓 PPPU, tuck FL' },
    { id: 'pu-10', text: '10 czystych podciągań', unlock: '🔓 MU negatives' },
    { id: 'pu-w10', text: 'Podciąganie z +10 kg' },
    { id: 'pu-w20', text: 'Podciąganie z +20 kg' }
  ],
  fl: [
    { id: 'fl-tuck', text: 'Tuck front lever hold 15s' },
    { id: 'fl-adv', text: 'Advanced tuck front lever 10s' },
    { id: 'fl-str', text: 'Straddle front lever 5s' },
    { id: 'fl-full', text: 'Full front lever 3s' }
  ],
  planche: [
    { id: 'pl-lean', text: 'Planche lean 30s (znaczne pochylenie)' },
    { id: 'pl-tuck', text: 'Tuck planche 10s' },
    { id: 'pl-adv', text: 'Advanced tuck planche 5s' },
    { id: 'pl-str', text: 'Straddle planche 3s' }
  ],
  mu: [
    { id: 'mu-high', text: 'High pull-up (klatka do drążka)' },
    { id: 'mu-kip', text: 'Muscle-up z kip (1 powt.)' },
    { id: 'mu-strict', text: 'Strict muscle-up (1 powt.)' },
    { id: 'mu-3', text: '3 × strict muscle-up' }
  ],
  other: [
    { id: 'ot-dips', text: 'Dipy 3×10 BW → obciążone' },
    { id: 'ot-lsit', text: 'L-sit hold 15s' },
    { id: 'ot-hs', text: 'Stójka wolnostojąca 10s' },
    { id: 'ot-hang', text: 'Dead hang 60s jednym ciągiem' },
    { id: 'ot-df', text: 'Dragon flag (full) × 5' },
    { id: 'ot-hf', text: 'Human flag hold 5s' }
  ]
};

// ══════════════════════════════════════════
// WORKOUT MODE STATE
// ══════════════════════════════════════════

const workoutMode = { a: false, b: false };

// ══════════════════════════════════════════
// RENDERING
// ══════════════════════════════════════════

function renderTrackerInputs(ex, training) {
  const id = `${training}-${ex.num}`;
  const numSets = ex.defaultSets || 3;
  let setsHtml = '';

  for (let i = 1; i <= numSets; i++) {
    if (ex.trackType === 'weight') {
      setsHtml += `
        <div class="tracker-set">
          <span class="tracker-set-label">S${i}</span>
          <div class="tracker-input-group">
            <input class="tracker-input" type="number" inputmode="decimal" placeholder="kg" id="${id}-s${i}-wt" min="0" step="0.5">
          </div>
          <div class="tracker-input-group">
            <input class="tracker-input" type="number" inputmode="numeric" placeholder="powt." id="${id}-s${i}-reps" min="0">
          </div>
          <button class="tracker-check" onclick="toggleSetDone(this)" aria-label="Oznacz serię">✓</button>
        </div>`;
    } else if (ex.trackType === 'bodyweight') {
      setsHtml += `
        <div class="tracker-set">
          <span class="tracker-set-label">S${i}</span>
          <div class="tracker-input-group">
            <input class="tracker-input" type="number" inputmode="numeric" placeholder="powt." id="${id}-s${i}-reps" min="0">
          </div>
          <button class="tracker-check" onclick="toggleSetDone(this)" aria-label="Oznacz serię">✓</button>
        </div>`;
    } else { // isometric
      setsHtml += `
        <div class="tracker-set">
          <span class="tracker-set-label">S${i}</span>
          <div class="tracker-input-group">
            <input class="tracker-input" type="number" inputmode="numeric" placeholder="sekundy" id="${id}-s${i}-time" min="0">
          </div>
          <button class="tracker-check" onclick="toggleSetDone(this)" aria-label="Oznacz serię">✓</button>
        </div>`;
    }
  }

  return `
    <div class="tracker-row" id="tracker-${id}">
      <div class="tracker-sets">${setsHtml}</div>
      <button class="tracker-add-set" onclick="addTrackerSet('${id}', '${ex.trackType}')">+ Dodaj serię</button>
    </div>`;
}

function renderExerciseCard(ex, training) {
  const tracker = renderTrackerInputs(ex, training);
  const escapedName = ex.name.replace(/'/g, "\\'");

  return `
    <div class="exercise-card" id="card-${training}-${ex.num}">
      <div class="exercise-main" onclick="handleExerciseTap('${ex.num}', '${escapedName}', '${training}')">
        <span class="exercise-num">${ex.num}</span>
        <div class="exercise-info">
          <div class="exercise-name">${ex.name}</div>
          ${ex.note ? `<div class="exercise-note">${ex.note.includes('🔓') ? ex.note.replace('🔓', '<span class="unlock-tag">🔓</span>') : ex.note}</div>` : ''}
        </div>
        <button class="exercise-info-btn" onclick="event.stopPropagation();openExerciseModal('${ex.num}', '${escapedName}')" aria-label="Technika">ℹ</button>
        <div class="exercise-params">
          <span class="param param-sets">${ex.sets}×</span>
          <span class="param param-reps">${ex.reps}</span>
          <span class="param-rest">${ex.rest}</span>
        </div>
      </div>
      ${tracker}
    </div>
  `;
}

function renderExercises() {
  document.getElementById('exercisesA').innerHTML = EXERCISES_A_MAIN.map(e => renderExerciseCard(e, 'a')).join('');
  document.getElementById('coreA').innerHTML = EXERCISES_A_CORE.map(e => renderExerciseCard(e, 'a')).join('');
  document.getElementById('exercisesB').innerHTML = EXERCISES_B_MAIN.map(e => renderExerciseCard(e, 'b')).join('');
  document.getElementById('coreB').innerHTML = EXERCISES_B_CORE.map(e => renderExerciseCard(e, 'b')).join('');
}

function renderMilestones() {
  const saved = JSON.parse(localStorage.getItem('swf-milestones') || '{}');

  for (const [group, items] of Object.entries(MILESTONES)) {
    const container = document.getElementById(`milestones-${group}`);
    container.innerHTML = items.map(m => {
      const done = saved[m.id] || false;
      return `
        <div class="milestone-item ${done ? 'completed' : ''}" onclick="toggleMilestone('${m.id}', this)">
          <span class="milestone-check">${done ? '✓' : ''}</span>
          <span class="milestone-text">${m.text}</span>
          ${m.unlock ? `<span class="milestone-unlock">${m.unlock}</span>` : ''}
        </div>
      `;
    }).join('');
  }
}

// ══════════════════════════════════════════
// EXERCISE TAP HANDLER
// ══════════════════════════════════════════

function handleExerciseTap(num, name, training) {
  if (workoutMode[training]) {
    // In workout mode — toggle tracker visibility
    const tracker = document.getElementById(`tracker-${training}-${num}`);
    tracker.classList.toggle('visible');
  } else {
    // Normal mode — open technique modal
    openExerciseModal(num, name);
  }
}

// ══════════════════════════════════════════
// WORKOUT MODE
// ══════════════════════════════════════════

function toggleWorkoutMode(training) {
  workoutMode[training] = !workoutMode[training];
  const btn = document.getElementById(`startBtn${training.toUpperCase()}`);
  const saveArea = document.getElementById(`saveArea${training.toUpperCase()}`);
  const tabSection = document.getElementById(`tab-${training}`);
  const trackers = document.querySelectorAll(`[id^="tracker-${training}-"]`);

  // Remove old suggestion banner
  const oldBanner = tabSection.querySelector('.suggestion-banner');
  if (oldBanner) oldBanner.remove();

  if (workoutMode[training]) {
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      <span>Trening w toku...</span>`;
    btn.classList.add('active-workout');
    saveArea.style.display = 'flex';
    tabSection.classList.add('workout-active');

    // Show all trackers
    trackers.forEach(t => t.classList.add('visible'));

    // Apply smart suggestions from last workout
    applySuggestions(training);
  } else {
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>
      <span>Rozpocznij trening</span>`;
    btn.classList.remove('active-workout');
    saveArea.style.display = 'none';
    tabSection.classList.remove('workout-active');

    // Hide trackers
    trackers.forEach(t => t.classList.remove('visible'));

    // Clear inputs and suggestion classes
    trackers.forEach(t => {
      t.querySelectorAll('.tracker-input').forEach(i => {
        i.value = '';
        i.classList.remove('has-suggestion');
        // Reset placeholder to default
        if (i.dataset.defaultPlaceholder) {
          i.placeholder = i.dataset.defaultPlaceholder;
        }
      });
      t.querySelectorAll('.tracker-check').forEach(c => c.classList.remove('done'));
    });
  }
}

function toggleSetDone(btn) {
  btn.classList.toggle('done');
  if (navigator.vibrate) navigator.vibrate(20);
}

function addTrackerSet(id, trackType) {
  const container = document.querySelector(`#tracker-${id} .tracker-sets`);
  const setNum = container.children.length + 1;

  let html = '';
  if (trackType === 'weight') {
    html = `
      <div class="tracker-set">
        <span class="tracker-set-label">S${setNum}</span>
        <div class="tracker-input-group">
          <input class="tracker-input" type="number" inputmode="decimal" placeholder="kg" id="${id}-s${setNum}-wt" min="0" step="0.5">
        </div>
        <div class="tracker-input-group">
          <input class="tracker-input" type="number" inputmode="numeric" placeholder="powt." id="${id}-s${setNum}-reps" min="0">
        </div>
        <button class="tracker-check" onclick="toggleSetDone(this)">✓</button>
      </div>`;
  } else if (trackType === 'bodyweight') {
    html = `
      <div class="tracker-set">
        <span class="tracker-set-label">S${setNum}</span>
        <div class="tracker-input-group">
          <input class="tracker-input" type="number" inputmode="numeric" placeholder="powt." id="${id}-s${setNum}-reps" min="0">
        </div>
        <button class="tracker-check" onclick="toggleSetDone(this)">✓</button>
      </div>`;
  } else {
    html = `
      <div class="tracker-set">
        <span class="tracker-set-label">S${setNum}</span>
        <div class="tracker-input-group">
          <input class="tracker-input" type="number" inputmode="numeric" placeholder="sekundy" id="${id}-s${setNum}-time" min="0">
        </div>
        <button class="tracker-check" onclick="toggleSetDone(this)">✓</button>
      </div>`;
  }

  container.insertAdjacentHTML('beforeend', html);
  if (navigator.vibrate) navigator.vibrate(20);
}

// ══════════════════════════════════════════
// SAVE WORKOUT
// ══════════════════════════════════════════

function saveWorkout(training) {
  const exercises = training === 'a'
    ? [...EXERCISES_A_MAIN, ...EXERCISES_A_CORE]
    : [...EXERCISES_B_MAIN, ...EXERCISES_B_CORE];

  const entry = {
    id: Date.now(),
    date: new Date().toISOString(),
    training: training.toUpperCase(),
    exercises: []
  };

  for (const ex of exercises) {
    const id = `${training}-${ex.num}`;
    const setsContainer = document.querySelector(`#tracker-${id} .tracker-sets`);
    if (!setsContainer) continue;

    const sets = [];
    const setRows = setsContainer.querySelectorAll('.tracker-set');

    for (const row of setRows) {
      const inputs = row.querySelectorAll('.tracker-input');
      const isDone = row.querySelector('.tracker-check')?.classList.contains('done');
      const setData = { done: isDone };

      for (const input of inputs) {
        const val = input.value.trim();
        if (!val) continue;

        if (input.placeholder === 'kg') setData.weight = parseFloat(val);
        else if (input.placeholder === 'powt.') setData.reps = parseInt(val);
        else if (input.placeholder === 'sekundy') setData.time = parseInt(val);
      }

      // Only include sets with some data
      if (setData.weight !== undefined || setData.reps !== undefined || setData.time !== undefined) {
        sets.push(setData);
      }
    }

    if (sets.length > 0) {
      entry.exercises.push({
        name: ex.name,
        trackType: ex.trackType,
        sets
      });
    }
  }

  if (entry.exercises.length === 0) {
    alert('Brak danych do zapisania — wypełnij przynajmniej jedno ćwiczenie.');
    return;
  }

  // Save
  const history = JSON.parse(localStorage.getItem('swf-history') || '[]');
  history.unshift(entry);
  // Keep max 50 entries
  if (history.length > 50) history.length = 50;
  localStorage.setItem('swf-history', JSON.stringify(history));

  // Reset workout mode
  toggleWorkoutMode(training);

  // Navigate to history
  switchTab('progress');
  setTimeout(() => {
    switchProgressTab('history', document.querySelectorAll('.progress-tab')[1]);
    renderHistory();
  }, 100);

  if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
}

// ══════════════════════════════════════════
// WORKOUT HISTORY
// ══════════════════════════════════════════

function renderHistory() {
  const history = JSON.parse(localStorage.getItem('swf-history') || '[]');
  const container = document.getElementById('workoutHistory');

  if (history.length === 0) {
    container.innerHTML = `
      <div class="history-empty">
        <div class="history-empty-icon">📋</div>
        <p>Brak zapisanych treningów</p>
        <p style="font-size:12px;margin-top:8px">Rozpocznij trening w zakładce A lub B,<br>wypełnij dane i zapisz.</p>
      </div>`;
    return;
  }

  container.innerHTML = history.map((entry, idx) => {
    const date = new Date(entry.date);
    const dateStr = date.toLocaleDateString('pl-PL', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    const timeStr = date.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });

    const badgeClass = entry.training === 'A' ? 'badge-a' : 'badge-b';

    const exercisesHtml = entry.exercises.map(ex => {
      const setsHtml = ex.sets.map((s, si) => {
        let label = '';
        if (s.weight !== undefined && s.reps !== undefined) label = `${s.weight}kg × ${s.reps}`;
        else if (s.reps !== undefined) label = `${s.reps} powt.`;
        else if (s.time !== undefined) label = `${s.time}s`;
        return `<span class="history-set-pill">${label}</span>`;
      }).join('');

      return `
        <div class="history-exercise">
          <div class="history-ex-name">${ex.name}</div>
          <div class="history-ex-sets">${setsHtml}</div>
        </div>`;
    }).join('');

    return `
      <div class="history-entry">
        <div class="history-entry-header" onclick="toggleHistoryDetails(this)">
          <span class="history-badge ${badgeClass}">${entry.training}</span>
          <div>
            <div class="history-date">${dateStr}</div>
            <div class="history-time">${timeStr} • ${entry.exercises.length} ćwiczeń</div>
          </div>
          <button class="history-delete" onclick="event.stopPropagation();deleteWorkout(${entry.id})">Usuń</button>
        </div>
        <div class="history-details">${exercisesHtml}</div>
      </div>`;
  }).join('');
}

function toggleHistoryDetails(header) {
  header.nextElementSibling.classList.toggle('open');
}

function deleteWorkout(id) {
  if (!confirm('Usunąć ten trening?')) return;
  let history = JSON.parse(localStorage.getItem('swf-history') || '[]');
  history = history.filter(e => e.id !== id);
  localStorage.setItem('swf-history', JSON.stringify(history));
  renderHistory();
}

// ══════════════════════════════════════════
// PROGRESS SUB-TABS
// ══════════════════════════════════════════

function switchProgressTab(panel, btn) {
  document.querySelectorAll('.progress-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.progress-tab').forEach(b => b.classList.remove('active'));

  document.getElementById(`panel-${panel}`).classList.add('active');
  btn.classList.add('active');

  if (panel === 'history') renderHistory();
}

// ══════════════════════════════════════════
// TAB NAVIGATION
// ══════════════════════════════════════════

function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  document.getElementById(`tab-${tabId}`).classList.add('active');
  const btn = document.querySelector(`.nav-btn[data-tab="${tabId}"]`);
  if (btn) btn.classList.add('active');

  document.getElementById('appMain').scrollTop = 0;
}

// ══════════════════════════════════════════
// SECTION TOGGLE
// ══════════════════════════════════════════

function toggleSection(header) {
  header.classList.toggle('open');
  header.nextElementSibling.classList.toggle('open');
}

// ══════════════════════════════════════════
// EXERCISE MODAL
// ══════════════════════════════════════════

function findExercise(num, name) {
  const all = [...EXERCISES_A_MAIN, ...EXERCISES_A_CORE, ...EXERCISES_B_MAIN, ...EXERCISES_B_CORE];
  return all.find(e => e.num === num && e.name === name);
}

function openExerciseModal(num, name) {
  const ex = findExercise(num, name);
  if (!ex || !ex.technique) return;

  const t = ex.technique;
  let html = '';

  if (t.start) html += `<div class="detail-section"><div class="detail-label">📍 Pozycja początkowa</div>${t.start}</div>`;
  if (t.movement) html += `<div class="detail-section"><div class="detail-label">🔄 Ruch</div>${t.movement}</div>`;
  if (t.end) html += `<div class="detail-section"><div class="detail-label">🎯 Pozycja końcowa</div>${t.end}</div>`;
  if (t.pause) html += `<div class="detail-section"><div class="detail-label">⏸️ Pauzy</div>${t.pause}</div>`;
  if (t.cues && t.cues.length) html += `<h3>✅ Na co zwrócić uwagę</h3><ul>${t.cues.map(c => `<li class="tip">${c}</li>`).join('')}</ul>`;
  if (t.mistakes && t.mistakes.length) html += `<h3>❌ Częste błędy</h3><ul>${t.mistakes.map(m => `<li class="mistake">${m}</li>`).join('')}</ul>`;
  if (t.regression) html += `<div class="detail-section" style="margin-top:12px">${t.regression}</div>`;

  document.getElementById('modalTitle').textContent = ex.name;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModalDirect();
}

function closeModalDirect() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ══════════════════════════════════════════
// REST TIMER
// ══════════════════════════════════════════

let timerInterval = null;
let timerRemaining = 0;

function openTimer() {
  document.getElementById('timerOverlay').classList.add('open');
  document.getElementById('timerDisplay').textContent = '01:30';
  document.getElementById('timerDisplay').className = 'timer-display';
  document.getElementById('timerLabel').textContent = 'Wybierz czas przerwy';
}

function closeTimer() {
  document.getElementById('timerOverlay').classList.remove('open');
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
}

function startTimer(seconds) {
  if (timerInterval) clearInterval(timerInterval);

  timerRemaining = seconds;
  updateTimerDisplay();

  const display = document.getElementById('timerDisplay');
  display.className = 'timer-display running';
  document.getElementById('timerLabel').textContent = 'Przerwa — odpoczywaj';

  document.querySelectorAll('.timer-btn').forEach(b => {
    b.classList.remove('active');
    const val = parseInt(b.getAttribute('onclick').match(/\d+/)[0]);
    if (val === seconds) b.classList.add('active');
  });

  timerInterval = setInterval(() => {
    timerRemaining--;
    updateTimerDisplay();

    if (timerRemaining <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      display.className = 'timer-display done';
      document.getElementById('timerLabel').textContent = '✅ Czas minął — następna seria!';
      if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const min = Math.floor(timerRemaining / 60);
  const sec = timerRemaining % 60;
  document.getElementById('timerDisplay').textContent =
    `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

// ══════════════════════════════════════════
// MILESTONES
// ══════════════════════════════════════════

function toggleMilestone(id, el) {
  const saved = JSON.parse(localStorage.getItem('swf-milestones') || '{}');
  saved[id] = !saved[id];
  localStorage.setItem('swf-milestones', JSON.stringify(saved));

  el.classList.toggle('completed');
  const check = el.querySelector('.milestone-check');
  check.textContent = saved[id] ? '✓' : '';

  if (navigator.vibrate) navigator.vibrate(30);
}

// ══════════════════════════════════════════
// SMART SUGGESTIONS ENGINE
// ══════════════════════════════════════════

/**
 * Parse rep range from exercise definition, e.g. "6–10" → { low: 6, high: 10 }
 */
function parseRepRange(repsStr) {
  const match = repsStr.match(/(\d+)\s*[–\-]\s*(\d+)/);
  if (match) return { low: parseInt(match[1]), high: parseInt(match[2]) };
  const single = repsStr.match(/(\d+)/);
  if (single) return { low: parseInt(single[1]), high: parseInt(single[1]) };
  return null;
}

/**
 * Parse time range, e.g. "15–30s" → { low: 15, high: 30 }
 */
function parseTimeRange(repsStr) {
  const match = repsStr.match(/(\d+)\s*[–\-]\s*(\d+)/);
  if (match) return { low: parseInt(match[1]), high: parseInt(match[2]) };
  const single = repsStr.match(/(\d+)/);
  if (single) return { low: parseInt(single[1]), high: parseInt(single[1]) };
  return null;
}

/**
 * Get the last workout entry for a given training type ('A' or 'B')
 */
function getLastWorkout(trainingType) {
  const history = JSON.parse(localStorage.getItem('swf-history') || '[]');
  return history.find(e => e.training === trainingType.toUpperCase()) || null;
}

/**
 * Calculate suggestions for each exercise based on last workout data.
 * Returns a map: { exerciseName: { sets: [{weight, reps, time}], progressed: bool, reason: string } }
 */
function calculateSuggestions(training) {
  const lastWorkout = getLastWorkout(training);
  if (!lastWorkout) return null;

  const exercises = training === 'a'
    ? [...EXERCISES_A_MAIN, ...EXERCISES_A_CORE]
    : [...EXERCISES_B_MAIN, ...EXERCISES_B_CORE];

  const suggestions = {};

  for (const ex of exercises) {
    const lastEx = lastWorkout.exercises.find(e => e.name === ex.name);
    if (!lastEx || lastEx.sets.length === 0) continue;

    const suggestion = { sets: [], progressed: false, reason: '' };
    const repRange = parseRepRange(ex.reps);
    const timeRange = parseTimeRange(ex.reps);

    if (ex.trackType === 'weight') {
      // Check if all sets hit the upper rep range → progress weight
      const allHitUpper = repRange && lastEx.sets.every(s =>
        s.reps !== undefined && s.reps >= repRange.high
      );
      const lastWeight = lastEx.sets[0]?.weight || 0;

      if (allHitUpper && lastWeight > 0) {
        // PROGRESS: increase weight by 2.5kg, drop to lower rep range
        const newWeight = lastWeight + 2.5;
        suggestion.progressed = true;
        suggestion.reason = `${lastWeight}kg × ${repRange.high} ✓ → +2.5kg`;
        for (const s of lastEx.sets) {
          suggestion.sets.push({ weight: newWeight, reps: repRange ? repRange.low : (s.reps || 6) });
        }
      } else {
        // REPEAT: same weight, try +1 rep if below upper range
        for (const s of lastEx.sets) {
          const sugReps = (repRange && s.reps !== undefined && s.reps < repRange.high)
            ? s.reps + 1 : (s.reps || '');
          suggestion.sets.push({ weight: s.weight || '', reps: sugReps });
        }
        if (repRange && lastEx.sets.some(s => s.reps !== undefined && s.reps < repRange.high)) {
          suggestion.reason = 'Powtórz ciężar, +1 powt./serię';
        } else {
          suggestion.reason = 'Powtórz ostatni trening';
        }
      }

    } else if (ex.trackType === 'bodyweight') {
      // Check if all sets hit upper rep range → suggest +1
      const allHitUpper = repRange && lastEx.sets.every(s =>
        s.reps !== undefined && s.reps >= repRange.high
      );

      if (allHitUpper) {
        suggestion.progressed = true;
        suggestion.reason = `Osiągnięto ${repRange.high} powt. → +1 powt./serię`;
        for (const s of lastEx.sets) {
          suggestion.sets.push({ reps: (s.reps || repRange.high) + 1 });
        }
      } else {
        for (const s of lastEx.sets) {
          const sugReps = (repRange && s.reps !== undefined && s.reps < repRange.high)
            ? s.reps + 1 : (s.reps || '');
          suggestion.sets.push({ reps: sugReps });
        }
        suggestion.reason = lastEx.sets.some(s => s.reps !== undefined) ? '+1 powt./serię' : 'Powtórz';
      }

    } else { // isometric
      const allHitUpper = timeRange && lastEx.sets.every(s =>
        s.time !== undefined && s.time >= timeRange.high
      );

      if (allHitUpper) {
        suggestion.progressed = true;
        suggestion.reason = `Osiągnięto ${timeRange.high}s → +5s`;
        for (const s of lastEx.sets) {
          suggestion.sets.push({ time: (s.time || timeRange.high) + 5 });
        }
      } else {
        for (const s of lastEx.sets) {
          const sugTime = (timeRange && s.time !== undefined && s.time < timeRange.high)
            ? s.time + 5 : (s.time || '');
          suggestion.sets.push({ time: sugTime });
        }
        suggestion.reason = lastEx.sets.some(s => s.time !== undefined) ? '+5s' : 'Powtórz';
      }
    }

    suggestions[ex.name] = suggestion;
  }

  return Object.keys(suggestions).length > 0 ? suggestions : null;
}

/**
 * Apply suggestions to tracker inputs, showing a banner and pre-filling values.
 */
function applySuggestions(training) {
  const suggestions = calculateSuggestions(training);
  if (!suggestions) return;

  const exercises = training === 'a'
    ? [...EXERCISES_A_MAIN, ...EXERCISES_A_CORE]
    : [...EXERCISES_B_MAIN, ...EXERCISES_B_CORE];

  let hasProgression = false;
  let progressionDetails = [];

  for (const ex of exercises) {
    const sug = suggestions[ex.name];
    if (!sug || sug.sets.length === 0) continue;

    const id = `${training}-${ex.num}`;
    const container = document.querySelector(`#tracker-${id} .tracker-sets`);
    if (!container) continue;

    const setRows = container.querySelectorAll('.tracker-set');

    for (let i = 0; i < setRows.length; i++) {
      // Use matching suggestion set, or repeat the last one for remaining rows
      const s = i < sug.sets.length ? sug.sets[i] : sug.sets[sug.sets.length - 1];
      const row = setRows[i];
      const inputs = row.querySelectorAll('.tracker-input');

      for (const input of inputs) {
        // Store original placeholder
        if (!input.dataset.defaultPlaceholder) {
          input.dataset.defaultPlaceholder = input.placeholder;
        }

        if (input.placeholder === 'kg' || input.dataset.defaultPlaceholder === 'kg') {
          if (s.weight !== undefined && s.weight !== '') {
            input.placeholder = `${s.weight} kg`;
            input.classList.add('has-suggestion');
          }
        } else if (input.placeholder === 'powt.' || input.dataset.defaultPlaceholder === 'powt.') {
          if (s.reps !== undefined && s.reps !== '') {
            input.placeholder = `${s.reps}`;
            input.classList.add('has-suggestion');
          }
        } else if (input.placeholder === 'sekundy' || input.dataset.defaultPlaceholder === 'sekundy') {
          if (s.time !== undefined && s.time !== '') {
            input.placeholder = `${s.time}s`;
            input.classList.add('has-suggestion');
          }
        }
      }
    }

    if (sug.progressed) {
      hasProgression = true;
      progressionDetails.push(`<strong>${ex.name}</strong>: ${sug.reason}`);
    }
  }

  // Show suggestion banner
  const tabSection = document.getElementById(`tab-${training}`);
  const controlsEl = document.getElementById(`workoutControls${training.toUpperCase()}`);

  const lastWorkout = getLastWorkout(training);
  const lastDate = lastWorkout ? new Date(lastWorkout.date).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' }) : '';

  let bannerHtml = '';
  if (hasProgression) {
    bannerHtml = `
      <div class="suggestion-banner">
        <span class="suggestion-banner-icon">📈</span>
        <div>
          <strong>Sugestia progresji</strong> (ost. trening: ${lastDate})<br>
          ${progressionDetails.join('<br>')}<br>
          <span style="font-size:10px;opacity:0.7">Fioletowe pola = sugestie. Wpisz wartość aby nadpisać.</span>
        </div>
      </div>`;
  } else {
    bannerHtml = `
      <div class="suggestion-banner">
        <span class="suggestion-banner-icon">💡</span>
        <div>
          <strong>Dane z ostatniego treningu</strong> (${lastDate})<br>
          <span style="font-size:10px;opacity:0.7">Fioletowe pola = wartości z ost. sesji. Wpisz nowe aby nadpisać.</span>
        </div>
      </div>`;
  }

  controlsEl.insertAdjacentHTML('afterend', bannerHtml);
}

// ══════════════════════════════════════════
// INIT
// ══════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderExercises();
  renderMilestones();
  renderHistory();
});
