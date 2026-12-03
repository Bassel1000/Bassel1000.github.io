export type MuseumWingId =
  | "all"
  | "internships"
  | "ai-data"
  | "robotics-hardware"
  | "cybersecurity"
  | "cloud-engineering"
  | "competitions-honors";

export interface MuseumExhibit {
  id: string;
  catalogNo: string;
  title: string;
  issuer: string;
  date: string;
  wing: Exclude<MuseumWingId, "all">;
  image: string;
  distinction?: string;
  summary: string;
  skills: string[];
  featured?: boolean;
}

export const museumWings: { id: MuseumWingId; label: string; glyph: string }[] = [
  { id: "all", label: "All Exhibits", glyph: "𓉔" },
  { id: "internships", label: "Internships", glyph: "𓊽" },
  { id: "ai-data", label: "AI & Data Science", glyph: "𓁹" },
  { id: "robotics-hardware", label: "Robotics & Hardware", glyph: "𓆣" },
  { id: "cybersecurity", label: "Cybersecurity", glyph: "𓋹" },
  { id: "cloud-engineering", label: "Cloud & Fabric", glyph: "𓇳" },
  { id: "competitions-honors", label: "Competitions & Honors", glyph: "𓆃" },
];

export const universityExhibit: MuseumExhibit = {
  id: "university-ksiu",
  catalogNo: "EX-00",
  title: "B.Sc. in Computer Engineering (Cyber Security Track)",
  issuer: "King Salman International University (KSIU) · Faculty of Computer Science & Engineering",
  date: "2021 — July 2026",
  wing: "internships",
  image: "/certificates/university-ksiu.webp",
  distinction: "cGPA 3.513 / 4.0 · Very Good · Graduation Project: Excellent",
  summary:
    "Five-year Computer Engineering degree specializing in Cyber Security, culminating in the Phoenix autonomous fire-detection & suppression mobile robot (rated Excellent, 8th Place at Egypt AI & IoT Challenge 2026).",
  skills: [
    "Computer Engineering",
    "Cybersecurity",
    "Embedded Systems",
    "Robotics",
    "Computer Architecture",
    "Data Science",
    "Algorithms",
    "Verilog HDL",
  ],
  featured: true,
};

export const museumExhibits: MuseumExhibit[] = [
  // === INTERNSHIPS & FELLOWSHIPS ===
  {
    id: "depi-data-engineer",
    catalogNo: "EX-01",
    title: "Microsoft Data Engineer Track — Certificate of Excellence",
    issuer: "Digital Egypt Pioneers Initiative (DEPI) · MCIT Egypt",
    date: "Oct 2024",
    wing: "internships",
    image: "/certificates/depi-data-engineer.webp",
    distinction: "Certificate of Excellence",
    summary:
      "6-month national cloud data engineering fellowship building end-to-end Azure Data Factory ETL pipelines, Azure SQL schemas, Python analytics, and Power BI dashboards.",
    skills: ["Azure Data Factory", "Azure SQL", "ETL / ELT", "Python", "SQL Server", "Power BI"],
    featured: true,
  },
  {
    id: "depi-leadership",
    catalogNo: "EX-02",
    title: "DEPI Leadership Certificate — Capstone Team Leader",
    issuer: "Digital Egypt Pioneers Initiative (DEPI) · MCIT Egypt",
    date: "2024",
    wing: "internships",
    image: "/certificates/depi-leadership.webp",
    distinction: "Team Leader Award",
    summary:
      "Awarded for leading a 5-member data engineering capstone team to on-time delivery and assisting the cohort instructor with technical coordination.",
    skills: ["Technical Leadership", "Project Management", "Agile Delivery", "Team Coordination"],
    featured: true,
  },
  {
    id: "cib-green-leap",
    catalogNo: "EX-03",
    title: "CIB Summer Internship — \"The Green Leap\" Program",
    issuer: "Commercial International Bank (CIB Egypt)",
    date: "Aug 2025",
    wing: "internships",
    image: "/certificates/cib-green-leap.webp",
    distinction: "Banking & Risk Internship",
    summary:
      "Intensive banking and financial analytics internship covering ESG frameworks, sustainable finance, cryptocurrency, AI in finance, and corporate risk metrics (Cash Flow, EBITDA).",
    skills: ["Financial Analytics", "ESG & Risk", "AI in Finance", "Blockchain", "Corporate Credit"],
    featured: true,
  },
  {
    id: "depi-business-english",
    catalogNo: "EX-04",
    title: "Business English for Tech Professionals",
    issuer: "DEPI · Berlitz · MCIT Egypt",
    date: "2024",
    wing: "internships",
    image: "/certificates/depi-business-english.webp",
    summary:
      "Professional technical communication, executive presentation, and stakeholder reporting certification completed alongside the Microsoft Data Engineer track.",
    skills: ["Business Communication", "Technical Writing", "Executive Presentation"],
  },

  // === COMPETITIONS & HONORS ===
  {
    id: "kaggle-rsna",
    catalogNo: "EX-05",
    title: "RSNA Knee Abnormality Detection — Kaggle Bronze Medal",
    issuer: "Kaggle · RSNA",
    date: "Oct 2026",
    wing: "competitions-honors",
    image: "/certificates/kaggle-rsna.webp",
    distinction: "Bronze Medal · 628 / 6,300 Teams",
    summary:
      "Earned a Kaggle Bronze Medal (top 10%) with a multimodal 2.5D ConvNeXt + CoAtNet ensemble for 12 knee MRI findings across ~24,000 DICOM series.",
    skills: ["PyTorch", "Computer Vision", "Medical Imaging", "ConvNeXt", "Ensembling", "TTA"],
    featured: true,
  },
  {
    id: "uis-2026",
    catalogNo: "EX-06",
    title: "University Innovation Summit 2026 — Egypt AI & IoT Challenge",
    issuer: "ASRT · University Innovation Summit",
    date: "2026",
    wing: "competitions-honors",
    image: "/certificates/uis-2026.webp",
    distinction: "8th Place Nationally · Phoenix Robot",
    summary:
      "Showcased the Phoenix autonomous fire-fighting mobile robot at the national University Innovation Summit 2026, placing 8th in the Egypt AI & IoT Challenge.",
    skills: ["ROS 2", "Autonomous Robotics", "IoT", "Computer Vision", "Live Prototyping"],
    featured: true,
  },
  {
    id: "ecpc-2022",
    catalogNo: "EX-07",
    title: "ICPC ECPC Qualifications 2022 — Honorable Mention",
    issuer: "ICPC · Egyptian Collegiate Programming Contest",
    date: "Aug 2022",
    wing: "competitions-honors",
    image: "/certificates/ecpc-2022.webp",
    distinction: "Honorable Mention · Team KSIU",
    summary:
      "Represented King Salman International University in the regional ICPC algorithmic programming contest under timed competitive constraints.",
    skills: ["C++", "Algorithms", "Data Structures", "Competitive Programming"],
    featured: true,
  },
  {
    id: "reply-code-2025",
    catalogNo: "EX-08",
    title: "Reply Code Challenge 2025 — Standard Edition",
    issuer: "Reply",
    date: "Mar 2025",
    wing: "competitions-honors",
    image: "/certificates/reply-code-2025.webp",
    summary:
      "Competed with Team YC Founders in the international Reply Code Challenge algorithmic optimization competition.",
    skills: ["Problem Solving", "Algorithms", "Optimization", "Python"],
  },
  {
    id: "ieee-appreciation",
    catalogNo: "EX-09",
    title: "Certificate of Appreciation — Cybersecurity Technical Team",
    issuer: "IEEE KSIU Student Branch",
    date: "2025",
    wing: "competitions-honors",
    image: "/certificates/ieee-appreciation.webp",
    distinction: "Campus Leadership",
    summary:
      "Recognized for organizing cross-department cybersecurity workshops and hosting industry speakers on GRC and security fundamentals.",
    skills: ["Cybersecurity Advocacy", "GRC", "Public Speaking", "Community Leadership"],
  },

  // === AI, ML & DATA SCIENCE ===
  {
    id: "google-adv-data-analytics",
    catalogNo: "EX-10",
    title: "Google Advanced Data Analytics Professional Certificate",
    issuer: "Google · Coursera",
    date: "Jul 2024",
    wing: "ai-data",
    image: "/certificates/google-adv-data-analytics.webp",
    distinction: "7-Course Specialization",
    summary:
      "Comprehensive 7-course specialization covering Python, statistical inference, regression modeling, tree-based machine learning, and an end-to-end capstone.",
    skills: ["Python", "Statistics", "Regression Analysis", "Machine Learning", "scikit-learn", "EDA"],
    featured: true,
  },
  {
    id: "google-data-analytics",
    catalogNo: "EX-11",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google · Coursera",
    date: "Oct 2022",
    wing: "ai-data",
    image: "/certificates/google-data-analytics.webp",
    distinction: "8-Course Specialization",
    summary:
      "8-course professional certificate spanning data cleaning, SQL querying, R programming, Tableau visualization, and a full analytics capstone case study.",
    skills: ["SQL", "R", "Tableau", "Data Cleaning", "Data Visualization", "Spreadsheets"],
    featured: true,
  },
  {
    id: "nvidia-cuda-python",
    catalogNo: "EX-12",
    title: "Fundamentals of Accelerated Computing with CUDA Python",
    issuer: "NVIDIA Deep Learning Institute",
    date: "Feb 2025",
    wing: "ai-data",
    image: "/certificates/nvidia-cuda-python.webp",
    distinction: "GPU Computing",
    summary:
      "Hands-on GPU acceleration with Numba and CUDA Python — writing custom GPU kernels, managing device memory, and parallelizing numerical workloads.",
    skills: ["CUDA Python", "GPU Computing", "Numba", "Parallel Computing", "HPC"],
    featured: true,
  },
  {
    id: "claude-1",
    catalogNo: "EX-13",
    title: "Claude Code in Action",
    issuer: "Anthropic",
    date: "Apr 2026",
    wing: "ai-data",
    image: "/certificates/claude-1.webp",
    distinction: "Agentic AI",
    summary:
      "Practical engineering workflows for agentic coding, tool use, codebase automation, and production AI-assisted software development.",
    skills: ["Agentic AI", "LLM Workflows", "Prompt Engineering", "AI Dev Tooling"],
    featured: true,
  },
  {
    id: "claude-2",
    catalogNo: "EX-14",
    title: "Introduction to Model Context Protocol (MCP)",
    issuer: "Anthropic",
    date: "2026",
    wing: "ai-data",
    image: "/certificates/claude-2.webp",
    distinction: "MCP Standard",
    summary:
      "Designing and integrating Model Context Protocol servers, tools, and structured context pipelines connecting LLMs to external systems.",
    skills: ["MCP", "AI Agents", "API Integration", "LLM Architecture"],
  },
  {
    id: "claude-3",
    catalogNo: "EX-15",
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    date: "Apr 2026",
    wing: "ai-data",
    image: "/certificates/claude-3.webp",
    summary:
      "Foundational framework for safe, effective, and critical collaboration with modern large language models across technical domains.",
    skills: ["AI Fluency", "Generative AI", "AI Safety", "Evaluation"],
  },
  {
    id: "ibm-ai-capstone",
    catalogNo: "EX-16",
    title: "Artificial Intelligence Fundamentals with Capstone Project",
    issuer: "IBM SkillsBuild",
    date: "May 2025",
    wing: "ai-data",
    image: "/certificates/ibm-ai-capstone.webp",
    distinction: "Capstone Verified",
    summary:
      "Applied AI concepts including NLP, computer vision, machine learning pipelines, ethics, and a graded hands-on capstone project.",
    skills: ["Artificial Intelligence", "NLP", "Computer Vision", "Machine Learning"],
  },
  {
    id: "ibm-data-analysis",
    catalogNo: "EX-17",
    title: "SkillsBuild Digital Training — Data Analysis",
    issuer: "IBM SkillsBuild · EFE-Egypt",
    date: "2025",
    wing: "ai-data",
    image: "/certificates/ibm-data-analysis.webp",
    summary:
      "Applied data analytics program focused on exploratory analysis, dashboard storytelling, and business decision metrics.",
    skills: ["Data Analysis", "BI Reporting", "Data Storytelling"],
  },
  {
    id: "ibm-data-fundamentals",
    catalogNo: "EX-18",
    title: "Data Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "Apr 2025",
    wing: "ai-data",
    image: "/certificates/ibm-data-fundamentals.webp",
    summary:
      "Core data lifecycle concepts, data quality governance, relational vs. non-relational storage, and analytics methodologies.",
    skills: ["Data Governance", "Data Modeling", "Analytics Lifecycle"],
  },
  {
    id: "cisco-data-science",
    catalogNo: "EX-19",
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    date: "Feb 2025",
    wing: "ai-data",
    image: "/certificates/cisco-data-science.webp",
    summary:
      "Foundations of data collection, exploratory analysis, predictive modeling, and data-driven engineering workflows.",
    skills: ["Data Science", "Predictive Analytics", "Data Pipelines"],
  },
  {
    id: "sas-trustworthy-ai",
    catalogNo: "EX-20",
    title: "Responsible Innovation & Trustworthy AI",
    issuer: "SAS",
    date: "2025",
    wing: "ai-data",
    image: "/certificates/sas-trustworthy-ai.webp",
    summary:
      "Bias auditing, explainability, model governance, and ethical deployment practices for production AI systems.",
    skills: ["Trustworthy AI", "Model Governance", "AI Ethics"],
  },
  {
    id: "datacamp-ml",
    catalogNo: "EX-21",
    title: "Understanding Machine Learning",
    issuer: "DataCamp",
    date: "Mar 2023",
    wing: "ai-data",
    image: "/certificates/datacamp-ml.webp",
    summary:
      "Core supervised and unsupervised machine learning workflows, feature engineering, and model evaluation principles.",
    skills: ["Machine Learning", "Supervised Learning", "Model Evaluation"],
  },
  {
    id: "datacamp-python",
    catalogNo: "EX-22",
    title: "Introduction to Python",
    issuer: "DataCamp",
    date: "Mar 2023",
    wing: "ai-data",
    image: "/certificates/datacamp-python.webp",
    summary:
      "Foundational Python programming for scientific computing and NumPy array operations.",
    skills: ["Python", "NumPy", "Scripting"],
  },

  // === ROBOTICS, HARDWARE & EMBEDDED ===
  {
    id: "egsa-embedded",
    catalogNo: "EX-23",
    title: "Embedded Systems Workshop (60 Hours · Space Applications)",
    issuer: "Egyptian Space Agency (EgSA)",
    date: "Sep 2025",
    wing: "robotics-hardware",
    image: "/certificates/egsa-embedded.webp",
    distinction: "60-Hour Intensive · EgSA",
    summary:
      "Intensive space-grade embedded systems training on STM32/ARM microcontrollers, Real-Time Embedded C, computer architecture, hardware interfacing, and RTOS.",
    skills: ["Embedded C", "STM32 / ARM", "RTOS", "Microcontrollers", "Hardware Interfacing"],
    featured: true,
  },
  {
    id: "cu-boulder-robotics",
    catalogNo: "EX-24",
    title: "Robotic Mapping & Trajectory Generation",
    issuer: "University of Colorado Boulder · Coursera",
    date: "Apr 2026",
    wing: "robotics-hardware",
    image: "/certificates/cu-boulder-robotics.webp",
    distinction: "Autonomous Navigation",
    summary:
      "Occupancy grid mapping, SLAM fundamentals, path planning, and smooth trajectory generation for autonomous mobile robots.",
    skills: ["SLAM", "Path Planning", "Trajectory Generation", "Autonomous Navigation"],
    featured: true,
  },
  {
    id: "nw-robotics-kinematics",
    catalogNo: "EX-25",
    title: "Modern Robotics, Course 2: Robot Kinematics",
    issuer: "Northwestern University · Coursera",
    date: "Nov 2024",
    wing: "robotics-hardware",
    image: "/certificates/nw-robotics-kinematics.webp",
    summary:
      "Forward and inverse kinematics, screw theory, product of exponentials, and Jacobian velocity analysis for robotic manipulators.",
    skills: ["Robot Kinematics", "Linear Algebra", "Inverse Kinematics", "Robotics"],
  },
  {
    id: "nw-robotics-dynamics",
    catalogNo: "EX-26",
    title: "Modern Robotics, Course 3: Robot Dynamics",
    issuer: "Northwestern University · Coursera",
    date: "Dec 2024",
    wing: "robotics-hardware",
    image: "/certificates/nw-robotics-dynamics.webp",
    summary:
      "Lagrangian and Newton-Euler dynamics, actuator torque modeling, and dynamic trajectory control for multi-DOF robots.",
    skills: ["Robot Dynamics", "Control Systems", "Trajectory Control", "Robotics"],
  },
  {
    id: "uiuc-iot",
    catalogNo: "EX-27",
    title: "IoT Devices (Completed with Honors)",
    issuer: "University of Illinois Urbana-Champaign · Coursera",
    date: "Nov 2025",
    wing: "robotics-hardware",
    image: "/certificates/uiuc-iot.webp",
    distinction: "With Honors",
    summary:
      "Edge sensor architecture, wireless telemetry protocols, low-power embedded design, and end-to-end IoT device engineering.",
    skills: ["IoT", "Edge Computing", "Sensors", "MQTT", "Embedded Systems"],
  },
  {
    id: "epfl-parallel",
    catalogNo: "EX-28",
    title: "Parallel Programming",
    issuer: "EPFL · Coursera",
    date: "Apr 2025",
    wing: "robotics-hardware",
    image: "/certificates/epfl-parallel.webp",
    summary:
      "Task and data parallelism, divide-and-conquer parallel algorithms, benchmarking, and concurrency optimization.",
    skills: ["Parallel Programming", "Concurrency", "HPC", "Performance Optimization"],
  },
  {
    id: "epfl-dsp",
    catalogNo: "EX-29",
    title: "Digital Signal Processing 1: Basic Concepts & Algorithms",
    issuer: "EPFL · Coursera",
    date: "Dec 2024",
    wing: "robotics-hardware",
    image: "/certificates/epfl-dsp.webp",
    summary:
      "Discrete-time signals, Fourier transforms (DFT/FFT), sampling theory, and digital filter design.",
    skills: ["DSP", "FFT", "Signal Processing", "Linear Systems"],
  },
  {
    id: "siemens-s7-1200",
    catalogNo: "EX-30",
    title: "Basic TIA Programming with S7-1200 PLC",
    issuer: "AOI Academy · Certified by Siemens",
    date: "Jul 2023",
    wing: "robotics-hardware",
    image: "/certificates/siemens-s7-1200.webp",
    distinction: "Certificate of Excellence",
    summary:
      "Industrial PLC programming on Siemens S7-1200 controllers using TIA Portal and Ladder Logic (LAD).",
    skills: ["Siemens PLC", "S7-1200", "TIA Portal", "Ladder Logic (LAD)", "Industrial Automation"],
  },
  {
    id: "siemens-tia-pro1",
    catalogNo: "EX-31",
    title: "TIA Portal Programming PRO 1",
    issuer: "AOI Academy · Certified by Siemens",
    date: "Aug 2023",
    wing: "robotics-hardware",
    image: "/certificates/siemens-tia-pro1.webp",
    distinction: "Certificate of Excellence",
    summary:
      "Advanced Siemens TIA Portal structured programming, hardware diagnostics, HMI integration, and industrial control logic.",
    skills: ["TIA Portal PRO 1", "Siemens PLC", "Industrial Control", "Diagnostics"],
  },
  {
    id: "aoi-electronics-factory",
    catalogNo: "EX-32",
    title: "Electronics Factory Practical Training (PCB & SMT)",
    issuer: "Arab Organization for Industrialization (AOI)",
    date: "Jul 2023",
    wing: "robotics-hardware",
    image: "/certificates/aoi-electronics-factory.webp",
    summary:
      "2-week industrial electronics factory training covering PCB design principles, SMT assembly lines, soldering, and hardware QC.",
    skills: ["PCB Design", "SMT Assembly", "Electronics Manufacturing", "Hardware QC"],
  },

  // === CYBERSECURITY & NETWORKING ===
  {
    id: "isc2-network-sec",
    catalogNo: "EX-33",
    title: "Network Security",
    issuer: "ISC2 · Coursera",
    date: "Apr 2026",
    wing: "cybersecurity",
    image: "/certificates/isc2-network-sec.webp",
    distinction: "ISC2 Certified Course",
    summary:
      "Network defense architecture, firewalls, intrusion detection, secure protocols, and threat mitigation aligned with ISC2 standards.",
    skills: ["Network Security", "Threat Detection", "Firewalls", "Defense-in-Depth"],
    featured: true,
  },
  {
    id: "umd-hardware-sec",
    catalogNo: "EX-34",
    title: "Hardware Security",
    issuer: "University of Maryland · Coursera",
    date: "Nov 2025",
    wing: "cybersecurity",
    image: "/certificates/umd-hardware-sec.webp",
    distinction: "Silicon Security",
    summary:
      "Hardware Trojans, side-channel attacks, PUFs, FPGA/ASIC security primitives, and trusted computing architectures.",
    skills: ["Hardware Security", "Side-Channel Defense", "FPGA Security", "Trusted Computing"],
    featured: true,
  },
  {
    id: "umd-cryptography",
    catalogNo: "EX-35",
    title: "Cryptography",
    issuer: "University of Maryland · Coursera",
    date: "Nov 2024",
    wing: "cybersecurity",
    image: "/certificates/umd-cryptography.webp",
    summary:
      "Symmetric and public-key cryptosystems, hash functions, digital signatures, key exchange, and formal security proofs.",
    skills: ["Cryptography", "Public-Key Crypto", "AES / RSA", "Security Proofs"],
  },
  {
    id: "ethical-hacking",
    catalogNo: "EX-36",
    title: "Ethical Hacking Fundamentals",
    issuer: "LearnKartS · Coursera",
    date: "Apr 2025",
    wing: "cybersecurity",
    image: "/certificates/ethical-hacking.webp",
    summary:
      "Reconnaissance, vulnerability scanning, penetration testing methodology, and defensive remediation.",
    skills: ["Ethical Hacking", "Penetration Testing", "Vulnerability Assessment"],
  },
  {
    id: "huawei-datacom",
    catalogNo: "EX-37",
    title: "Huawei DataCom Training — Certificate of Excellence",
    issuer: "AOI Academy · Certified by Huawei",
    date: "Jul 2025",
    wing: "cybersecurity",
    image: "/certificates/huawei-datacom.webp",
    distinction: "HCIA-Equivalent · Excellence",
    summary:
      "Enterprise networking and data communications: TCP/IP, routing, switching, VLANs, subnetting, and Huawei eNSP topologies.",
    skills: ["TCP/IP", "Routing & Switching", "VLANs", "Huawei eNSP", "Networking"],
  },
  {
    id: "google-cyber-foundations",
    catalogNo: "EX-38",
    title: "Foundations of Cybersecurity",
    issuer: "Google · Coursera",
    date: "Feb 2024",
    wing: "cybersecurity",
    image: "/certificates/google-cyber-foundations.webp",
    summary:
      "Core security frameworks (NIST CSF, CIA triad), SIEM tooling, threat landscape analysis, and incident response foundations.",
    skills: ["NIST CSF", "SIEM", "Security Operations", "Incident Response"],
  },
  {
    id: "google-security-risks",
    catalogNo: "EX-39",
    title: "Play It Safe: Manage Security Risks",
    issuer: "Google · Coursera",
    date: "Jul 2024",
    wing: "cybersecurity",
    image: "/certificates/google-security-risks.webp",
    summary:
      "Risk management, security audits, threat modeling, and organizational compliance controls.",
    skills: ["Risk Management", "Security Audits", "Threat Modeling", "GRC"],
  },
  {
    id: "cisco-cyber",
    catalogNo: "EX-40",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "Dec 2024",
    wing: "cybersecurity",
    image: "/certificates/cisco-cyber.webp",
    summary:
      "Cyber threats, endpoint protection, network hardening, and privacy best practices.",
    skills: ["Cybersecurity", "Endpoint Protection", "Network Defense"],
  },

  // === CLOUD, FABRIC & ENGINEERING ===
  {
    id: "ibm-cloud",
    catalogNo: "EX-41",
    title: "Introduction to Cloud Computing",
    issuer: "IBM · Coursera",
    date: "Oct 2025",
    wing: "cloud-engineering",
    image: "/certificates/ibm-cloud.webp",
    summary:
      "Cloud architecture models (IaaS/PaaS/SaaS), hybrid cloud, containers, serverless computing, and DevOps fundamentals.",
    skills: ["Cloud Computing", "Hybrid Cloud", "Containers", "Serverless", "DevOps"],
  },
  {
    id: "ms-fabric-e2e",
    catalogNo: "EX-42",
    title: "End-to-End Analytics Using Microsoft Fabric",
    issuer: "Microsoft Learn",
    date: "Feb 2026",
    wing: "cloud-engineering",
    image: "/certificates/ms-fabric-e2e.webp",
    distinction: "Microsoft Fabric",
    summary:
      "Unified cloud analytics architecture spanning OneLake ingestion, transformation, semantic modeling, and BI delivery.",
    skills: ["Microsoft Fabric", "OneLake", "Cloud Analytics", "Data Engineering"],
  },
  {
    id: "ms-fabric-lakehouses",
    catalogNo: "EX-43",
    title: "Lakehouses in Microsoft Fabric",
    issuer: "Microsoft Learn",
    date: "May 2026",
    wing: "cloud-engineering",
    image: "/certificates/ms-fabric-lakehouses.webp",
    summary:
      "Building Delta Lake-backed Fabric Lakehouses for scalable structured and unstructured data processing.",
    skills: ["Lakehouse", "Delta Lake", "Microsoft Fabric", "Spark"],
  },
  {
    id: "ms-fabric-warehouses",
    catalogNo: "EX-44",
    title: "Data Warehouses in Microsoft Fabric",
    issuer: "Microsoft Learn",
    date: "May 2026",
    wing: "cloud-engineering",
    image: "/certificates/ms-fabric-warehouses.webp",
    summary:
      "Enterprise T-SQL data warehousing, dimensional modeling, and high-throughput analytical queries in Fabric.",
    skills: ["Data Warehousing", "T-SQL", "Dimensional Modeling", "Microsoft Fabric"],
  },
  {
    id: "ms-fabric-realtime",
    catalogNo: "EX-45",
    title: "Real-Time Intelligence in Microsoft Fabric",
    issuer: "Microsoft Learn",
    date: "May 2026",
    wing: "cloud-engineering",
    image: "/certificates/ms-fabric-realtime.webp",
    summary:
      "Streaming event ingestion, Eventhouse KQL analytics, and real-time operational dashboards.",
    skills: ["Real-Time Streaming", "KQL", "Eventhouse", "Microsoft Fabric"],
  },
  {
    id: "ms-fabric-sql",
    catalogNo: "EX-46",
    title: "SQL Database in Microsoft Fabric",
    issuer: "Microsoft Learn",
    date: "May 2026",
    wing: "cloud-engineering",
    image: "/certificates/ms-fabric-sql.webp",
    summary:
      "Transactional SQL databases integrated directly with OneLake analytics in Microsoft Fabric.",
    skills: ["SQL Database", "Relational Design", "Microsoft Fabric"],
  },
  {
    id: "ms-fabric-notebooks",
    catalogNo: "EX-47",
    title: "Data Science Notebooks in Microsoft Fabric",
    issuer: "Microsoft Learn",
    date: "Feb 2026",
    wing: "cloud-engineering",
    image: "/certificates/ms-fabric-notebooks.webp",
    summary:
      "Exploratory data science, PySpark transformations, and ML experimentation inside Fabric Notebooks.",
    skills: ["PySpark", "Jupyter Notebooks", "Data Science", "Microsoft Fabric"],
  },
  {
    id: "ms-powerbi",
    catalogNo: "EX-48",
    title: "Get Started Building with Power BI",
    issuer: "Microsoft Learn",
    date: "Jul 2025",
    wing: "cloud-engineering",
    image: "/certificates/ms-powerbi.webp",
    summary:
      "Data ingestion, DAX modeling, and interactive executive dashboard construction in Power BI.",
    skills: ["Power BI", "DAX", "BI Dashboards", "Data Modeling"],
  },
  {
    id: "ms-sql-linkedin",
    catalogNo: "EX-49",
    title: "Understand SQL: Power & Versatility of SQL",
    issuer: "LinkedIn Learning",
    date: "Jul 2024",
    wing: "cloud-engineering",
    image: "/certificates/ms-sql-linkedin.webp",
    summary:
      "Relational querying, joins, aggregations, and schema principles across SQL database engines.",
    skills: ["SQL", "Relational Databases", "Query Optimization"],
  },
  {
    id: "ms-excel",
    catalogNo: "EX-50",
    title: "Excel Essential Training (Microsoft 365)",
    issuer: "LinkedIn Learning",
    date: "Aug 2024",
    wing: "cloud-engineering",
    image: "/certificates/ms-excel.webp",
    summary:
      "Advanced spreadsheet modeling, pivot tables, lookup formulas, and analytical charts in Excel 365.",
    skills: ["Microsoft Excel", "Pivot Tables", "Financial Modeling"],
  },
  {
    id: "aws-blockchain",
    catalogNo: "EX-51",
    title: "AWS Blockchain Node Runners for BNB Chain",
    issuer: "Binance Academy · AWS",
    date: "2025",
    wing: "cloud-engineering",
    image: "/certificates/aws-blockchain.webp",
    summary:
      "Deploying and operating decentralized BNB Chain validator and RPC nodes on AWS cloud infrastructure.",
    skills: ["AWS", "Blockchain Nodes", "Web3 Infrastructure", "Cloud DevOps"],
  },
  {
    id: "injective-blockchain",
    catalogNo: "EX-52",
    title: "Injective: Layer 1 Blockchain Built for Finance",
    issuer: "Binance Academy",
    date: "2025",
    wing: "cloud-engineering",
    image: "/certificates/injective-blockchain.webp",
    summary:
      "Layer 1 financial blockchain architecture, decentralized orderbooks, and cross-chain interoperability.",
    skills: ["Blockchain", "DeFi Architecture", "Web3", "FinTech"],
  },

  // === ADDITIONAL HONORS & PROFESSIONAL ===
  {
    id: "itida-gigs",
    catalogNo: "EX-53",
    title: "ITIDA Gigs 3-Month Freelance Training Program",
    issuer: "ITIDA · EYouth",
    date: "2025",
    wing: "competitions-honors",
    image: "/certificates/itida-gigs.webp",
    summary:
      "3-month national tech freelancing program focused on client delivery, technical scoping, and global freelancing standards.",
    skills: ["Freelance Delivery", "Client Communication", "Technical Scoping"],
  },
  {
    id: "naqaae-bedaya",
    catalogNo: "EX-54",
    title: "Quality Assurance of Education Workshop",
    issuer: "NAQAAE",
    date: "Oct 2025",
    wing: "competitions-honors",
    image: "/certificates/naqaae-bedaya.webp",
    summary:
      "Academic quality assurance standards and institutional excellence workshop.",
    skills: ["Quality Assurance", "Academic Standards"],
  },
  {
    id: "bedaya-initiative",
    catalogNo: "EX-55",
    title: "Bedaya Presidential Initiative Certificate",
    issuer: "Bedaya Initiative",
    date: "Oct 2025",
    wing: "competitions-honors",
    image: "/certificates/bedaya-initiative.webp",
    summary:
      "National human development and university youth leadership initiative.",
    skills: ["Leadership", "Community Impact"],
  },
  {
    id: "cisco-english-it",
    catalogNo: "EX-56",
    title: "English for IT 1 & 2",
    issuer: "Cisco Networking Academy",
    date: "Mar 2025",
    wing: "competitions-honors",
    image: "/certificates/cisco-english-it.webp",
    summary:
      "Technical English fluency (C1) tailored for software engineering, networking, and international tech collaboration.",
    skills: ["English (C1)", "Technical Communication"],
  },
  {
    id: "ucdavis-critical-thinking",
    catalogNo: "EX-57",
    title: "Critical Thinking Skills for the Professional",
    issuer: "UC Davis · Coursera",
    date: "Nov 2025",
    wing: "competitions-honors",
    image: "/certificates/ucdavis-critical-thinking.webp",
    summary:
      "Structured analytical reasoning, root-cause decomposition, and evidence-based engineering decision making.",
    skills: ["Critical Thinking", "Root-Cause Analysis", "Decision Making"],
  },
];
