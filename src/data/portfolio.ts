export interface PanoramaSectionMeta {
  id: string;
  title: string;
}

export interface ExperienceProjectEntry {
  name: string;
  date: string;
  description: string;
  tags?: string;
}

export interface ExperienceItem {
  role: string;
  meta?: string;
  inlineDate?: string;
  isPrimary?: boolean;
  projects?: ExperienceProjectEntry[];
  bullets?: string[];
}

export interface ExperienceTile {
  id: string;
  variant: 'green' | 'gray';
  kind: 'stat' | 'icon-label' | 'skill' | 'feature-image';
  stat?: string;
  icon?: 'globe' | 'kotlin' | 'compose' | 'mvvm' | 'figma' | 'security' | 'android-studio';
  title?: string;
  subtitle?: string;
}

export interface CertificationItem {
  issuer: string;
  linkLabel: string;
  url: string;
  title: string;
  date: string;
}

export interface ProjectScreenshot {
  id: string;
  src: string;
  thumb: string;
  alt: string;
  side: 'left' | 'right';
  fanAngle: number;
  fanY: number;
  /** Optional 0 | 1 | 2 slot for the 3 tilted peeking cards behind the idle tile */
  peekOrder?: number;
}

export interface ProjectDescriptionSegment {
  text: string;
  highlight?: boolean;
}

export interface ProjectItem {
  id: 'orbit' | 'my-anntac';
  title: string;
  description: string;
  descriptionSegments: ProjectDescriptionSegment[];
  playStoreUrl: string;
  caseStudyUrl?: string;
  aspectRatio: 'orbit' | 'anntac';
  screenshots: ProjectScreenshot[];
}

export const PANORAMA_SECTIONS: PanoramaSectionMeta[] = [
  { id: 'hero', title: 'Hassan zahid' },
  { id: 'about', title: 'about me' },
  { id: 'experience', title: 'experience' },
  { id: 'projects', title: 'projects' },
  { id: 'certifications', title: 'certifications' },
  { id: 'contact', title: 'get in touch' },
];

/**
 * Web3Forms submission endpoint and public access key (delivers form messages to inbox).
 */
export const CONTACT_ENDPOINT = 'https://api.web3forms.com/submit';
export const WEB3FORMS_ACCESS_KEY = 'c4bdf1c0-1235-4edf-99ed-221c06308d90';

/**
 * Optional path to your downloadable resume PDF (place file in /public/resume.pdf).
 */
export const RESUME_URL = '/resume.pdf';

export const HERO_DATA = {
  roleLines: ['ui/ux & android app', 'developer'],
  taglineLines: [
    'I craft seamless mobile experiences with',
    'robust architecture and beautiful ui.',
  ],
  tiles: {
    contactLabel: 'get in touch',
    workLabel: 'see my work',
  },
};

export const ABOUT_DATA = {
  lead: "I'm Hassan Zahid — a Software Engineer specializing in native Android development and UI/UX design.",
  body: "I'm a freelance mobile developer specializing in native Android development. I write clean, maintainable code using modern architecture patterns like MVVM, focusing on apps that are robust, and built to scale. Alongside engineering, I'm expanding into UI/UX design to create complete, user-centered mobile experiences.",
  photo: '/assets/about/hassan.jpg',
  photoAlt: 'Hassan Zahid portrait',
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: 'freelance android developer',
    meta: 'independent · remote · mar 2026 – present',
    isPrimary: true,
    projects: [
      {
        name: 'Orbit by AnnTac',
        date: 'aug – nov 2026',
        description:
          'Built Orbit, a secure, offline-first app centralizing encrypted case messaging, task tracking, money requests, and document management for clients and administrators.',
        tags: 'ml-kit · socket.io · biometric · push notifications',
      },
      {
        name: 'My Anntac',
        date: 'mar – may 2026',
        description:
          'Built My AnnTac, a secure mobile document-scanning and archiving app combining a standalone camera-to-PDF scanner with encrypted, metadata-driven sync to the AnnTac DMS.',
        tags: 'ml-kit · room · workmanager',
      },
    ],
  },
  {
    role: 'software engineering intern',
    inlineDate: 'july – aug 2024',
    bullets: [
      'Integrated RESTful APIs with third-party services to extend platform functionality.',
      'Revamped the React.js interface, reducing page load times through component rendering optimizations.',
    ],
  },
];

export const EXPERIENCE_TILES: ExperienceTile[] = [
  {
    id: 'apps',
    variant: 'green',
    kind: 'stat',
    stat: '2',
    subtitle: 'production apps',
  },
  {
    id: 'localization',
    variant: 'green',
    kind: 'icon-label',
    icon: 'globe',
    subtitle: 'localization',
  },
  {
    id: 'offline-sync',
    variant: 'green',
    kind: 'stat',
    stat: '100%',
    subtitle: 'offline-first sync',
  },
  {
    id: 'kotlin',
    variant: 'green',
    kind: 'skill',
    icon: 'kotlin',
    title: 'Kotlin',
    subtitle: 'native android',
  },
  {
    id: 'compose',
    variant: 'green',
    kind: 'skill',
    icon: 'compose',
    title: 'Compose',
    subtitle: 'modern UI',
  },
  {
    id: 'mvvm',
    variant: 'green',
    kind: 'skill',
    icon: 'mvvm',
    title: 'MVVM',
    subtitle: 'clean architecture',
  },
  {
    id: 'figma',
    variant: 'green',
    kind: 'skill',
    icon: 'figma',
    title: 'Figma',
    subtitle: 'UI/UX & prototypes',
  },
  {
    id: 'security',
    variant: 'green',
    kind: 'skill',
    icon: 'security',
    title: 'Security',
    subtitle: '2FA · biometrics · E2E',
  },
  {
    id: 'android-studio',
    variant: 'gray',
    kind: 'feature-image',
    icon: 'android-studio',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'orbit',
    title: 'Orbit by AnnTac',
    description:
      'connects clients and advisors — featuring live Socket.IO chat, biometric and OTP authentication, Google ML Kit document scanning with encrypted offline storage, and deep-linked push notifications.',
    descriptionSegments: [
      { text: 'connects clients and advisors — featuring live ' },
      { text: 'Socket.IO', highlight: true },
      { text: ' chat, biometric and OTP authentication, ' },
      { text: 'Google ML Kit', highlight: true },
      { text: ' document scanning with encrypted offline storage, and deep-linked ' },
      { text: 'push notifications', highlight: true },
      { text: '.' },
    ],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.anntac.app.orbit&hl=en-US',
    caseStudyUrl: undefined,
    aspectRatio: 'orbit',
    screenshots: [
      {
        id: 'orbit-5',
        src: '/assets/orbit/5.png',
        thumb: '/assets/orbit/thumbs/5.jpg',
        alt: 'Orbit by AnnTac — Safe with two-factor authentication',
        side: 'left',
        fanAngle: -12,
        fanY: 14,
        peekOrder: 0,
      },
      {
        id: 'orbit-2',
        src: '/assets/orbit/2.png',
        thumb: '/assets/orbit/thumbs/2.jpg',
        alt: 'Orbit by AnnTac — Send documents securely in chat',
        side: 'left',
        fanAngle: -10,
        fanY: 0,
      },
      {
        id: 'orbit-4',
        src: '/assets/orbit/4.png',
        thumb: '/assets/orbit/thumbs/4.jpg',
        alt: 'Orbit by AnnTac — Document filing and status tracking',
        side: 'right',
        fanAngle: 8,
        fanY: 4,
        peekOrder: 2,
      },
      {
        id: 'orbit-1',
        src: '/assets/orbit/1.png',
        thumb: '/assets/orbit/thumbs/1.jpg',
        alt: 'Orbit by AnnTac — Talk to your accountant live',
        side: 'right',
        fanAngle: 10,
        fanY: 8,
      },
      {
        id: 'orbit-3',
        src: '/assets/orbit/3.png',
        thumb: '/assets/orbit/thumbs/3.jpg',
        alt: 'Orbit by AnnTac — Client meetings and scheduling',
        side: 'right',
        fanAngle: 12,
        fanY: 14,
        peekOrder: 1,
      },
    ],
  },
  {
    id: 'my-anntac',
    title: 'My AnnTac',
    description:
      "is an Android app for scanning multi-page documents and uploading them securely. It scans on the device with Google ML Kit, saves uploads in a Room queue when you're offline, and sends them in the background with WorkManager.",
    descriptionSegments: [
      {
        text: 'is an Android app for scanning multi-page documents and uploading them securely. It scans on the device with ',
      },
      { text: 'Google ML Kit', highlight: true },
      {
        text: ", saves uploads in a Room queue when you're offline, and sends them in the background with ",
      },
      { text: 'WorkManager', highlight: true },
      { text: '.' },
    ],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.AnnTac.app.Uplink&hl=en-US',
    caseStudyUrl: '/case-studies/my-anntac.html',
    aspectRatio: 'anntac',
    screenshots: [
      {
        id: 'anntac-auth-success',
        src: '/assets/anntac/authentication-success.png',
        thumb: '/assets/anntac/thumbs/authentication-success.jpg',
        alt: 'My AnnTac — Authenticated confirmation screen',
        side: 'left',
        fanAngle: -12,
        fanY: 8,
        peekOrder: 0,
      },
      {
        id: 'anntac-scanner',
        src: '/assets/anntac/scanner.png',
        thumb: '/assets/anntac/thumbs/scanner.jpg',
        alt: 'My AnnTac — Multi-page ML Kit document scanner',
        side: 'left',
        fanAngle: -10,
        fanY: 0,
        peekOrder: 1,
      },
      {
        id: 'anntac-upload-success',
        src: '/assets/anntac/upload-success.png',
        thumb: '/assets/anntac/thumbs/upload-success.jpg',
        alt: 'My AnnTac — Upload successful confirmation',
        side: 'right',
        fanAngle: 10,
        fanY: 0,
        peekOrder: 2,
      },
      {
        id: 'anntac-idle-scanner',
        src: '/assets/anntac/idle-scanner.png',
        thumb: '/assets/anntac/thumbs/idle-scanner.jpg',
        alt: 'My AnnTac — Document scanner ready state',
        side: 'right',
        fanAngle: 12,
        fanY: 22,
      },
    ],
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    issuer: 'Udemy | Petros Efthymiou',
    linkLabel: 'Udemy',
    url: 'https://www.udemy.com/certificate/UC-30c5b756-e4f0-44db-8f30-b88f6647b90a/',
    title: 'Kotlin Multiplatform Masterclass - KMP, KMM - Android, iOS',
    date: 'June 2026',
  },
  {
    issuer: 'Udemy | Vasiliy Zukanov',
    linkLabel: 'Udemy',
    url: 'https://www.udemy.com/certificate/UC-03786ad5-7e13-45de-b30a-d31f22296bf5/',
    title: 'Android Architecture Masterclass',
    date: 'May 2026',
  },
  {
    issuer: 'Gradle Technologies | DPEU',
    linkLabel: 'DPE University',
    url: 'https://dpeuniversity.gradle.com/app/certificate/c882884a-7a35-42d9-ba08-24541e7ba05f',
    title: 'Introduction to Gradle',
    date: 'May 2026',
  },
  {
    issuer: 'Gradle Technologies | DPEU',
    linkLabel: 'DPE University',
    url: 'https://dpeuniversity.gradle.com/app/certificate/ffa86212-56ca-46d1-9e7f-96965ec2684e',
    title: 'Gradle Build Caching',
    date: 'May 2026',
  },
];

export const CONTACT_DATA = {
  promptLines: [
    'have a project or a role',
    'in mind? send me a',
    'message.',
  ],
  submitLabel: 'send',
};
