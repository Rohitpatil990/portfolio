export type Project = {
  slug: string
  index: string
  name: string
  shortLabel: string
  category: string
  featured?: boolean
  summary: string
  description: string
  stack: string[]
  highlights: string[]
  thumbnail: string
  repository: string
  live?: string
  liveLabel?: string
  architecture?: string
  note?: string
}

export type ClientProject = {
  slug: string
  name: string
  location: string
  description: string
  image: string
  imageAlt: string
  technologies: string[]
  url: string
}

export type ExperienceEntry = {
  period: string
  role: string
  organisation: string
  type: string
  summary: string
  technologies?: string[]
  links?: { label: string; status: 'merged' | 'closed'; url: string }[]
}

export type AchievementEntry = {
  id: string
  stat: string
  title: string
  org: string
  description: string
  theme: 'cream' | 'navy' | 'espresso' | 'charcoal'
  column: 'left' | 'right'
}

export type EducationEntry = {
  period: string
  level: string
  qualification: string
  institution: string
  detail: string
}

export type SkillCategory = {
  title: string
  items: string[]
}

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  name: 'Rohit Patil',
  firstName: 'Rohit',
  lastName: 'Patil',
  roleLeft: 'Backend Engineer',
  roleRight: 'Java & Distributed Systems',
  location: 'Mumbai, India',
  coordinates: '19.0760° N, 72.8777° E',
  githubUsername: 'Rohitpatil990',
  email: 'rohitpa0417@gmail.com',
  summary:
    'I engineer reliable backend services in Java and Spring Boot, reason through concurrency and data consistency, and sharpen fundamentals daily through competitive programming.',
  resumeUrl: 'https://drive.google.com/file/d/1tBnMozVg9uiHGperKXOv7MIUNvgfznvh/view?usp=drive_link',
  social: {
    github: 'https://github.com/Rohitpatil990/',
    linkedin: 'https://www.linkedin.com/in/rohitpatil990/',
    leetcode: 'https://leetcode.com/u/rohit_patil_897/',
    email: 'mailto:rohitpa0417@gmail.com',
  },
}

/**
 * Verified against Rohitpatil990's public GitHub repositories and latest 2026 resume.
 */
export const projects: Project[] = [
  {
    slug: 'jobwallah',
    index: '01',
    name: 'JobWallah',
    shortLabel: 'JOBWALLAH',
    category: 'Full-Stack · Career Platform',
    featured: true,
    summary: 'Java 21 Spring Boot career platform with 10-table Flyway schema & PDF resume export.',
    description:
      'Career platform uniting a React 19 SPA with a Java 21 / Spring Boot API for resume building, PDF export, SerpAPI Google Jobs search, application tracking, and Gemini analysis.',
    stack: ['Java 21', 'Spring Boot', 'MySQL 8 / TiDB', 'Flyway', 'React 19', 'JWT', 'Docker'],
    highlights: [
      'Migrated Node.js/MongoDB backend to Java 21 Spring Boot (27/27 tests passing) with a 10-table Flyway schema.',
      'Validated Gemini structured output after PDFBox extraction to block malformed AI resume match scores.',
      'Google Jobs search via SerpAPI with HTTPS-only apply links and server-side quota enforcement.',
    ],
    thumbnail: publicAsset('images/projects/jobwallah.svg'),
    repository: 'https://github.com/Rohitpatil990/JobWallah',
    live: 'https://jobwallah-frontend-co4l.onrender.com/',
    liveLabel: 'Live Preview',
    note: 'Optional integrations (SerpAPI, Gemini, Razorpay, SMTP) require server-side keys.',
  },
  {
    slug: 'codemitra',
    index: '02',
    name: 'CodeMitra',
    shortLabel: 'CODEMITRA',
    category: 'Backend · Security & AI',
    featured: true,
    summary: 'AI LeetCode assistant with Redis Lua rate limiting & single-use JWT rotation.',
    description:
      'Pairs a Java 21 / Spring Boot 3.5 API with a Chrome Extension MV3 providing hints, debugging, explanations, complexity analysis, and DSA pattern detection.',
    stack: ['Java 21', 'Spring Boot 3.5', 'MongoDB 7', 'Redis 7', 'Chrome MV3', 'JWT', 'Gemini API'],
    highlights: [
      '5 Gemini coding features (54/54 backend & 14/14 extension tests passing) migrated to Java 21 Spring Boot.',
      'Single-use hashed refresh-token rotation with conditional MongoDB updates and CSRF cookie protection.',
      'Atomic Redis Lua rate limiting (20/min per IP) and 24-hour SHA-256 response caching.',
    ],
    thumbnail: publicAsset('images/projects/codemitra.svg'),
    repository: 'https://github.com/Rohitpatil990/CodeMitra-SpringBoot',
  },
  {
    slug: 'upi-mesh-pro',
    index: '03',
    name: 'UPI Mesh Pro',
    shortLabel: 'UPI MESH PRO',
    category: 'Distributed Systems · Fintech',
    featured: true,
    summary: 'Offline-first payment ingestion prototype with hybrid encryption & idempotency.',
    description:
      'Explores safe payment packet ingestion across untrusted relays with cryptographic envelopes, duplicate prevention, durable retries, and containerized deployment.',
    stack: ['Java 17', 'Spring Boot 3.3', 'PostgreSQL 16', 'React 18', 'Docker', 'Kubernetes', 'Prometheus'],
    highlights: [
      'Prevented duplicate settlement across 3 concurrent simulated bridges via SHA-256 idempotency & optimistic locks.',
      'RSA-OAEP + AES-256-GCM encryption with DB-backed queue retrying up to 5 times (capped jittered backoff).',
      'Packaged with Docker Compose, Kubernetes manifests, Prometheus metrics, and fraud checks.',
    ],
    thumbnail: publicAsset('images/projects/upi-mesh-pro.svg'),
    repository: 'https://github.com/Rohitpatil990/upi-mesh-pro',
    architecture: publicAsset('images/architecture/upi-mesh-architecture.svg'),
    note: 'Mesh forwarding is simulated on the backend; no native Bluetooth/Wi-Fi Direct radio.',
  },
  {
    slug: 'vectordb-java',
    index: '04',
    name: 'VectorDB-Java',
    shortLabel: 'VECTORDB-JAVA',
    category: 'Search · Systems Engineering',
    featured: true,
    summary: 'Java vector search engine comparing HNSW, KD-Tree, and brute force with Ollama RAG.',
    description:
      'Nearest-neighbor vector database built from scratch in Java behind a REST API, paired with a local Retrieval-Augmented Generation pipeline powered by Ollama.',
    stack: ['Java', 'HNSW', 'KD-Tree', 'Ollama', 'REST API', 'JavaScript'],
    highlights: [
      'Benchmarks HNSW, KD-Tree, and brute-force across cosine, Euclidean, and Manhattan metrics.',
      'HTTP REST API for insert, delete, search, benchmarking, and HNSW layer inspection.',
      'Local 768D Ollama embeddings indexed with HNSW for grounded question answering.',
    ],
    thumbnail: publicAsset('images/projects/vectordb-java.svg'),
    repository: 'https://github.com/Rohitpatil990/VectorDB-Java',
    architecture: publicAsset('images/architecture/vectordb-architecture.svg'),
  },
  {
    slug: 'frcrce-events',
    index: '05',
    name: 'FRCRCE Events',
    shortLabel: 'FRCRCE EVENTS',
    category: 'Full-Stack · Campus Platform',
    summary: 'Role-based event portal with approvals, waitlists, attendance & PDF certificates.',
    description:
      'Campus event management platform supporting administrators, faculty coordinators, and students with capacity-aware registration and automated PDF certificates.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'PDFKit'],
    highlights: [
      'Role-based proposal and approval workflows for admins, faculty, and students.',
      'Capacity-aware registration with waitlists and attendance tracking.',
      'Automated PDF certificate generation using PDFKit.',
    ],
    thumbnail: publicAsset('images/projects/frcrce-events.svg'),
    repository: 'https://github.com/Rohitpatil990/frcrce-events',
    live: 'https://frcrce-events.vercel.app',
    liveLabel: 'Live Preview',
  },
  {
    slug: 'deepfake-trust-platform',
    index: '06',
    name: 'Deepfake Trust Platform',
    shortLabel: 'DEEPFAKE TRUST',
    category: 'AI · Media Analysis',
    summary: 'Multi-modal authenticity prototype with Grad-CAM overlays & SHA-256 metadata.',
    description:
      'Experimental prototype combining ResNet50 image inspection, video-frame sampling, and audio-feature analysis with explainability heatmaps.',
    stack: ['Python', 'FastAPI', 'PyTorch', 'OpenCV', 'Librosa'],
    highlights: [
      'ResNet50 image inspection paired with Grad-CAM explainability heatmaps.',
      'Video-frame sampling and acoustic feature inspection pipelines.',
      'Weighted trust score with SHA-256 integrity metadata.',
    ],
    thumbnail: publicAsset('images/projects/deepfake-trust.svg'),
    repository: 'https://github.com/Rohitpatil990/deepfake-trust-platform',
    note: 'Experimental prototype — not a certified forensic tool.',
  },
]

export const clientProjects: ClientProject[] = [
  {
    slug: 'core-cafe',
    name: 'Core Cafe',
    location: 'Kalwa West · Thane',
    description: 'Brand-forward cafe website combining food photography, menu discovery, and location details.',
    image: publicAsset('images/clients/core-cafe.webp'),
    imageAlt: 'Core Cafe website preview with green brand palette and food photography',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    url: 'https://corecafe.in/',
  },
  {
    slug: 'kaffee-nation',
    name: 'The Kaffee Nation',
    location: 'Kalyan & Ambernath',
    description: 'Multi-location cafe site with branch pages, menu browsing, takeaway links, and loyalty club.',
    image: publicAsset('images/clients/kaffee-nation-interior.webp'),
    imageAlt: 'Interior mural and botanical wall inside The Kaffee Nation',
    technologies: ['React', 'Vite', 'Responsive UI'],
    url: 'https://kaffee-nation.vercel.app/',
  },
  {
    slug: 'morya-misal',
    name: 'Morya Misal',
    location: 'Kalwa · Thane',
    description: 'Restaurant site showcasing Maharashtrian dishes, browsable menu, and WhatsApp ordering.',
    image: publicAsset('images/clients/morya-misal-dish.webp'),
    imageAlt: 'Misal pav dish featured on the Morya Misal website',
    technologies: ['React', 'Vite', 'WhatsApp Ordering'],
    url: 'https://morya-misal.vercel.app/',
  },
]

export const experience: ExperienceEntry[] = [
  {
    period: 'May 2026 — Jul 2026',
    role: 'Web Developer Intern',
    organisation: 'Fostride Technologies',
    type: 'Internship',
    summary:
      'Shipped manager and staff workflows for PULSE, an IoT waste-monitoring dashboard — device mapping, alert handling, worker assignment, route management, and middleware route protection.',
    technologies: ['React', 'Next.js', 'TypeScript'],
  },
  {
    period: 'Jun 2025 — Jul 2025',
    role: 'Open-Source Contributor',
    organisation: 'AnkiDroid',
    type: 'Open Source',
    summary:
      'Replaced the deprecated kotlinOptions JVM target setting with the Kotlin compilerOptions DSL in AnkiDroid’s Gradle build, merged into the main branch.',
    technologies: ['Android', 'Gradle', 'Kotlin DSL'],
    links: [
      {
        label: 'PR #19844 · compilerOptions DSL',
        status: 'merged',
        url: 'https://github.com/ankidroid/Anki-Android/pull/19844',
      },
      {
        label: 'PR #19849 · TabLayout extension',
        status: 'closed',
        url: 'https://github.com/ankidroid/Anki-Android/pull/19849',
      },
      {
        label: 'PR #19858 · WebView cookie cleanup',
        status: 'closed',
        url: 'https://github.com/ankidroid/Anki-Android/pull/19858',
      },
    ],
  },
  {
    period: 'Jan 2024 — Mar 2024',
    role: 'Software Development Intern',
    organisation: 'Ekeeda.com',
    type: 'Internship',
    summary:
      'Delivered employee, attendance, and payroll backend modules on a 3NF-normalised MySQL schema using Java/JDBC, and identified N+1 query bottlenecks via query-plan analysis.',
    technologies: ['Java', 'MySQL', 'JDBC'],
  },
]

export const achievements: AchievementEntry[] = [
  {
    id: 'widgetai',
    stat: 'WINNER',
    title: 'WidgetAI Hackathon',
    org: 'First Place',
    description: 'Awarded 1st place for building and shipping a working AI-powered product.',
    theme: 'cream',
    column: 'left',
  },
  {
    id: 'sih-2025',
    stat: 'FINALIST',
    title: 'Smart India Hackathon 2025',
    org: 'Ministry of Education',
    description: 'Selected as a national finalist representing Fr. Conceicao Rodrigues College of Engineering.',
    theme: 'navy',
    column: 'right',
  },
  {
    id: 'vjti',
    stat: '2ND / 200+',
    title: 'VJTI HackXcelerate',
    org: 'VJTI Mumbai',
    description: 'Runner-up placement among 200+ competing teams/participants.',
    theme: 'espresso',
    column: 'left',
  },
  {
    id: 'leetcode-knight',
    stat: '1,644',
    title: 'LeetCode Knight',
    org: 'Top 19.33% Globally',
    description: '347 problems solved in Java with a 247-day max streak across 9 rated contests.',
    theme: 'charcoal',
    column: 'right',
  },
  {
    id: 'diploma-topper',
    stat: '9.01 / 10',
    title: 'Diploma Top 5%',
    org: 'Balasaheb Mhatre Polytechnic',
    description: 'Computer Engineering college & department topper and scholarship recipient.',
    theme: 'navy',
    column: 'left',
  },
  {
    id: 'ankidroid-merged',
    stat: 'MERGED PR',
    title: 'AnkiDroid Open Source',
    org: 'Kotlin Gradle DSL',
    description: 'PR #19844 merged upstream migrating deprecated kotlinOptions JVM target configuration.',
    theme: 'cream',
    column: 'right',
  },
]

export const education: EducationEntry[] = [
  {
    period: 'Aug 2025 — Jun 2028',
    level: 'Undergraduate · Expected 2028',
    qualification: 'B.Tech in Electronics & Computer Science (Lateral Entry)',
    institution: 'Fr. Conceicao Rodrigues College of Engineering, Mumbai',
    detail: 'CGPA: 8.38 / 10',
  },
  {
    period: 'Aug 2022 — May 2025',
    level: 'Diploma · Computer Engineering',
    qualification: 'Diploma in Computer Engineering',
    institution: 'Balasaheb Mhatre Polytechnic, Thane',
    detail: 'GPA: 9.01 / 10 (90.11%) · Institute Rank: Top 5% · Scholarship Recipient',
  },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    items: ['Java', 'Python', 'C/C++', 'SQL', 'JavaScript', 'TypeScript', 'Kotlin'],
  },
  {
    title: 'Core CS',
    items: ['Data Structures & Algorithms', 'OOP', 'Operating Systems', 'DBMS', 'Complexity Analysis'],
  },
  {
    title: 'Backend',
    items: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'FastAPI', 'REST APIs'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL / TiDB', 'MongoDB', 'Redis', 'Firebase'],
  },
  {
    title: 'Distributed Systems',
    items: ['Concurrency', 'Idempotency', 'Optimistic Locking', 'Retry with Backoff', 'Hybrid Encryption'],
  },
  {
    title: 'AI & Search',
    items: ['Embeddings', 'HNSW', 'KD-Tree', 'RAG', 'Ollama'],
  },
  {
    title: 'Tools',
    items: ['Git', 'Docker', 'Kubernetes', 'Prometheus', 'JUnit 5', 'Flyway'],
  },
  {
    title: 'Web & Mobile',
    items: ['React', 'Next.js', 'Android'],
  },
]
