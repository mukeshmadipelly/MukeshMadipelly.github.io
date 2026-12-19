export interface Project {
  id: string
  category: string
  period?: string
  title: string
  shortDescription: string
  fullDescription: string
  tech: string[]
  image: string
  scene: string
  screenshot?: string
  video?: string
  repoUrl: string
  highlights: { label: string; detail: string }[]
}

export interface ExperienceItem {
  company: string
  badge: string
  role: string
  period: string
  impacts: string[]
  bullets: string[]
  stack: string[]
}

export interface SkillGroup {
  title: string
  skills: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
  gpa: string
  note?: string
}

export const PROFILE = {
  name: "Mukesh Madipelly",
  firstName: "MUKESH",
  lastName: "MADIPELLY",
  role: "Associate Software Engineer · Zyrix AI Labs",
  tagline:
    "I build AI agents, retrieval systems, and browser automation with Python, Java, and Playwright.",
  highlights: ["AI Agents & RAG", "Selenium & Playwright", "Python · AI & ML"],
  avatar: "/Images/IMG-0510.jpg",
  logo: "/Images/logo.png",
  resumeUrl: "/Mukesh_AI_Engineer.pdf",
  email: "mukeshmadipelly03@gmail.com",
  location: "Hyderabad, India",
  socials: {
    github: "https://github.com/mukeshmadipelly",
    linkedin: "https://www.linkedin.com/in/mukesh-madipelly-53b65425b",
    instagram: "https://instagram.com/_mukeshmadipelly_",
    email: "mailto:mukeshmadipelly03@gmail.com",
  },
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Zyrix AI Labs",
    badge: "Current",
    role: "Associate Software Engineer",
    period: "Mar 2026 – Present",
    impacts: [
      "80% → 90% Client Coverage",
      "9+ Enterprise POCs",
      "Dynamics 365 · PLM · SAP",
    ],
    bullets: [
      "Built reusable Java, Selenium, and Playwright browser actions (Scroll, File Upload, Data Extraction, Inline Verification).",
      "Engineered custom Drag-and-Drop handling with source-element and target-container support for configurable low-code workflows.",
      "Increased client test automation coverage from 80% to 90% across complex browser interactions.",
      "Developed end-to-end test workflows covering test case creation, configuration, scheduling, and execution, with automated email and Microsoft Teams reporting.",
      "Integrated Root Cause Analysis (RCA) capabilities into test execution workflows to support failure investigation.",
      "Delivered 9+ client proof-of-concept automations across Microsoft Dynamics 365, PLM (Product Lifecycle Management), and SAP, achieving over 90% test scenario coverage across automated workflows.",
    ],
    stack: ["Java", "Selenium", "Playwright", "RCA Workflows", "MS Dynamics 365", "SAP", "PLM"],
  },
  {
    company: "Syneriq Global Solutions",
    badge: "Full-Time",
    role: "Associate Software Engineer",
    period: "Jul 2025 – Feb 2026",
    impacts: [
      "Google ADK on Vertex AI",
      "Dockerized 7B Local RAG",
      "Wexa.ai + n8n Workflows",
    ],
    bullets: [
      "Built AI workflow automations on the Wexa.ai platform using AI co-worker agents and n8n, integrated with Gmail and LinkedIn, for supply-chain, HR, and internal service processes, including a scheduled weekly email workflow and a LinkedIn post automation.",
      "Built and deployed a Google ADK-based data agent on Vertex AI Agent Engine that queries PostgreSQL, SQL, and Snowflake to answer data questions and generate reports.",
      "Built and Dockerized a local RAG pipeline using ChromaDB, Ollama, and a 7B LLM, with document chunking and embeddings for semantic search, and system prompts that restrict answers to retrieved context to reduce hallucination.",
    ],
    stack: [
      "Google ADK",
      "Vertex AI Agent Engine",
      "ChromaDB",
      "Ollama",
      "n8n",
      "Wexa.ai",
      "PostgreSQL",
      "Snowflake",
      "Docker",
    ],
  },
  {
    company: "Infosys SpringBoard",
    badge: "Intern",
    role: "AI Intern",
    period: "Oct 2024 – Dec 2024",
    impacts: [
      "~90% Classification Accuracy",
      "25% Faster Training",
      "Django + MySQL App",
    ],
    bullets: [
      "Designed and implemented an Artificial Neural Network (ANN) model for stress classification using sleep and psychological data, achieving approximately 90% accuracy and enhancing model reliability.",
      "Optimized ANN architectures, improving training efficiency and reducing training time by 25% while maintaining 90–95% precision on test datasets.",
      "Developed a Django-based web application integrated with HTML, CSS, and MySQL, allowing secure storage and retrieval of user data with a user-friendly interface.",
      "Carried out data cleaning, preprocessing, and exploratory data analysis (EDA) to ensure high-quality input for model training and evaluation.",
    ],
    stack: ["Python", "ANN", "Django", "MySQL", "EDA"],
  },
  {
    company: "MetaCraft Labs",
    badge: "Intern",
    role: "Web Developer Intern",
    period: "Mar 2024 – Jun 2024",
    impacts: [
      "Svelte GIF Toolkit",
      "Runtime Optimization",
      "Agile Pair Programming",
    ],
    bullets: [
      "Contributed to the development of a Svelte-based GIF Toolkit by implementing interactive features like loop adjustment, boomerang creation, and sprite sheet conversion, resulting in improved user experience and higher engagement.",
      "Debugged and resolved multiple issues within the toolkit, significantly improving runtime performance and tool reliability.",
      "Collaborated in pair programming and team coding sessions, following clean code practices and participating in agile-style workflows.",
    ],
    stack: ["Svelte Kit", "JavaScript", "CSS3"],
  },
]

export const PROJECTS: Project[] = [
  {
    id: "docecho",
    category: "Local AI · RAG",
    title: "DocEcho (Local Document Chat)",
    shortDescription:
      "Local RAG app for cited document chat across PDFs, scans, and Office files.",
    fullDescription:
      "Local, offline-capable document chat and RAG workspace for Windows built with Python, FastAPI, Qdrant, SQLite, and Ollama. Query PDFs, scanned documents via OCR, and Office files with hybrid search, numbered source citations, guardrail verification, and offline voice controls.",
    tech: ["Python", "FastAPI", "Qdrant", "Ollama", "SQLite"],
    image: "/Images/projects/docecho.webp?v=ui1",
    scene:
      "DocEcho answers a hotel check-out question and opens the highlighted PDF source passage.",
    screenshot: "/Images/projects/docecho-app.jpg",
    video: "/videos/DocEcho-LinkedIn.mp4",
    repoUrl: "https://github.com/mukeshmadipelly/docecho",
    highlights: [
      {
        label: "Hybrid Search & Citations",
        detail:
          "Vector and keyword fallback retrieval with numbered references linking to exact source passages.",
      },
      {
        label: "100% Local & Private",
        detail:
          "Runs offline on Windows via Ollama (Qwen3 4B / all-minilm), Qdrant, SQLite, and automatic OCR.",
      },
      {
        label: "Grounded Guardrails",
        detail:
          "Prompt-injection filtering and deterministic checks of numbers, dates, and IDs against excerpts.",
      },
      {
        label: "Multi-User & Voice",
        detail:
          "Isolated local accounts, shared team policy PDFs, local TTS playback, and Whisper.cpp dictation.",
      },
    ],
  },
  {
    id: "db-agent",
    category: "AI Agent",
    title: "DB Agent (AI Database Intelligence)",
    shortDescription:
      "Autonomous AI agent for PostgreSQL & Snowflake schema profiling and BI.",
    fullDescription:
      "Autonomous AI agent for PostgreSQL & Snowflake that profiles schemas and delivers natural-language business intelligence with a strict read-only SQL safety layer.",
    tech: ["Python", "Google ADK", "Gemini API", "Snowflake", "Streamlit"],
    image: "/Images/projects/db-agent.webp?v=ui1",
    scene: "DB Agent explains how customers and orders are linked and shows the SQL join.",
    repoUrl: "https://github.com/mukeshmadipelly/DataBase-Agent",
    highlights: [
      {
        label: "6-Step Profiling",
        detail: "Schema scan, column stats, relationships, drift analysis & AI insights.",
      },
      {
        label: "SQL Safety Layer",
        detail: "Comment stripping, keyword blocking & strict read-only SELECT/WITH enforcement.",
      },
      {
        label: "Live Schema & Pool",
        detail: "Real-time information_schema refresh with asyncpg pooling.",
      },
      {
        label: "Report Browser",
        detail: "Streamlit sidebar tree to preview & download Markdown/JSON reports.",
      },
    ],
  },
  {
    id: "nextjs-rag",
    category: "AI Agent",
    title: "Next.js RAG Agent",
    shortDescription:
      "Full-stack RAG web app for grounded conversational document querying.",
    fullDescription:
      "Full-stack Retrieval-Augmented Generation (RAG) agent web application built with Next.js, enabling grounded conversational querying over indexed documents.",
    tech: ["Next.js", "RAG", "LLM", "Vector Search"],
    image: "/Images/projects/nextjs-rag.webp?v=ui1",
    scene: "Document chat answers a question about solar output and cites the source page.",
    repoUrl: "https://github.com/mukeshmadipelly/NextJS-RAG-Agent",
    highlights: [
      {
        label: "Document Retrieval Pipeline",
        detail: "Semantic chunking, vector embeddings, and context-grounded LLM responses.",
      },
      {
        label: "Interactive Next.js UI",
        detail: "Responsive chat interface with streaming responses and source citations.",
      },
      {
        label: "Modular Agent Flow",
        detail: "Clean separation between ingestion, retrieval, and answer synthesis.",
      },
    ],
  },
  {
    id: "shopping-agent",
    category: "AI Agent",
    title: "AI Shopping Agent",
    shortDescription:
      "Conversational commerce assistant with FastAPI, LangChain & Gemini.",
    fullDescription:
      "Agent-first conversational commerce assistant with FastAPI, PostgreSQL full-text search, LangChain tool calling, Google Gemini, and a Next.js 14 SSE-streaming UI.",
    tech: ["FastAPI", "LangChain", "Gemini", "PostgreSQL", "Next.js 14"],
    image: "/Images/projects/shopping-agent.webp?v=ui1",
    scene: "The shopping assistant compares two jars of organic honey under ₹500.",
    repoUrl: "https://github.com/mukeshmadipelly/Shopping-Agent-Using-Langchain",
    highlights: [
      {
        label: "PostgreSQL FTS",
        detail: "Weighted tsvector GIN index & triggers across 85+ products.",
      },
      {
        label: "8 Session Tools",
        detail: "Async LangChain tools for search, cart CRUD, checkout & orders.",
      },
      {
        label: "SSE Streaming",
        detail: "Real-time /api/chat tokens synced with React CartContext.",
      },
      {
        label: "Multimodal & EC2",
        detail: "Vision product search, guardrails & Docker Compose deploy.",
      },
    ],
  },
  {
    id: "myra-voice",
    category: "AI Assistant",
    period: "Jan – Apr 2025",
    title: "Voice Virtual Assistant (Myra)",
    shortDescription:
      "Multilingual voice assistant powered by Groq & Gemini APIs.",
    fullDescription:
      "Multilingual voice assistant with modular architecture, integrating external APIs for conversational AI and real-time information retrieval.",
    tech: ["Python", "Groq API", "Gemini API", "Hugging Face", "Google Search"],
    image: "/Images/projects/myra-voice.webp?v=ui1",
    scene: "Myra displays a waveform while listening to a weather question.",
    screenshot: "/Images/Major Project/Screenshot 2025-02-07 011004.png",
    repoUrl: "https://github.com/mukeshmadipelly/Smart-Voice-Based-Virtual-Assistant",
    highlights: [
      {
        label: "Modular Voice Pipeline",
        detail: "Speech-to-text, intent routing, and low-latency LLM inference via Groq & Gemini.",
      },
      {
        label: "Real-Time Retrieval",
        detail: "Live web search via Google Search API and Hugging Face multilingual models.",
      },
      {
        label: "Extensible Design",
        detail: "Pluggable command and API modules for rapid skill expansion.",
      },
    ],
  },
  {
    id: "stress-detection",
    category: "Machine Learning",
    period: "Oct – Dec 2024",
    title: "Human Stress Detection System",
    shortDescription:
      "ANN stress classification model achieving 90% accuracy.",
    fullDescription:
      "Developed an ANN-based stress classification model using sleep and psychological data from a dataset containing 1,000+ records, achieving 90% accuracy.",
    tech: ["Python", "ANN", "MySQL", "Scikit-Learn"],
    image: "/Images/projects/stress-detection.webp?v=ui1",
    scene: "An example stress assessment shows the model prediction and input values.",
    screenshot: "/Images/HumanStressdetectionProject/Screenshot 2024-11-11 185703.png",
    repoUrl: "https://github.com/mukeshmadipelly/Human-Stress-Detection-System",
    highlights: [
      {
        label: "90% Model Accuracy",
        detail: "Trained Artificial Neural Network across 1,000+ behavioral & sleep records.",
      },
      {
        label: "Database Persistence",
        detail: "MySQL-backed prediction history and user assessment logging.",
      },
    ],
  },
  {
    id: "face-attendance",
    category: "Computer Vision",
    title: "Face Recognition Attendance",
    shortDescription:
      "Smart attendance tracker using OpenCV and LBPH recognition.",
    fullDescription:
      "Smart attendance tracking system using facial recognition with OpenCV and LBPH achieving 80%+ accuracy in real-time classroom/office capture.",
    tech: ["Python", "OpenCV", "LBPH"],
    image: "/Images/projects/face-attendance.webp?v=ui1",
    scene: "The attendance app confirms a face match and records the check-in time.",
    screenshot: "/Images/Minor Project/Screenshot_20240505_145710.png",
    repoUrl: "https://github.com/mukeshmadipelly/Face-Recognition-Attendance-System",
    highlights: [
      {
        label: "Real-Time Recognition",
        detail: "OpenCV Haar cascades + LBPH face recognizer with 80%+ accuracy.",
      },
      {
        label: "Automated Logs",
        detail: "Instant timestamped CSV/attendance sheet generation.",
      },
    ],
  },
  {
    id: "pizza-sales",
    category: "Data Analytics",
    title: "Pizza Sales Report",
    shortDescription:
      "Interactive Power BI sales dashboard backed by MS SQL Server.",
    fullDescription:
      "Interactive Power BI dashboard analyzing sales trends, top-performing products, and customer behavior backed by MS SQL Server.",
    tech: ["Power BI", "Excel", "MS SQL Server"],
    image: "/Images/projects/pizza-sales.webp?v=ui1",
    scene: "The sales dashboard compares orders by weekday and highlights the Friday peak.",
    screenshot: "/Images/Pizza sales Report/Screenshot 2025-07-15 142328.png",
    repoUrl: "https://github.com/mukeshmadipelly/Pizza-Sales-Report",
    highlights: [
      {
        label: "KPI & Trend Visuals",
        detail: "Revenue, order volume, peak hours, and category breakdown.",
      },
      {
        label: "SQL-Backed Pipeline",
        detail: "Validated queries in MS SQL Server powering Power BI DAX measures.",
      },
    ],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["Python", "Java", "SQL"],
  },
  {
    title: "AI/ML Concepts",
    skills: ["Machine Learning", "Deep Learning", "Natural Language Processing", "Transformers"],
  },
  {
    title: "RAG and Search",
    skills: [
      "Retrieval-Augmented Generation (RAG)",
      "Embeddings",
      "Semantic Search",
      "ChromaDB",
    ],
  },
  {
    title: "Agents and Orchestration",
    skills: [
      "LangChain",
      "LangGraph",
      "Google ADK",
      "n8n",
      "AI Agents",
      "Multi-Agent Workflows",
    ],
  },
  {
    title: "LLM Evaluation",
    skills: ["LLM Evaluation", "LLM-as-Judge", "Human-in-the-Loop Review"],
  },
  {
    title: "Backend and APIs",
    skills: ["FastAPI", "RESTful APIs", "Server-Sent Events (SSE)", "PostgreSQL"],
  },
  {
    title: "Cloud and Development Tools",
    skills: ["AWS EC2", "Docker", "Git", "GitHub", "Amazon Bedrock"],
  },
  {
    title: "Testing",
    skills: ["Test automation", "Selenium", "Playwright", "End-to-End Testing"],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science (AI & ML)",
    institution: "Nalla Malla Reddy Engineering College, Hyderabad",
    period: "2022 – Jul 2025",
    gpa: "8.5 / 10.0",
  },
  {
    degree: "Diploma in Electronics & Communication Engineering",
    institution: "Government Polytechnic, Masab Tank",
    period: "2019 – Jun 2022",
    gpa: "9.73 / 10.0",
    note: "LIC HFL Vidhyadhan Scholarship",
  },
  {
    degree: "Secondary Education (Class 10)",
    institution: "Vasavi High School",
    period: "2019",
    gpa: "10.0 / 10",
  },
]

export const CERTIFICATIONS = [
  "Prompt Design in Vertex AI",
  "Python Essentials 1 & 2 by Cisco",
  "Data Analytics Essentials by Cisco",
  "Claude 101",
  "LIC HFL Vidhyadhan Scholarship",
]
