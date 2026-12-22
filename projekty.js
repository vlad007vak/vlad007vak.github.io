// Dane portfolio — edytowane przez agenta w cotygodniowym przeglądzie
window.PORTFOLIO = {
  updated: "2026-12-22",
  projects: [
    {
      id: "grafikon",
      featured: true,
      tests: 353,
      testsLabel: "Grafikon",
      year: "2026–2027",
      status: { pl: "W toku, praca inżynierska", en: "In progress, engineering thesis" },
      title: { pl: "Grafikon: grafik pracy dla małych firm", en: "Grafikon: staff scheduling for small businesses" },
      desc: {
        pl: "System do planowania grafiku i ewidencji czasu pracy. Kierownik układa grafik w aplikacji zamiast w Excelu, a pracownicy od razu widzą swoje zmiany. Pomysł wziął się z pracy w sklepie, gdzie grafik krążył jako zdjęcie ekranu na czacie.",
        en: "A system for planning shift schedules and tracking working time. The manager builds the schedule in the app instead of Excel, and employees see their shifts right away. The idea came from working in a shop where the schedule was shared as a phone photo in a group chat."
      },
      points: {
        pl: [
          "REST API w ASP.NET Core, klient desktop w .NET MAUI, baza SQL Server przez EF Core (Code-First)",
          "Automatyczny generator grafiku w warstwie domeny; generowanie w programie trwa ok. 1,5–1,7 s (pomiar z bazą danych)",
          "Ponad 350 testów automatycznych (xUnit); każda część: specyfikacja, potem testy, potem kod"
        ],
        en: [
          "ASP.NET Core REST API, .NET MAUI desktop client, SQL Server via EF Core (Code-First)",
          "Automatic schedule generator in the domain layer; generating a schedule in the app takes about 1.5–1.7 s (measured with the database)",
          "Over 350 automated tests (xUnit); every part goes spec first, then tests, then code"
        ]
      },
      note: { pl: "Kod opublikuję po obronie pracy.", en: "Source code will be published after the thesis defence." },
      stack: [".NET 10", "ASP.NET Core", "EF Core", "SQL Server", ".NET MAUI", "SignalR", "QuestPDF", "xUnit"],
      links: []
    },
    {
      id: "ss552",
      tests: 820,
      testsLabel: "SS-552",
      year: "2026",
      status: { pl: "Działa, rozwijany", en: "Working, in development" },
      title: { pl: "Sterownik panelu makr Redragon SS-552", en: "Redragon SS-552 macro deck controller" },
      desc: {
        pl: "Narzędzie w C#, które zamienia tani panel makr w centrum sterowania komputerem: przełącza mikrofon i wyjście audio, reguluje głośność osobno dla aplikacji, otwiera projekty i git, a pasek nad pokrętłami pokazuje zegar, pogodę i obciążenie CPU/GPU.",
        en: "A C# tool that turns a budget macro deck into a PC control centre: it switches the microphone and audio output, sets per-app volume, opens projects and git, and the strip above the knobs shows the clock, weather and CPU/GPU load."
      },
      points: {
        pl: [
          "Wtyczka do Stream Station przez WebSocket; nieudokumentowane zdarzenia urządzenia zbadałem własną sondą (403 zarejestrowane zdarzenia)",
          "Windows Core Audio przez COM, w tym IPolicyConfig: zmiana domyślnych urządzeń i ikony reagujące na zdarzenia systemu",
          "Generator profilu: 5 stron i 50 ikon rysowanych skryptem z jednego zestawu glifów",
          "Cooler Boost laptopa MSI bez okna UAC: zapis bitu w kontrolerze EC przez WMI (MSI_ACPI), pomocnik uruchamiany zadaniem Harmonogramu z najwyższymi uprawnieniami, plik chroniony ACL przed podmianą",
          "Bateria słuchawek i myszy na jednym klawiszu: raporty HID myszy Razer (protokół z OpenRazer, suma kontrolna, tylko odczyt) i HeadsetControl; minimalizacja okien z prawami administratora przez WM_SYSCOMMAND (UIPI)",
          "820 testów automatycznych; 8 części, każda w osobnej gałęzi git, testy pisane przed kodem, scalanie dopiero po testach"
        ],
        en: [
          "Stream Station plugin over WebSocket; I mapped the device's undocumented events with my own probe (403 recorded events)",
          "Windows Core Audio via COM, including IPolicyConfig: switching default devices and icons that react to system events",
          "Profile generator: 5 pages and 50 icons drawn by a script from one glyph set",
          "MSI laptop Cooler Boost without a UAC prompt: writing a bit in the EC controller via WMI (MSI_ACPI), a helper started by a Task Scheduler task with highest privileges, its file protected by ACL against tampering",
          "Headset and mouse battery on one key: Razer mouse HID feature reports (OpenRazer protocol, checksum, read-only) and HeadsetControl; minimising elevated windows via WM_SYSCOMMAND (UIPI)",
          "820 automated tests; 8 parts, each on its own git branch, tests written before code, merged only after tests pass"
        ]
      },
      stack: ["C#", ".NET", "WebSocket", "Core Audio (COM)", "WMI", "HID", "NVML", "Open-Meteo", "PowerShell"],
      links: [{ label: { pl: "Kod na GitHubie", en: "Code on GitHub" }, url: "https://github.com/vlad007vak/StreamDeck-SS552" }]
    },
    {
      id: "chesttally",
      tests: 188,
      testsLabel: "ChestTally",
      year: "2026",
      status: { pl: "Fork, rozwijany", en: "Fork, in development" },
      title: { pl: "ChestTally: licznik skrzyń z powtórek Fortnite", en: "ChestTally: Fortnite replay chest counter" },
      desc: {
        pl: "Rozwijam fork otwartego licznika skrzyń autorstwa LED-N (licencja MIT). Program czyta pliki powtórek gry i liczy otwarte skrzynie. Moja wersja dodaje własną tożsamość aplikacji, rosyjską wersję językową, testy regresji parsera i kalkulator szans.",
        en: "I develop a fork of LED-N's open-source chest counter (MIT licence). The app reads game replay files and counts opened chests. My version adds its own app identity, a Russian translation, parser regression tests and a chance calculator."
      },
      points: {
        pl: [
          "Rosyjska lokalizacja: 387 tekstów z odmianą liczebników i podzbiór fontu cyrylicy (12,7 KB)",
          "Testy regresji parsera na 15 prawdziwych powtórkach: własne narzędzie do próbek (SHA-256, porównywanie JSON, niezmienniki)",
          "Własny folder danych z przeniesieniem danych z oryginału; kalkulator „ile skrzyń do 50/90% szans” w toku"
        ],
        en: [
          "Russian localisation: 387 strings with plural forms and a Cyrillic font subset (12.7 KB)",
          "Parser regression tests on 15 real replays: my own sample tool (SHA-256, JSON comparison, invariants)",
          "Separate data folder with migration from the original; a “how many chests to a 50/90% chance” calculator in progress"
        ]
      },
      note: { pl: "Oryginalny projekt: LED-N, licencja MIT.", en: "Original project by LED-N, MIT licence." },
      stack: ["C#", ".NET 10", "xUnit"],
      links: [{ label: { pl: "Kod na GitHubie", en: "Code on GitHub" }, url: "https://github.com/vlad007vak/ChestTally" }, { label: { pl: "Oryginał LED-N", en: "LED-N original" }, url: "https://github.com/LED-N/Fortnite-ChestCounter" }]
    },
    {
      id: "kalkulator",
      tests: 209,
      testsLabel: "Kalkulator",
      year: "2026",
      status: { pl: "Gotowy, wersja 1.0", en: "Done, version 1.0" },
      title: { pl: "Kalkulator naukowy dla Windows", en: "Scientific calculator for Windows" },
      desc: {
        pl: "Aplikacja desktopowa WPF z polskim interfejsem: tryb standardowy i naukowy, wykresy funkcji, tryb programisty, konwerter jednostek, obliczenia na datach i obliczenia finansowe.",
        en: "A WPF desktop app with a Polish interface: standard and scientific modes, function graphs, programmer mode, unit converter, date and financial calculations."
      },
      points: {
        pl: [
          "Logika obliczeń w osobnym rdzeniu bez WPF, pokrytym 209 testami",
          "Własny tokenizer i parser wyrażeń (bez bibliotek), siedem trybów w jednej aplikacji, 17 ukrytych żartów"
        ],
        en: [
          "Calculation logic in a separate core without WPF, covered by 209 tests",
          "Hand-written expression tokenizer and parser (no libraries), seven modes in one app, 17 hidden easter eggs"
        ]
      },
      stack: ["C#", ".NET 8", "WPF"],
      links: [{ label: { pl: "Kod na GitHubie", en: "Code on GitHub" }, url: "https://github.com/vlad007vak/Kalkulator" }]
    },
    {
      id: "financat",
      year: "2026",
      status: { pl: "Gotowy", en: "Done" },
      title: { pl: "FINANCAT: kursy walut z API NBP", en: "FINANCAT: exchange rates from the NBP API" },
      desc: {
        pl: "Aplikacja desktopowa w C++ i Qt6 do przeliczania walut i przeglądania historii kursów z API Narodowego Banku Polskiego.",
        en: "A C++ and Qt6 desktop app for currency conversion and exchange-rate history from the National Bank of Poland API."
      },
      points: {
        pl: [
          "Asynchroniczne pobieranie kursów (QNetworkAccessManager), interfejs się nie blokuje",
          "Wykresy historii kursów (dzień, tydzień, miesiąc, rok) w QtCharts ze zmianą w procentach",
          "Eksport do CSV i praca offline dzięki lokalnemu cache w JSON"
        ],
        en: [
          "Asynchronous rate fetching (QNetworkAccessManager), so the UI never freezes",
          "Rate history charts (day, week, month, year) in QtCharts with percentage change",
          "CSV export and offline mode thanks to a local JSON cache"
        ]
      },
      stack: ["C++20", "Qt6", "QtCharts", "CMake", "REST API"],
      links: [{ label: { pl: "Kod na GitHubie", en: "Code on GitHub" }, url: "https://github.com/vlad007vak/CurrencyTracker" }]
    }
  ]
};
