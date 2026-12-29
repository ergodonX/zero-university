/* Zero University • Curriculum pointers, resource access notes, criteria & AI tutor prompts */
(function () {
  const RESOURCE_NOTES = {
    'ai-engineer': {
      badge: 'Optional paid compute · free local/Colab path',
      note: 'All chapters are free with no login. Run small models locally or on Google Colab free tier instead of paid GPUs.'
    },
    'startup-founder': {
      badge: 'Free account required',
      note: 'Y Combinator Startup School is 100% free; creating a free account unlocks the curriculum and progress tracker.'
    },
    'venture-capital-analyst': {
      badge: 'Free account required',
      note: 'Startup School library and videos are free; sign up with a free account for full curriculum access.'
    },
    'software-engineer': {
      badge: 'Free GitHub account for Codespaces',
      note: 'CS50x lectures and problem sets are free. Use GitHub Codespaces free tier or run locally with GCC/Python; skip paid certificates.'
    },
    'machine-learning-engineer': {
      badge: 'Optional Google account for Colab',
      note: 'All lessons and exercises are free without sign-in. Run interactive notebooks on Google Colab free tier or local scikit-learn.'
    },
    'product-designer': {
      badge: 'Free account or self-host',
      note: 'Penpot is open-source and free to use online with a free account, or self-hosted locally via Docker.'
    },
    'ios-developer': {
      badge: 'Requires macOS & free Xcode',
      note: 'Apple tutorials and Xcode are free; no paid Developer Program membership is needed to build and test in Simulator.'
    },
    'android-developer': {
      badge: 'Free Android Studio · optional account',
      note: 'All Compose codelabs and Android Studio emulator are free; signing in with a Google account is optional.'
    },
    'cloud-engineer': {
      badge: 'Optional paid cloud · free local path',
      note: 'Run Kubernetes clusters for free on your own machine with minikube or kind + Docker; no cloud billing required.'
    },
    'blockchain-developer': {
      badge: 'Free local node & testnets',
      note: 'Use local Anvil/Hardhat nodes or free public testnets (Sepolia). Never spend real funds while learning.'
    },
    "ai-researcher": {
          "badge": "Optional paid compute · free local/Colab path",
          "note": "Dive into Deep Learning is free to read online. Run small models on CPU or Google Colab free tier instead of paid GPUs."
    },
    "digital-forensics": {
          "badge": "Free tools · use sample evidence only",
          "note": "Autopsy, Volatility 3 and Wireshark are free and open source. Practice only on public sample images and captures, never on devices you do not own."
    },
    "corporate-lawyer": {
          "badge": "Free textbooks & public case law",
          "note": "Business Law I Essentials and Cornell LII are free to read. This track is independent self-study of legal research and writing."
    },
    "behavioral-psychologist": {
          "badge": "Free textbook · free jsPsych library",
          "note": "OpenStax Psychology 2e and jsPsych are free. Run studies only with consenting adult volunteers and collect no unnecessary personal data."
    }
  };

  const CHAPTER_MAP = {
    'quant-trader': [
      'QuantEcon Python · Ch. 1–3: Python Essentials & Functions',
      'QuantEcon Python · Ch. 6: Pandas & Time-Series Data',
      'QuantEcon Python · Ch. 5: NumPy Arrays & Return Calculations',
      'QuantEcon Python · Ch. 7: Probability & Monte Carlo Simulation',
      'QuantEcon Python · Ch. 8: Statistical Testing & Hypotheses',
      'QuantEcon Python · Ch. 10: Vectorized Backtesting Loops',
      'QuantEcon Python · Ch. 11: Slippage, Fees & Execution Modeling',
      'QuantEcon Python · Ch. 12: Volatility, Drawdown & Risk Ratios',
      'QuantEcon Python · Ch. 13: Look-Ahead & Survivorship Bias',
      'QuantEcon Python · Ch. 14: Walk-Forward & Out-of-Sample Splits',
      'QuantEcon Python · Ch. 15: Regime Shifts & Stress Scenarios',
      'QuantEcon Python · Capstone: Reproducible Research Notebook'
    ],
    'ai-engineer': [
      'HF LLM Course · Ch. 1: Setup, Environment & Text I/O',
      'HF LLM Course · Ch. 2: Behind the Pipeline — Tokenizers',
      'HF LLM Course · Ch. 1 & 2: Models & Local Inference',
      'HF LLM Course · Ch. 5: Datasets — Chunking & Metadata',
      'HF LLM Course · Ch. 5: Semantic Search with Embeddings',
      'HF LLM Course · Ch. 5: FAISS Indexing & Retrieval Evaluation',
      'HF LLM Course · Ch. 7: Question Answering & Grounded Citations',
      'HF LLM Course · Ch. 7: Abstention & Calibration Thresholds',
      'HF LLM Course · Ch. 7: Multi-Turn Context & Memory Windows',
      'HF LLM Course · Ch. 9: Building Demos with Gradio',
      'HF LLM Course · Ch. 9: Latency, Caching & Profiling',
      'HF LLM Course · Ch. 9: Sharing Spaces & Model Cards'
    ],
    'startup-founder': [
      'Startup School · Module 1: How to Get Startup Ideas',
      'Startup School · Module 2: How to Talk to Users',
      'Startup School · Module 2: Identifying Your Early Adopters',
      'Startup School · Module 3: Analyzing Existing Alternatives',
      'Startup School · Module 3: Crafting a Clear Value Proposition',
      'Startup School · Module 4: How to Plan an MVP',
      'Startup School · Module 4: Usability Testing & Fast Iteration',
      'Startup School · Module 5: Launching & Running a Pilot',
      'Startup School · Module 6: Startup Pricing & Unit Economics',
      'Startup School · Module 7: How to Get Your First Customers',
      'Startup School · Module 8: Measuring Retention & Cohorts',
      'Startup School · Module 9: Investor Updates & Launch Postmortem'
    ],
    'cybersecurity-analyst': [
      'NIST CSF 2.0 · ID.AM: Asset Management & Inventory',
      'NIST CSF 2.0 · ID.RA: Risk Assessment & Threat Modeling',
      'NIST CSF 2.0 · GV.OC & GV.RM: Governance & Policy',
      'NIST CSF 2.0 · PR.AA: Identity Management & Access Control',
      'NIST CSF 2.0 · PR.PS: Platform Security & Hardening',
      'NIST CSF 2.0 · DE.CM: Logging & Continuous Monitoring',
      'NIST CSF 2.0 · DE.AE: Adverse Event Detection Rules',
      'NIST CSF 2.0 · DE.AE: Alert Triage & False-Positive Filtering',
      'NIST CSF 2.0 · RS.MA & RS.AN: Incident Response Playbooks',
      'NIST CSF 2.0 · RC.RP: Backup & Recovery Plan Execution',
      'NIST CSF 2.0 · RS.CO & ID.IM: Post-Incident Lessons Learned',
      'NIST CSF 2.0 · Full Profile: Security Posture Dossier'
    ],
    'data-scientist': [
      'Python Data Science Handbook · Ch. 1: IPython & Research Workflow',
      'Python Data Science Handbook · Ch. 1: Reproducible Notebooks',
      'Python Data Science Handbook · Ch. 3: Handling Missing Data',
      'Python Data Science Handbook · Ch. 2: Introduction to NumPy',
      'Python Data Science Handbook · Ch. 3: Data Manipulation with Pandas',
      'Python Data Science Handbook · Ch. 4: Visualization with Matplotlib',
      'Python Data Science Handbook · Ch. 4: Error Bars & Uncertainty',
      'Python Data Science Handbook · Ch. 5: Feature Engineering',
      'Python Data Science Handbook · Ch. 5: Introducing Scikit-Learn',
      'Python Data Science Handbook · Ch. 5: Model Validation & Errors',
      'Python Data Science Handbook · Ch. 5: Interpreting Results',
      'Python Data Science Handbook · Capstone: End-to-End Case Study'
    ],
    'investment-banker': [
      'OpenStax Finance · Ch. 1–2: Corporate Finance & Filings',
      'OpenStax Finance · Ch. 5: Financial Statements & Linkages',
      'OpenStax Finance · Ch. 6: Ratios & Operating Drivers',
      'OpenStax Finance · Ch. 18: Financial Forecasting',
      'OpenStax Finance · Ch. 11: Comparable Companies & Multiples',
      'OpenStax Finance · Ch. 11: EV/EBITDA & Valuation Benchmarks',
      'OpenStax Finance · Ch. 7–10: Time Value of Money & DCF',
      'OpenStax Finance · Ch. 19: Mergers & Acquisitions Overview',
      'OpenStax Finance · Ch. 17 & 19: Capital Structure & Deal Mechanics',
      'OpenStax Finance · Ch. 19: Synergies & Accretion/Dilution',
      'OpenStax Finance · Ch. 16: Presenting Financial Analysis',
      'OpenStax Finance · Capstone: Complete Pitch & Valuation Pack'
    ],
    'product-designer': [
      'Penpot User Guide · Getting Started & Project Setup',
      'Penpot User Guide · Collaboration & Shared Research Boards',
      'Penpot User Guide · Flows & User Journey Mapping',
      'Penpot User Guide · Pages, Frames & Sitemap Structure',
      'Penpot User Guide · Shapes, Grids & Low-Fi Wireframing',
      'Penpot User Guide · Prototyping & Interactive Triggers',
      'Penpot User Guide · Components, Variants & Design Tokens',
      'Penpot User Guide · Designing Empty, Loading & Error States',
      'Penpot User Guide · Color Contrast & Accessible Typography',
      'Penpot User Guide · Sharing Prototypes for Usability Sessions',
      'Penpot User Guide · Comments, Inspect & Design Iteration',
      'Penpot User Guide · Exporting Assets & Case Study Delivery'
    ],
    'software-engineer': [
      'Harvard CS50x · Week 0: Scratch & Computational Thinking',
      'Harvard CS50x · Week 1: C Fundamentals',
      'Harvard CS50x · Week 2: Arrays & Strings',
      'Harvard CS50x · Week 3: Algorithms & Complexity',
      'Harvard CS50x · Week 4: Memory & Pointers',
      'Harvard CS50x · Week 5: Data Structures',
      'Harvard CS50x · Week 6: Python Scripting',
      'Harvard CS50x · Week 7: SQL & Relational Databases',
      'Harvard CS50x · Week 8: HTML, CSS & JavaScript',
      'Harvard CS50x · Week 9: Flask & Service Architecture',
      'Harvard CS50x · Week 9–10: Testing & Code Quality',
      'Harvard CS50x · Final Project: Portfolio Release'
    ],
    'film-director': [
      'Learn About Film · Visual Storytelling & Shot Language',
      'Learn About Film · Developing Your Story & Premise',
      'Learn About Film · Scriptwriting & Scene Structure',
      'Learn About Film · Storyboarding & Shot Lists',
      'Learn About Film · Blocking Actors & Camera Movement',
      'Learn About Film · Casting & Rehearsal Techniques',
      'Learn About Film · Lighting Setups on a Budget',
      'Learn About Film · Pre-Production Scheduling & Call Sheets',
      'Learn About Film · Shooting & Managing the Set',
      'Learn About Film · Editing the Rough Cut',
      'Learn About Film · Sound, Color & Final Cut',
      'Learn About Film · Screening & Director Reel Packaging'
    ],
    'robotics-engineer': [
      'Modern Robotics · Ch. 2: Configuration Space & Frames',
      'Modern Robotics · Appendix A–B: Linear Algebra & Rotations',
      'Modern Robotics · Ch. 3: Rigid-Body Motions (SE(3))',
      'Modern Robotics · Ch. 4: Forward Kinematics (PoE Formula)',
      'Modern Robotics · Ch. 6: Inverse Kinematics',
      'Modern Robotics · Ch. 5: Velocity Kinematics & Jacobians',
      'Modern Robotics · Ch. 5.3: Singularity & Manipulability Analysis',
      'Modern Robotics · Ch. 9: Trajectory Generation',
      'Modern Robotics · Ch. 11: Robot Control & PID Feedback',
      'Modern Robotics · Ch. 10: Motion Planning & Collision Checks',
      'Modern Robotics · Ch. 8 & 11: Dynamics & Integrated Tasks',
      'Modern Robotics · Capstone: Simulated Pick-and-Place Demo'
    ],
    'product-manager': [
      'GitLab Product Handbook · Product Principles & Teardowns',
      'GitLab Product Handbook · Continuous Discovery & Interviews',
      'GitLab Product Handbook · Opportunity Canvas & Sizing',
      'GitLab Product Handbook · Defining Success Metrics & KPIs',
      'GitLab Product Handbook · Prioritization Frameworks',
      'GitLab Product Handbook · Writing Clear Feature Specs',
      'GitLab Product Handbook · Validation & Rapid Prototyping',
      'GitLab Product Handbook · Issue Tracking & Backlog Hygiene',
      'GitLab Product Handbook · Product Analytics & Instrumentation',
      'GitLab Product Handbook · Beta Launches & Pilot Programs',
      'GitLab Product Handbook · Quarterly Roadmap Planning',
      'GitLab Product Handbook · Shipping & Product Case Study'
    ],
    '3d-artist': [
      'Blender Manual · Interface & 3D Viewport Navigation',
      'Blender Manual · Mesh Modeling — Hard-Surface Tools',
      'Blender Manual · Sculpting & Organic Form Workflows',
      'Blender Manual · Topology, Edge Loops & Subdivision',
      'Blender Manual · UV Editing & Unwrapping',
      'Blender Manual · Shader Editor & Principled BSDF Materials',
      'Blender Manual · Texture Painting & PBR Maps',
      'Blender Manual · Camera Framing & Scene Composition',
      'Blender Manual · Three-Point & HDRI Lighting',
      'Blender Manual · Cycles & EEVEE Rendering',
      'Blender Manual · Turntable Animation & Keyframes',
      'Blender Manual · Compositing & Portfolio Breakdown'
    ],
    'machine-learning-engineer': [
      'Google ML Crash Course · Framing & Supervised Learning',
      'Google ML Crash Course · Datasets, Generalization & Splits',
      'Google ML Crash Course · Loss, Metrics & Baseline Models',
      'Google ML Crash Course · Working with Text & Feature Crosses',
      'Google ML Crash Course · Classification & Logistic Regression',
      'Google ML Crash Course · Validation & Overfitting Checks',
      'Google ML Crash Course · Feature Pipelines & Preprocessing',
      'Google ML Crash Course · ROC, AUC & Threshold Tuning',
      'Google ML Crash Course · Testing & Slice-Based Evaluation',
      'Google ML Crash Course · Production ML Systems & Serving',
      'Google ML Crash Course · Data Drift & Model Monitoring',
      'Google ML Crash Course · Capstone: End-to-End Deployed Model'
    ],
    'risk-analyst': [
      'OpenStax Finance · Ch. 1 & 12: Foundations of Risk',
      'OpenStax Finance · Ch. 5–6: Balance Sheet & Exposure Data',
      'OpenStax Finance · Ch. 12: Measuring & Scoring Risk',
      'OpenStax Finance · Ch. 13: Portfolio Concentration & Correlation',
      'OpenStax Finance · Ch. 12: Return & Loss Distributions',
      'OpenStax Finance · Ch. 12: Volatility & Standard Deviation',
      'OpenStax Finance · Ch. 18: Sensitivity & Scenario Analysis',
      'OpenStax Finance · Ch. 18: Tail Events & Stress Testing',
      'OpenStax Finance · Ch. 14: Risk Controls & Hedging Basics',
      'OpenStax Finance · Ch. 16: Key Risk Indicators & Monitoring',
      'OpenStax Finance · Ch. 12: Backtesting Risk Models',
      'OpenStax Finance · Capstone: Risk Committee Report'
    ],
    'operations-manager': [
      'OpenStax Management · Ch. 1 & 10: Operations & Service Maps',
      'OpenStax Management · Ch. 10: Forecasting & Demand Profiles',
      'OpenStax Management · Ch. 10: Capacity & Throughput Planning',
      'OpenStax Management · Ch. 10: Bottlenecks & Process Flow',
      'OpenStax Management · Ch. 10: Standard Operating Procedures',
      'OpenStax Management · Ch. 10: Quality Control & Defect Tracking',
      'OpenStax Management · Ch. 11: Workforce & Shift Planning',
      'OpenStax Management · Ch. 10: Workflow Automation Basics',
      'OpenStax Management · Ch. 15: SLAs & Performance Control',
      'OpenStax Management · Ch. 10: Running an Operations Pilot',
      'OpenStax Management · Ch. 8: Contingency & Resilience Plans',
      'OpenStax Management · Capstone: Operations Playbook'
    ],
    'frontend-developer': [
      'MDN Learn Web Dev · Structuring the Web with Semantic HTML',
      'MDN Learn Web Dev · CSS First Steps & Building Blocks',
      'MDN Learn Web Dev · CSS Layout — Flexbox, Grid & Responsive',
      'MDN Learn Web Dev · JavaScript First Steps & Building Blocks',
      'MDN Learn Web Dev · DOM Scripting & User Events',
      'MDN Learn Web Dev · Asynchronous JS & Fetch API',
      'MDN Learn Web Dev · Client-Side Storage APIs',
      'MDN Learn Web Dev · History API & Accessible Navigation',
      'MDN Learn Web Dev · Accessibility (ARIA, Keyboard & Contrast)',
      'MDN Learn Web Dev · Web Performance & Core Web Vitals',
      'MDN Learn Web Dev · Cross-Browser & Interaction Testing',
      'MDN Learn Web Dev · Publishing Your Static Portfolio App'
    ],
    'backend-developer': [
      'FastAPI Tutorial · Python Types Intro & Async Setup',
      'FastAPI Tutorial · First Steps & HTTP Methods',
      'FastAPI Tutorial · Path & Query Parameters',
      'FastAPI Tutorial · Request Body & Pydantic Validation',
      'FastAPI Tutorial · SQL Databases & Persistent Storage',
      'FastAPI Tutorial · Complex Queries & Filtering',
      'FastAPI Tutorial · Concurrency, Async & Locks',
      'FastAPI Tutorial · Security, OAuth2 & Access Control',
      'FastAPI Tutorial · Pagination & Response Models',
      'FastAPI Tutorial · Background Tasks & Queues',
      'FastAPI Tutorial · Middleware, Logging & Health Checks',
      'FastAPI Tutorial · Deployment & OpenAPI Documentation'
    ],
    'devops-engineer': [
      'Docker Docs · Overview & Linux Container Foundations',
      'Docker Docs · Git Workflows & Source Control Hygiene',
      'Docker Docs · Get Started — Building Your First Container',
      'Docker Docs · Multi-Stage Builds & Image Optimization',
      'Docker Docs · Docker Compose — Multi-Container Apps',
      'Docker Docs · CI Pipelines & Automated Container Builds',
      'Docker Docs · Container Registries & Artifact Tagging',
      'Docker Docs · Secrets, Env Vars & Config Management',
      'Docker Docs · Release Tagging & Deployment Automation',
      'Docker Docs · Container Logs & Resource Metrics',
      'Docker Docs · Backup, Rollback & Recovery Drills',
      'Docker Docs · Capstone: End-to-End CI/CD Pipeline Repo'
    ],
    'data-engineer': [
      'DuckDB Docs · Overview & Source Schema Contracts',
      'DuckDB Docs · SQL Introduction & Query Syntax',
      'DuckDB Docs · Data Import — CSV & JSON Batch Ingestion',
      'DuckDB Docs · Parquet & Columnar Storage Formats',
      'DuckDB Docs · Relational Modeling & Star Schemas',
      'DuckDB Docs · Assertions, Constraints & Data Quality',
      'DuckDB Docs · Incremental Loads & Idempotent Upserts',
      'DuckDB Docs · CLI Scripting & Pipeline Orchestration',
      'DuckDB Docs · Handling Late-Arriving & Duplicate Records',
      'DuckDB Docs · Query Profiling & Performance Tuning',
      'DuckDB Docs · Exporting Operational Summaries',
      'DuckDB Docs · Capstone: Reproducible Local Warehouse'
    ],
    'ios-developer': [
      'Develop in Swift · Explore Xcode & Swift Fundamentals',
      'Develop in Swift · Layout & Style with SwiftUI Views',
      'Develop in Swift · State, Bindings & Data Flow',
      'Develop in Swift · NavigationStack & Multi-Screen Flows',
      'Develop in Swift · Data Modeling & SwiftData Persistence',
      'Develop in Swift · PhotosUI & Media Pickers',
      'Develop in Swift · MapKit Integration & Annotations',
      'Develop in Swift · Swift Concurrency (async/await)',
      'Develop in Swift · VoiceOver, Dynamic Type & Accessibility',
      'Develop in Swift · ShareLink & System Integration',
      'Develop in Swift · XCTest Unit & UI Testing',
      'Develop in Swift · App Polish & Portfolio Demo'
    ],
    'android-developer': [
      'Android Basics with Compose · Unit 1: Kotlin Fundamentals',
      'Android Basics with Compose · Unit 1: First Compose UI',
      'Android Basics with Compose · Unit 2: Button Clicks & Input',
      'Android Basics with Compose · Unit 3: Scrollable Lists & State',
      'Android Basics with Compose · Unit 4: Navigation Component',
      'Android Basics with Compose · Unit 4: Architecture & ViewModel',
      'Android Basics with Compose · Unit 6: Data Persistence with Room',
      'Android Basics with Compose · Unit 5: Coroutines & Networking',
      'Android Basics with Compose · Unit 4: Adaptive Layouts',
      'Android Basics with Compose · Accessibility & TalkBack Checks',
      'Android Basics with Compose · Unit 2–4: Compose UI Testing',
      'Android Basics with Compose · Capstone: Signed APK & Demo'
    ],
    'cloud-engineer': [
      'Kubernetes Basics · Cluster Architecture Overview',
      'Kubernetes Basics · Containers & Pod Fundamentals',
      'Kubernetes Basics · Module 1: Create a Local Cluster',
      'Kubernetes Basics · Module 2: Deploy an App',
      'Kubernetes Basics · Module 4: Expose Your App (Services)',
      'Kubernetes Basics · ConfigMaps & Secrets Configuration',
      'Kubernetes Basics · Resource Requests, Limits & Quotas',
      'Kubernetes Basics · Liveness & Readiness Probes',
      'Kubernetes Basics · Module 5: Scale Your App',
      'Kubernetes Basics · Module 6: Perform a Rolling Update',
      'Kubernetes Basics · Pod Disruption & Failure Recovery',
      'Kubernetes Basics · Capstone: Reproducible Manifest Repo'
    ],
    'blockchain-developer': [
      'Ethereum Docs · Intro to Ethereum, Accounts & Gas',
      'Ethereum Docs · Local Dev Setup & TypeScript Basics',
      'Ethereum Docs · Nodes, JSON-RPC & Viem Clients',
      'Ethereum Docs · Blocks & Chain Inspection',
      'Ethereum Docs · Transactions & Execution Receipts',
      'Ethereum Docs · Wei, Gwei & Fixed-Point Precision',
      'Ethereum Docs · Smart Contracts & ABIs',
      'Ethereum Docs · Events, Topics & Log Filtering',
      'Ethereum Docs · Block Range Pagination & Indexing',
      'Ethereum Docs · RPC Retries, Reorgs & Finality',
      'Ethereum Docs · Signature & Proof Verification',
      'Ethereum Docs · Capstone: Read-Only Block Explorer'
    ],
    'game-developer': [
      'Godot Docs · Getting Started & Game Design Scope',
      'Godot Docs · Nodes, Scenes & Project Structure',
      'Godot Docs · Coding the Player & 2D Movement',
      'Godot Docs · Physics Bodies & Collision Detection',
      'Godot Docs · Main Scene, Spawning & Game Loop',
      'Godot Docs · TileMaps & Level Layout',
      'Godot Docs · Sprites, Palettes & Visual Cohesion',
      'Godot Docs · AnimatedSprite2D & AnimationPlayer',
      'Godot Docs · Heads-Up Display (HUD) & Menus',
      'Godot Docs · Debugging & Playtesting Sessions',
      'Godot Docs · Audio, Particles & Game Feel Polish',
      'Godot Docs · Exporting to Web/Desktop & Release'
    ],
    'financial-analyst': [
      'OpenStax Accounting · Ch. 1–2: Accounting & Clean Spreadsheets',
      'OpenStax Accounting · Ch. 2–3: Income Statement & Balance Sheet',
      'OpenStax Accounting · Ch. 5: Fixed vs. Variable Cost Behavior',
      'OpenStax Accounting · Ch. 6: Revenue Drivers & Schedules',
      'OpenStax Accounting · Ch. 11: Payroll & Headcount Planning',
      'OpenStax Accounting · Ch. 16: Statement of Cash Flows',
      'OpenStax Accounting · Ch. 16: Building the Annual Budget',
      'OpenStax Accounting · Ch. 4: Budget vs. Actual Variance Analysis',
      'OpenStax Accounting · Ch. 4: Rolling Forecasts & Re-Projections',
      'OpenStax Accounting · Appendix: Automating Schedules in Python',
      'OpenStax Accounting · Ch. 2: Executive Financial Reporting',
      'OpenStax Accounting · Capstone: Integrated FP&A Model'
    ],
    'economist': [
      'QuantEcon · Intro: Formulating Economic Questions',
      'QuantEcon · Data Sources, Indices & Measurement',
      'QuantEcon · Deflating Nominal Series to Real Values',
      'QuantEcon · Exploratory & Descriptive Time-Series',
      'QuantEcon · Microeconomics: Supply, Demand & Equilibrium',
      'QuantEcon · Macroeconomics: Growth & Business Cycles',
      'QuantEcon · Linear Regression & OLS in Python',
      'QuantEcon · Confidence Intervals & Sampling Uncertainty',
      'QuantEcon · Causal Inference & Identification Strategies',
      'QuantEcon · Sensitivity & Robustness Checks',
      'QuantEcon · Translating Estimates into Policy Briefs',
      'QuantEcon · Capstone: Reproducible Empirical Paper'
    ],
    'accountant': [
      'OpenStax Accounting · Ch. 3: Chart of Accounts Setup',
      'OpenStax Accounting · Ch. 3: Double-Entry Bookkeeping Rules',
      'OpenStax Accounting · Ch. 3: General Ledger Posting',
      'OpenStax Accounting · Ch. 8: Cash & Bank Reconciliations',
      'OpenStax Accounting · Ch. 9: Accounts Receivable & Bad Debt',
      'OpenStax Accounting · Ch. 12: Accounts Payable & Liabilities',
      'OpenStax Accounting · Ch. 10: Inventory Costing (FIFO/LIFO)',
      'OpenStax Accounting · Ch. 11: Fixed Assets & Depreciation',
      'OpenStax Accounting · Ch. 4: Adjusting & Closing Entries',
      'OpenStax Accounting · Ch. 4: Preparing Financial Statements',
      'OpenStax Accounting · Ch. 8: Internal Controls & Audit Trails',
      'OpenStax Accounting · Capstone: Full-Cycle Ledger Pack'
    ],
    'portfolio-manager': [
      'OpenStax Finance · Ch. 1: Investment Mandate & Objectives',
      'OpenStax Finance · Ch. 12: Historical Asset Data Preparation',
      'OpenStax Finance · Ch. 13: Choosing a Benchmark Index',
      'OpenStax Finance · Ch. 13: Correlation & Diversification',
      'OpenStax Finance · Ch. 13: Mean-Variance & Asset Allocation',
      'OpenStax Finance · Ch. 13: Position Limits & Constraints',
      'OpenStax Finance · Ch. 13: Rebalancing Bands & Turnover',
      'OpenStax Finance · Ch. 13: Return & Risk Attribution',
      'OpenStax Finance · Ch. 12: Maximum Drawdown Analysis',
      'OpenStax Finance · Ch. 18: Historical Crisis Stress Review',
      'OpenStax Finance · Ch. 16: Quarterly Investor Fact Sheet',
      'OpenStax Finance · Capstone: Model Portfolio Dossier'
    ],
    'business-analyst': [
      'PostgreSQL Tutorial · Context: Stakeholder & Domain Framing',
      'PostgreSQL Tutorial · Discovery: Mapping Questions to Data',
      'PostgreSQL Tutorial · Process Mapping & Workflow Bottlenecks',
      'PostgreSQL Tutorial · Functional & Data Requirements',
      'PostgreSQL Tutorial · Ch. 2.3: Relational Tables & Schemas',
      'PostgreSQL Tutorial · Ch. 2.5–2.7: SELECT, Joins & Aggregates',
      'PostgreSQL Tutorial · Ch. 3.3: Data Quality & Integrity Checks',
      'PostgreSQL Tutorial · Ch. 3.5: Window Functions & KPIs',
      'PostgreSQL Tutorial · Designing the Future-State Workflow',
      'PostgreSQL Tutorial · User Acceptance Testing (UAT) Cases',
      'PostgreSQL Tutorial · Quantifying the Business Case',
      'PostgreSQL Tutorial · Capstone: Analytics & Requirements Pack'
    ],
    'project-manager': [
      'OpenTextBC PM · Ch. 7: Project Initiation & Charter',
      'OpenTextBC PM · Ch. 9: Scope Planning & Boundaries',
      'OpenTextBC PM · Ch. 9: Work Breakdown Structure (WBS)',
      'OpenTextBC PM · Ch. 10: Project Scheduling & Critical Path',
      'OpenTextBC PM · Ch. 12: Cost Estimation & Budget Planning',
      'OpenTextBC PM · Ch. 11: Resource & Team Planning',
      'OpenTextBC PM · Ch. 16: Risk Management Register',
      'OpenTextBC PM · Ch. 15: Stakeholder Communication Plan',
      'OpenTextBC PM · Ch. 17: Change Control & Baseline Updates',
      'OpenTextBC PM · Ch. 17: Execution Tracking & Status Reports',
      'OpenTextBC PM · Ch. 18: Project Closure & Handover',
      'OpenTextBC PM · Capstone: End-to-End Delivery Portfolio'
    ],
    'marketing-strategist': [
      'OpenStax Marketing · Ch. 1–2: Market & Competitive Mapping',
      'OpenStax Marketing · Ch. 6: Marketing Research & Insights',
      'OpenStax Marketing · Ch. 5: Segmentation & Targeting',
      'OpenStax Marketing · Ch. 5: Positioning & Differentiation',
      'OpenStax Marketing · Ch. 3: Buyer Behavior & Customer Journey',
      'OpenStax Marketing · Ch. 14–16: Channel & Media Planning',
      'OpenStax Marketing · Ch. 14: Creative Brief & Messaging',
      'OpenStax Marketing · Ch. 15: Content Calendar & Editorial Plan',
      'OpenStax Marketing · Ch. 12 & 14: Budget Allocation & CAC',
      'OpenStax Marketing · Ch. 6: Marketing Metrics & Attribution',
      'OpenStax Marketing · Ch. 6: Concept & Message Testing',
      'OpenStax Marketing · Capstone: Full Go-to-Market Strategy'
    ],
    'seo-specialist': [
      'Google SEO Starter Guide · Crawling & Site Inventory',
      'Google SEO Starter Guide · Understanding Search Intent',
      'Google SEO Starter Guide · Organizing Your Site Hierarchy',
      'Google SEO Starter Guide · Helping Google Find & Index Pages',
      'Google SEO Starter Guide · Influencing Title Links & Snippets',
      'Google SEO Starter Guide · Creating Helpful, Reliable Content',
      'Google SEO Starter Guide · Anchor Text & Internal Linking',
      'Google SEO Starter Guide · Page Experience & Lighthouse Speed',
      'Google SEO Starter Guide · Structured Data & Rich Results',
      'Google SEO Starter Guide · Search Console & Performance Reports',
      'Google SEO Starter Guide · Measuring Impact & Iteration',
      'Google SEO Starter Guide · Capstone: Complete SEO Audit'
    ],
    'copywriter': [
      'GOV.UK Content Design · Tone of Voice & Audience Analysis',
      'GOV.UK Content Design · Using Words Your Users Use',
      'GOV.UK Content Design · Defining User Needs & Briefs',
      'GOV.UK Content Design · Writing Clear Titles & Headlines',
      'GOV.UK Content Design · Front-Loading Key Benefits',
      'GOV.UK Content Design · Structuring Scannable Landing Pages',
      'GOV.UK Content Design · Action-Oriented Email Sequences',
      'GOV.UK Content Design · Concise Social & Short-Form Copy',
      'GOV.UK Content Design · UI Labels, Buttons & Microcopy',
      'GOV.UK Content Design · Plain English Editing & Vale Linting',
      'GOV.UK Content Design · Testing Comprehension with Readers',
      'GOV.UK Content Design · Capstone: Annotated Writing Portfolio'
    ],
    'sales-manager': [
      'OpenStax Marketing · Ch. 5: Ideal Customer Profile & Territory',
      'OpenStax Marketing · Ch. 16: Personal Selling & Pipeline Stages',
      'OpenStax Marketing · Ch. 16: CRM Hygiene & Deal Tracking',
      'OpenStax Marketing · Ch. 16: Needs Discovery & Qualification',
      'OpenStax Marketing · Ch. 16: Solution Demonstrations',
      'OpenStax Marketing · Ch. 16: Handling Buyer Objections',
      'OpenStax Marketing · Ch. 12 & 16: Pricing & Written Proposals',
      'OpenStax Marketing · Ch. 16: Weighted Pipeline Forecasting',
      'OpenStax Marketing · Ch. 16: Weekly Deal & Pipeline Reviews',
      'OpenStax Marketing · Ch. 16: Call Coaching & Rep Enablement',
      'OpenStax Marketing · Ch. 16: Quota, Ramp & Team Planning',
      'OpenStax Marketing · Capstone: Complete Sales Playbook'
    ],
    'management-consultant': [
      'OpenStax Management · Ch. 2 & 8: Defining Engagement Scope',
      'OpenStax Management · Ch. 2: MECE Problem Structuring',
      'OpenStax Management · Ch. 2: Hypothesis-Driven Analysis',
      'OpenStax Management · Ch. 8: Industry & Competitive Research',
      'OpenStax Management · Ch. 8: Market Sizing & Drivers',
      'OpenStax Management · Ch. 15: Financial & Profit Bridges',
      'OpenStax Management · Ch. 16: Stakeholder Interviews',
      'OpenStax Management · Ch. 8: Evaluating Strategic Options',
      'OpenStax Management · Ch. 9: Quantifying the Business Case',
      'OpenStax Management · Ch. 16: Pyramid Principle Storylining',
      'OpenStax Management · Ch. 9: Implementation Roadmaps',
      'OpenStax Management · Capstone: Executive Strategy Deck'
    ],
    'supply-chain-analyst': [
      'Google OR-Tools · Modeling Supply Network Graphs',
      'Google OR-Tools · Preparing Demand & Lead-Time Tables',
      'Google OR-Tools · Time-Series Demand Forecasting',
      'Google OR-Tools · ABC/XYZ Inventory Segmentation',
      'Google OR-Tools · Reorder Points & Safety Stock Math',
      'Google OR-Tools · Supplier Lead-Time & OTIF Scorecards',
      'Google OR-Tools · Bin Packing & Warehouse Layout',
      'Google OR-Tools · Vehicle Routing Problem (VRP)',
      'Google OR-Tools · Linear Optimization (Glop/MIP)',
      'Google OR-Tools · Disruption & Bottleneck Simulations',
      'Google OR-Tools · Cost vs. Service-Level Tradeoffs',
      'Google OR-Tools · Capstone: Supply Optimization Model'
    ],
    'growth-marketer': [
      'OpenStax Marketing · Ch. 3: Defining Activation Moments',
      'OpenStax Marketing · Ch. 6: Conversion Funnel Diagnostics',
      'OpenStax Marketing · Ch. 6: Event Tracking & Instrumentation',
      'OpenStax Marketing · Ch. 6: Retention & Cohort Analysis',
      'OpenStax Marketing · Ch. 15: Acquisition Channel Loops',
      'OpenStax Marketing · Ch. 6: A/B Test & Experiment Design',
      'OpenStax Marketing · Ch. 14: High-Converting Landing Pages',
      'OpenStax Marketing · Ch. 3: User Onboarding Optimization',
      'OpenStax Marketing · Ch. 15: Lifecycle & Trigger Messaging',
      'OpenStax Marketing · Ch. 6: Statistical Readouts & Analysis',
      'OpenStax Marketing · Ch. 2: ICE Prioritization & Velocity',
      'OpenStax Marketing · Capstone: Growth Experiment Playbook'
    ],
    'graphic-designer': [
      'GIMP Tutorials · Project Setup & Creative Briefs',
      'GIMP Tutorials · Visual Research & Reference Boards',
      'GIMP Tutorials · Composition & Thumbnail Studies',
      'GIMP Tutorials · Text Tool & Editorial Typography',
      'GIMP Tutorials · Guides, Alignment & Grid Systems',
      'GIMP Tutorials · Color Management & Palette Studies',
      'GIMP Tutorials · Photo Retouching & Layer Masks',
      'GIMP Tutorials · Building a Cohesive Identity System',
      'GIMP Tutorials · High-Res Poster Layout & Production',
      'GIMP Tutorials · Adapting Formats Across Channels',
      'GIMP Tutorials · Export Settings & Print Proofing',
      'GIMP Tutorials · Capstone: Complete Campaign Portfolio'
    ],
    'animator': [
      'Krita Animation Manual · Timeline Docker & Timing Basics',
      'Krita Animation Manual · Onion Skins & Motion Arcs',
      'Krita Animation Manual · Keyframes: Squash & Stretch',
      'Krita Animation Manual · Anticipation & Follow-Through',
      'Krita Animation Manual · Character Turnaround Sheets',
      'Krita Animation Manual · Looping a Full Walk Cycle',
      'Krita Animation Manual · Expressive Posing & Acting',
      'Krita Animation Manual · Storyboard & Timed Animatic',
      'Krita Animation Manual · Rough Pass Animation',
      'Krita Animation Manual · Line Cleanup & In-Betweening',
      'Krita Animation Manual · Colorize Mask & Lighting FX',
      'Krita Animation Manual · Rendering Video & Showreel'
    ],
    'photographer': [
      'darktable Manual · Exposure Module & Histogram Reading',
      'darktable Manual · Shutter Speed & Capturing Motion',
      'darktable Manual · Aperture, Focus & Depth of Field',
      'darktable Manual · Crop, Rotate & Framing Discipline',
      'darktable Manual · Natural Light & Tone Equalizer',
      'darktable Manual · Portrait Retouching & Skin Tones',
      'darktable Manual · Planning a Cohesive Photo Essay',
      'darktable Manual · Lighttable Culling & Fieldwork',
      'darktable Manual · Non-Destructive Darkroom Editing',
      'darktable Manual · Color Balance RGB & Filmic Workflow',
      'darktable Manual · Collections & Visual Sequencing',
      'darktable Manual · Exporting & Publishing Your Essay'
    ],
    'video-editor': [
      'Kdenlive Manual · Project Bin & Media Organization',
      'Kdenlive Manual · Timeline Editing & Visual Continuity',
      'Kdenlive Manual · Three-Point Editing & Interview Assembly',
      'Kdenlive Manual · Audio Keyframes & J/L-Cut Transitions',
      'Kdenlive Manual · Multi-Track B-Roll & Cutaways',
      'Kdenlive Manual · Pacing, Trim Modes & Rhythm',
      'Kdenlive Manual · Audio Filters & Dialogue Cleanup',
      'Kdenlive Manual · Color Scopes & Lift/Gamma/Gain',
      'Kdenlive Manual · Title Clips & Lower-Third Graphics',
      'Kdenlive Manual · Subtitles & Closed Captions',
      'Kdenlive Manual · Render Profiles & Delivery Specs',
      'Kdenlive Manual · Capstone: Polished Editing Reel'
    ],
    'illustrator': [
      'Krita Manual · Drawing Basics & Observational Studies',
      'Krita Manual · Brush Engines & 3D Form Construction',
      'Krita Manual · Assistants Tool — Perspective Grids',
      'Krita Manual · Grayscale Value & Lighting Studies',
      'Krita Manual · Advanced Color Selector & Harmonies',
      'Krita Manual · Conceptual Sketching & Visual Metaphors',
      'Krita Manual · Custom Brush Presets & Personal Style',
      'Krita Manual · Working from an Art Direction Brief',
      'Krita Manual · Thumbnail & Rough Composition Passes',
      'Krita Manual · Layers, Blending Modes & Final Render',
      'Krita Manual · Color Profiles & Print-Ready Exports',
      'Krita Manual · Capstone: Curated Illustration Series'
    ],
    'ux-researcher': [
      'GOV.UK User Research · Planning Research Questions',
      'GOV.UK User Research · Choosing the Right Research Method',
      'GOV.UK User Research · Recruiting Participants Ethically',
      'GOV.UK User Research · Informed Consent & Privacy',
      'GOV.UK User Research · Writing Discussion Guides',
      'GOV.UK User Research · Conducting Field & Remote Interviews',
      'GOV.UK User Research · Designing Realistic Usability Tasks',
      'GOV.UK User Research · Moderating Without Leading Users',
      'GOV.UK User Research · Analyzing & Synthesizing Findings',
      'GOV.UK User Research · Designing Unbiased Surveys',
      'GOV.UK User Research · Sharing & Prioritizing Insights',
      'GOV.UK User Research · Capstone: Research Repository'
    ],
    'sound-designer': [
      'Audacity Manual · Spectrograms & Critical Listening',
      'Audacity Manual · Recording Setup & Clean Gain Staging',
      'Audacity Manual · Non-Destructive Cut, Trim & Crossfade',
      'Audacity Manual · Capturing & Layering Custom Foley',
      'Audacity Manual · Synthesis, Generators & Sound Textures',
      'Audacity Manual · Change Pitch, Speed & Time Stretching',
      'Audacity Manual · Reverb, Delay & Spatial Depth',
      'Audacity Manual · Seamless Ambience & Room Tone Loops',
      'Audacity Manual · Spotting Sheets & Syncing to Picture',
      'Audacity Manual · Multi-Track Dialogue & FX Editing',
      'Audacity Manual · EQ, Compression & Loudness Mixing',
      'Audacity Manual · Exporting Masters & SFX Library'
    ],
    'creative-coder': [
      'p5.js Tutorials · Get Started — Canvas & Coordinate System',
      'p5.js Tutorials · Repeating Patterns with Loops',
      'p5.js Tutorials · Modularizing Sketches with Functions',
      'p5.js Tutorials · Randomness & Generative Composition',
      'p5.js Tutorials · Animation, Vectors & Motion',
      'p5.js Tutorials · Mouse, Keyboard & User Interaction',
      'p5.js Tutorials · Object-Oriented Particle Systems',
      'p5.js Tutorials · Perlin Noise & Organic Flow Fields',
      'p5.js Tutorials · Loading JSON/CSV for Data Art',
      'p5.js Tutorials · DOM Controls & Parameter Sliders',
      'p5.js Tutorials · Responsive Fullscreen Installations',
      'p5.js Tutorials · Capstone: Interactive Sketch Gallery'
    ],
    'game-designer': [
      'Godot Docs · Core Gameplay Loop & Player Verbs',
      'Godot Docs · Paper Prototyping Before Code',
      'Godot Docs · Formalizing Rules & Edge Cases',
      'Godot Docs · Your First 2D Game — Digital Prototype',
      'Godot Docs · Visual & Audio Feedback Signals',
      'Godot Docs · Level Pacing & Spatial Design',
      'Godot Docs · First-Minute Onboarding & Tutorials',
      'Godot Docs · Difficulty Curves & Risk-Reward',
      'Godot Docs · Input Remapping & Game Accessibility',
      'Godot Docs · Structured Playtesting & Telemetry',
      'Godot Docs · Numeric Balancing & Tuning Tables',
      'Godot Docs · Capstone: Playable Design Portfolio'
    ],
    'web-designer': [
      'MDN Learn Web Dev · Content Strategy & Information Hierarchy',
      'MDN Learn Web Dev · Site Structure & Navigation Sitemaps',
      'MDN Learn Web Dev · Wireframing & Visual Planning',
      'MDN Learn Web Dev · Semantic HTML Document Structure',
      'MDN Learn Web Dev · Web Typography & Vertical Rhythm',
      'MDN Learn Web Dev · Responsive Grid & Breakpoint Design',
      'MDN Learn Web Dev · Navigation Patterns & Focus States',
      'MDN Learn Web Dev · Responsive Images & Art Direction',
      'MDN Learn Web Dev · Accessible HTML Forms & Validation',
      'MDN Learn Web Dev · WCAG Contrast & Screen-Reader Audit',
      'MDN Learn Web Dev · Asset Optimization & Page Speed',
      'MDN Learn Web Dev · Capstone: Live Design Portfolio Site'
    ],
    'technical-writer': [
      'Google Tech Writing · TW1: Audience & Prerequisites',
      'Google Tech Writing · Auditing Real Installation Flows',
      'Google Tech Writing · TW1: Active Voice & Plain Language',
      'Google Tech Writing · TW1: Consistent Terminology & Glossaries',
      'Google Tech Writing · TW2: Writing a 5-Minute Quickstart',
      'Google Tech Writing · TW2: Runnable Code Examples',
      'Google Tech Writing · TW2: API & CLI Reference Docs',
      'Google Tech Writing · Structuring Troubleshooting Guides',
      'Google Tech Writing · TW2: Illustrating Concepts with Diagrams',
      'Google Tech Writing · Running a Docs Usability Review',
      'Google Tech Writing · Docs-as-Code Maintenance & Linting',
      'Google Tech Writing · Capstone: Open-Source Docs Portfolio'
    ],
    'art-director': [
      'GOV.UK Design System · Interpreting the Creative Brief',
      'GOV.UK Design System · Curating Visual Reference Libraries',
      'GOV.UK Design System · Concept Territories & Direction',
      'GOV.UK Design System · Typography & Color Moodboards',
      'GOV.UK Design System · Structuring a Creative Pitch Deck',
      'GOV.UK Design System · Styles: Building a System Style Guide',
      'GOV.UK Design System · Production & Shoot Planning',
      'GOV.UK Design System · Giving Actionable Creative Direction',
      'GOV.UK Design System · Edit Selection & Curatorial Cuts',
      'GOV.UK Design System · Cross-Channel Layout Consistency',
      'GOV.UK Design System · Critiques & Quality Reviews',
      'GOV.UK Design System · Capstone: Campaign Lookbook'
    ],
    'venture-capital-analyst': [
      'Startup School · Evaluating Markets & Sector Theses',
      'Startup School · Building a Repeatable Sourcing Funnel',
      'Startup School · Mapping the Competitive Landscape',
      'Startup School · Bottom-Up Market Sizing',
      'Startup School · Analyzing Startup Business Models',
      'Startup School · SaaS & Marketplace Unit Economics',
      'Startup School · Product Diligence & User Validation',
      'Startup School · Assessing Founder-Market Fit',
      'Startup School · Cap Tables, Dilution & Ownership Math',
      'Startup School · Exit Multiples & Return Scenarios',
      'Startup School · Writing an Investment Committee Memo',
      'Startup School · Capstone: Sector Thesis & Deal Pack'
    ],
    "ai-researcher": [
          "Dive into Deep Learning · Preface & Ch. 1: Introduction",
          "Dive into Deep Learning · Ch. 2: Preliminaries",
          "Dive into Deep Learning · Ch. 3: Linear Neural Networks & Baselines",
          "Dive into Deep Learning · Ch. 11: Attention Mechanisms & Transformers",
          "Dive into Deep Learning · Ch. 9–10: Recurrent Models & Sequence Evaluation",
          "EleutherAI lm-evaluation-harness · Task Design & Scoring",
          "Dive into Deep Learning · Ch. 4–5: Model Selection & Error Inspection",
          "Dive into Deep Learning · Ch. 5: Computation, Scaling & Efficiency",
          "Hugging Face TRL · Supervised Fine-Tuning",
          "Hugging Face TRL · Direct Preference Optimization",
          "Transformer Circuits & ARENA · Mechanistic Interpretability Basics",
          "Dive into Deep Learning · Capstone: Reproducible Research Report"
    ],
    "digital-forensics": [
          "Autopsy Docs · Case Setup & Evidence Handling",
          "Autopsy Docs · Data Sources & Image Integrity",
          "Autopsy Docs · File System Analysis & Deleted Files",
          "Autopsy Docs · Timeline Analysis",
          "Volatility 3 Docs · Process Listing & Memory Basics",
          "Wireshark User Guide · Capture Files & Conversations",
          "Autopsy Docs · Log Ingest & Artifact Correlation",
          "Autopsy Docs · Hash Lookup & Static File Triage",
          "NIST Digital Evidence Guidance · Incident Timelines",
          "Autopsy Docs · Reporting Sources & Case Notes",
          "Autopsy Docs · Report Generation",
          "Autopsy Docs · Capstone: Sanitized Case File"
    ],
    "gtm-engineer": [
          "OpenStax Marketing · Ch. 1–3: Markets, Buyers & the Customer Journey",
          "OpenStax Marketing · Ch. 6: Customer Data & Market Information",
          "OpenStax Marketing · Ch. 6: Data Collection & Enrichment",
          "OpenStax Marketing · Ch. 5: Segmentation & Lead Qualification",
          "OpenStax Marketing · Ch. 15: Inbound Channels & Lead Routing",
          "OpenStax Marketing · Ch. 15: Direct & Outbound Communication",
          "OpenStax Marketing · Ch. 14: Marketing Automation Workflows",
          "OpenStax Marketing · Ch. 6: Attribution & Channel Measurement",
          "OpenStax Marketing · Ch. 2: Pipeline Metrics & Performance",
          "OpenStax Marketing · Ch. 6: AI-Assisted Research & Data Quality",
          "OpenStax Marketing · Ch. 6: Data Hygiene & Governance",
          "OpenStax Marketing · Capstone: Revenue Operations Playbook"
    ],
    "corporate-lawyer": [
          "OpenStax Business Law · Ch. 1: Introduction to Law & Legal Research",
          "OpenStax Business Law · Contracts: Offer, Acceptance & Consideration",
          "OpenStax Business Law · Contract Terms, Interpretation & Breach",
          "OpenStax Business Law · Business Organizations & Entity Choice",
          "OpenStax Business Law · Corporate Governance & Fiduciary Duties",
          "OpenStax Business Law · Securities Regulation Basics",
          "OpenStax Business Law · Mergers, Acquisitions & Deal Structure",
          "OpenStax Business Law · Due Diligence & Transaction Documents",
          "OpenStax Business Law · Administrative Law & Regulatory Compliance",
          "Cornell LII · Reading Cases & Writing Legal Memoranda",
          "OpenStax Business Law · Negotiation & Contract Drafting",
          "OpenStax Business Law · Capstone: Corporate Matter File"
    ],
    "behavioral-psychologist": [
          "OpenStax Psychology 2e · Ch. 1: Introduction to Psychology",
          "OpenStax Psychology 2e · Ch. 2: Psychological Research",
          "OpenStax Psychology 2e · Ch. 2: Ethics in Research",
          "OpenStax Psychology 2e · Ch. 2: Experimental Design",
          "OpenStax Psychology 2e · Ch. 2: Approaches to Research & Measurement",
          "OpenStax Psychology 2e · Ch. 2: Analyzing Findings",
          "OpenStax Psychology 2e · Ch. 2: Statistical Significance",
          "OpenStax Psychology 2e · Ch. 7: Thinking & Intelligence",
          "OpenStax Psychology 2e · Ch. 7: Biases & Decision Making",
          "OpenStax Psychology 2e · Ch. 9: Lifespan & Psychological Testing",
          "Noba Project · Research Methods & Replication",
          "OpenStax Psychology 2e · Capstone: Behavioral Study Report"
    ]
  };

  function buildMonthDetails(book, monthIdx, title, task) {
    const slug = book.slug;
    const chapters = CHAPTER_MAP[slug];
    const pointer = (chapters && chapters[monthIdx])
      ? chapters[monthIdx]
      : (book.course + ' · Section ' + (monthIdx + 1) + ': ' + title);

    const t = task.toLowerCase();
    let doneWhen = '';
    let expectedOutput = '';

    if (monthIdx === 11) {
      doneWhen = 'Published in a clean public folder or repository with a clear README, reproducible steps, and all 11 prior artifacts linked or summarized.';
      expectedOutput = 'A standalone portfolio package for "' + book.name + '" demonstrating the full capstone goal: ' + book.goal;
    } else if (/script|python|code|function|api|endpoint|sql|query|docker|cluster|contract|godot|p5|swift|kotlin|compose|app|prototype|html|css|pipeline/.test(t)) {
      doneWhen = 'Code runs cleanly from scratch without manual edits, handles at least one edge case, and includes a short README explaining how to run and verify it.';
      expectedOutput = 'A working folder (e.g. month-' + String(monthIdx + 1).padStart(2, '0') + '-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '/) containing source files, sample input/output logs, and a 5-line verification note.';
    } else if (/chart|plot|diagram|wireframe|storyboard|poster|moodboard|turntable|render|reel|animation|photo|audio|mix|edit|sound|sketch|illustration/.test(t)) {
      doneWhen = 'Exported in a standard viewable format alongside the editable source file, with a brief 3-bullet self-critique noting what works and what to refine next.';
      expectedOutput = 'Exported media artifact + source file + a concise annotated breakdown showing decisions made for "' + title + '".';
    } else if (/table|spreadsheet|model|budget|forecast|valuation|dcf|ledger|reconcil|backtest|metric|cohort|funnel|scorecard|simulation/.test(t)) {
      doneWhen = 'All formulas or calculations are transparent (no hardcoded outputs), assumptions are listed in one block, and at least one sensitivity or sanity check passes.';
      expectedOutput = 'A clean workbook or notebook with clearly labeled Inputs, Calculations, and Summary tabs plus a 4-sentence takeaway.';
    } else if (/interview|volunteer|user|observe|playtest|usability|reader|field|survey/.test(t)) {
      doneWhen = 'Raw session notes are logged with real quotes or timestamps, patterns are grouped into 3–5 concrete findings, and at least 2 specific improvements are listed.';
      expectedOutput = 'A structured synthesis memo: participant summary, raw observation log, top friction points, and prioritized next actions.';
    } else {
      doneWhen = 'Written clearly in your own words with specific examples or numbers (no filler), reviewed once for clarity, and saved in your Month ' + String(monthIdx + 1).padStart(2, '0') + ' study folder.';
      expectedOutput = 'A concise 1–2 page artifact for "' + title + '" directly advancing your goal: ' + book.goal;
    }

    return { pointer, doneWhen, expectedOutput };
  }

  function buildTutorPrompt(book, monthIdx, title, task, details) {
    const mNum = monthIdx + 1;
    return [
      'Act as my practical 1-on-1 tutor for Zero University (Class of 2027).',
      '',
      'Career track: ' + book.name,
      '12-month goal: ' + book.goal,
      'Primary free resource: ' + book.course + ' (' + book.url + ')',
      'Study section: ' + details.pointer,
      'Month ' + mNum + ' of 12 — ' + title,
      'Concrete task: ' + task,
      'Done when: ' + details.doneWhen,
      'Expected output: ' + details.expectedOutput,
      '',
      'Please follow these 4 steps in order:',
      '1. Assess my current level first by asking me 3 short diagnostic questions before lecturing.',
      '2. Once I reply, explain the core concept behind this task using one concrete, worked example.',
      '3. Break this month\'s task into a focused 7-day action plan (30–60 minutes per day) with daily checkpoints.',
      '4. When I share my completed deliverable, review it strictly against the "Done when" criteria and give specific, actionable feedback on what to fix.'
    ].join('\n');
  }

  window.ZERO_GUIDES = {
    RESOURCE_NOTES,
    CHAPTER_MAP,
    buildMonthDetails,
    buildTutorPrompt
  };
})();
