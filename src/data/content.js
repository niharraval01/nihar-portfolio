// ============================================================================
//  EDIT THIS FILE TO UPDATE YOUR PORTFOLIO CONTENT.
//  Everything the site displays (except live GitHub data) comes from here.
// ============================================================================

export const profile = {
  name: 'Nihar Raval',
  role: 'Data Scientist',
  // Short punchy line for the hero
  tagline: 'I build production RAG systems, ML, and generative AI that move real business metrics.',
  // 2–3 line bio for the About section
  bio: `Data Scientist with 4+ years of experience delivering scalable, data-driven solutions.
        Currently at Astral Pipes Ltd, I specialize in machine learning, deep learning, and
        generative AI — including Retrieval-Augmented Generation (RAG) systems for contextual
        intelligence — with a strong track record in customer, sales, and marketing analytics.`,
  location: 'Ahmedabad, Gujarat, India',
  // Drop your resume PDF at public/resume.pdf and this link just works.
  resumeUrl: '/resume.pdf',
  email: 'niharraval01@gmail.com',
  phone: '+91 99256 98295',
  socials: {
    linkedin: 'https://linkedin.com/in/nihar-raval-ai',
    // GitHub username is read from the VITE_GITHUB_USERNAME env var (see .env.example).
    // The value below is only a fallback for local preview if the env var is unset.
    github: 'https://github.com/',
    twitter: '', // leave empty to hide
  },
}

// Small metric row under the hero / in About. Keep these true and punchy.
export const quickFacts = [
  { value: '4+', label: 'Years in data science' },
  { value: '3', label: 'GenAI systems in production' },
  { value: '70%', label: 'Support load reduced (RAG assistant)' },
  { value: '22%', label: 'Forecast accuracy lift' },
]

// Skills grouped by category. Order = display order.
export const skillGroups = [
  {
    category: 'Languages & ML',
    items: ['Python', 'SQL', 'Scikit-learn', 'XGBoost', 'Keras', 'NLTK'],
  },
  {
    category: 'Generative AI & Agents',
    items: [
      'RAG Architectures',
      'Embedding Models',
      'Retrieval Pipelines',
      'Prompt Engineering',
      'LangChain',
      'LlamaIndex',
      'LangSmith',
      'OpenAI Function Calling',
      'Model Context Protocol (MCP)',
    ],
  },
  {
    category: 'Vector & Search',
    items: ['Pinecone', 'Weaviate', 'FAISS', 'OpenSearch', 'BM25'],
  },
  {
    category: 'MLOps & Cloud',
    items: ['AWS SageMaker', 'AWS S3', 'AWS Lambda', 'ECS', 'Docker', 'Git', 'GitHub'],
  },
  {
    category: 'Data & BI',
    items: ['Power BI', 'Tableau', 'Plotly', 'Matplotlib', 'Seaborn', 'Redshift', 'RDS'],
  },
]

// Flat list used for the scrolling marquee under the skills grid.
export const marqueeSkills = [
  'Python', 'RAG', 'LangChain', 'LlamaIndex', 'FAISS', 'OpenSearch', 'AWS SageMaker',
  'XGBoost', 'Pinecone', 'Weaviate', 'Docker', 'SARIMAX', 'LoRA', 'FastAPI', 'Power BI',
]

// Combined career + education timeline. Most recent first.
// kind: 'work' | 'education'
export const timeline = [
  {
    kind: 'work',
    title: 'Executive — Data Science',
    org: 'Astral Pipes Ltd',
    place: 'Ahmedabad, Gujarat',
    period: 'Jul 2022 – Present',
    points: [
      'Built a production RAG product-intelligence assistant across 25+ product lines, cutting technical-support dependency by ~70%.',
      'Shipped a policy-aware RAG loyalty assistant that reduced policy-related support tickets by ~60% with deterministic points computation.',
      'Designed a multi-model sales forecasting engine (ETS, SARIMAX, gradient boosting) that improved accuracy by 22% and reduced stock-outs.',
    ],
  },
  {
    kind: 'education',
    title: 'M.S. in Data Science (AI & ML Specialization)',
    org: 'Woolf University',
    place: '',
    period: '2024 – 2026',
    points: [],
  },
  {
    kind: 'education',
    title: 'PG Program in Business Analytics',
    org: 'MIT-WPU, Pune',
    place: '',
    period: '2022 · 90.83%',
    points: [],
  },
  {
    kind: 'education',
    title: 'B.E. in Mechanical Engineering',
    org: 'GTU',
    place: '',
    period: '2021 · CGPA 8.03',
    points: [],
  },
]

// Featured projects. For proprietary work, leave repo/demo empty and set
// `proprietary` to a label — the card shows that instead of dead links.
export const projects = [
  {
    title: 'RAG-Based Product Intelligence Assistant',
    category: 'Generative AI · RAG',
    proprietary: 'Astral Pipes',
    summary:
      'An assistant that answers complex product queries — dimensions, pressure ratings, certifications, compatibility — and surfaces newly added SKUs for distributors.',
    highlights: [
      'Dual-retrieval layer (FAISS + BM25) with a LoRA-fine-tuned domain model',
      'PDF ingestion, semantic chunking, metadata extraction, nightly re-indexing',
      'FastAPI service on ECS with structured dimension/pressure filters',
    ],
    metric: { value: '70%', label: 'less support dependency' },
    tech: ['AWS S3', 'OpenSearch', 'SageMaker', 'FAISS', 'BM25', 'LoRA', 'FastAPI', 'ECS'],
    repo: '',
    demo: '',
  },
  {
    title: 'RAG-Driven Loyalty Policy & Points Assistant',
    category: 'Generative AI · Tool-use',
    proprietary: 'Astral Pipes',
    summary:
      'A policy-aware assistant giving distributors transparent, real-time explanations of loyalty points, slabs, bonuses, and "what-if" tier upgrade scenarios.',
    highlights: [
      'LLM orchestrates retrieval + a deterministic Points Calculation Engine',
      'LoRA adapter enforces rule fidelity and prevents hallucinated policy',
      'Exposed as a Lambda/ECS API powering the CRM and distributor app',
    ],
    metric: { value: '60%', label: 'fewer policy tickets' },
    tech: ['OpenSearch', 'RDS', 'Redshift', 'LoRA', 'AWS Lambda', 'ECS'],
    repo: '',
    demo: '',
  },
  {
    title: 'Predictive Sales Forecasting & Macro-Correlation Engine',
    category: 'Machine Learning · Forecasting',
    proprietary: 'Astral Pipes',
    summary:
      'A forecasting system predicting monthly/quarterly sales with macro-economic awareness to support production planning.',
    highlights: [
      'Multi-model pipeline: ETS, Holt-Winters, SARIMAX, gradient-boosted regressors',
      'CPI-correlation module quantifying macro impact on demand',
      'Automated ingestion + retraining on S3, Lambda, and SageMaker',
    ],
    metric: { value: '22%', label: 'accuracy improvement' },
    tech: ['SARIMAX', 'Holt-Winters', 'XGBoost', 'SageMaker', 'AWS Lambda', 'S3'],
    repo: '',
    demo: '',
  },
  {
    title: 'Recommendation System for Trader Psychology',
    category: 'Machine Learning · RecSys',
    proprietary: '',
    summary:
      'A recommendation system that helps traders counter emotional biases and make more informed decisions.',
    highlights: [
      'Collaborative filtering and content-based techniques combined',
      'Surfaces context-aware suggestions to reduce reactive decisions',
      'Improved trader decision-making and user engagement',
    ],
    metric: { value: '↑', label: 'user engagement' },
    tech: ['Python', 'Scikit-learn', 'Collaborative Filtering'],
    repo: '', // add a public repo link if you have one
    demo: '',
  },
]

// Formspree endpoint (optional). If left empty, the contact form falls back
// to opening the user's mail client via mailto:. See README for setup.
export const formspreeEndpoint = '' // e.g. 'https://formspree.io/f/xxxxxxxx'
