// lib/content/projects.ts

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  challenge?: string;
  approach?: string;
  proofPoints?: string[];
  previewImage?: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "variantrade",
    title: "VarianTrade",
    category: "FinTech",
    description:
      "Comprehensive AI-Powered Trading & Betting Platform with real-time arbitrage detection, built solo from the ground up.",
    challenge:
      "Traders needed one dependable workspace for spotting arbitrage, acting fast, and tracking volatile market movement without juggling disconnected tools.",
    approach:
      "Built an end-to-end platform that combines AI-assisted signal handling, real-time market monitoring, and a backend tuned for fast decision support.",
    proofPoints: [
      "Unified trading and betting workflows inside one product experience.",
      "Surfaced real-time arbitrage opportunities for faster execution.",
      "Delivered the full stack solo across frontend, backend, and data layers.",
    ],
    previewImage: "/previews/variantrade.png",
    techStack: ["Angular", "Python", "Go", "PostgreSQL"],
    liveUrl: "https://variantrades.com",
    featured: true,
  },
  {
    slug: "nigerian-china-invest",
    title: "Nigerian China Invest",
    category: "E-Commerce",
    description:
      "Robust investment portal with trade opportunities and cart-based ordering systems, architected and developed solo.",
    challenge:
      "The business needed to present investment opportunities and product ordering in a single flow without making the platform feel fragmented or hard to trust.",
    approach:
      "Structured the experience around clear trade discovery, guided purchasing, and a reliable portal architecture that could support both content and transactions.",
    proofPoints: [
      "Connected investment discovery with cart-based ordering journeys.",
      "Used Supabase-backed workflows to support a dependable portal foundation.",
      "Handled product architecture and delivery as a solo build.",
    ],
    previewImage: "/previews/nigerian-china-invest-v2.png",
    techStack: ["React", "Vite", "Golang", "Supabase"],
    liveUrl: "https://www.nigerianchinainvestmentclub.com",
    featured: true,
  },
  {
    slug: "grandkonsul-gardens",
    title: "Grandkonsul Gardens",
    category: "Real Estate",
    description:
      "Premium real estate platform with smooth animations and SEO optimization, built solo using React.",
    challenge:
      "The brand needed a polished property showcase that felt premium on first impression while still being discoverable through search.",
    approach:
      "Paired motion-led storytelling with a performance-conscious React build so the site could communicate quality without sacrificing visibility.",
    proofPoints: [
      "Created a premium browsing experience with intentional animation.",
      "Balanced visual polish with SEO-focused site structure.",
      "Shipped the experience solo from design-minded frontend through launch.",
    ],
    previewImage: "/previews/grandkonsul-gardens.png",
    techStack: ["React", "Tailwind", "Framer Motion"],
    liveUrl: "https://grandkonsulgardens.com",
    featured: true,
  },
  {
    slug: "cliftonville-gardens",
    title: "Cliftonville Gardens",
    category: "Healthcare",
    description:
      "Modern supported living community website with mobile-first design, developed solo.",
    challenge:
      "The site needed to feel calm, credible, and easy to navigate for families and caregivers making high-trust care decisions on mobile.",
    approach:
      "Built a mobile-first experience with clear information hierarchy and an approachable interface tailored to supported living enquiries.",
    proofPoints: [
      "Prioritized mobile usability for on-the-go visitors and families.",
      "Designed the content flow around trust-building and clarity.",
      "Delivered the full website solo with a production-ready frontend stack.",
    ],
    previewImage: "/previews/cliftonville-gardens.png",
    techStack: ["React", "Vite", "Tailwind"],
    liveUrl: "https://www.cliftonvillegardens.com",
    githubUrl: "https://github.com/Chidi09/Clifton-ville-website",
    featured: true,
  },
  {
    slug: "cliftonville-farms",
    title: "Cliftonville Farms",
    category: "Agriculture",
    description:
      "Digital presence for agricultural operations showcasing sustainable produce, built solo.",
    challenge:
      "The farm needed a stronger digital presence that could present its sustainability story clearly and make the operation feel established online.",
    approach:
      "Created a straightforward marketing site focused on produce visibility, brand credibility, and an accessible introduction to the farm's operations.",
    proofPoints: [
      "Turned agricultural operations into a clear web-first brand presence.",
      "Highlighted sustainable produce in a format suited to broad audiences.",
      "Built and launched the site solo using a lightweight React stack.",
    ],
    previewImage: "/previews/cliftonville-farms.png",
    techStack: ["React", "Vite", "Tailwind"],
    liveUrl: "https://www.cliftonvillefarms.com",
    featured: true,
  },
  {
    slug: "naijaspride",
    title: "NaijasPride",
    category: "Entertainment",
    description:
      "Comprehensive African entertainment streaming platform offering movies, TV shows, comics, manga, music, and anime with cross-platform support.",
    challenge:
      "The platform needed to deliver a unified entertainment experience for African content while supporting multiple media formats (streaming video, e-books, audio) with a single subscription model.",
    approach:
      "Built a full-featured streaming platform with adaptive playback, built-in subtitle support, continue-watching, and a creator membership system that works across web, mobile, and TV.",
    proofPoints: [
      "Unified streaming experience for movies, comics, music, and anime in one platform.",
      "Implemented cross-device sync with progress tracking across web, mobile, and TV.",
      "Built creator support system with membership tiers and revenue sharing.",
    ],
    previewImage: "/previews/naijaspride.png",
    techStack: ["Angular", "Fastify", "PostgreSQL", "Redis"],
    liveUrl: "https://naijaspride.com",
    featured: true,
  },
  {
    slug: "gazillion-cri",
    title: "Gazillion CRI",
    category: "SaaS",
    description:
      "Communication intelligence platform that detects low-value meetings and communication breakdowns, showing organizations exactly how much time and money they save.",
    challenge:
      "Companies lose millions annually to unnecessary meetings and unclear communication, but had no way to measure the impact or identify the root causes of inefficiency.",
    approach:
      "Built an AI-powered platform that integrates with Slack, Jira, Teams, Zoom, and Calendar to analyze communication patterns, detect meeting waste, and provide real-time cost savings dashboards.",
    proofPoints: [
      "Identifies $2M+ annual savings potential for 500-person organizations.",
      "Integrates with major workplace tools: Slack, Jira, Teams, Zoom, Google Calendar.",
      "Provides real-time dashboards showing measurable communication ROI.",
    ],
    previewImage: "/previews/gazillion-cri.png",
    techStack: ["Next.js", "FastAPI", "AI/ML", "PostgreSQL", "Redis"],
    liveUrl: "https://gazillioncri.com",
    featured: true,
  },
  {
    slug: "gardenroom-studio",
    title: "Gardenroom Studio",
    category: "SaaS",
    description:
      "Interactive 2D and 3D garden-room configurator and business workspace enabling teams to embed live designers, capture enquiries, and manage their sales pipeline.",
    challenge:
      "Garden-room builders needed a way for customers to visualize bespoke designs with real clearances while keeping website enquiries, quotes, and team workflows connected in one system.",
    approach:
      "Built an embeddable 2D/3D configurator paired with cladding, roof, and glazing customization, multi-collection templates, and a unified CRM workspace with website-builder integrations.",
    proofPoints: [
      "Delivered real-time 2D and 3D room design across 13 templates in 3 collections.",
      "Built an embeddable configurator that feeds customer designs directly into lead pipelines.",
      "Connected finish comparisons, website publishing, and enquiry management in one platform.",
    ],
    previewImage: "/previews/gardenroom-studio.png",
    techStack: ["Next.js", "Three.js", "TypeScript", "Tailwind"],
    liveUrl: "https://3dgardenroomstudio.com",
    featured: true,
  },
  {
    slug: "deniqwears",
    title: "Deniqwears",
    category: "E-Commerce",
    description:
      "Contemporary womenswear e-commerce storefront showcasing statement dresses, sets, and occasion pieces in linen, Ankara cotton, and amwete across sizes 10 to 20.",
    challenge:
      "The fashion brand needed an editorial online store that presented seasonal collections cleanly, supported inclusive sizing guidance, and made US shopping seamless from discovery to checkout.",
    approach:
      "Crafted a high-contrast storefront with curated seasonal edits, intuitive size-chart guidance, fast collection browsing, and a streamlined cart and checkout flow.",
    proofPoints: [
      "Built a complete direct-to-consumer storefront shipping contemporary womenswear across the USA.",
      "Structured seasonal editorial collections with inclusive size 10–20 discovery and size charts.",
      "Delivered responsive product browsing, search, bag management, and protected checkout.",
    ],
    previewImage: "/previews/deniqwears.png",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind"],
    liveUrl: "https://deniqwears.com",
    featured: true,
  },
  {
    slug: "garden-rooms-for-you",
    title: "Garden Rooms For You",
    category: "Architecture",
    description:
      "Bespoke insulated garden room showcase and enquiry platform featuring Zero Maintenance, Contemporary, and Traditional builds tailored to client measurements.",
    challenge:
      "The business needed a refined digital presence to differentiate its three signature garden room styles, communicate craftsmanship clearly, and convert homeowners into project enquiries.",
    approach:
      "Designed an editorial marketing platform with structured style comparisons, project galleries, transparent pricing pathways, and guided project consultation flows.",
    proofPoints: [
      "Showcased three signature garden room lines: Zero Maintenance, Contemporary, and Traditional.",
      "Paired visual project galleries with clear pricing and direct consultation pathways.",
      "Delivered a fast, responsive web experience built to turn local search traffic into enquiries.",
    ],
    previewImage: "/previews/garden-rooms-for-you.png",
    techStack: ["Next.js", "Three.js", "TypeScript", "Tailwind"],
    liveUrl: "https://www.gardenroomsforyou.co.uk",
    featured: true,
  },
  {
    slug: "fascord",
    title: "Fascord Limited",
    category: "Logistics",
    description:
      "UK domestic courier and international freight-forwarding platform covering 240+ global destinations with instant shipping quotes, parcel collection booking, and live tracking.",
    challenge:
      "Customers shipping parcels domestically and internationally needed fast quote calculations, clear service options, and real-time shipment visibility without relying on manual phone bookings.",
    approach:
      "Built a conversion-focused logistics platform with instant quote workflows, live parcel milestone tracking, dedicated international cargo routes, and clear service notices.",
    proofPoints: [
      "Supports UK domestic courier deliveries and international freight across 240+ destinations.",
      "Integrated instant quote generation alongside real-time parcel milestone tracking.",
      "Streamlined door-to-door collection booking for both personal gifts and commercial cargo.",
    ],
    previewImage: "/previews/fascord.png",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind"],
    liveUrl: "https://www.fascord.co.uk",
    featured: true,
  },
  {
    slug: "fluxpay-crypto-gateway",
    title: "FluxPay",
    category: "Web3",
    description:
      "Automated crypto payment gateway supporting USDT, Solana, BTC, and ETH with unique wallet generation per transaction, solo-developed.",
    techStack: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/Chidi09/fluxpay-repo-link-if-any",
    featured: false,
  },
  {
    slug: "smart-theming-engine",
    title: "Smart Theming Engine",
    category: "AI Tool",
    description:
      "AI-powered engine analyzing visuals to generate automatic UI themes, built solo.",
    techStack: ["Python", "AI/ML"],
    githubUrl: "https://github.com/Chidi09/smart-theming-engine",
    featured: false,
  },
  {
    slug: "campus-manager",
    title: "Campus Manager",
    category: "Management",
    description:
      "Comprehensive system for managing campus events and tasks, developed solo using Flask.",
    techStack: ["Python", "Flask"],
    githubUrl: "https://github.com/Chidi09/campus-event-manager",
    featured: false,
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectCategories(): string[] {
  return [...new Set(projects.map((p) => p.category))];
}

export function getProjectScreenshotUrl(liveUrl: string): string {
  // Microlink free-tier limits can return ERATE and break previews.
  // Thum.io returns a direct image URL suitable for <img src>.
  return `https://image.thum.io/get/width/1280/noanimate/${liveUrl}`;
}

export function getProjectPreviewImage(project: Project): string {
  if (project.previewImage) {
    return project.previewImage;
  }

  if (project.liveUrl) {
    return getProjectScreenshotUrl(project.liveUrl);
  }

  return "";
}
