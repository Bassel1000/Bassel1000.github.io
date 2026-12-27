export interface BarDatum {
  label: string;
  value: number;
  unit?: string;
  highlight?: boolean;
}

export interface LinePoint {
  x: string;
  y: number;
}

export type CoreProjectSlug =
  | "kyber"
  | "ankhvault"
  | "animalclef"
  | "ecommerce-de"
  | "melting-point"
  | "heart-disease"
  | "parallel-conv"
  | "mario-rl"
  | "automaton";

export interface ProjectDeepDive {
  slug: CoreProjectSlug;
  subtitle: string;
  simTitle: string;
  simSubtitle: string;
  metrics: { label: string; value: string }[];
  barChart: {
    title: string;
    subtitle: string;
    max: number;
    data: BarDatum[];
  };
  lineChart: {
    title: string;
    subtitle: string;
    yLabel: string;
    yMin: number;
    yMax: number;
    points: LinePoint[];
  };
  explanations: {
    title: string;
    body: string;
  }[];
}

export const projectDetails: Record<CoreProjectSlug, ProjectDeepDive> = {
  kyber: {
    slug: "kyber",
    subtitle: "Synthesizable Verilog RTL Number Theoretic Transform accelerator for NIST FIPS 203 (ML-KEM).",
    simTitle: "Cooley-Tukey NTT Butterfly RTL Simulator",
    simSubtitle: "Edit input coefficients or step clock cycles to inspect modular arithmetic (mod q = 3329) and live signal timing.",
    metrics: [
      { label: "Prime Modulus", value: "q = 3329" },
      { label: "Polynomial Degree", value: "n = 256" },
      { label: "Memory", value: "Dual-Port BRAM" },
      { label: "Verification", value: "ModelSim RTL" },
    ],
    barChart: {
      title: "NTT Execution Throughput Comparison",
      subtitle: "Relative cycles / latency (lower is faster; normalized to Verilog FPGA = 1.0x)",
      max: 100,
      data: [
        { label: "FPGA Verilog NTT", value: 8, unit: "1.0x", highlight: true },
        { label: "AVX2 C Reference", value: 26, unit: "3.2x" },
        { label: "Scalar C (ARM Cortex)", value: 64, unit: "8.0x" },
        { label: "Python Reference", value: 100, unit: "12.5x+" },
      ],
    },
    lineChart: {
      title: "Butterfly Pipeline Utilization Across 7 NTT Stages",
      subtitle: "Active ALU throughput (%) across log₂(128) butterfly layers with dual-port conflict-free addressing",
      yLabel: "ALU %",
      yMin: 0,
      yMax: 100,
      points: [
        { x: "Init", y: 20 },
        { x: "S1", y: 88 },
        { x: "S2", y: 96 },
        { x: "S3", y: 98 },
        { x: "S4", y: 98 },
        { x: "S5", y: 96 },
        { x: "S6", y: 94 },
        { x: "S7", y: 92 },
      ],
    },
    explanations: [
      {
        title: "Why NTT Matters for Post-Quantum Crypto",
        body: "ML-KEM (CRYSTALS-Kyber) relies on polynomial multiplication in Z_q[X]/(X^256 + 1). Naive multiplication takes O(n²) operations; the Number Theoretic Transform reduces this to O(n log n) via Cooley-Tukey butterfly units operating modulo q = 3329.",
      },
      {
        title: "Conflict-Free Dual-Port BRAM & FSM",
        body: "An explicit finite state machine orchestrates ping-pong dual-port BRAM reads and writes so two coefficients (a₀, a₁) enter the butterfly ALU every clock cycle while twiddle factors ω are fetched in lockstep from ROM.",
      },
      {
        title: "Modular Reduction & ModelSim Testbench",
        body: "Hardware modular reduction avoids expensive division circuits by combining shift-add Barrett/Montgomery-style reduction modulo 3329. Every butterfly stage was verified cycle-by-cycle against golden NIST test vectors in ModelSim.",
      },
    ],
  },

  ankhvault: {
    slug: "ankhvault",
    subtitle: "Post-quantum desktop gaming launcher & store built with Rust, Tauri 2.0, and NIST FIPS 203/204 cryptography.",
    simTitle: "Post-Quantum Vault & Handshake Simulator",
    simSubtitle: "Test ML-KEM-768 key encapsulation, ML-DSA-65 signing, and ChaCha20-Poly1305 AEAD encryption on custom payloads.",
    metrics: [
      { label: "Key Exchange", value: "ML-KEM-768" },
      { label: "Signatures", value: "ML-DSA-65" },
      { label: "Symmetric AEAD", value: "ChaCha20-Poly1305" },
      { label: "Dev Revenue Split", value: "95% / 5%" },
    ],
    barChart: {
      title: "Platform Developer Revenue Share (%)",
      subtitle: "Ankhvault's x402 Web3 settlement model vs. traditional storefront fees",
      max: 100,
      data: [
        { label: "Ankhvault (Duat)", value: 95, unit: "95%", highlight: true },
        { label: "Epic Games Store", value: 88, unit: "88%" },
        { label: "Steam Standard", value: 70, unit: "70%" },
        { label: "Mobile App Stores", value: 70, unit: "70%" },
      ],
    },
    lineChart: {
      title: "Cryptographic Artifact Footprint (Bytes)",
      subtitle: "Size profile across post-quantum primitives inside the Rust vault backend",
      yLabel: "Bytes",
      yMin: 0,
      yMax: 3500,
      points: [
        { x: "AEAD Key", y: 32 },
        { x: "Nonce", y: 12 },
        { x: "KEM CT", y: 1088 },
        { x: "KEM PK", y: 1184 },
        { x: "DSA PK", y: 1952 },
        { x: "DSA Sig", y: 3309 },
      ],
    },
    explanations: [
      {
        title: "Harvest-Now, Decrypt-Later Defense",
        body: "Ankhvault replaces classical RSA/ECC key exchange with NIST FIPS 203 (ML-KEM-768) and FIPS 204 (ML-DSA-65) inside a memory-safe Rust core, ensuring vault credentials and game licenses stay secure against future quantum adversaries.",
      },
      {
        title: "Tauri 2.0 Zero-Trust IPC Boundary",
        body: "All cryptographic keys, SHAKE256-KDF password derivation, and ChaCha20-Poly1305 encryption execute exclusively in native Rust commands — the React frontend never touches raw plaintext key material.",
      },
      {
        title: "x402 Web3 Settlement Demo",
        body: "Demonstrates HTTP 402 payment flows with transparent 95% creator revenue routing, eliminating legacy payment processor overhead while keeping a fast desktop UX.",
      },
    ],
  },

  animalclef: {
    slug: "animalclef",
    subtitle: "Wildlife individual re-identification on Kaggle using MiewID + MegaDescriptor embeddings, TTA, and auto-tuned DBSCAN.",
    simTitle: "Interactive DBSCAN & TTA Embedding Clusterer",
    simSubtitle: "Adjust the DBSCAN eps radius and toggle Test-Time Augmentation (TTA) to watch individual wildlife clusters and Adjusted Rand Index (ARI) respond live.",
    metrics: [
      { label: "Backbones", value: "MiewID + MegaDesc" },
      { label: "Clustering", value: "Auto-Tuned DBSCAN" },
      { label: "Inference Boost", value: "Multi-Crop TTA" },
      { label: "Species", value: "4 Wildlife Taxa" },
    ],
    barChart: {
      title: "Per-Species Validation ARI Score",
      subtitle: "Auto-tuned per-species eps clustering performance across AnimalCLEF 2026 taxa",
      max: 100,
      data: [
        { label: "Sea Turtles", value: 86, unit: "0.86", highlight: true },
        { label: "Eurasian Lynx", value: 81, unit: "0.81" },
        { label: "Salamanders", value: 78, unit: "0.78" },
        { label: "Horned Lizards", value: 74, unit: "0.74" },
      ],
    },
    lineChart: {
      title: "ARI Sensitivity Curve vs. DBSCAN eps Radius",
      subtitle: "Grid-searching optimal cosine-distance eps prevents over-fragmentation (low eps) and identity collapse (high eps)",
      yLabel: "ARI",
      yMin: 0.2,
      yMax: 0.9,
      points: [
        { x: "0.15", y: 0.42 },
        { x: "0.22", y: 0.61 },
        { x: "0.30", y: 0.77 },
        { x: "0.36", y: 0.84 },
        { x: "0.42", y: 0.81 },
        { x: "0.50", y: 0.65 },
        { x: "0.60", y: 0.38 },
      ],
    },
    explanations: [
      {
        title: "Open-Set Wildlife Re-Identification",
        body: "Unlike standard classification, new individual animals appear at test time. Embedding models (MiewID and MegaDescriptor) map each photograph onto a hypersphere where the same individual clusters tightly by cosine similarity.",
      },
      {
        title: "Test-Time Augmentation (TTA)",
        body: "Averaging L2-normalized embeddings across original, horizontally flipped, and scale-cropped views suppresses lighting and pose variance, tightening intra-individual cluster radius before clustering.",
      },
      {
        title: "Per-Species Grid-Searched DBSCAN",
        body: "Different species have vastly different visual distinctiveness (spotted salamanders vs. sea turtle flippers). Grid-searching eps per species against Adjusted Rand Index avoids a one-size-fits-all threshold collapse.",
      },
    ],
  },

  "ecommerce-de": {
    slug: "ecommerce-de",
    subtitle: "End-to-end Microsoft Azure Data Factory, Azure SQL, Power BI, and ML sales forecasting pipeline (DEPI Capstone).",
    simTitle: "Azure Data Factory ETL Pipeline Simulator",
    simSubtitle: "Run the end-to-end orchestration flow or click any stage to inspect schema transformations, row validation, and latency.",
    metrics: [
      { label: "Orchestrator", value: "Azure Data Factory" },
      { label: "Warehouse", value: "Azure SQL Star" },
      { label: "BI Layer", value: "Power BI Dashboards" },
      { label: "Forecasting", value: "scikit-learn ML" },
    ],
    barChart: {
      title: "Pipeline Stage Throughput (Rows / Sec)",
      subtitle: "End-to-end batch ETL benchmark across Azure ingestion, cleansing, and SQL warehouse load",
      max: 100,
      data: [
        { label: "Blob Ingestion", value: 96, unit: "48k/s", highlight: true },
        { label: "ADF Data Flow", value: 78, unit: "39k/s" },
        { label: "Azure SQL Bulk", value: 84, unit: "42k/s" },
        { label: "ML Scoring", value: 62, unit: "31k/s" },
      ],
    },
    lineChart: {
      title: "Monthly Revenue Forecast Trend ($K)",
      subtitle: "Actual historical transaction revenue vs. scikit-learn seasonal demand projection",
      yLabel: "$K",
      yMin: 40,
      yMax: 160,
      points: [
        { x: "Jan", y: 68 },
        { x: "Mar", y: 82 },
        { x: "May", y: 94 },
        { x: "Jul", y: 108 },
        { x: "Sep", y: 121 },
        { x: "Nov", y: 149 },
        { x: "Dec*", y: 156 },
      ],
    },
    explanations: [
      {
        title: "Automated Azure Data Factory Orchestration",
        body: "Parameterized ADF pipelines ingest raw e-commerce orders, customers, and product feeds, enforcing null checks, deduplication, and currency normalization before loading into Azure SQL.",
      },
      {
        title: "Star Schema Dimensional Modeling",
        body: "FactSales links cleanly to DimCustomer, DimProduct, DimDate, and DimGeography, enabling sub-second Power BI DAX aggregations for basket size, churn cohorts, and regional margin.",
      },
      {
        title: "Predictive Demand Layer",
        body: "A scikit-learn regression pipeline consumes curated SQL views to forecast category-level revenue and flag pricing anomalies for inventory planning.",
      },
    ],
  },

  "melting-point": {
    slug: "melting-point",
    subtitle: "Stacking ensemble (XGBoost, LightGBM, Random Forest, Ridge) with Optuna Bayesian optimization for molecular melting point regression.",
    simTitle: "Stacking Ensemble & Optuna Meta-Learner Lab",
    simSubtitle: "Toggle base learners on/off and scrub Optuna tuning trials to see how model diversity reduces validation MAE (Kelvin).",
    metrics: [
      { label: "Base Learners", value: "XGB · LGBM · RF · Ridge" },
      { label: "Optimizer", value: "Optuna TPE" },
      { label: "Loss Metric", value: "MAE (Kelvin)" },
      { label: "Validation", value: "Out-of-Fold CV" },
    ],
    barChart: {
      title: "Model Validation Error — Lower MAE is Better (K)",
      subtitle: "Out-of-fold Mean Absolute Error comparing individual learners vs. stacked meta-model",
      max: 50,
      data: [
        { label: "Stacking Ensemble", value: 26.4, unit: "26.4 K", highlight: true },
        { label: "LightGBM (Optuna)", value: 28.1, unit: "28.1 K" },
        { label: "XGBoost (Optuna)", value: 28.7, unit: "28.7 K" },
        { label: "Random Forest", value: 33.9, unit: "33.9 K" },
        { label: "Ridge Baseline", value: 44.2, unit: "44.2 K" },
      ],
    },
    lineChart: {
      title: "Optuna Bayesian TPE Convergence (MAE vs. Trials)",
      subtitle: "Hyperparameter search steadily converges toward minimal cross-validation MAE",
      yLabel: "MAE (K)",
      yMin: 24,
      yMax: 36,
      points: [
        { x: "T1", y: 34.8 },
        { x: "T20", y: 31.2 },
        { x: "T50", y: 29.4 },
        { x: "T100", y: 28.3 },
        { x: "T150", y: 27.6 },
        { x: "T200", y: 26.4 },
      ],
    },
    explanations: [
      {
        title: "Why Stacking Beats Single Trees on Chemistry",
        body: "Organic melting points depend on both non-linear functional-group interactions (captured by GBDTs) and smooth global molecular-weight trends (captured by regularized linear Ridge). Blending out-of-fold predictions reduces variance.",
      },
      {
        title: "Leak-Free Out-of-Fold Architecture",
        body: "Each base model generates strictly out-of-fold predictions across K folds; the meta-learner trains only on those OOF predictions so validation MAE reflects true generalization.",
      },
      {
        title: "Optuna Direct MAE Objective",
        body: "Hyperparameters (learning rate, leaf depth, L1/L2 regularization, subsampling) are tuned directly against L1/MAE loss via Tree-structured Parzen Estimators.",
      },
    ],
  },

  "heart-disease": {
    slug: "heart-disease",
    subtitle: "Large-scale binary classification on 630,000 patient records using 25-model multi-seed 5-fold LightGBM (ROC AUC 0.9555).",
    simTitle: "Clinical ROC Curve & Threshold Explorer",
    simSubtitle: "Slide the decision threshold to inspect live Sensitivity, Specificity, and the operating point along the 0.9555 ROC curve.",
    metrics: [
      { label: "Validation AUC", value: "0.9555" },
      { label: "Dataset Scale", value: "630K Records" },
      { label: "Ensemble Size", value: "25 Models (5×5)" },
      { label: "Engine", value: "LightGBM" },
    ],
    barChart: {
      title: "5-Fold Cross-Validation ROC AUC Stability",
      subtitle: "Tight variance across stratified folds confirms zero overfitting on 630K rows",
      max: 100,
      data: [
        { label: "Multi-Seed Avg", value: 95.55, unit: "0.9555", highlight: true },
        { label: "Fold 1", value: 95.48, unit: "0.9548" },
        { label: "Fold 2", value: 95.59, unit: "0.9559" },
        { label: "Fold 3", value: 95.52, unit: "0.9552" },
        { label: "Fold 4", value: 95.61, unit: "0.9561" },
        { label: "Fold 5", value: 95.54, unit: "0.9554" },
      ],
    },
    lineChart: {
      title: "Receiver Operating Characteristic (ROC — AUC 0.9555)",
      subtitle: "True Positive Rate vs. False Positive Rate across classification thresholds",
      yLabel: "TPR",
      yMin: 0,
      yMax: 1,
      points: [
        { x: "0.00", y: 0.0 },
        { x: "0.03", y: 0.62 },
        { x: "0.08", y: 0.84 },
        { x: "0.15", y: 0.92 },
        { x: "0.28", y: 0.96 },
        { x: "0.50", y: 0.985 },
        { x: "1.00", y: 1.0 },
      ],
    },
    explanations: [
      {
        title: "Multi-Seed Variance Reduction (25 Models)",
        body: "Training 5 stratified folds across 5 distinct random seeds averages out tree-split stochasticity and histogram binning noise across 630,000 clinical records.",
      },
      {
        title: "Clinical Threshold Calibration",
        body: "In cardiac screening, false negatives carry far higher cost than false positives. Tuning the operating threshold along the ROC curve lets clinicians prioritize high recall (sensitivity) while preserving strong precision.",
      },
      {
        title: "Histogram-Based LightGBM Speed",
        body: "Leaf-wise tree growth with histogram binning processes 630K rows rapidly on CPU while handling mixed continuous biomarkers and categorical risk indicators.",
      },
    ],
  },

  "parallel-conv": {
    slug: "parallel-conv",
    subtitle: "Hybrid OpenMP + MPI C++ 2D Gaussian blur convolution with distributed halo-row exchange — 75% faster than serial.",
    simTitle: "Hybrid MPI + OpenMP Halo Exchange Visualizer",
    simSubtitle: "Configure MPI ranks and OpenMP threads per rank, then run the convolution to watch domain partitioning, halo exchange, and speedup.",
    metrics: [
      { label: "Speedup", value: "75% Faster (4.0x)" },
      { label: "Parallel Model", value: "OpenMP + MPI" },
      { label: "Boundary Sync", value: "Ghost Halo Rows" },
      { label: "Benchmark CPU", value: "Core i5-10300H" },
    ],
    barChart: {
      title: "Relative Execution Time (Lower is Faster)",
      subtitle: "Measured speedup on Intel Core i5-10300H (4 physical cores / 8 threads)",
      max: 100,
      data: [
        { label: "Hybrid MPI + OpenMP", value: 25, unit: "25% (4.0x)", highlight: true },
        { label: "OpenMP Only (8T)", value: 34, unit: "34% (2.9x)" },
        { label: "MPI Only (4 Ranks)", value: 41, unit: "41% (2.4x)" },
        { label: "Serial C++ Baseline", value: 100, unit: "100% (1.0x)" },
      ],
    },
    lineChart: {
      title: "Strong Scaling Speedup vs. Total Parallel Workers",
      subtitle: "Observed acceleration curve before memory-bandwidth saturation on i5-10300H",
      yLabel: "Speedup",
      yMin: 1,
      yMax: 4.5,
      points: [
        { x: "1W", y: 1.0 },
        { x: "2W", y: 1.88 },
        { x: "4W", y: 3.15 },
        { x: "6W", y: 3.72 },
        { x: "8W", y: 4.0 },
      ],
    },
    explanations: [
      {
        title: "Two-Level Hybrid Parallelism",
        body: "MPI partitions the image horizontally into contiguous row strips across distributed processes, while OpenMP `#pragma omp parallel for` splits each strip's rows across shared-memory threads inside each rank.",
      },
      {
        title: "Halo (Ghost-Row) Boundary Exchange",
        body: "Because a k×k Gaussian kernel needs neighbor pixels across rank borders, adjacent MPI ranks exchange top and bottom halo rows via non-blocking `MPI_Sendrecv` before computing the convolution.",
      },
      {
        title: "Cache-Friendly Row-Major Traversal",
        body: "Row-striped decomposition preserves spatial locality in L1/L2 cache lines, minimizing false sharing and delivering a 75% runtime reduction over serial C++.",
      },
    ],
  },

  "mario-rl": {
    slug: "mario-rl",
    subtitle: "Proximal Policy Optimization (PPO) agent trained with PyTorch, stable-baselines3, Gym, and nes_py to beat Super Mario Bros.",
    simTitle: "PPO Policy & Training Progression Simulator",
    simSubtitle: "Scrub training timesteps from 0k to 2M steps to watch the agent's policy evolve from random inputs to clearing World 1-1 obstacles.",
    metrics: [
      { label: "Algorithm", value: "PPO (Clipped)" },
      { label: "Framework", value: "PyTorch + SB3" },
      { label: "Input State", value: "4-Frame Grayscale" },
      { label: "Tracking", value: "TensorBoard" },
    ],
    barChart: {
      title: "Learned Action Probability at Obstacle (2M Steps)",
      subtitle: "Converged PPO policy sharply favors running jumps over idle or backward moves",
      max: 100,
      data: [
        { label: "Right + Jump", value: 64, unit: "64%", highlight: true },
        { label: "Right + Sprint", value: 24, unit: "24%" },
        { label: "Right Walk", value: 9, unit: "9%" },
        { label: "NOOP / Left", value: 3, unit: "3%" },
      ],
    },
    lineChart: {
      title: "TensorBoard Mean Episode Reward vs. Timesteps",
      subtitle: "Consistent upward learning trajectory as the CNN policy masters pipes and Goombas",
      yLabel: "Reward",
      yMin: 0,
      yMax: 3200,
      points: [
        { x: "0k", y: 180 },
        { x: "250k", y: 640 },
        { x: "500k", y: 1180 },
        { x: "1.0M", y: 1890 },
        { x: "1.5M", y: 2480 },
        { x: "2.0M", y: 2940 },
      ],
    },
    explanations: [
      {
        title: "Visual Preprocessing & Frame Stacking",
        body: "Raw NES RGB frames are grayscaled, downsampled to 84×84, and stacked 4 frames deep so the convolutional policy network can infer Mario's horizontal velocity and jump arc directly from pixels.",
      },
      {
        title: "Clipped PPO Stability",
        body: "PPO constrains policy updates within [1−ε, 1+ε] to prevent catastrophic policy collapse during exploration, making training smooth and reproducible across long rollouts.",
      },
      {
        title: "Action-Space Pruning & Reward Signal",
        body: "Restricting the NES controller to SIMPLE_MOVEMENT (7 discrete actions) dramatically accelerates convergence while rewarding forward x-progress and penalizing time-outs or deaths.",
      },
    ],
  },

  automaton: {
    slug: "automaton",
    subtitle: "Interactive Python PyQt5 application for building, visualizing, and executing Deterministic & Nondeterministic Finite Automata.",
    simTitle: "Live Deterministic Finite Automaton (DFA) Engine",
    simSubtitle: "Pick a language preset, enter any binary string (0s and 1s), and step through live state transitions to verify acceptance.",
    metrics: [
      { label: "Formal Model", value: "DFA & NFA" },
      { label: "UI Toolkit", value: "Python + PyQt5" },
      { label: "Graph Engine", value: "NetworkX + MPL" },
      { label: "Alphabet", value: "Configurable Σ" },
    ],
    barChart: {
      title: "Automaton Complexity — State Count Comparison",
      subtitle: "Minimal DFA states required for classic formal regular languages",
      max: 6,
      data: [
        { label: "Even # of 1s", value: 2, unit: "2 states" },
        { label: "Ends with '01'", value: 3, unit: "3 states", highlight: true },
        { label: "Contains '101'", value: 4, unit: "4 states" },
        { label: "Divisible by 5", value: 5, unit: "5 states" },
      ],
    },
    lineChart: {
      title: "String Evaluation Time Complexity O(n)",
      subtitle: "Deterministic transition table lookup scales strictly linearly with input string length",
      yLabel: "Steps",
      yMin: 0,
      yMax: 16,
      points: [
        { x: "n=2", y: 2 },
        { x: "n=4", y: 4 },
        { x: "n=6", y: 6 },
        { x: "n=8", y: 8 },
        { x: "n=12", y: 12 },
        { x: "n=16", y: 16 },
      ],
    },
    explanations: [
      {
        title: "Formal 5-Tuple Execution Engine",
        body: "Models any automaton cleanly as M = (Q, Σ, δ, q₀, F), validating alphabet membership, tracking visited transitions, and highlighting accepting final states with double concentric rings.",
      },
      {
        title: "NFA Branching & Epsilon Closures",
        body: "Supports nondeterministic state sets via breadth-first active-state tracking, allowing students and engineers to test ambiguous grammars visually before subset-constructing a DFA.",
      },
      {
        title: "Automated Graph Layout in PyQt5",
        body: "Combines NetworkX directed multigraphs with Matplotlib rendering embedded inside a responsive PyQt5 desktop window for instant diagram export.",
      },
    ],
  },
};
