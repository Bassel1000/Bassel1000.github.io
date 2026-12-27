export const links = {
  github: "https://github.com/Bassel1000",
  kaggle: "https://www.kaggle.com/basselashraf",
  credly: "https://www.credly.com/users/bassel-el-bahnasy",
  linkedin: "https://www.linkedin.com/in/bassel-elbahnasy/",
  upwork: "https://www.upwork.com/freelancers/~0122a3fbdc5d874f7d",
};

/**
 * Downloadable CV / résumé.
 * The file itself lives at `public/Bassel_Elbahnasy_CV.pdf`, so it is deployed
 * verbatim to the site root by Vite (and by the GitHub Pages workflow).
 * To publish an updated CV, replace that PDF — no code change needed.
 */
export const cv = {
  href: "/cv/Bassel_Elbahnasy_CV_Computer_Engineer.pdf",
  fileName: "Bassel_Elbahnasy_CV_Computer_Engineer.pdf",
  label: "Download CV",
  detail: "PDF · 101 KB · Computer Engineer (Full Overview)",
};

export const roleCvs = [
  {
    role: "AI Engineer",
    href: "/cv/Bassel_Elbahnasy_CV_AI_Engineer.pdf",
    fileName: "Bassel_Elbahnasy_CV_AI_Engineer.pdf",
  },
  {
    role: "Data Scientist",
    href: "/cv/Bassel_Elbahnasy_CV_Data_Scientist.pdf",
    fileName: "Bassel_Elbahnasy_CV_Data_Scientist.pdf",
  },
  {
    role: "Data Engineer",
    href: "/cv/Bassel_Elbahnasy_CV_Data_Engineer.pdf",
    fileName: "Bassel_Elbahnasy_CV_Data_Engineer.pdf",
  },
  {
    role: "Data Analyst",
    href: "/cv/Bassel_Elbahnasy_CV_Data_Analyst.pdf",
    fileName: "Bassel_Elbahnasy_CV_Data_Analyst.pdf",
  },
  {
    role: "Robotics Engineer",
    href: "/cv/Bassel_Elbahnasy_CV_Robotics_Engineer.pdf",
    fileName: "Bassel_Elbahnasy_CV_Robotics_Engineer.pdf",
  },
  {
    role: "Cybersecurity Engineer",
    href: "/cv/Bassel_Elbahnasy_CV_Cybersecurity_Engineer.pdf",
    fileName: "Bassel_Elbahnasy_CV_Cybersecurity_Engineer.pdf",
  },
];

export const emails = [
  { address: "basselashraftmd@gmail.com", primary: true },
  { address: "basselelbahnasy@outlook.com", primary: false },
  { address: "basselelbahnasy@tutamail.com", primary: false },
  { address: "basselelbahnasy@proton.me", primary: false },
];

export const phoenix = {
  name: "Phoenix",
  title: "Autonomous AI Fire-Seeking, Hazard Assessment & Precision Suppression Mobile Robot",
  subtitle: "Graduation Capstone Project — King Salman International University (KSIU)",
  repo: "https://github.com/Bassel1000/phoenix_robot",
  videoSrc: "/Phoenix_Demo.mp4",
  videoPoster: "/Phoenix_Overview.png",
  description:
    "An enterprise-grade autonomous emergency response robot engineered to detect, locate, and suppress indoor fire hazards while conducting real-time search-and-rescue casualty assessment. Phoenix operates across mission-critical datacenters and high-bay logistics warehouses with a distributed 3-node edge architecture, local MQTT telemetry bus, slip-resistant planar laser odometry, and an operator cybernetic command HUD.",
  stats: [
    { value: "3-Node", label: "Distributed Edge Architecture" },
    { value: "0.30 m", label: "Thermal Standoff Safe Lock" },
    { value: "2-DOF", label: "Pan-Tilt Suppression Turret" },
    { value: "rf2o", label: "Planar Laser Odometry (Zero Slip)" },
    { value: "94%+", label: "Neural Casualty Assessment" },
    { value: "0 ms", label: "Offline Local Mosquitto Latency" },
  ],
  highlights: [
    {
      title: "AI Fire & Flame Perception",
      text: "Custom PyTorch deep learning classifier resistant to smoke and light shifts, paired with micro-flame HSV chromatic segmentation to isolate small ignition sources.",
    },
    {
      title: "Search & Rescue Life Detection",
      text: "Real-time Keras neural models continuously evaluating personnel presence and identifying fallen casualties (FALLEN 94%) to elevate HUD emergency priority.",
    },
    {
      title: "Millimeter ArUco PnP 3D Ground Projection",
      text: "Perspective-n-Point geometry transforms camera pixel centroids into millimeter-accurate arena metric coordinates dispatched over ambers/robot/navigation/target.",
    },
    {
      title: "Slip-Free Nav2 & SLAM Dynamic Mapping",
      text: "Continuous planar laser scan odometry (rf2o) eliminates 4-wheel skid-steer slip, coupled with SLAM Toolbox asynchronous mapping and dynamic Nav2 obstacle avoidance.",
    },
    {
      title: "2-DOF Aiming Gimbal & 24V Suppression",
      text: "Precision 360° horizontal pan and 180° vertical tilt gimbal with idle detachment to eliminate jitter, driving a 24V diaphragm pump with a hold-to-spray safety interlock.",
    },
    {
      title: "Cybernetic Web Command Center HUD",
      text: "Zero-latency MQTT over WebSockets console with side-by-side surveillance + robot FPV streams, live telemetry gauges, radar minimap, and instant manual override.",
    },
  ],
  stack: [
    "ROS 2 (Humble / Jazzy)", "Nav2 Stack", "SLAM Toolbox", "rf2o Laser Odometry",
    "PyTorch Flame CNN", "TensorFlow / Keras", "OpenCV", "Gazebo Harmonic",
    "Paho MQTT", "WebSockets HUD", "Raspberry Pi 4", "Okdo LD06 TOF LiDAR",
    "BTS7960 Drivers", "pigpio PWM", "Flask", "Tailwind CSS",
  ],
  mission: [
    { step: "01", title: "AI Hazard Detection", text: "Overhead Tapo vision node identifies flame centroids and surveys arena for fallen casualties." },
    { step: "02", title: "Metric PnP Projection", text: "Perspective-n-Point solver transforms pixel coordinates into millimeter-accurate arena metric coordinates." },
    { step: "03", title: "Target Dispatch", text: "Target dispatched over MQTT to robot edge, arming Nav2 autonomous planner with obstacle avoidance." },
    { step: "04", title: "Slip-Compensated Nav", text: "Nav2 guides the chassis with rf2o planar laser scan odometry, overcoming skid-steer wheel slip." },
    { step: "05", title: "0.30m Standoff Lock", text: "Hardware automatically halts and locks at a safe 30 cm standoff distance to protect edge electronics." },
    { step: "06", title: "Precision Extinguish", text: "Cybernetic Web HUD directs 2-DOF pan-tilt turret and triggers 24V pump to extinguish the fire root." },
  ],
};

export type ProjectSlug =
  | "gemma4-agent"
  | "enveda-casmi26"
  | "rsna-knee"
  | "kaggriculture"
  | "kyber"
  | "ankhvault"
  | "animalclef"
  | "ecommerce-de"
  | "melting-point"
  | "heart-disease"
  | "parallel-conv"
  | "mario-rl"
  | "automaton"
  | "chain-of-thoughts"
  | "northwind-sql"
  | "password-manager"
  | "maze-solver"
  | "computer-company-db";

export type ProjectCategory =
  | "AI & Agents"
  | "Machine Learning"
  | "Hardware & Security"
  | "Data & SQL"
  | "Systems & Algorithms";

export type Project = {
  slug: ProjectSlug;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  repo: string;
  category: ProjectCategory;
  language: string;
  highlight?: string;
};

export const projects: Project[] = [
  {
    slug: "gemma4-agent",
    name: "Gemma 4 Developer Agent",
    tagline: "Paired A/B SWE-Bench evaluation harness — Kaggle",
    description:
      "Declarative Gemma 4 (31B INT4 on 4×L4 GPUs) software-engineering agent resolving real FastAPI, Requests, Rich, and HTTPX issues — backed by an interleaved paired A/B harness, McNemar promotion gates, and Run 1–13 post-mortems.",
    tags: ["Gemma 4", "ADK", "Paired A/B", "Kaggle"],
    repo: "https://github.com/Bassel1000/Gemma-4-Developer-Agent",
    category: "AI & Agents",
    language: "Jupyter Notebook",
    highlight: "Kaggle Bronze · 0.18 Private LB",
  },
  {
    slug: "enveda-casmi26",
    name: "Enveda CASMI26 Mass Spectra",
    tagline: "Molecule ID from MS/MS spectra — Kaggle",
    description:
      "4-family reliability-weighted Z-RRF fusion (cosmorin-8, e160-4P, DreaMSFP, PhysBreak-IsomerNet) with Super-Consensus Rank-1 Unlock and diagnostic-gated 4.5 ppm SMARTS biotransform regioisomer tail.",
    tags: ["Mass Spectra", "Z-RRF", "Cheminformatics", "Kaggle"],
    repo: "https://github.com/Bassel1000/Enveda-CASMI26-Molecule-ID-Mass-Spectra",
    category: "Machine Learning",
    language: "Jupyter Notebook",
    highlight: "0.379 Private / 0.529 Public MRR@25",
  },
  {
    slug: "rsna-knee",
    name: "RSNA Knee MRI Detection",
    tagline: "Multimodal 12-finding knee MRI ensemble — Kaggle",
    description:
      "4-stage multimodal MRI ensemble (SWA Raptor CoAtNet, Compact R6, 2.5D ConvNeXt Reader, plus fail-soft dkim54 v11i 128-slice attention pooling) classifying 12 knee abnormalities across 4,407 DICOM studies.",
    tags: ["PyTorch", "3D/2.5D MRI", "CoAtNet", "ConvNeXt"],
    repo: "https://github.com/Bassel1000/rsna-knee-abnormality-detection",
    category: "Machine Learning",
    language: "Jupyter Notebook",
    highlight: "Kaggle Bronze · 0.958 Macro AUC",
  },
  {
    slug: "kaggriculture",
    name: "Kaggriculture Agent",
    tagline: "720-turn economic strategy agent & harness",
    description:
      "Autonomous two-player farm economy agent (v48 → v89) optimizing workers, crops, 11-cow livestock schedules, demand-drain forecasting, shared-market glut counter-play, and Day-30 liquidation.",
    tags: ["Python", "Game AI", "Economic Opt", "Simulation"],
    repo: "https://github.com/Bassel1000/kaggriculture",
    category: "AI & Agents",
    language: "Python",
    highlight: "v48 → v89 · 720-Turn Harness",
  },
  {
    slug: "kyber",
    name: "CRYSTALS-Kyber NTT Accelerator",
    tagline: "Post-quantum cryptography in Verilog RTL",
    description:
      "FPGA implementation of a Number Theoretic Transform accelerator for NIST's ML-KEM post-quantum standard. Custom Cooley-Tukey butterfly engine (mod 3329), dual-port RAM, and FSM controller verified in ModelSim.",
    tags: ["Verilog", "FPGA", "ML-KEM", "ModelSim"],
    repo: "https://github.com/Bassel1000/FPGA-Implementation-of-Post-Quantum-Cryptography-CRYSTALS-Kyber-NTT-Accelerator",
    category: "Hardware & Security",
    language: "Verilog",
    highlight: "NIST FIPS 203 Hardware",
  },
  {
    slug: "ankhvault",
    name: "Ankhvault",
    tagline: "Post-quantum desktop gaming launcher & store",
    description:
      "Desktop gaming launcher & store by Duat Studio built with Rust, Tauri 2.0, and React — featuring ML-KEM-768 + ML-DSA-65 & ChaCha20-Poly1305 encrypted vaults, SHAKE256-KDF auth, x402 Web3 payments, and 95% creator split.",
    tags: ["Rust", "Tauri 2.0", "ML-KEM-768", "ML-DSA-65"],
    repo: "https://github.com/Bassel1000/Ankhvault",
    category: "Hardware & Security",
    language: "TypeScript / Rust",
    highlight: "NIST FIPS 203/204 · 95% Split",
  },
  {
    slug: "animalclef",
    name: "AnimalCLEF 2026",
    tagline: "Wildlife re-identification — Kaggle",
    description:
      "Auto-tuned DBSCAN clustering with test-time augmentation for animal re-identification. Grid-searched per-species eps via Adjusted Rand Index with MiewID and MegaDescriptor feature extractors.",
    tags: ["PyTorch", "DBSCAN", "TTA", "Computer Vision"],
    repo: "https://github.com/Bassel1000/AnimalCLEF-2026-Auto-Tuned-DBSCAN-with-Test-Time-Augmentation",
    category: "Machine Learning",
    language: "Jupyter Notebook",
  },
  {
    slug: "ecommerce-de",
    name: "E-Commerce Data Engineering",
    tagline: "End-to-end Azure pipeline — DEPI",
    description:
      "Full data engineering pipeline on Microsoft Azure: Data Factory ETL into an Azure SQL Star Schema, advanced SQL analytics, Power BI dashboards, and scikit-learn sales-trend forecasting.",
    tags: ["Azure Data Factory", "Azure SQL", "Power BI", "scikit-learn"],
    repo: "https://github.com/Bassel1000/E-Commerce-Data-Engineering-Project",
    category: "Data & SQL",
    language: "Jupyter Notebook",
  },
  {
    slug: "melting-point",
    name: "Melting Point Prediction",
    tagline: "Molecular property regression — Kaggle",
    description:
      "Predicting melting points of organic molecules with a stacking ensemble of XGBoost, LightGBM, Random Forest, and Ridge — hyperparameters optimized with Optuna directly against MAE.",
    tags: ["XGBoost", "LightGBM", "Optuna", "Stacking"],
    repo: "https://github.com/Bassel1000/Melting-Point-Prediction-Challenge",
    category: "Machine Learning",
    language: "Jupyter Notebook",
  },
  {
    slug: "heart-disease",
    name: "Heart Disease Prediction",
    tagline: "Kaggle Playground S6E2 — 630K records",
    description:
      "Binary classification on 630K patient records using LightGBM with stratified 5-fold CV and multi-seed averaging across 25 models — achieving 0.9555 validation ROC AUC.",
    tags: ["LightGBM", "5-Fold CV", "Healthcare", "Kaggle"],
    repo: "https://github.com/Bassel1000/Predicting-Heart-Disease-s6e2",
    category: "Machine Learning",
    language: "Jupyter Notebook",
    highlight: "ROC AUC 0.9555",
  },
  {
    slug: "parallel-conv",
    name: "Parallel Image Convolution",
    tagline: "Hybrid OpenMP + MPI Gaussian blur in C++",
    description:
      "2D Gaussian blur accelerated with hybrid OpenMP shared-memory threads inside each MPI rank and ghost halo-row boundary exchange — 75% faster than serial on an Intel Core i5-10300H.",
    tags: ["C++", "OpenMP", "MPI", "HPC"],
    repo: "https://github.com/Bassel1000/Parallel-Image-Convolution",
    category: "Systems & Algorithms",
    language: "C++",
    highlight: "75% faster than serial",
  },
  {
    slug: "mario-rl",
    name: "Super Mario Bros RL",
    tagline: "PPO reinforcement learning agent",
    description:
      "Training a Proximal Policy Optimization (PPO) CNN agent to play Super Mario Bros using PyTorch, stable-baselines3, Gym, and nes_py with 4-frame grayscale stacking and TensorBoard telemetry.",
    tags: ["PPO", "Reinforcement Learning", "PyTorch", "Gym"],
    repo: "https://github.com/Bassel1000/Super-Mario-Bros-Reinforcement-Learning",
    category: "AI & Agents",
    language: "Jupyter Notebook",
  },
  {
    slug: "chain-of-thoughts",
    name: "Chain-of-Thought Reasoning AI",
    tagline: "Fine-tuned Flan-T5-Small reasoning trace generator",
    description:
      "Fine-tuned Google Flan-T5-Small (77M params) on 1,000 structured math reasoning traces paired with a hybrid rule-based arithmetic verifier to generate step-by-step Chain-of-Thought explanations.",
    tags: ["Flan-T5", "PyTorch", "Transformers", "CoT"],
    repo: "https://github.com/Bassel1000/Ultimate_AI_-_Tech_Challenge-Chain-of-Thoughts",
    category: "AI & Agents",
    language: "Jupyter Notebook",
  },
  {
    slug: "northwind-sql",
    name: "Northwind SQL Analytics",
    tagline: "27 T-SQL analytical & DDL scripts in SSMS",
    description:
      "Comprehensive MS SQL Server suite covering multi-table joins, CTEs, Window Functions, Dynamic Pivots, Stored Procedures with custom TRY/CATCH error handling, scalar UDFs, and index tuning.",
    tags: ["T-SQL", "SQL Server", "CTEs", "Stored Procs"],
    repo: "https://github.com/Bassel1000/Northwind-Database-SQL-Project",
    category: "Data & SQL",
    language: "T-SQL",
    highlight: "27 Curated T-SQL Scripts",
  },
  {
    slug: "automaton",
    name: "Automaton Simulator",
    tagline: "Interactive PyQt5 DFA & NFA visualizer",
    description:
      "Graphical Python PyQt5 desktop application to construct, visualize, and step-execute Deterministic and Nondeterministic Finite Automata with NetworkX and Matplotlib diagram rendering.",
    tags: ["Python", "PyQt5", "DFA / NFA", "NetworkX"],
    repo: "https://github.com/Bassel1000/automaton-simulator",
    category: "Systems & Algorithms",
    language: "Python",
  },
  {
    slug: "password-manager",
    name: "AES + TOTP Password Manager",
    tagline: "Cloud-encrypted vault with Google Authenticator 2FA",
    description:
      "Python desktop vault featuring a cryptographic password generator, real-time strength & crack-time analyzer, AES encryption via PyCryptodome, and TOTP 2FA QR onboarding via pyotp.",
    tags: ["Python", "AES", "TOTP 2FA", "Tkinter"],
    repo: "https://github.com/Bassel1000/Password-Manager",
    category: "Hardware & Security",
    language: "Python",
  },
  {
    slug: "maze-solver",
    name: "Maze Solver (pyamaze)",
    tagline: "10×10 maze pathfinding across 4 search algorithms",
    description:
      "Visual benchmark comparing Breadth-First Search (FIFO), Depth-First Search (LIFO), A* Search (g(n) + h(n)), and Uniform Cost Search across randomly generated 10×10 mazes.",
    tags: ["Python", "BFS / DFS", "A* Search", "UCS"],
    repo: "https://github.com/Bassel1000/Maze-Solver-Using-Pyamaze",
    category: "Systems & Algorithms",
    language: "Python",
  },
  {
    slug: "computer-company-db",
    name: "Computer Company Database",
    tagline: "ASUS hardware ER model, relational algebra & MySQL",
    description:
      "Full relational database design modeled after ASUS hardware operations — spanning LucidChart ER modeling, DBDiagram relational schema, formal Relational Algebra, and MySQL DDL/DML.",
    tags: ["MySQL", "ER Model", "Relational Algebra", "Schema"],
    repo: "https://github.com/Bassel1000/Computer-Company-Database",
    category: "Data & SQL",
    language: "SQL",
  },
];

export const moreProjects: { name: string; repo: string }[] = [];

export const experience = [
  {
    role: "Xbox Technical Support Expert (Freelance)",
    org: "Directly / Movate",
    period: "Oct 2026 — Present",
    points: [
      "Resolve complex customer, account, billing, and technical troubleshooting inquiries for Xbox users with clear, empathetic communication.",
      "Troubleshoot hardware, network, and service issues systematically while maintaining strict SLA and quality benchmarks.",
    ],
  },
  {
    role: "Freelance AI Data Trainer & Annotator",
    org: "Outlier · Alignerr · Telus International · Upwork · Silencio AI · RWS",
    period: "Apr 2023 — Present",
    points: [
      "Contribute to large-scale AI model training and evaluation across multiple platforms — reviewing model outputs and labeling data for ML fine-tuning.",
      "Deliver specialized data-collection projects via Upwork and Silencio AI, maintaining strict data-quality and accuracy standards for client deliverables.",
    ],
  },
  {
    role: "Data Engineer Intern",
    org: "Digital Egypt Pioneers Initiative (DEPI)",
    period: "Microsoft Data Engineer Track",
    points: [
      "Developed and managed data pipelines in Azure Data Factory, with ETL workflows loading into Azure SQL Databases.",
      "Applied machine learning algorithms for data insights and predictive modeling.",
      "Led a team of peers through end-to-end data engineering projects, delivered on schedule — earned a leadership certification for team management.",
    ],
  },
  {
    role: "Internship Trainee",
    org: "Commercial International Bank (CIB)",
    period: "Banking & Risk",
    points: [
      "Analyzed ESG frameworks, climate risk, and corporate credit risk to understand sustainable lending practices.",
      "Explored applications of AI, blockchain, and data analytics in financial risk modeling and enterprise resilience.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Computer Engineering",
  school: "King Salman International University (KSIU)",
  detail: "Class of 2026 · GPA 3.513 / 4.0",
  location: "Hadayek October, Giza, Egypt",
};

export const specializations = [
  {
    name: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    detail: "8 courses — data cleaning, SQL, R, dashboards, capstone case study",
  },
  {
    name: "Google Advanced Data Analytics Specialization",
    issuer: "Google",
    detail: "7 courses — statistics, regression, ML, predictive modeling, capstone",
  },
  {
    name: "Microsoft Data Engineer Track",
    issuer: "Digital Egypt Pioneers Initiative",
    detail: "Azure Data Factory, SQL Server, Python — plus leadership certification",
  },
];

export const certifications = [
  { name: "Claude Code in Action", issuer: "Anthropic", date: "2026" },
  { name: "AI Fluency: Framework & Foundations", issuer: "Anthropic", date: "2026" },
  { name: "Network Security", issuer: "ISC2", date: "2026" },
  { name: "Robotic Mapping & Trajectory Generation", issuer: "Univ. of Colorado Boulder", date: "2026" },
  { name: "Hardware Security", issuer: "Univ. of Maryland", date: "2025" },
  { name: "IoT Devices", issuer: "Univ. of Illinois Urbana-Champaign", date: "2025" },
  { name: "Accelerated Computing with CUDA Python", issuer: "NVIDIA", date: "2025" },
  { name: "Parallel Programming", issuer: "EPFL", date: "2025" },
  { name: "AI Fundamentals with Capstone", issuer: "IBM", date: "2025" },
  { name: "Ethical Hacking Fundamentals", issuer: "LearnKartS", date: "2025" },
  { name: "Modern Robotics: Robot Dynamics", issuer: "Northwestern Univ.", date: "2024" },
  { name: "Modern Robotics: Robot Kinematics", issuer: "Northwestern Univ.", date: "2024" },
  { name: "Cryptography", issuer: "Univ. of Maryland", date: "2024" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco", date: "2024" },
];

export const training = [
  { name: "Embedded Systems Workshop", detail: "60-hour intensive — C/Embedded C, computer architecture, microcontroller interfacing, RTOS" },
  { name: "Huawei Data Communication", detail: "HCIA-equivalent — TCP/IP, routing, switching, VLANs, subnetting on Huawei eNSP" },
  { name: "Siemens PLC Training", detail: "Two Siemens-certified courses — S7-1200 programming in TIA Portal, ladder logic" },
  { name: "Electronics Factory Training", detail: "PCB design principles, SMT, soldering, and quality control" },
];

export const skillGroups = [
  {
    title: "Data Science & Analytics",
    skills: ["Machine Learning", "Predictive Modeling", "Statistical Analysis", "XGBoost", "LightGBM", "scikit-learn", "Data Cleaning", "Tableau", "Power BI"],
  },
  {
    title: "Robotics & Embedded",
    skills: ["ROS 2", "Nav2", "SLAM Toolbox", "OpenCV", "Gazebo", "MQTT", "Embedded C", "RTOS", "pigpio / GPIO"],
  },
  {
    title: "Programming Languages",
    skills: ["Python (incl. CUDA)", "C++", "Java", "SQL", "R", "Verilog"],
  },
  {
    title: "Cybersecurity & Infrastructure",
    skills: ["Network Security", "Threat Detection", "Ethical Hacking", "Azure", "SQL Server", "Jupyter", "VS Code"],
  },
];

export const competitions = ["ICPC — International Collegiate Programming Contest"];
