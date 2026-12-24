import { 
  ProfileData, 
  MetricItem, 
  Project, 
  ExperienceItem, 
  SkillCategory, 
  EducationItem, 
  CertificationItem, 
  LanguageItem 
} from '../types/portfolio';

export const profileData: ProfileData = {
  name: "Jesús Rodolfo Gil Farías",
  handle: "@Jrgil20",
  location: {
    es: "Caracas, Venezuela",
    en: "Caracas, Venezuela"
  },
  availability: {
    es: "Caracas · presencial, híbrido o remoto",
    en: "Caracas · on-site, hybrid or remote"
  },
  headline: {
    es: "Ingeniero de Software | Backend & Full-Stack (TypeScript / Python) | Sistemas de IA",
    en: "Software Engineer | Backend & Full-Stack (TypeScript / Python) | AI Systems"
  },
  heroPitch: {
    es: "Ingeniero de Software enfocado en Backend y Sistemas de IA. Carga académica 100% completada en Ingeniería Informática (UCAB), disponibilidad full-time desde enero 2027. Despliego sistemas en producción para clientes en EE. UU. con TypeScript, Supabase y PostgreSQL, y entreno Small Language Models locales con validación estática AST.",
    en: "Software Engineer focused on Backend and AI Systems. Coursework completed in Informatics Engineering at UCAB, available full-time from January 2027. I ship production systems for US clients with TypeScript, Supabase and PostgreSQL, and fine-tune local Small Language Models with deterministic AST validation."
  },
  fullAbout: {
    es: "Trabajo donde el backend se encuentra con la IA: backends orientados a eventos (Node.js, FastAPI, Postgres con RLS, webhooks idempotentes) y modelos pequeños que corren offline con verificación simbólica. Gané el 1.er lugar en Venezuela en Platanus Hack 26 y quedé #11 de 48 equipos en Ejecución en la final de Santiago. Complemento con base algorítmica (ICPC), experiencia enterprise (IBM Z/COBOL) y organización de comunidades técnicas: 3 ediciones de GitHub Copilot Dev Days en la UCAB.",
    en: "I work where backend meets AI: event-driven backends (Node.js, FastAPI, Postgres with RLS, idempotent webhooks) and small models that run offline with symbolic verification. I won 1st place in Venezuela at Platanus Hack 26 and ranked #11 of 48 teams in Execution at the Santiago finals. Backed by an algorithmic foundation (ICPC), enterprise experience (IBM Z/COBOL), and community leadership: three editions of GitHub Copilot Dev Days at UCAB."
  },
  photoUrl: "https://avatars.githubusercontent.com/u/131034722?v=4",
  email: "fariasjr223@gmail.com",
  cvUrl: "https://docs.google.com/document/d/1VOtDRbTGxaQUJtbw2aaPBhi8RrvP40BUqQlf_g_mJDk/edit?usp=sharing",
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/Jrgil20",
      icon: "Github",
      handle: "Jrgil20"
    },
    {
      name: "Hugging Face",
      url: "https://huggingface.co/jrgil",
      icon: "ExternalLink",
      handle: "jrgil"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/jesusgil-engineer",
      icon: "Linkedin",
      handle: "jesusgil-engineer"
    },
    {
      name: "Codeforces",
      url: "https://codeforces.com/profile/Jrgil20",
      icon: "Terminal",
      handle: "Jrgil20"
    },
    {
      name: "Credly",
      url: "https://www.credly.com/badges/d5bba642-e9df-4598-9ff4-f0d94eddcb06",
      icon: "Award",
      handle: "GitHub Certified"
    },
    {
      name: "Telegram",
      url: "https://t.me/Jr_Gil",
      icon: "Send",
      handle: "@Jr_Gil"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/jrg20_u",
      icon: "Instagram",
      handle: "@jrg20_u"
    }
  ]
};

export const impactMetrics: MetricItem[] = [
  {
    id: "platanus-hack-26",
    value: "1.º VE",
    label: {
      es: "Platanus Hack 26 · #11/48 en Ejecución",
      en: "Platanus Hack 26 · #11/48 in Execution"
    },
    description: {
      es: "1.er lugar en Venezuela con mus3o; #11 de 48 equipos en Ejecución en la final presencial de Santiago de Chile, sobre una simulación Monte Carlo de 52 comunas.",
      en: "1st place in Venezuela with mus3o; #11 of 48 teams in Execution at the Santiago finals, built on a Monte Carlo simulation across 52 communes."
    },
    highlight: "Hackathon Victory"
  },
  {
    id: "github-contributions",
    value: "+1,480",
    label: {
      es: "Contribuciones en GitHub (Último Año)",
      en: "GitHub Contributions (Past Year)"
    },
    description: {
      es: "~1.1k commits, 392 Pull Requests, 123 Issues y colaboración en +35 repositorios.",
      en: "~1.1k commits, 392 Pull Requests, 123 Issues, and active collaboration across 35+ repositories."
    },
    highlight: "High Output",
    sourceUrl: "https://github.com/Jrgil20"
  },
  {
    id: "github-rank-vzla",
    value: "Top 25",
    label: {
      es: "Desarrollador más Activo en Venezuela",
      en: "Most Active Developer in Venezuela"
    },
    description: {
      es: "Posicionado entre los programadores con mayor actividad pública en committers.top.",
      en: "Ranked among the top most active public GitHub contributors in Venezuela on committers.top."
    },
    highlight: "National Rank",
    sourceUrl: "https://committers.top/venezuela.html"
  },
  {
    id: "hackathons",
    value: "2× 1.º",
    label: {
      es: "Hackathones · Top 27 LATAM",
      en: "Hackathons · Top 27 LATAM"
    },
    description: {
      es: "Ganador SolucionaLab (IA/NLP 2025) y Top 27 LATAM en Dev3pack Global Hackathon (Solana Web3 2026).",
      en: "1st Place at SolucionaLab (AI/NLP 2025) and Top 27 LATAM at Dev3pack Global Hackathon (Solana Web3 2026)."
    },
    highlight: "Competitive Builder"
  },
  {
    id: "copilot-dev-days",
    value: "3",
    label: {
      es: "Ediciones de GitHub Copilot Dev Days",
      en: "GitHub Copilot Dev Days editions"
    },
    description: {
      es: "Lead Organizer de 3 ediciones completadas: agenda técnica, laboratorios de ingeniería con IA y CTFs de revisión de código y seguridad.",
      en: "Lead Organizer of 3 completed editions: technical agenda, AI engineering labs, and code review/security CTFs."
    },
    highlight: "Community Leadership"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: {
      es: "Lenguajes Principales",
      en: "Core Languages"
    },
    skills: [
      "TypeScript",
      "Python",
      "JavaScript",
      "SQL",
      "Java",
      "C",
      "C++",
      "C# (.NET 10)",
      "Go",
      "COBOL (básico)"
    ]
  },
  {
    id: "backend-db",
    title: {
      es: "Backend & Bases de Datos",
      en: "Backend & Databases"
    },
    skills: [
      "Node.js",
      "Express",
      "FastAPI",
      "APIs REST",
      "OIDC / Keycloak",
      "PostgreSQL",
      "Supabase (RLS, Edge Functions)",
      "MySQL",
      "Cloudflare Workers",
      "Docker",
      "Clean Architecture",
      "DDD"
    ]
  },
  {
    id: "ai-agents",
    title: {
      es: "IA Aplicada & Sistemas",
      en: "Applied AI & Systems"
    },
    skills: [
      "LLMs / SLMs",
      "VLM",
      "LoRA / QLoRA",
      "GGUF / llama.cpp",
      "Servidores MCP",
      "Agent Skills",
      "RAG",
      "Validación AST",
      "Agentes y orquestación",
      "Azure AI Foundry"
    ]
  },
  {
    id: "frontend",
    title: {
      es: "Frontend & Ecosistema Web",
      en: "Frontend & Web Ecosystem"
    },
    skills: [
      "React 18",
      "Tailwind CSS",
      "Vite",
      "HTML5",
      "CSS3",
      "Diseño Responsive & Mobile-First"
    ]
  },
  {
    id: "web3",
    title: {
      es: "Web3 & Blockchain",
      en: "Web3 & Blockchain"
    },
    skills: [
      "Solana",
      "Avalanche (Fuji Testnet)",
      "Contratos Inteligentes (Solidity)",
      "Ethers.js",
      "AvalancheJS",
      "Integración de Wallets (MetaMask)"
    ]
  },
  {
    id: "systems-cs",
    title: {
      es: "Sistemas, Ciencias de la Computación & DevOps",
      en: "Systems, Computer Science & DevOps"
    },
    skills: [
      "Algoritmos y Estructuras de Datos (ICPC)",
      "Programación Orientada a Objetos (POO)",
      "TDD (Test-Driven Development)",
      "Playwright (E2E)",
      "ESP32 / Sistemas Embebidos",
      "Memoria Dinámica & Gestión de Punteros",
      "Arquitectura de Computadores",
      "Seguridad de Redes",
      "Git & GitHub Workflows",
      "Docker",
      "Bash",
      "Linux"
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "zivo",
    title: "Zivo — Order Tracking Platform",
    headline: {
      es: "Backend en Producción para Cliente de EE. UU. (Ortega Dry Cleaners)",
      en: "Production Backend for a US Client (Ortega Dry Cleaners)"
    },
    description: {
      es: "Plataforma de rastreo de órdenes y notificaciones transaccionales SMS/WhatsApp para una tintorería en Estados Unidos, desplegada y operando en producción.",
      en: "Order-tracking and transactional SMS/WhatsApp notification platform for a US dry-cleaning business, deployed and running in production."
    },
    highlights: [
      {
        es: "Backend: Supabase Edge Functions con TypeScript, PostgreSQL y Row-Level Security por cliente.",
        en: "Backend: Supabase Edge Functions with TypeScript, PostgreSQL, and per-tenant Row-Level Security."
      },
      {
        es: "Integridad: webhooks idempotentes y lookup de órdenes mediante tokens criptográficos.",
        en: "Integrity: idempotent webhooks and order lookup through cryptographic tokens."
      },
      {
        es: "Mensajería: Twilio con cumplimiento A2P para notificaciones transaccionales en EE. UU.",
        en: "Messaging: Twilio with A2P compliance for transactional notifications in the US."
      }
    ],
    categories: ["backend-fullstack"],
    stack: ["TypeScript", "Supabase Edge Functions", "PostgreSQL", "RLS", "Twilio", "A2P"],
    liveUrl: "https://ortegadrycleaners.com",
    badge: {
      type: "private",
      label: {
        es: "Código privado · en producción",
        en: "Private code · in production"
      }
    }
  },
  {
    id: "devsecops-local",
    title: "DevSecOps Local",
    headline: {
      es: "Asistente DevSecOps 100 % Local sobre NVIDIA DGX Spark",
      en: "100% Local DevSecOps Assistant on NVIDIA DGX Spark"
    },
    description: {
      es: "Asistente de ingeniería de software y revisión de PRs/arquitectura que corre 100 % local sobre DGX Spark, integrando LLM local, VLM, MCP, RAG, LoRA y seguridad adversarial.",
      en: "Software engineering and PR/architecture review assistant running 100% locally on DGX Spark, integrating local LLM, VLM, MCP, RAG, LoRA, and adversarial security."
    },
    highlights: [
      {
        es: "Calidad y seguridad: 318 tests en TypeScript + 57 en Python, suite adversarial 45/45 y E2E de los 6 pilares verificado.",
        en: "Quality & security: 318 TypeScript tests + 57 Python tests, 45/45 adversarial suite, and verified 6-pillar E2E pipeline."
      },
      {
        es: "Evaluación rigurosa: comparación base vs LoRA documentada (resultado negativo); mantiene modelo 4B base + router 9B.",
        en: "Rigorous evaluation: documented base vs LoRA benchmark (negative result); keeps 4B base model + 9B router."
      },
      {
        es: "Operación local: modo offline --mock y lanzamiento en DGX Spark levantando los 6 servicios en ~5 s.",
        en: "Local-first runtime: offline --mock mode and DGX Spark launcher bringing up all 6 services in ~5 s."
      }
    ],
    categories: ["ai-agents", "cybersecurity", "backend-fullstack"],
    stack: ["TypeScript", "Python", "MCP", "RAG", "LoRA", "VLM", "Docker"],
    repoUrl: "https://github.com/Jrgil20/devsecops-local"
  },
  {
    id: "edge-clean-copilot",
    title: "Edge Clean Copilot 1.5B",
    headline: {
      es: "SLM Local + Validador Simbólico de Arquitectura",
      en: "Local SLM + Symbolic Architecture Validator"
    },
    description: {
      es: "Modelo de código de 1.5B parámetros afinado con LoRA, cuantizado a 4 bits y acoplado a un validador AST que impone Clean Architecture sin conexión.",
      en: "1.5B-parameter code model fine-tuned with LoRA, quantized to 4 bits, and paired with an AST validator that enforces Clean Architecture offline."
    },
    highlights: [
      {
        es: "Entrenamiento: QLoRA sobre Qwen2.5-Coder-1.5B en NVIDIA DGX Spark.",
        en: "Training: QLoRA on Qwen2.5-Coder-1.5B on an NVIDIA DGX Spark."
      },
      {
        es: "Inferencia: GGUF Q4_K_M para Ollama / llama.cpp en hardware de consumo.",
        en: "Inference: Q4_K_M GGUF for Ollama / llama.cpp on consumer hardware."
      },
      {
        es: "Verificación: el modelo propone, el AST decide; imports fuera de capa se rechazan de forma determinista.",
        en: "Verification: the model proposes, the AST decides; out-of-layer imports are rejected deterministically."
      }
    ],
    categories: ["ai-agents", "backend-fullstack"],
    stack: ["Python", "LoRA / QLoRA", "Qwen2.5-Coder", "GGUF", "llama.cpp", "AST"],
    repoUrl: "https://github.com/Jrgil20/edge-clean-copilot",
    liveUrl: "https://huggingface.co/jrgil/edge-clean-copilot-1.5b-gguf"
  },
  {
    id: "mus3o-platanus",
    title: "mus3o — Palacio de la Memoria 3D",
    headline: {
      es: "1.er Lugar Venezuela · Platanus Hack 26",
      en: "1st Place Venezuela · Platanus Hack 26"
    },
    description: {
      es: "Palacio de la memoria 3D en React Three Fiber con un DSL espacial propio y un motor Monte Carlo para simular 52 comunas en 36 horas.",
      en: "3D memory palace built with React Three Fiber, a custom spatial DSL, and a Monte Carlo engine simulating 52 communes in 36 hours."
    },
    highlights: [
      {
        es: "Competencia: 1.er lugar nacional en Venezuela y clasificación a la final presencial en Santiago de Chile.",
        en: "Competition: 1st place nationally in Venezuela and qualification to the on-site finals in Santiago, Chile."
      },
      {
        es: "Resultado: #11 de 48 equipos (Top 23%) en Ejecución sobre 52 comunas.",
        en: "Result: #11 of 48 teams (Top 23%) in Execution across 52 communes."
      },
      {
        es: "Ejecución: decisiones de alcance y arquitectura tomadas y defendidas en 36 horas.",
        en: "Execution: scope and architecture decisions made and defended within 36 hours."
      }
    ],
    categories: ["systems-algorithms"],
    stack: ["React Three Fiber", "TypeScript", "DSL espacial", "Monte Carlo"],
    badge: {
      type: "hackathon",
      label: {
        es: "1.er lugar Venezuela",
        en: "1st place Venezuela"
      }
    }
  },
  {
    id: "watchdog-cadena-frio",
    title: "Watchdog Cadena de Frío (ESP32-S3)",
    headline: {
      es: "Monitor Embebido Fuera de Banda con Corte Fail-Safe",
      en: "Out-of-Band Embedded Monitor with Fail-Safe Cut"
    },
    description: {
      es: "Sistema embebido autónomo en ESP32-S3 (LCDWiki ES3C35P) sin superficie de red que vigila temperatura y corta físicamente la carga por relé ante sobrecalentamiento sostenido.",
      en: "Autonomous ESP32-S3 (LCDWiki ES3C35P) embedded watchdog with zero network surface that monitors temperature and physically cuts power via relay on sustained overheating."
    },
    highlights: [
      {
        es: "Aislamiento estricto: sin Wi-Fi, Bluetooth, REST ni MQTT; desbloqueo exclusivamente físico mediante PIN en pantalla táctil.",
        en: "Strict isolation: no Wi-Fi, Bluetooth, REST, or MQTT; physical-only reset via PIN on the capacitive touchscreen."
      },
      {
        es: "Firmware determinista: máquina de estados no bloqueante con millis(), ventana continua de 5 s (≥ 28.0 °C) y arranque seguro NC.",
        en: "Deterministic firmware: non-blocking FSM with millis(), continuous 5 s window (≥ 28.0 °C), and safe NC relay startup."
      },
      {
        es: "Validación: probado en simulación (Wokwi) y hardware real con sensor DHT11, relé 5 V, pantalla QSPI y alarma I2S.",
        en: "Validation: verified in Wokwi simulation and real hardware with DHT11 sensor, 5 V relay, QSPI display, and I2S alarm."
      }
    ],
    categories: ["systems-algorithms", "cybersecurity"],
    stack: ["C++", "ESP32-S3", "Embedded Systems", "Fail-Safe", "FSM", "C"],
    repoUrl: "https://github.com/Jrgil20/watchdog-cadena-frio"
  },
  {
    id: "techcorp-sso-demo",
    title: "TechCorp SSO Demo (Keycloak + OIDC)",
    headline: {
      es: "PoC de Single Sign-On, Back-Channel Logout y E2E",
      en: "Single Sign-On PoC, Back-Channel Logout & E2E"
    },
    description: {
      es: "Prueba de concepto de SSO entre dos apps Express aisladas (app-rrhh y app-soporte) usando Keycloak 26.8.4 como IdP centralizado con OIDC Authorization Code Flow.",
      en: "SSO proof of concept across two isolated Express apps (app-rrhh and app-soporte) using Keycloak 26.8.4 as a centralized IdP with OIDC Authorization Code Flow."
    },
    highlights: [
      {
        es: "Protocolo real: Authorization Code Flow, cookies independientes por app, inspección de claims JWT y Single Logout back-channel.",
        en: "Real protocol: Authorization Code Flow, independent per-app cookies, live JWT claim inspection, and OIDC Back-Channel Single Logout."
      },
      {
        es: "Resiliencia: degradación controlada (503) ante caídas de Keycloak con endpoints /healthz y /readyz.",
        en: "Resilience: graceful degradation (503) during Keycloak outages with /healthz and /readyz health checks."
      },
      {
        es: "Calidad: pruebas unitarias (node:test), integración y E2E con Playwright ejecutadas en GitHub Actions.",
        en: "Quality: unit tests (node:test), integration, and Playwright E2E tests running in GitHub Actions."
      }
    ],
    categories: ["cybersecurity", "backend-fullstack"],
    stack: ["Keycloak", "OIDC", "Express", "Playwright", "Docker Compose", "Node.js"],
    repoUrl: "https://github.com/Jrgil20/techcorp-sso-demo",
    stars: 1
  },
  {
    id: "simio-agent-toolkit",
    title: "simio-agent-toolkit",
    headline: {
      es: "Mini-MCP en C#/.NET 10, CLI Inspector y Skill para Simio",
      en: "C#/.NET 10 Mini-MCP, CLI Inspector & Skill for Simio"
    },
    description: {
      es: "Toolkit portable para operar Simio 20.290 desde agentes de IA: servidor MCP stdio sobre SimioAPI.dll sin dependencias NuGet externas, CLI inspector (SimioProbe) y skill portable.",
      en: "Portable toolkit to operate Simio 20.290 from AI agents: zero-NuGet stdio MCP server over SimioAPI.dll, CLI inspector (SimioProbe), and portable agent skill."
    },
    highlights: [
      {
        es: "Servidor MCP (2024-11-05): 5 tools (list_models, validate, inspect, set_properties y run_experiment) sobre JSON-RPC 2.0.",
        en: "MCP server (2024-11-05): 5 tools (list_models, validate, inspect, set_properties, and run_experiment) over JSON-RPC 2.0."
      },
      {
        es: "Pruebas en CI: 33 pruebas automatizadas (motor, MCP stdio E2E y CLI E2E) ejecutadas contra stub de SimioAPI.",
        en: "CI test suite: 33 automated tests (engine, MCP stdio E2E, and CLI E2E) running against a custom SimioAPI stub."
      }
    ],
    categories: ["ai-agents", "systems-algorithms"],
    stack: ["C#", ".NET 10", "MCP", "SimioAPI.dll", "PowerShell"],
    repoUrl: "https://github.com/Jrgil20/simio-agent-toolkit"
  },
  {
    id: "contextreel",
    title: "ContextReel",
    headline: {
      es: "Creador de Videos Local Audio-First con Auto-Revisión",
      en: "Audio-First Local Video Studio with Self-Review Loop"
    },
    description: {
      es: "Pipeline local que transforma un brief en guion, voz neuronal (Kokoro), subtítulos, escenas HTML/CSS/GSAP y MP4 con HyperFrames y FFmpeg, sin prompts encadenados.",
      en: "Local pipeline turning a single brief into script, neural voice (Kokoro), captions, HTML/CSS/GSAP scenes, and MP4 via HyperFrames and FFmpeg without prompt chaining."
    },
    highlights: [
      {
        es: "Bucle de auto-revisión: valida guion, duración real (ffprobe), contraste WCAG y composición (hyperframes check --json), corrigiendo antes de renderizar.",
        en: "Self-review loop: checks script, real audio duration (ffprobe), WCAG contrast, and layout (hyperframes check --json), auto-fixing before render."
      },
      {
        es: "Estudio local: progreso en vivo por SSE, biblioteca persistente, 48 pruebas unitarias/servidor e integración de render real (v0.1.0).",
        en: "Local studio: live SSE progress, persistent library, 48 unit/server tests, and real render integration (v0.1.0)."
      }
    ],
    categories: ["ai-agents", "backend-fullstack"],
    stack: ["Node.js", "HyperFrames", "FFmpeg", "JavaScript", "Kokoro TTS", "SSE"],
    repoUrl: "https://github.com/Jrgil20/contextreel",
    stars: 2
  },
  {
    id: "dev-ai-toolkit",
    title: "dev-ai-toolkit",
    headline: {
      es: "Base Portable de Agent Skills y Adaptadores de Subagentes",
      en: "Portable Agent Skills & Subagent Adapters Base"
    },
    description: {
      es: "Fuente única de verdad de skills portables (estándar Agent Skills) y 5 adaptadores de subagentes para herramientas de desarrollo con IA como Claude Code, Cursor y Antigravity.",
      en: "Single source of truth for portable skills (Agent Skills spec) and 5 subagent adapters for AI coding tools including Claude Code, Cursor, and Antigravity."
    },
    highlights: [
      {
        es: "Verificación en 4 capas: pipeline anti-slop con análisis estático/arquitectura, revisión IA, property-based/mutation testing e integración real.",
        en: "4-layer verification: anti-slop pipeline covering static/architecture fitness checks, AI review, property-based/mutation testing, and real integration."
      },
      {
        es: "Calidad y mantenimiento: linter (skill_lint.py), framework de evals (eval_kit.py), telemetría local y CI mensual de vigencia (skills-health.yml).",
        en: "Quality & hygiene: skill linter (skill_lint.py), eval framework (eval_kit.py), local usage telemetry, and monthly CI staleness checks (skills-health.yml)."
      }
    ],
    categories: ["ai-agents", "cybersecurity"],
    stack: ["Shell", "Python", "Agent Skills", "AI Agents", "GitHub Actions"],
    repoUrl: "https://github.com/Jrgil20/dev-ai-toolkit",
    stars: 3
  },
  {
    id: "arrowmaze",
    title: "ArrowMaze",
    headline: {
      es: "Motor Algorítmico en Grafos & Flujos Agénticos (BDD/SDD)",
      en: "Directed-Graph Algorithmic Engine & Agentic Workflows (BDD/SDD)"
    },
    description: {
      es: "Motor lógico sobre grafos dirigidos con generación procedimental sin bloqueos muertos (deadlocks).",
      en: "Directed-graph algorithmic engine featuring procedural generation with guaranteed deadlock-free paths."
    },
    highlights: [
      {
        es: "Algoritmia: Búsqueda en anchura (BFS) y backtracking recursivo para garantizar caminos hamiltonianos parciales.",
        en: "Algorithms: Breadth-First Search (BFS) and recursive backtracking to guarantee partial Hamiltonian paths."
      },
      {
        es: "Arquitectura: Clean Architecture de 4 capas, Domain-Driven Design (DDD), patrón Command y AOP.",
        en: "Architecture: 4-layer Clean Architecture, Domain-Driven Design (DDD), Command pattern, and AOP."
      },
      {
        es: "Orquestación IA: Agentes guiados por BDD/SDD (Gherkin) para mitigar el decaimiento de restricciones (Constraint Decay).",
        en: "AI Orchestration: BDD/SDD (Gherkin) workflows orchestrating AI coding agents to mitigate Constraint Decay."
      }
    ],
    categories: ["ai-agents", "systems-algorithms", "backend-fullstack"],
    stack: [
      "Clean Architecture (4 capas)",
      "DDD",
      "AOP",
      "BDD/SDD (Gherkin)",
      "Grafos Dirigidos (BFS / Backtracking)",
      "Agentes IA"
    ],
    repoUrl: "https://github.com/NRC25783-G4-ArrowMaze"
  },
  {
    id: "smart-networking",
    title: "Smart-Networking",
    headline: {
      es: "dApp para Eventos Tech & AI Matchmaking (Top 27 LATAM)",
      en: "dApp for Tech Events & AI Matchmaking (Top 27 LATAM)"
    },
    description: {
      es: "Aplicación descentralizada (dApp) para transformar el networking de desarrolladores en eventos tecnológicos.",
      en: "Decentralized application (dApp) designed to enhance developer networking at tech events and hackathons."
    },
    highlights: [
      {
        es: "Web3 On-Chain: Registros de asistencia e interacciones verificables sobre la red Solana.",
        en: "Web3 On-Chain: Verifiable check-ins and credential records on Solana blockchain."
      },
      {
        es: "Emparejamiento IA: Algoritmo de matchmaking inteligente según perfiles técnicos, roles e intereses.",
        en: "AI Matchmaking: Intelligent AI matchmaking based on engineering stacks and interests."
      },
      {
        es: "Logro Competitivo: Posicionada en el Top 27 de toda Latinoamérica en el Dev3pack Global Hackathon (2026).",
        en: "Hackathon Standing: Ranked in the Top 27 across Latin America at Dev3pack Global Hackathon (2026)."
      }
    ],
    categories: ["web3", "ai-agents", "backend-fullstack"],
    stack: [
      "TypeScript",
      "Solana",
      "Web3",
      "React",
      "AI Matchmaking",
      "Tailwind CSS"
    ],
    liveUrl: "https://smart-networking.vercel.app",
    repoUrl: "https://github.com/Jrgil20/Smart-Networking-",
    badge: {
      type: "hackathon",
      label: {
        es: "Top 27 LATAM — Dev3pack",
        en: "Top 27 LATAM — Dev3pack"
      }
    }
  },
  {
    id: "nlp-agent-solucionalab",
    title: "Agente Inteligente NLP",
    headline: {
      es: "Automatización de Feedback & Detección de SLAs (1.er Lugar)",
      en: "Customer Feedback Automation & SLA Detection (1st Place)"
    },
    description: {
      es: "Agente inteligente NLP para análisis masivo de feedback de clientes y control de SLAs en tiempo real.",
      en: "Intelligent NLP agent automating customer feedback analysis and real-time SLA breach detection."
    },
    highlights: [
      {
        es: "Reconocimiento: Ganador del 1.er lugar en el SolucionaLab Hackathon (Mercantil Seguros, 2025).",
        en: "Recognition: 1st Place winner at SolucionaLab National Hackathon (Mercantil Seguros, 2025)."
      },
      {
        es: "IA & NLP: Orquestación mediante Azure AI Foundry, modelos LLM e ingeniería de prompts avanzada.",
        en: "AI & NLP: Orchestration using Azure AI Foundry, LLM models, and advanced prompt engineering."
      },
      {
        es: "Toma de Decisiones: Detección de patrones críticos y validación automática de incumplimientos operativos.",
        en: "Decision Support: Real-time critical pattern detection and automated operational SLA alerts."
      }
    ],
    categories: ["ai-agents", "backend-fullstack"],
    stack: [
      "Python",
      "Azure AI Foundry",
      "NLP",
      "LLMs",
      "Prompt Engineering",
      "Data Analysis"
    ],
    badge: {
      type: "award",
      label: {
        es: "1.er Lugar SolucionaLab | Código Privado",
        en: "1st Place SolucionaLab | Private Code"
      }
    }
  },
  {
    id: "etl-vinotinto-sentiment",
    title: "ETL Pipeline — Sentimiento Vinotinto",
    headline: {
      es: "Pipeline ETL Modular con Azure AI Foundry y Supabase",
      en: "Modular ETL Pipeline with Azure AI Foundry & Supabase"
    },
    description: {
      es: "Pipeline ETL distribuido en módulos (extracción, transformación, orquestación y scripts) para analizar el sentimiento de tweets sobre la selección de Venezuela.",
      en: "Modular ETL pipeline (extraction, transformation, orchestration, and integration scripts) analyzing sentiment of tweets about Venezuela's national football team."
    },
    highlights: [
      {
        es: "Extracción y carga: Node.js + Twitter API v2 hacia CSV y Supabase (tabla tweets_nosql).",
        en: "Extraction & load: Node.js + Twitter API v2 exporting to CSV and Supabase (tweets_nosql table)."
      },
      {
        es: "Transformación IA: Python (chat_app.py) con Azure AI Foundry / Azure OpenAI generando resultados JSON.",
        en: "AI transformation: Python (chat_app.py) powered by Azure AI Foundry / Azure OpenAI outputting JSON results."
      },
      {
        es: "Orquestación web: dashboard en React + Tailwind CSS conectado a un backend Express para ejecutar y monitorear el flujo.",
        en: "Web orchestration: React + Tailwind CSS dashboard backed by Express to trigger and monitor pipeline stages."
      }
    ],
    categories: ["backend-fullstack", "ai-agents"],
    stack: ["Node.js", "Python", "Azure AI Foundry", "Supabase", "Express", "React"],
    repoUrl: "https://github.com/Jrgil20/ETL_pipeline_vinotinto-sentiment"
  },
  {
    id: "icpc-notebook",
    title: "ICPC Notebook (C++20 & Python)",
    headline: {
      es: "Plantillas Probadas y Problemas Resueltos para ICPC",
      en: "Tested Competitive Programming Templates & Solutions"
    },
    description: {
      es: "Notebook de programación competitiva en C++20 y Python para la ICPC South America/North y el Regional Latinoamericano, con generación automática de PDF imprimible.",
      en: "Competitive programming notebook in C++20 and Python for ICPC South America/North and Latin American Regionals, with automated printable PDF generation."
    },
    highlights: [
      {
        es: "Cobertura: 10 secciones (00-base a 09-estrategia) cubriendo grafos, estructuras de datos, strings, matemática, geometría y estrategia BOCA.",
        en: "Coverage: 10 sections (00-base to 09-estrategia) spanning graphs, data structures, strings, math, geometry, and BOCA contest strategy."
      },
      {
        es: "Verificación real: plantillas compiladas con g++ -std=c++20 y probadas contra fuerza bruta; 21 problemas resueltos (LAR 2024, UCAB 2025, UCV 2025).",
        en: "Tested against truth: templates compiled with g++ -std=c++20 and stress-tested; 21 solved contest problems (LAR 2024, UCAB 2025, UCV 2025)."
      }
    ],
    categories: ["systems-algorithms"],
    stack: ["C++20", "Python", "Algorithms", "ICPC", "Shell"],
    repoUrl: "https://github.com/Jrgil20/icpc-notebook"
  },
  {
    id: "speclock",
    title: "SpecLock",
    headline: {
      es: "Plataforma Descentralizada de Gestión de Proyectos",
      en: "Decentralized Project Management Platform"
    },
    description: {
      es: "Plataforma Web3 con control de acceso por roles y pagos en custodia sobre Avalanche Fuji Testnet.",
      en: "Role-based Web3 project management platform with escrow payments on Avalanche Fuji Testnet."
    },
    highlights: [
      {
        es: "Control de Acceso: Flujos diferenciados para Cliente y Desarrollador con integración nativa de MetaMask.",
        en: "Access Control: Role-based workflows (Client and Developer) with MetaMask wallet authentication."
      },
      {
        es: "Contratos Inteligentes: Bloqueo de presupuesto en AVAX y liberación transparente tras validación de hitos.",
        en: "Smart Contracts: Budget locking in AVAX and transparent deliverable verification via Solidity."
      },
      {
        es: "Ecosistema: Desarrollada con TypeScript, React 18, Ethers.js, Solidity y Tailwind CSS.",
        en: "Ecosystem: Built with TypeScript, React 18, Ethers.js, Solidity, and Tailwind CSS."
      }
    ],
    categories: ["web3", "backend-fullstack"],
    stack: [
      "TypeScript",
      "React 18",
      "Ethers.js",
      "Avalanche Fuji Testnet",
      "Solidity",
      "Tailwind CSS"
    ],
    repoUrl: "https://github.com/SpecLock/SpeckLock"
  },
  {
    id: "practicas-ciberseguridad",
    title: "Prácticas de Ciberseguridad",
    headline: {
      es: "Laboratorio Interactivo de Seguridad en Redes",
      en: "Interactive Network Security Lab"
    },
    description: {
      es: "Repositorio educativo interactivo (8★ en GitHub) para entrenamiento práctico en seguridad.",
      en: "Interactive educational repository (8★ on GitHub) for hands-on network defense training."
    },
    highlights: [
      {
        es: "Docencia Universitaria: Desarrollado como Facilitador del microcurso 'Seguridad en Redes' en la UCAB.",
        en: "University Facilitation: Developed as instructor for the 'Network Security' micro-course at UCAB."
      },
      {
        es: "Módulos de Práctica: Análisis de vulnerabilidades web, ataques a contraseñas y hardening de dispositivos.",
        en: "Practical Modules: Web vulnerability auditing, password security, and system hardening."
      }
    ],
    categories: ["cybersecurity"],
    stack: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Network Security",
      "Device Hardening"
    ],
    liveUrl: "https://jrgil20.github.io/PracticasCiberSeguridad/",
    repoUrl: "https://github.com/Jrgil20/PracticasCiberSeguridad",
    stars: 8
  },
  {
    id: "gapto10",
    title: "GapTo10",
    headline: {
      es: "Gestión y Proyección de Calificaciones Universitarias",
      en: "University Grade Tracking & Target Score Projection"
    },
    description: {
      es: "Aplicación web utilizada por estudiantes universitarios (4★ en GitHub) para proyectar su rendimiento.",
      en: "Web application used by university students (4★ on GitHub) to track and project academic grades."
    },
    highlights: [
      {
        es: "Comunidad Activa: Utilizada activamente por estudiantes universitarios con 4★ en GitHub.",
        en: "Active Community: Actively used by undergraduate engineering students with 4★ on GitHub."
      },
      {
        es: "Algoritmos Ponderados: Cálculo de promedios ponderados y notas mínimas para aprobar cada materia.",
        en: "Weighted Algorithms: Accurate calculation of weighted averages and minimum passing scores."
      },
      {
        es: "Despliegue Ligero: Construido con TypeScript, HTML5, CSS3 moderno y GitHub Pages.",
        en: "Lightweight Architecture: Built with TypeScript, modern HTML5, CSS3, and GitHub Pages."
      }
    ],
    categories: ["backend-fullstack"],
    stack: [
      "TypeScript",
      "HTML5",
      "CSS3",
      "GitHub Pages"
    ],
    liveUrl: "https://jrgil20.github.io/gapto10-cfpp/",
    repoUrl: "https://github.com/Jrgil20/gapto10-cfpp",
    stars: 4
  },
  {
    id: "cinex-unidos",
    title: "Cinex-Unidos",
    headline: {
      es: "Plataforma Full-Stack de Cine y Boletería",
      en: "Full-Stack Cinema & Ticket Purchasing Platform"
    },
    description: {
      es: "Plataforma web full-stack para cartelera activa, sincronización de horarios y venta de boletos (3★).",
      en: "Full-stack cinema web platform for live movie listings, schedule synchronization, and virtual ticketing (3★)."
    },
    highlights: [
      {
        es: "Arquitectura Backend: API RESTful en Node.js y Express con comunicación asíncrona.",
        en: "Backend Architecture: RESTful API powered by Node.js and Express with async workflows."
      },
      {
        es: "Sincronización en Vivo: Cartelera actualizada, consulta de salas y reserva interactiva de entradas.",
        en: "Live Synchronization: Active billboard queries, room scheduling, and interactive booking."
      }
    ],
    categories: ["backend-fullstack"],
    stack: [
      "Node.js",
      "Express",
      "JavaScript",
      "REST APIs",
      "WebSockets / Fetch API",
      "HTML5/CSS3"
    ],
    repoUrl: "https://github.com/Jrgil20/Cinex-Unidos",
    stars: 3
  },
  {
    id: "triunity-hr",
    title: "TriUnityHR",
    headline: {
      es: "Sistema Modular de Gestión de Capital Humano",
      en: "Modular Human Capital Management System"
    },
    description: {
      es: "Aplicación modular de escritorio para gestión de personal, contratos, turnos y nómina empresarial.",
      en: "Modular desktop application for complete employee, contract, shift, and payroll administration."
    },
    highlights: [
      {
        es: "Persistencia Relacional: Modelo relacional completo en MySQL mediante conectividad JDBC.",
        en: "Relational Persistence: Complete relational data model in MySQL via JDBC connectivity."
      },
      {
        es: "Principios POO: Arquitectura modular orientada a objetos en Java y JavaFX para cálculo salarial.",
        en: "OOP Architecture: Modular object-oriented design in Java and JavaFX for salary and bonus calculation."
      }
    ],
    categories: ["backend-fullstack"],
    stack: [
      "Java",
      "JavaFX",
      "MySQL",
      "JDBC",
      "POO"
    ],
    badge: {
      type: "private",
      label: {
        es: "Sistema de Escritorio | Código Privado",
        en: "Desktop System | Private Code"
      }
    }
  },
  {
    id: "sistema-academico-sbd-g9",
    title: "Gestión Académica en C & Base de Datos Relacional",
    headline: {
      es: "Motor en C con Memoria Dinámica & Esquema PostgreSQL (SBD_G9)",
      en: "C Engine with Dynamic Memory & PostgreSQL Schema (SBD_G9)"
    },
    description: {
      es: "Motor de procesamiento académico en lenguaje C acoplado con base de datos relacional avanzada en PostgreSQL.",
      en: "Academic data processing engine in C paired with an advanced relational PostgreSQL database."
    },
    highlights: [
      {
        es: "Sistemas & Memoria: Estructuras dinámicas (listas enlazadas) en C con gestión manual de memoria y archivos.",
        en: "Systems & Memory: Dynamic data structures in C with manual pointer management and file I/O."
      },
      {
        es: "SQL Avanzado: Diseño de esquemas relacionales, triggers, secuencias y funciones en PL/pgSQL (SBD_G9).",
        en: "Advanced SQL: Relational schemas, triggers, sequences, and stored functions in PL/pgSQL (SBD_G9)."
      }
    ],
    categories: ["systems-algorithms", "backend-fullstack"],
    stack: [
      "C",
      "Listas Enlazadas Dinámicas",
      "File I/O",
      "PostgreSQL",
      "PL/pgSQL"
    ],
    repoUrl: "https://github.com/Jrgil20/SBD_G9"
  },
  {
    id: "ia-ml-labs",
    title: "IA & Aprendizaje Automático (Connect6 MCTS+DQN)",
    headline: {
      es: "Labs de ML/Deep Learning y Agente Connect6 con DQN",
      en: "ML/Deep Learning Labs & Connect6 MCTS+DQN Agent"
    },
    description: {
      es: "Colección de laboratorios y proyectos de IA (MLP, CNN, Seq2Seq) que culmina en un agente para Connect6 combinando MCTS y Deep Q-Network (1★ en GitHub).",
      en: "Collection of AI labs and projects (MLP, CNN, Seq2Seq) featuring a Connect6 agent combining MCTS and Deep Q-Network (1★ on GitHub)."
    },
    highlights: [
      {
        es: "Aprendizaje por refuerzo: agente Connect6 con MCTS + DQN (dqn_model.keras), arena gRPC y paquete entregable en GitHub Releases.",
        en: "Reinforcement learning: Connect6 agent with MCTS + DQN (dqn_model.keras), gRPC arena, and release bundle on GitHub Releases."
      },
      {
        es: "Cobertura ML/DL: clasificación binaria/multietiqueta, regresión, MLP, redes convolucionales (CNN) y Seq2Seq traductor de fechas.",
        en: "ML/DL coverage: binary/multi-label classification, regression, MLP, convolutional networks (CNN), and Seq2Seq date translator."
      }
    ],
    categories: ["ai-agents", "systems-algorithms"],
    stack: ["Python", "TensorFlow / Keras", "scikit-learn", "MCTS / DQN", "gRPC", "Jupyter"],
    repoUrl: "https://github.com/Jrgil20/IA-AprendizajeAutomatico_Labs",
    stars: 1
  },
  {
    id: "design-patterns-quest",
    title: "Design-Pattern & Pattern Quest",
    headline: {
      es: "23 Patrones GoF en TypeScript + Juego Interactivo",
      en: "23 GoF Design Patterns in TypeScript + Interactive Game"
    },
    description: {
      es: "Referencia de los 23 patrones de diseño GoF con diagramas UML y ejemplos en TypeScript, más Pattern Quest: un juego web estático con editor y corrector automático.",
      en: "Reference covering all 23 GoF design patterns with UML diagrams and TypeScript examples, plus Pattern Quest: a static web game with an editor and auto-grader."
    },
    highlights: [
      {
        es: "Pattern Quest: 10 niveles (Creacionales, Estructurales y de Comportamiento) con editor CodeMirror, validación en sandbox y progreso en localStorage.",
        en: "Pattern Quest: 10 levels (Creational, Structural, and Behavioral) with a CodeMirror editor, sandboxed validation, and localStorage progress."
      },
      {
        es: "Cero build step: arquitectura modular en HTML/CSS/JS que permite añadir nuevos retos editando un único archivo.",
        en: "Zero build step: modular HTML/CSS/JS architecture allowing new challenges by editing a single file."
      }
    ],
    categories: ["backend-fullstack", "systems-algorithms"],
    stack: ["TypeScript", "JavaScript", "Design Patterns (GoF)", "UML", "CodeMirror"],
    repoUrl: "https://github.com/Jrgil20/Design-Pattern"
  },
  {
    id: "x11-security-poc",
    title: "Análisis de Seguridad en X11 (Linux / C)",
    headline: {
      es: "PoC Educativo sobre Vulnerabilidades de Aislamiento en X11",
      en: "Educational PoC on X11 Isolation Vulnerabilities"
    },
    description: {
      es: "Demostración educativa en C que evidencia por qué el protocolo gráfico legacy X11 permite captura global de teclado sin privilegios elevados, motivando la migración a Wayland (1★).",
      en: "Educational C demonstration showing why the legacy X11 display protocol allows unprivileged global keyboard capture, motivating migration to Wayland (1★)."
    },
    highlights: [
      {
        es: "Investigación defensiva: captura de eventos y ventana activa con manejo seguro de señales en entornos controlados y uso estrictamente educativo.",
        en: "Defensive research: event and active-window inspection with safe signal cleanup for controlled environments and strictly educational use."
      },
      {
        es: "Concienciación: documentación clara de advertencia legal y vectores de ataque en servidores gráficos X11 frente a Wayland.",
        en: "Security awareness: explicit legal notice and documentation of X11 display-server attack vectors vs Wayland."
      }
    ],
    categories: ["cybersecurity", "systems-algorithms"],
    stack: ["C", "Linux", "X11", "Security Research"],
    repoUrl: "https://github.com/Jrgil20/KeyloggerEducativoParaLinuxX11",
    stars: 1
  },
  {
    id: "codementor",
    title: "CodeMentor",
    headline: {
      es: "Plataforma Estática de Tutorías, Recursos y Talleres",
      en: "Static Tutoring, Resources & Workshops Platform"
    },
    description: {
      es: "Sitio estático (React 18, TypeScript, Tailwind, Vite) con catálogo buscable de recursos de programación, reseñas verificadas y talleres grupales gratuitos (1★ en GitHub).",
      en: "Static site (React 18, TypeScript, Tailwind, Vite) featuring a searchable programming resource catalog, verified reviews, and free group workshops (1★ on GitHub)."
    },
    highlights: [
      {
        es: "Operación y calidad: CI + despliegue automático a GitHub Pages, licencia MIT y formularios conectados a Formspree.",
        en: "Operations & quality: CI + automated GitHub Pages deployment, MIT license, and Formspree-backed contact forms."
      },
      {
        es: "Archivo académico: tras cerrar la etapa de tutorías en diciembre 2026, permanece activo como catálogo de recursos y talleres de ICPC y Git.",
        en: "Academic archive: after concluding 1:1 tutoring in December 2026, remains live for resources and free ICPC / Git group workshops."
      }
    ],
    categories: ["backend-fullstack"],
    stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "GitHub Actions"],
    liveUrl: "https://jrgmentor.netlify.app",
    repoUrl: "https://github.com/Jrgil20/CodeMentor",
    stars: 1
  },
  {
    id: "reservehoy",
    title: "ReserveHoy",
    headline: {
      es: "Sistema Web de Reservas Multi-Restaurante",
      en: "Multi-Restaurant Online Reservation System"
    },
    description: {
      es: "Aplicación web para explorar restaurantes, consultar menús/disponibilidad y gestionar reservas tanto para comensales como para restaurantes (2★ en GitHub).",
      en: "Web application to browse restaurants, inspect menus/availability, and manage bookings for both diners and restaurant staff (2★ on GitHub)."
    },
    highlights: [
      {
        es: "Flujo de usuarios: catálogo de restaurantes, creación, historial, modificación y cancelación de reservas en línea.",
        en: "User flow: restaurant catalog, booking creation, history, modification, and cancellation online."
      },
      {
        es: "Panel de restaurantes: gestión de menús, horarios, capacidad de mesas y confirmación o rechazo de reservas.",
        en: "Restaurant panel: menu, schedule, and table-capacity management plus booking approval/rejection."
      }
    ],
    categories: ["backend-fullstack"],
    stack: ["Node.js", "Express", "JavaScript", "Bootstrap", "HTML5/CSS3"],
    repoUrl: "https://github.com/Jrgil20/ReserveHoy",
    stars: 2
  }
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: "zivo",
    role: {
      es: "Ingeniero Líder Backend y Cloud",
      en: "Lead Backend & Cloud Engineer"
    },
    organization: "Zivo — Cliente EE. UU.: Ortega Dry Cleaners",
    period: "Sep 2026 – Present",
    periodEs: "Sep 2026 – Actualidad",
    description: {
      es: "Arquitectura y despliegue en producción de una plataforma de rastreo de órdenes y notificaciones SMS/WhatsApp: Supabase Edge Functions con TypeScript, PostgreSQL con RLS, tokens criptográficos, webhooks idempotentes y cumplimiento A2P con Twilio.",
      en: "Architected and shipped into production an order-tracking and SMS/WhatsApp notification platform: Supabase Edge Functions in TypeScript, PostgreSQL with RLS, cryptographic tokens, idempotent webhooks, and A2P compliance with Twilio."
    },
    badge: {
      es: "Producción · Cliente EE. UU.",
      en: "Production · US Client"
    }
  },
  {
    id: "edge-clean-copilot",
    role: {
      es: "Autor / Investigador",
      en: "Author / Researcher"
    },
    organization: "Edge Clean Copilot 1.5B (Hugging Face)",
    period: "Oct 2026 – Present",
    periodEs: "Oct 2026 – Actualidad",
    description: {
      es: "Fine-tuning QLoRA de Qwen2.5-Coder-1.5B, cuantización GGUF Q4_K_M y validación estática AST para imponer Clean Architecture en inferencia local sobre DGX Spark. Modelo publicado en Hugging Face.",
      en: "QLoRA fine-tuning of Qwen2.5-Coder-1.5B, Q4_K_M GGUF quantization, and AST static validation to enforce Clean Architecture in local inference on DGX Spark. Model published on Hugging Face."
    },
    badge: {
      es: "AI Systems · Publicado",
      en: "AI Systems · Published"
    }
  },
  {
    id: "copilot-dev-days",
    role: {
      es: "Lead Organizer",
      en: "Lead Organizer"
    },
    organization: "GitHub Copilot Dev Days",
    period: "2025 – 2026",
    description: {
      es: "Coordinación de la agenda técnica y logística de 3 ediciones completadas del evento, enfocado en ingeniería de software asistida por IA; dirección de sesiones prácticas sobre ingeniería de prompts, depuración asistida y validación de código en tiempo real.",
      en: "Coordinated the technical agenda and logistics of 3 completed editions focused on AI-assisted software engineering; led hands-on workshops on prompt engineering, AI debugging, and real-time code verification."
    },
    badge: {
      es: "Liderazgo & Formación IA",
      en: "Leadership & AI Training"
    }
  },
  {
    id: "ibm-z-ambassador",
    role: {
      es: "IBM Z Student Ambassador (Cohortes 2025–2027)",
      en: "IBM Z Student Ambassador (2025–2027 Cohorts)"
    },
    organization: "IBM Z",
    period: "2025 – 2027",
    description: {
      es: "Seleccionado en dos cohortes consecutivas; promoción de computación empresarial y mainframes a nivel universitario, ponencia de 'Introduction to Enterprise Computing' en la UCAB y formación de estudiantes en Python, datasets y COBOL durante el IBM Z Career Connection.",
      en: "Selected across two consecutive cohorts; advocated enterprise computing and mainframes at the university level, delivered 'Introduction to Enterprise Computing' at UCAB, and trained students in Python, datasets, and COBOL during IBM Z Career Connection."
    },
    badge: {
      es: "Enterprise Computing",
      en: "Enterprise Computing"
    }
  },
  {
    id: "solucionalab-hackathon",
    role: {
      es: "1.er Lugar — Hackathon Nacional",
      en: "1st Place — National Hackathon"
    },
    organization: "SolucionaLab Hackathon (Mercantil Seguros)",
    period: "2025",
    description: {
      es: "Co-desarrollo de un agente inteligente NLP para automatizar el análisis de feedback de usuarios, detectar patrones críticos y validar incumplimientos de SLA en tiempo real.",
      en: "Co-developed an intelligent NLP agent to automate customer feedback analysis, detect critical patterns, and validate SLA breaches in real-time."
    },
    badge: {
      es: "Victoria en Hackathon",
      en: "Hackathon Victory"
    }
  },
  {
    id: "platanus-hack-26",
    role: {
      es: "1.er Lugar Venezuela — Participante",
      en: "1st Place Venezuela — Participant"
    },
    organization: "Platanus Hack 26",
    period: "Oct – Nov 2026",
    description: {
      es: "Primer lugar nacional con mus3o, un palacio de la memoria 3D en React Three Fiber; en la final presencial de Santiago de Chile el motor de simulación urbana Monte Carlo sobre 52 comunas quedó #11 de 48 equipos (Top 23%) en Ejecución.",
      en: "1st place nationally with mus3o, a 3D memory palace built in React Three Fiber; at the on-site finals in Santiago, Chile, the Monte Carlo urban simulation engine across 52 communes ranked #11 of 48 teams (Top 23%) in Execution."
    },
    badge: {
      es: "Victoria Nacional",
      en: "National Victory"
    }
  },
  {
    id: "dev3pack-hackathon",
    role: {
      es: "Top 27 LATAM — Global Hackathon",
      en: "Top 27 LATAM — Global Hackathon"
    },
    organization: "Dev3pack Global Hackathon (Solana Web3)",
    period: "2026",
    description: {
      es: "Desarrollo independiente de la dApp Smart-Networking integrando registros on-chain en Solana e inteligencia artificial.",
      en: "Solo development of the Smart-Networking dApp integrating on-chain records on Solana and applied artificial intelligence."
    },
    badge: {
      es: "Top Continental Web3",
      en: "Continental Top Web3"
    }
  },
  {
    id: "icpc-competitive-programming",
    role: {
      es: "Programación Competitiva — Selección ICPC & UCAB",
      en: "Competitive Programming — ICPC & UCAB Squad"
    },
    organization: "ICPC (International Collegiate Programming Contest) & UCAB",
    period: "2024 – 2025",
    description: {
      es: "Representante de la UCAB en la Super Regional ICPC Venezuela–Colombia y ganador del 1.er y 5.º lugar en las competencias locales de programación algorítmica de la UCAB bajo estrictas restricciones de tiempo y memoria.",
      en: "Represented UCAB at the ICPC Venezuela–Colombia Super Regional and earned 1st and 5th place in local algorithmic programming contests at UCAB under strict time and memory constraints."
    },
    badge: {
      es: "Algoritmia & Alto Rendimiento",
      en: "Algorithms & High Performance"
    }
  },
  {
    id: "ucab-campus-leadership",
    role: {
      es: "Facilitador Universitario & Liderazgo en Campus",
      en: "University Facilitator & Campus Leadership"
    },
    organization: "Universidad Católica Andrés Bello (UCAB)",
    period: "2024 – 2026",
    description: {
      es: "Docente del microcurso 'Seguridad en Redes' en la UCAB, preparador/tutor de programación y bases de datos, formador en Servicio Comunitario (Progracademy), miembro de Protocolo UCAB / Cultura UCAB y Staff logístico en Game Jam Caracas.",
      en: "Instructor for the 'Network Security' micro-course at UCAB, academic tutor for programming and databases, community service trainer (Progracademy), member of UCAB Protocol/Culture, and logistics staff at Game Jam Caracas."
    },
    badge: {
      es: "Docencia & Comunidad",
      en: "Teaching & Community"
    }
  }
];

export const educationList: EducationItem[] = [
  {
    id: "ucab-engineering",
    institution: "Universidad Católica Andrés Bello (UCAB)",
    degree: {
      es: "Ingeniería Informática (Computer Science & Software Engineering)",
      en: "Informatics Engineering (Computer Science & Software Engineering)"
    },
    period: "2022 – 2026",
    location: "Caracas, Venezuela",
    scholarshipOrDistinction: {
      es: "Carga académica 100% completada en diciembre 2026. Tesis en curso.",
      en: "100% of coursework completed in December 2026. Thesis in progress."
    }
  },
  {
    id: "ucab-blockchain-diploma",
    institution: "Universidad Católica Andrés Bello (UCAB)",
    degree: {
      es: "Diplomado en Desarrollo Blockchain & Web3",
      en: "Diploma in Blockchain & Web3 Development"
    },
    period: "2024 – 2025",
    location: "Caracas, Venezuela",
    scholarshipOrDistinction: {
      es: "Becario de Excelencia Arbitrum (Arbitrum Excellence Scholarship)",
      en: "Arbitrum Excellence Scholarship Recipient"
    }
  }
];

export const certificationsList: CertificationItem[] = [
  {
    id: "github-foundations",
    name: "GitHub Foundations Certified",
    issuer: "GitHub",
    credentialUrl: "https://www.credly.com/badges/d5bba642-e9df-4598-9ff4-f0d94eddcb06",
    skills: ["Git", "GitHub Actions", "Project Collaboration", "CI/CD Workflows", "Security & Governance"]
  },
  {
    id: "aws-genai",
    name: "Generative AI Foundations",
    issuer: "AWS & IMMUNE Technology Institute",
    skills: ["Generative AI", "LLMs", "Cloud AI Solutions", "Prompt Engineering"]
  },
  {
    id: "platzi-cpp",
    name: "Programación en C++",
    issuer: "Platzi",
    skills: ["C++", "POO", "Punteros y Gestión de Memoria", "STL"]
  },
  {
    id: "udemy-c",
    name: "Lenguaje C: De Cero a Experto",
    issuer: "Udemy",
    skills: ["C", "Memoria Dinámica (malloc/free)", "Estructuras de Datos", "File I/O"]
  },
  {
    id: "udemy-java",
    name: "Fundamentos de Java (Java Fundamentals)",
    issuer: "Udemy",
    skills: ["Java", "POO", "Herencia", "Polimorfismo", "Manejo de Excepciones"]
  },
  {
    id: "udemy-github",
    name: "GitHub Básico",
    issuer: "Udemy",
    skills: ["Git", "Control de Versiones", "GitHub"]
  }
];

export const languagesList: LanguageItem[] = [
  {
    name: {
      es: "Español",
      en: "Spanish"
    },
    proficiency: {
      es: "Nativo",
      en: "Native"
    }
  },
  {
    name: {
      es: "Inglés",
      en: "English"
    },
    proficiency: {
      es: "B1 · lectura técnica fluida y práctica activa de conversación",
      en: "B1 · fluent technical reading and active speaking practice"
    }
  },
  {
    name: {
      es: "Italiano",
      en: "Italian"
    },
    proficiency: {
      es: "Básico (A2)",
      en: "Elementary (A2)"
    }
  }
];
