export interface NavOption {
  id: "home" | "work" | "labs" | "about" | "contact";
  label: string;
  href: string;
  description?: string;
}

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  bpm?: number;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  tag: string;
  desc: string;
  image: string;
}

export interface LabExperiment {
  id: string;
  tag: string;
  title: string;
  desc: string;
  image: string;
  span: "tall" | "wide" | "square" | "portrait";
  year: string;
}

export interface ArchiveEntry {
  id: string;
  index: string;
  title: string;
  type: string;
  year: string;
}

export const SITE_META = {
  brand: "NEEL",
  role: "Visual Designer",
  location: "Ahmedabad, IN",
  timezone: "Asia/Kolkata",
  email: "uiuxbyneel@gmail.com",
  status: "Available for Q1 2027",
};

export const MAIN_NAV: NavOption[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "labs", label: "Labs", href: "/labs" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "mailto:uiuxbyneel@gmail.com" },
];

/**
 * Curated static JSON tracklist for the Frame 12 "Now Listening" widget.
 * Structured behind an async getter so Spotify Web API or Last.fm can
 * replace this cleanly later without changing component interfaces.
 */
export const NOW_LISTENING_TRACKS: TrackItem[] = [
  {
    id: "trk-01",
    title: "Resonance",
    artist: "HOME",
    album: "Odyssey",
    duration: "03:32",
    bpm: 100,
  },
  {
    id: "trk-02",
    title: "Genesis",
    artist: "Justice",
    album: "Cross",
    duration: "03:54",
    bpm: 117,
  },
  {
    id: "trk-03",
    title: "Nightcall",
    artist: "Kavinsky",
    album: "OutRun",
    duration: "04:18",
    bpm: 91,
  },
  {
    id: "trk-04",
    title: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    duration: "04:03",
    bpm: 105,
  },
];

export const HOME_PROJECTS: ProjectItem[] = [
  {
    id: "degeest",
    index: "01",
    title: "DeGeest Robotics",
    category: "PRODUCT UI / BRAND",
    year: "2026",
    tag: "PROJ // 01",
    desc: "Autonomous robotic finishing platform interface, telemetry views, and brand overhaul.",
    image: "/media/1.jpg",
  },
  {
    id: "electo",
    index: "02",
    title: "Electo Analytics",
    category: "DESIGN SYSTEM",
    year: "2025",
    tag: "PROJ // 02",
    desc: "Modular intelligence dashboard and multi-theme dark telemetry system for enterprise ops.",
    image: "/media/2.jpg",
  },
  {
    id: "relivr",
    index: "03",
    title: "Relivr Photobook",
    category: "WEB & MOBILE APP",
    year: "2025",
    tag: "PROJ // 03",
    desc: "Collaborative memory curation flow with tactile grid previews and print-ready layouts.",
    image: "/media/3.jpg",
  },
  {
    id: "exfiles",
    index: "04",
    title: "ExFiles Cloud",
    category: "SAAS PLATFORM",
    year: "2025",
    tag: "PROJ // 04",
    desc: "High-density document workspace pairing dual light/dark visual systems with crisp hierarchy.",
    image: "/media/4.jpg",
  },
  {
    id: "chatblu",
    index: "05",
    title: "ChatBlu AI",
    category: "INTERFACE / MOTION",
    year: "2024",
    tag: "PROJ // 05",
    desc: "Conversational workflow assistant built around keyboard-first triage and contextual cards.",
    image: "/media/5.jpg",
  },
  {
    id: "techstager",
    index: "06",
    title: "Techstager V2",
    category: "PRODUCT DESIGN",
    year: "2024",
    tag: "PROJ // 06",
    desc: "End-to-end redesign of event discovery, speaker curation, and live ticketing flows.",
    image: "/media/6.jpg",
  },
  {
    id: "legacy",
    index: "07",
    title: "Legacy Chronicles",
    category: "EDITORIAL WEB",
    year: "2024",
    tag: "PROJ // 07",
    desc: "Archival storytelling experience blending serif contrast with interactive chapter timelines.",
    image: "/media/7.jpg",
  },
  {
    id: "trootech",
    index: "08",
    title: "TRooTech Brand",
    category: "DIGITAL BRANDING",
    year: "2024",
    tag: "PROJ // 08",
    desc: "Visual identity guidelines, marketing launch visuals, and flagship web architecture.",
    image: "/media/8.jpg",
  },
];

export const LABS_EXPERIMENTS: LabExperiment[] = [
  {
    id: "exp-01",
    tag: "EXP // 01",
    title: "Chromatic Void",
    desc: "Refraction gradients and high-frequency dispersion across curved glass surfaces.",
    image: "/media/1.jpg",
    span: "tall",
    year: "2026",
  },
  {
    id: "exp-02",
    tag: "EXP // 02",
    title: "Kinetic Topology",
    desc: "Parametric geometry shifting fluidly with rotational spring dynamics.",
    image: "/media/2.jpg",
    span: "wide",
    year: "2026",
  },
  {
    id: "exp-03",
    tag: "EXP // 03",
    title: "Subsurface Scattering",
    desc: "Diffuse photon penetration through multi-layered translucent polymers.",
    image: "/media/3.jpg",
    span: "square",
    year: "2026",
  },
  {
    id: "exp-04",
    tag: "EXP // 04",
    title: "Spectral Flow",
    desc: "Dynamic fluid velocities driving procedural luminescence fields.",
    image: "/media/4.jpg",
    span: "portrait",
    year: "2025",
  },
  {
    id: "exp-05",
    tag: "EXP // 05",
    title: "Quantum Lattice",
    desc: "Coherent atomic arrays rendering micro-scale gravitational waves.",
    image: "/media/5.jpg",
    span: "wide",
    year: "2025",
  },
  {
    id: "exp-06",
    tag: "EXP // 06",
    title: "Neural Synapse",
    desc: "Bio-synthetic neural networks firing high-frequency perceptual pulses.",
    image: "/media/6.jpg",
    span: "tall",
    year: "2025",
  },
  {
    id: "exp-07",
    tag: "EXP // 07",
    title: "Solar Horizon",
    desc: "Coronal mass ejections filtered through planetary magnetospheres.",
    image: "/media/7.jpg",
    span: "square",
    year: "2025",
  },
  {
    id: "exp-08",
    tag: "EXP // 08",
    title: "Dark Matter Echo",
    desc: "Interferometry signals mapping invisible galactic filament networks.",
    image: "/media/8.jpg",
    span: "portrait",
    year: "2024",
  },
  {
    id: "exp-09",
    tag: "EXP // 09",
    title: "Prismatic Singularity",
    desc: "Event horizon photon dispersion captured at Planck scale.",
    image: "/media/9.jpg",
    span: "wide",
    year: "2024",
  },
  {
    id: "exp-10",
    tag: "EXP // 10",
    title: "Aetheric Resonance",
    desc: "Harmonic vibrational patterns oscillating in hyper-dimensional space.",
    image: "/media/10.jpg",
    span: "tall",
    year: "2024",
  },
];

export const ABOUT_ME = {
  headline: "Designing crisp visual systems, expressive interfaces, and tactile digital products.",
  paragraphs: [
    "I'm Neel, a Visual & Product Designer based in Ahmedabad. Over the past several years I've worked across SaaS platforms, design systems, AI tooling, and interactive brand sites—pairing disciplined typographic grids with WebGL and motion craft.",
    "Every interface starts from first principles: clarity over ornament, responsive spatial rhythm across every viewport, and subtle interactive moments that reward curiosity.",
  ],
  capabilities: [
    "Product & UI Design",
    "Design Systems",
    "Creative Direction",
    "Motion & WebGL Prototypes",
  ],
};

export const ARCHIVE_ITEMS: ArchiveEntry[] = [
  { id: "arc-01", index: "A—01", title: "Sliced Gooey WebGL Hero", type: "Three.js Shader Study", year: "2026" },
  { id: "arc-02", index: "A—02", title: "Variable Font Proximity Field", type: "GSAP SplitText", year: "2026" },
  { id: "arc-03", index: "A—03", title: "ERP Design System Tokens", type: "Figma Library", year: "2025" },
  { id: "arc-04", index: "A—04", title: "TrustIN Light & Dark UI", type: "FinTech Interface", year: "2025" },
  { id: "arc-05", index: "A—05", title: "Aevirt Brand & App Exploration", type: "Visual Identity", year: "2024" },
  { id: "arc-06", index: "A—06", title: "Punch Electo Analytics Kit", type: "Data Visualization", year: "2024" },
];

export const RELOCATED_QUOTES = [
  "Most business models have focused on self interest instead of user experience.",
  "One should aim not at being possible to understand, but at being impossible to misunderstand.",
  "The best way to predict the future is to invent it.",
];
