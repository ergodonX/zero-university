window.tech = [
  [
    "AI Engineer",
    "Build a question-answering assistant that cites its sources and admits uncertainty.",
    "Hugging Face LLM Course",
    "https://huggingface.co/learn/llm-course/chapter1/1",
    "huggingface/transformers",
    [
      "Python essentials|Write a Python script that reads local text files and reports missing or empty documents.",
      "Tokenization|Compare token counts for ten short passages and chart which formats consume the most space.",
      "Model inference|Run a small language model on five questions and save the exact prompts and responses.",
      "Document preparation|Split a public handbook into overlapping passages and preserve page numbers for later citations.",
      "Embeddings|Encode twenty passages and plot the closest neighbors for five deliberately ambiguous search terms.",
      "Search quality|Compare keyword search and vector search against a hand-labeled set of thirty reader questions.",
      "Grounded answers|Connect retrieval to generation and require a matching source excerpt for every factual answer.",
      "Unknown questions|Create an evaluation set of unanswerable questions and measure how often the assistant declines.",
      "Conversation memory|Add follow-up questions and verify that starting a new session clears the previous conversation.",
      "Interface design|Build a small browser interface with expandable excerpts and a clear empty search state.",
      "Performance|Measure response time across three context sizes and justify a default in a benchmark report.",
      "Portfolio release|Publish the assistant, a recorded walkthrough, evaluation results and setup instructions for local use."
    ]
  ],
  [
    "Software Engineer",
    "Develop a searchable library catalog from a command-line prototype to a tested web app.",
    "Harvard CS50x",
    "https://cs50.harvard.edu/x/",
    "cs50/libcs50",
    [
      "Computational thinking|Sketch a flowchart for lending a book and trace three cases where borrowing should fail.",
      "C fundamentals|Write a terminal program that records a title, author and availability status for each book.",
      "Arrays and strings|Implement case-insensitive title search and demonstrate correct output with duplicate titles and empty input.",
      "Algorithms|Compare linear and binary search on sorted catalogs and plot comparisons against catalog size.",
      "Memory management|Replace fixed arrays with dynamically allocated records and submit a clean memory checker report.",
      "Data structures|Implement a hash table for book identifiers and test insertions, lookups and collision handling.",
      "Python scripting|Create a Python importer that normalizes catalog entries and lists rejected rows with reasons.",
      "Relational databases|Design SQLite tables for titles, copies and loans with constraints that prevent duplicate identifiers.",
      "Web fundamentals|Build a responsive catalog page with search filters and an accessible borrowing form.",
      "Service layer|Connect the catalog to a server and handle simultaneous requests for the last available copy.",
      "Quality assurance|Add repeatable tests for overdue loans, returns and invalid inputs to a continuous integration workflow.",
      "Portfolio release|Ship a working catalog with sample data, architecture notes and a short demonstration of the lending flow."
    ]
  ],
  [
    "Cybersecurity Analyst",
    "Create a defensive monitoring and incident response plan for a fictional organization.",
    "NIST Cybersecurity Framework",
    "https://www.nist.gov/cyberframework",
    "cisagov/ScubaGear",
    [
      "Asset inventory|Build a spreadsheet of fictional devices, software and business services with assigned owners and criticality.",
      "Risk assessment|Map five plausible service disruptions to business impacts and document existing safeguards for each scenario.",
      "Governance|Write a one-page access review policy covering approvals, review dates and responsibility for exceptions.",
      "Identity controls|Design a permissions matrix for three departments and flag mismatches using synthetic employee records.",
      "Configuration review|Read a published CISA baseline and translate five recommendations into plain-language configuration review questions.",
      "Logging basics|Normalize synthetic system events into a timeline with timestamps, event types and service names.",
      "Monitoring|Build a dashboard of fictional sign-in failures and annotate expected variations during scheduled maintenance.",
      "Alert triage|Classify ten sample alerts by urgency and write a decision log explaining each escalation.",
      "Response planning|Draft a tabletop exercise for a service outage with communication roles and decision checkpoints.",
      "Backup recovery|Restore a backup of expendable local files and document the elapsed time and missing items.",
      "Lessons learned|Write a post-incident summary distinguishing confirmed facts, unresolved questions and proposed corrective actions.",
      "Portfolio dossier|Publish a sanitized case study with the risk register, monitoring dashboard and incident response playbook."
    ]
  ],
  [
    "Data Scientist",
    "Investigate bike demand and communicate which patterns survive a fresh data sample.",
    "Python Data Science Handbook",
    "https://jakevdp.github.io/PythonDataScienceHandbook/",
    "jakevdp/PythonDataScienceHandbook",
    [
      "Research design|Choose a public bicycle rental dataset and define one measurable question about weekday demand.",
      "Notebook setup|Create a reproducible Python notebook that loads the original file and summarizes its columns.",
      "Data cleaning|Identify duplicate trips, missing timestamps and impossible durations and report how many records remain.",
      "Array operations|Compute hourly demand with NumPy and compare the results against a manually checked sample.",
      "Data frames|Group records by station and weekday and produce a ranked table of busiest commuting periods.",
      "Visualization|Draw an hourly demand heatmap with readable labels and annotations for unexpected peaks.",
      "Uncertainty|Estimate uncertainty around mean weekday demand using repeated samples and visualize the resulting interval.",
      "Feature design|Join a public weather table to daily rentals and report unmatched observations before analysis.",
      "Baseline modeling|Compare a simple regression against the previous week's demand on a chronological holdout period.",
      "Error analysis|Break prediction errors down by season and investigate two days with unusually large residuals.",
      "Decision brief|Write a one-page station staffing proposal with an evidence chart and explicit limitations.",
      "Portfolio study|Publish the notebook, data dictionary and executive summary with instructions to reproduce every chart."
    ]
  ],
  [
    "Robotics Engineer",
    "Simulate a robot arm that follows a planned path and moves virtual objects.",
    "Modern Robotics",
    "https://modernrobotics.northwestern.edu/",
    "NxRLab/ModernRobotics",
    [
      "Coordinate frames|Draw a two-link planar arm and label all joint axes, reference frames and link lengths.",
      "Linear algebra|Write a notebook that rotates and translates a point between two simulated coordinate frames.",
      "Rigid motion|Animate a sequence of rigid transformations and verify the final position against hand calculations.",
      "Forward kinematics|Compute the end position for twenty joint configurations and plot the reachable workspace.",
      "Inverse kinematics|Solve for joint angles at five target points and clearly mark unreachable targets.",
      "Velocity mapping|Compute the arm Jacobian numerically and compare predicted velocities with small simulated joint movements.",
      "Singularities|Visualize configurations near full extension and explain why some motion directions become difficult.",
      "Trajectory planning|Generate a smooth path through three waypoints and chart position, velocity and acceleration.",
      "Feedback control|Tune a simulated position controller and measure overshoot and settling time after a target change.",
      "Obstacle checks|Add virtual obstacles and highlight any planned trajectories that intersect their bounding boxes.",
      "Task integration|Simulate a complete pick-and-place sequence and record the success rate over twenty target positions.",
      "Portfolio demonstration|Publish an annotated simulation video, controller parameters and a reproducible notebook explaining one failed trajectory."
    ]
  ],
  [
    "Machine Learning Engineer",
    "Train and package a ticket classifier with reproducible evaluations and drift checks.",
    "Google Machine Learning Crash Course",
    "https://developers.google.com/machine-learning/crash-course",
    "scikit-learn/scikit-learn",
    [
      "Problem framing|Create a labeling guide for four support ticket categories and annotate fifty fictional examples.",
      "Data splitting|Prepare separate training, validation and evaluation sets while keeping near-duplicate tickets in the same split.",
      "Baseline metrics|Measure a majority-class baseline and explain why overall accuracy hides mistakes in smaller categories.",
      "Text features|Turn ticket descriptions into sparse word vectors and inspect the most frequent terms by category.",
      "First classifier|Train logistic regression and compare precision and recall with the baseline for each category.",
      "Validation|Run cross-validation over three regularization settings and summarize the variation in validation scores.",
      "Pipeline design|Package preprocessing and model fitting into one pipeline and verify consistent predictions after reloading.",
      "Threshold selection|Route low-confidence predictions to manual review and chart the tradeoff between coverage and mistakes.",
      "Model testing|Add automated checks for empty descriptions, unfamiliar vocabulary and unusually long support tickets.",
      "Serving predictions|Expose the classifier through a local prediction endpoint and benchmark batch processing times.",
      "Monitoring|Introduce a new ticket topic and build a report tracking vocabulary changes and confidence shifts.",
      "Portfolio deployment|Publish the prediction service, a model card and an evaluation dashboard using previously unseen tickets."
    ]
  ],
  [
    "Frontend Developer",
    "Create a fast, accessible exhibition guide with search, filters and a personal collection.",
    "MDN Learn Web Development",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development",
    "mdn/learning-area",
    [
      "Semantic HTML|Build a museum exhibition page with a logical heading hierarchy and informative image descriptions.",
      "CSS foundations|Define typography, spacing and color variables and apply them to three reusable exhibition cards.",
      "Responsive layouts|Implement a fluid artwork grid and verify its layout at phone, tablet and desktop widths.",
      "JavaScript basics|Render ten artworks from structured data and show a useful message when the collection is empty.",
      "User interactions|Add keyboard-friendly filters for artist and year and display the number of matching artworks.",
      "Data fetching|Load a public collection feed with distinct loading, failure and retry states for visitors.",
      "Browser storage|Let visitors save favorite works and confirm their selections persist after closing the browser.",
      "Navigation|Add shareable artwork links and restore the previous filters when visitors return to search results.",
      "Accessibility|Audit the guide with keyboard navigation and a screen reader and record three improvements.",
      "Performance|Optimize artwork thumbnails and compare initial download size and rendering speed before and after changes.",
      "Interaction tests|Automate the journey from searching an artist to saving and removing a favorite artwork.",
      "Portfolio launch|Publish the guide with artwork credits, mobile screenshots and a concise accessibility and performance report."
    ]
  ],
  [
    "Backend Developer",
    "Design a reliable reservation API that handles booking conflicts and cancellations.",
    "FastAPI Tutorial",
    "https://fastapi.tiangolo.com/tutorial/",
    "fastapi/fastapi",
    [
      "Python foundations|Model rooms and reservations in Python and reject dates where checkout precedes arrival.",
      "HTTP basics|Write a request and response specification for listing rooms and creating or canceling reservations.",
      "First endpoints|Implement a FastAPI service that returns available rooms from a small in-memory dataset.",
      "Validation|Add typed request models and return helpful errors for invalid dates and missing guest counts.",
      "Persistent storage|Store rooms and reservations in a relational database and provide a repeatable migration script.",
      "Availability queries|Write overlap queries and verify that adjacent bookings can share a checkout date.",
      "Concurrency|Use database transactions to prevent double bookings and demonstrate the behavior with concurrent requests.",
      "Access control|Add framework-supported authentication and verify users can only cancel their own test reservations.",
      "Pagination|Paginate booking history and verify that adjacent pages contain no duplicated reservation identifiers.",
      "Background jobs|Queue mock confirmation messages and ensure retries do not produce duplicate notifications for guests.",
      "Observability|Add structured logs and measure request latency during a repeatable local reservation workload.",
      "Portfolio API|Release the documented service with sample requests, integration tests and a reproducible local setup."
    ]
  ],
  [
    "DevOps Engineer",
    "Automate builds and releases for a small application with a tested rollback process.",
    "Docker Learn",
    "https://docs.docker.com/get-started/",
    "docker/getting-started-app",
    [
      "Linux basics|Write a shell script that checks available disk space and reports each running application process.",
      "Version control|Set up a sample repository with feature branches, review guidelines and a tagged first release.",
      "Containers|Package a sample web application as a container and verify its behavior on a fresh machine.",
      "Image optimization|Compare two container build strategies and record changes in image size and build duration.",
      "Service composition|Connect a web service and local database using Compose and verify data survives a restart.",
      "Continuous integration|Configure a workflow that runs formatting checks and unit tests on every proposed change.",
      "Artifact management|Tag successful builds with commit identifiers and document how to retrieve a previous version.",
      "Configuration|Separate environment settings from application code and provide a template containing only placeholder values.",
      "Release automation|Create a staging release script that waits for service health checks before reporting success.",
      "Metrics|Collect request counts, error rates and latency and display them on a local dashboard.",
      "Recovery drill|Introduce a broken local release and time the rollback to the last healthy container.",
      "Portfolio pipeline|Publish the release workflow, architecture diagram and a recorded demonstration of the rollback procedure."
    ]
  ],
  [
    "Data Engineer",
    "Build a repeatable pipeline that turns public transit records into validated daily reports.",
    "DuckDB Documentation",
    "https://duckdb.org/docs/stable/",
    "DataTalksClub/data-engineering-zoomcamp",
    [
      "Source contracts|Choose a public transit feed and document its schema, update schedule and permitted uses.",
      "SQL basics|Query a month of trip records and summarize daily journeys by route and operator.",
      "Batch ingestion|Build a script that saves source files by date and records each import in a manifest.",
      "Columnar storage|Convert raw records to Parquet and compare file size and query time against CSV.",
      "Data modeling|Design a trip fact table and separate dimensions for stations, routes and calendar dates.",
      "Quality checks|Add automated checks for duplicate trips, invalid station identifiers and unexpected changes in row counts.",
      "Incremental loading|Update only newly arrived records and verify that repeating an import leaves row counts unchanged.",
      "Workflow orchestration|Schedule extraction, validation and report generation with explicit dependencies and a local execution log.",
      "Late data|Handle a corrected historical file and demonstrate that only the affected daily summaries change.",
      "Query tuning|Inspect a query plan and benchmark date partitioning against an unpartitioned copy of the dataset.",
      "Operational reporting|Create a freshness dashboard and write a recovery procedure for a missing source file.",
      "Portfolio pipeline|Publish a reproducible pipeline with sample inputs, lineage diagrams and a finished transit report."
    ]
  ],
  [
    "iOS Developer",
    "Build an offline travel journal in SwiftUI and present it in the iOS simulator.",
    "Apple Develop in Swift",
    "https://developer.apple.com/tutorials/develop-in-swift",
    "apple/sample-food-truck",
    [
      "Swift essentials|Create a Swift playground that sorts sample journal entries by date and destination.",
      "SwiftUI layout|Build an entry card with a photograph, location and caption using flexible layout stacks.",
      "State management|Create a form for editing a trip title and show the updated preview immediately.",
      "Navigation|Add a trip list and detail screen and verify the selected journal entry opens correctly.",
      "Local persistence|Save entries locally and confirm that edits and deletions survive a complete app restart.",
      "Photo selection|Import a sample photo with the system picker and handle cancellation without losing the draft.",
      "Map views|Plot sample destinations on a map and connect each marker to its journal entry.",
      "Asynchronous loading|Load image thumbnails asynchronously and cancel unnecessary work when a card leaves the screen.",
      "Accessibility|Check large text layouts and provide meaningful VoiceOver labels for entry cards and map controls.",
      "Sharing|Generate a shareable postcard from a journal entry while excluding private notes by default.",
      "App testing|Write tests for date sorting and duplicate entries and record a simulator walkthrough.",
      "Portfolio app|Package the Xcode project with sample journeys, setup instructions and a short feature video."
    ]
  ],
  [
    "Android Developer",
    "Create a reading tracker with local storage and an adaptive Jetpack Compose interface.",
    "Android Basics with Compose",
    "https://developer.android.com/courses/android-basics-compose/course",
    "android/compose-samples",
    [
      "Kotlin fundamentals|Write Kotlin functions that calculate reading progress and handle missing or invalid page counts.",
      "Compose basics|Create a reusable book card with cover art, title and a readable progress indicator.",
      "Input handling|Build a reading log form that validates page numbers and preserves unfinished text.",
      "Lists and state|Render a scrollable library and let readers switch between active and completed books.",
      "Screen navigation|Connect library, detail and edit screens while preserving the previous list scroll position.",
      "View models|Move reading state into a ViewModel and verify that rotating the device preserves progress.",
      "Room database|Store books and reading sessions in Room and query total pages read per week.",
      "Coroutines|Load saved sessions asynchronously and show separate empty and error states in the library.",
      "Adaptive design|Build a two-pane tablet layout and compare it with the original phone navigation.",
      "Accessibility|Improve touch targets and verify the complete logging flow using Android accessibility tools.",
      "UI testing|Automate adding a book, recording a session and marking the last page complete.",
      "Portfolio release|Publish the source, emulator instructions and a walkthrough demonstrating offline reading history across restarts."
    ]
  ],
  [
    "Cloud Engineer",
    "Operate a containerized service on a local Kubernetes cluster without a cloud bill.",
    "Kubernetes Basics",
    "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
    "kubernetes/examples",
    [
      "Infrastructure concepts|Draw the request path from a browser through a load balancer to application instances.",
      "Container basics|Build a containerized status service that reports its version and responds to health requests.",
      "Local cluster|Start a local Kubernetes cluster and record its nodes, namespaces and available computing resources.",
      "Deployments|Deploy two replicas of the service and compare their logs and individual network addresses.",
      "Service discovery|Create a stable service address and verify requests continue after replacing a single replica.",
      "Configuration management|Move deployment settings into a ConfigMap and document how to update the running configuration.",
      "Resource planning|Set CPU and memory requests and compare them with observed usage under a controlled workload.",
      "Health checks|Configure readiness and liveness probes and demonstrate how the cluster handles a delayed startup.",
      "Scaling|Change the replica count during a local load run and chart the effect on latency.",
      "Rolling updates|Release a new service version and verify continuous availability throughout a rolling update.",
      "Resilience|Delete one expendable application pod and measure how long the cluster takes to replace it.",
      "Portfolio environment|Publish deployment manifests, a service diagram, resource measurements and a complete local teardown guide."
    ]
  ],
  [
    "Blockchain Developer",
    "Build a read-only Ethereum explorer using public records and sample data.",
    "Ethereum Developer Documentation",
    "https://ethereum.org/en/developers/docs/",
    "wevm/viem",
    [
      "Ledger concepts|Draw the relationship between blocks, transactions and receipts using a documented public example.",
      "TypeScript foundations|Define types for sample blocks and display their heights, timestamps and transaction counts.",
      "Network clients|Configure a read-only client and retrieve the latest block number from a public endpoint.",
      "Block inspection|Fetch a block by height and render its timestamp and transaction list in a table.",
      "Transaction receipts|Display the status and gas used for sample transactions and handle missing receipts gracefully.",
      "Units and precision|Format large numeric values using integer arithmetic and test conversions with boundary examples.",
      "Contract interfaces|Read a public contract's documented metadata through its published interface and label each returned field.",
      "Event logs|Retrieve public events for a bounded block range and group them by event type.",
      "Pagination|Add previous and next block controls and preserve the selected block in shareable links.",
      "Reliability|Cache responses locally and show a dated fallback snapshot when a public endpoint fails.",
      "Verification|Compare ten displayed records against an independent explorer and document discrepancies or indexing delays.",
      "Portfolio explorer|Publish a read-only explorer with offline fixtures, source attribution and a recorded tour of transaction details."
    ]
  ],
  [
    "Game Developer",
    "Design and release a small original arcade game with Godot and custom levels.",
    "Godot Your First 2D Game",
    "https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html",
    "godotengine/godot-demo-projects",
    [
      "Game concept|Write a one-page design for a courier collecting parcels before a rising tide arrives.",
      "Scene structure|Build a Godot level with a player, shoreline and pickup areas using placeholder shapes.",
      "Player movement|Implement directional controls and tune acceleration until the courier can stop precisely beside a parcel.",
      "Collision systems|Create boundaries and collectible parcels and verify each pickup increases the score exactly once.",
      "Game loop|Add a tide timer, delivery targets and clear conditions for winning or restarting a round.",
      "Level design|Create three original maps that introduce obstacles and gradually shorten the available delivery routes.",
      "Visual identity|Replace placeholder shapes with original sprites and define distinct colors for safe and flooded tiles.",
      "Animation|Animate footsteps, parcel collection and rising water so players can anticipate the next flooded area.",
      "Interface|Add a pause menu, adjustable controls and a readable score display for smaller screens.",
      "Playtesting|Observe three players attempting the opening level and record where they misunderstand the objective.",
      "Polishing|Fix the two most common playtest problems and measure frame rate on the busiest map.",
      "Portfolio launch|Export a playable build with original artwork, screenshots and a short retrospective on difficulty tuning."
    ]
  ]
];
