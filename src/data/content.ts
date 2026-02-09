export type Locale = "en" | "pl";

export interface Project {
  title: string;
  company: string;
  period: string;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  technologies: string[];
}

export interface WorkExperience {
  title: string;
  company: string;
  period: string;
  description: Record<Locale, string[]>;
}

export const skills = {
  languages: ["Swift", "Objective-C"],
  frameworks: [
    "UIKit",
    "SwiftUI",
    "CoreAudio",
    "AVFoundation",
    "CoreGraphics",
    "CoreBluetooth",
    "CoreLocation",
    "CoreMotion",
    "CoreData",
  ],
  databases: ["CoreData", "Realm", "SQLite"],
  networking: ["REST APIs", "JSON", "URLSession", "Alamofire"],
  tools: ["Xcode", "Git", "Sourcetree", "Jira", "Confluence", "TestFlight"],
  maps: ["Mapbox", "Google Maps SDK", "CoreLocation", "CoreMotion"],
  testing: ["XCTest", "CI/CD"],
  soft: {
    en: [
      "Requirements gathering & analysis",
      "Effective communication",
      "Critical thinking & problem solving",
      "Agile methodologies (Scrum, Kanban)",
    ],
    pl: [
      "Zbieranie i analiza wymagań",
      "Efektywna komunikacja",
      "Krytyczne myślenie i rozwiązywanie problemów",
      "Metodyki zwinne (Scrum, Kanban)",
    ],
  },
};

export const projects: Project[] = [
  {
    title: "Mapall — FTTx Field Operations Platform",
    company: "Mapall Technologies Ltd.",
    period: "10.2021 – 08.2025",
    description: {
      en: "Geolocation-driven iOS app for fibre network construction monitoring, supporting ISP contractors in managing and documenting fibre optic (FTTx) deployments in the field.",
      pl: "Aplikacja iOS oparta na geolokalizacji do monitorowania budowy sieci światłowodowej, wspierająca wykonawców ISP w zarządzaniu i dokumentowaniu wdrożeń światłowodowych (FTTx) w terenie.",
    },
    highlights: {
      en: [
        "Led development of a startup iOS product from the ground up, taking full ownership of architecture, implementation, and deployment",
        "Designed and built the app almost entirely independently; briefly managed and mentored a junior developer",
        "Integrated custom mapping layers and GPS for accurate project area tracking",
        "Handled offline data capture and synchronization with backend systems",
      ],
      pl: [
        "Poprowadził rozwój startupowego produktu iOS od podstaw, przejmując pełną odpowiedzialność za architekturę, implementację i wdrożenie",
        "Zaprojektował i zbudował aplikację prawie całkowicie samodzielnie; krótko zarządzał i mentorował juniora",
        "Zintegrował niestandardowe warstwy mapowe i GPS do dokładnego śledzenia obszarów projektów",
        "Obsługiwał przechwytywanie danych offline i synchronizację z systemami backendowymi",
      ],
    },
    technologies: [
      "Swift",
      "Mapbox",
      "CoreLocation",
      "GPS",
      "REST APIs",
      "CI/CD",
      "TestFlight",
    ],
  },
  {
    title: "ResMed — Sleep Monitoring (Ultrasound)",
    company: "Purpledecks Ltd.",
    period: "01.2015 – 09.2021",
    description: {
      en: "Experimental iOS app for tracking sleep quality using ultrasonic signals, in collaboration with ResMed — a global leader in sleep and respiratory health.",
      pl: "Eksperymentalna aplikacja iOS do śledzenia jakości snu za pomocą sygnałów ultradźwiękowych, we współpracy z ResMed — globalnym liderem w dziedzinie snu i zdrowia oddechowego.",
    },
    highlights: {
      en: [
        "Implemented real-time audio signal analysis using CoreAudio and low-level iOS frameworks",
        "Focused on high-precision audio capture, minimal battery usage, and background operation compliance",
        "Translated complex technical requirements from research teams into stable, user-facing functionality",
        "Ensured high performance and audio accuracy across different iOS devices and OS versions",
      ],
      pl: [
        "Zaimplementował analizę sygnału audio w czasie rzeczywistym przy użyciu CoreAudio i niskopoziomowych frameworków iOS",
        "Skupił się na precyzyjnym przechwytywaniu dźwięku, minimalnym zużyciu baterii i zgodności z pracą w tle",
        "Przełożył złożone wymagania techniczne zespołów badawczych na stabilną funkcjonalność dla użytkownika",
        "Zapewnił wysoką wydajność i dokładność audio na różnych urządzeniach iOS i wersjach systemu",
      ],
    },
    technologies: [
      "Swift",
      "Objective-C",
      "CoreAudio",
      "AVFoundation",
      "CoreBluetooth",
    ],
  },
  {
    title: "RTÉ News — National News App",
    company: "Purpledecks Ltd.",
    period: "Ongoing support",
    description: {
      en: "Maintained and enhanced Ireland's flagship news application for RTÉ (Raidió Teilifís Éireann), delivering real-time news, video, and push alerts to a wide user base.",
      pl: "Utrzymywał i rozwijał flagową aplikację informacyjną Irlandii dla RTÉ (Raidió Teilifís Éireann), dostarczającą wiadomości w czasie rzeczywistym, wideo i powiadomienia push szerokiej bazie użytkowników.",
    },
    highlights: {
      en: [
        "Implemented new features, UI improvements, and performance optimizations over several years of collaboration",
        "Integrated rich media content, live video, and notifications based on editorial priorities",
        "Ensured app stability, compliance with Apple guidelines, and seamless UX across major iOS updates",
      ],
      pl: [
        "Wdrażał nowe funkcje, ulepszenia UI i optymalizacje wydajności przez kilka lat współpracy",
        "Zintegrował bogate treści multimedialne, wideo na żywo i powiadomienia zgodnie z priorytetami redakcyjnymi",
        "Zapewnił stabilność aplikacji, zgodność z wytycznymi Apple i płynne UX przy głównych aktualizacjach iOS",
      ],
    },
    technologies: [
      "Swift",
      "Objective-C",
      "UIKit",
      "AVFoundation",
      "Push Notifications",
    ],
  },
  {
    title: "Slashin' — Mobile Hack'n'Slash RPG",
    company: "Personal Project",
    period: "Independent",
    description: {
      en: "Indie game developed using Cocos2d — a feature-rich mobile action RPG with procedurally generated maps, dynamic combat, quest system, and skill-based character progression.",
      pl: "Niezależna gra stworzona w Cocos2d — rozbudowane mobilne action RPG z proceduralnie generowanymi mapami, dynamiczną walką, systemem questów i rozwojem postaci opartym na umiejętnościach.",
    },
    highlights: {
      en: [
        "Built core gameplay systems including inventory, loot, enemy AI, and skill trees",
        "Implemented custom UI and game logic entirely within the Cocos2d framework",
        "Managed all aspects of development: game design, coding, balancing, and deployment",
      ],
      pl: [
        "Zbudował podstawowe systemy rozgrywki: ekwipunek, łupy, AI wrogów i drzewka umiejętności",
        "Zaimplementował niestandardowe UI i logikę gry w całości w ramach frameworku Cocos2d",
        "Zarządzał wszystkimi aspektami rozwoju: design gry, kodowanie, balansowanie i wdrożenie",
      ],
    },
    technologies: ["Objective-C", "Cocos2d", "Game Design", "AI Systems"],
  },
];

export const workExperience: WorkExperience[] = [
  {
    title: "Senior iOS Developer",
    company: "Mapall Technologies Ltd.",
    period: "10.2021 – 08.2025",
    description: {
      en: [
        "Led development of a startup iOS product from the ground up",
        "Designed and built the app almost entirely independently",
        "Implemented features using Swift, focused on clean architecture and scalability",
        "Set up and maintained a lightweight CI pipeline for internal test builds",
      ],
      pl: [
        "Poprowadził rozwój startupowego produktu iOS od podstaw",
        "Zaprojektował i zbudował aplikację prawie całkowicie samodzielnie",
        "Implementował funkcje w Swift, skupiając się na czystej architekturze i skalowalności",
        "Skonfigurował i utrzymywał lekki pipeline CI do wewnętrznych buildów testowych",
      ],
    },
  },
  {
    title: "iOS Developer",
    company: "Purpledecks Ltd.",
    period: "01.2015 – 09.2021",
    description: {
      en: [
        "Developed iOS apps in Swift and Objective-C, including technically challenging projects using CoreAudio and Bluetooth",
        "Designed features involving real-time audio processing and device communication",
        "Gained hands-on experience with unit testing (XCTest)",
        "Contributed to setting up early CI workflows and build automation tools",
      ],
      pl: [
        "Tworzył aplikacje iOS w Swift i Objective-C, w tym technicznie wymagające projekty z CoreAudio i Bluetooth",
        "Projektował funkcje obejmujące przetwarzanie audio w czasie rzeczywistym i komunikację urządzeń",
        "Zdobył praktyczne doświadczenie z testami jednostkowymi (XCTest)",
        "Przyczynił się do konfiguracji wczesnych workflow CI i narzędzi automatyzacji buildów",
      ],
    },
  },
  {
    title: "iOS Developer",
    company: "Infor IT Sp. z o.o.",
    period: "04.2012 – 12.2024",
    description: {
      en: [
        "Designed and developed iOS applications from scratch",
        "Took on analyst responsibilities in the absence of a dedicated product team",
        "Built apps for media clients, as well as two simple iOS games",
        "Worked independently or in small teams with designers and project managers",
      ],
      pl: [
        "Projektował i tworzył aplikacje iOS od podstaw",
        "Przejmował obowiązki analityka przy braku dedykowanego zespołu produktowego",
        "Budował aplikacje dla klientów medialnych oraz dwie proste gry iOS",
        "Pracował samodzielnie lub w małych zespołach z designerami i project managerami",
      ],
    },
  },
  {
    title: "Junior iOS Developer",
    company: "Supermedia Interactive Sp. z o.o.",
    period: "09.2010 – 03.2012",
    description: {
      en: [
        "Developed Objective-C applications for early iOS platforms",
        "Worked extensively with JSON and RESTful APIs for data exchange",
        "Supported debugging, bug fixing, and app updates across multiple projects",
      ],
      pl: [
        "Tworzył aplikacje w Objective-C na wczesne platformy iOS",
        "Intensywnie pracował z JSON i RESTful API do wymiany danych",
        "Wspierał debugowanie, naprawianie błędów i aktualizacje aplikacji w wielu projektach",
      ],
    },
  },
];

export const personalInfo = {
  name: "Paweł Sikora",
  title: {
    en: "Senior iOS Developer",
    pl: "Senior iOS Developer",
  },
  email: "pawel.sikora@mailplus.pl",
  phone: "(+48) 609037682",
  education: [
    {
      degree: {
        en: "Engineer's Degree — IT (Computer Programming)",
        pl: "Inżynier — IT (Programowanie komputerowe)",
      },
      school: {
        en: "Warsaw School of Computer Science",
        pl: "Wyższa Szkoła Informatyki Stosowanej i Zarządzania w Warszawie",
      },
      period: "2009–2013",
    },
    {
      degree: {
        en: "Technician — IT (Programmer Specialisation)",
        pl: "Technik — IT (Specjalizacja programistyczna)",
      },
      school: {
        en: "Warsaw Post-Secondary College of IT and Accounting",
        pl: "Policealne Studium Informatyki i Rachunkowości w Warszawie",
      },
      period: "2004–2006",
    },
  ],
  interests: {
    en: [
      "Adventure / ultra-distance cycling / bikepacking",
      "Bike building and tinkering",
      "Fitness & nutrition",
      "Emerging technologies, AI",
    ],
    pl: [
      "Kolarstwo przygodowe / ultra-dystanse / bikepacking",
      "Budowanie i modyfikacja rowerów",
      "Fitness i dietetyka",
      "Nowe technologie, AI",
    ],
  },
};
