export const terminalCommands = {
  help: `Available commands:
  whoami          — display system profile
  ls              — list all sections
  ls projects     — list all 13 projects
  ls internships  — list all internships
  ls certs        — list all 24 certifications
  cat about.txt   — read full about section
  cat resume.txt  — read resume summary
  skills          — display skill categories
  contact         — display contact information
  download resume — download resume PDF
  status          — current build status
  clear           — clear terminal
  exit / q        — close terminal`,

  whoami: `Gangavarapu Sai Sugeet
  B.E. EEE @ New Horizon College of Engineering, Bengaluru
  Edge AI Systems Engineer | Cybersecurity | IoT
  Building end-to-end intelligent systems from constrained edge
  devices to self-hosted infrastructure to cloud automation.
  GitHub: github.com/SaiSugeet
  Email:  saisugeet20044@gmail.com`,

  ls: `SECTIONS:
  /about          — system profile & bio
  /skills         — technical skill matrix
  /projects       — 13 featured projects
  /experience     — 5 internships
  /certifications — 24 certifications
  /hackathons     — 4 hackathon entries
  /contact        — reach out`,

  'ls projects': `PROJECTS [13]:
  [01] Self-Hosted Edge AI Infrastructure Ecosystem   [IN PROGRESS]
  [02] Azure Community Risk Intelligence Platform     [COMPLETE]
  [03] Paytm Merchant Voice Copilot (PMVC)           [COMPLETE]
  [04] AI-Powered UPI Mule Account Detection         [COMPLETE]
  [05] Python Cybersecurity Toolkit — NMAP Scanner   [COMPLETE]
  [06] KeyLogger Pro                                  [COMPLETE]
  [07] EV Vehicle Charge Demand Forecaster           [COMPLETE]
  [08] Smart Parking Management System               [COMPLETE]
  [09] OptiSMB — AI Financial Co-Pilot               [COMPLETE]
  [10] MediVault Blockchain                          [COMPLETE]
  [11] AI Travel Planner                             [COMPLETE]
  [12] Smart LoadAlert — Truck GPS Monitor           [COMPLETE]
  [13] Matrix Tetris                                  [COMPLETE]`,

  'ls internships': `INTERNSHIPS [5]:
  [01] VOIS Cybersecurity Intern          Mar 2026 – Apr 2026
  [02] Microsoft Elevate Azure Intern     Jan 2026 – Feb 2026
  [03] IBM SkillsBuild AI/Cloud Intern    Sep 2025 – Oct 2025
  [04] VOIS Data Analytics LLMs Intern   Sep 2025 – Oct 2025
  [05] Shell India Green Skills Intern   Jul 2025 – Aug 2025`,

  'ls certs': `CERTIFICATIONS [24]:
  [01] AZ-104 Azure Administrator — Microsoft Learn (Feb 2026)
  [02] Cybersecurity — VOIS/AICTE/Edunet (Apr 2026)
  [03] IoT — NPTEL Elite Certificate (75%)
  [04] AI & Cloud Technology — IBM SkillsBuild (Oct 2025)
  [05] AI & Data Analytics Green Skills — Shell India (Aug 2025)
  [06] Conversational Data Analysis with LLMs (Oct 2025)
  [07] Create agents in Microsoft Copilot Studio (Feb 2026)
  [08] Develop message-based solutions — Microsoft (Feb 2026)
  [09] GitHub Copilot Fundamentals Part 1 — Microsoft (Feb 2026)
  [10] GitHub Copilot Fundamentals Part 2 — Microsoft (Feb 2026)
  [11] Implement secure Azure solutions (Feb 2026)
  [12] Implement API Management — Microsoft (Feb 2026)
  [13] Implement Azure Functions — Microsoft (Feb 2026)
  [14] Create vision models with Azure AI Custom Vision (Feb 2026)
  [15] AZ-104: Monitor and back up Azure resources (Feb 2026)
  [16] AZ-104: Configure and manage virtual networks (Feb 2026)
  [17] AZ-104: Implement and manage storage in Azure (Feb 2026)
  [18] AZ-104: Manage identities and governance (Feb 2026)
  [19] Model data with Power BI (Feb 2026)
  [20] Get started with Microsoft data analytics (Feb 2026)
  [21] Prepare data for analysis with Power BI (Feb 2026)
  [22] Web Development Fundamentals — IBM SkillsBuild (Sep 2025)
  [23] Artificial Intelligence Fundamentals — IBM SkillsBuild (Oct 2025)
  [24] Programming In Java — NPTEL (Jan-Apr 2025)`,

  'cat about.txt': `ABOUT.TXT
  =========
  Electrical & Electronics Engineering student specializing in
  Edge AI Systems Engineering. Building end-to-end intelligent
  systems that span resource-constrained edge devices, self-hosted
  backend infrastructure, and cloud-native automation layers.

  Hands-on across deploying machine learning models on Raspberry Pi,
  architecting distributed IoT pipelines, and integrating Microsoft
  Azure services for real-time data flow and decision automation.

  Philosophy: Human engineers own the system. AI only assists.`,

  'cat resume.txt': `RESUME SUMMARY
  ==============
  5 internships across Microsoft, VOIS, IBM, Shell India
  13 projects spanning Edge AI, Cybersecurity, Cloud, ML, Blockchain
  24 certifications including AZ-104 (Microsoft Azure)
  Recognized at Build for India Hackathon 2025
  Stack: Python | Azure | React | Raspberry Pi | Docker | Solidity

  > Type 'download resume' to download the full PDF`,

  skills: `TECHNICAL SKILL MATRIX
  ======================
  EDGE AI & EMBEDDED     Raspberry Pi | TinyML | MQTT | Docker
  MACHINE LEARNING       Python | scikit-learn | RandomForest | NetworkX
  CLOUD & AZURE          Azure Functions | AZ-104 | GitHub Actions | CI/CD
  CYBERSECURITY          Network Scanning | Vuln Assessment | Parrot OS
  PROGRAMMING            Python | TypeScript | C/C++ | Node.js | FastAPI`,

  contact: `CONTACT INFORMATION
  ===================
  Email:     saisugeet20044@gmail.com
  Phone:     +91 9108753694
  GitHub:    github.com/SaiSugeet
  LinkedIn:  linkedin.com/in/saisugeet/
  Location:  Bengaluru, Karnataka, India
  Status:    Available for internships | Open to full-time [2027]`,

  status: `SYSTEM STATUS
  =============
  > STATUS: ACTIVE
  > Currently building: Self-Hosted Edge AI Infrastructure Ecosystem
  > Phase: 3/8 — Docker Compose + PostgreSQL + Grafana
  > Last active: April 2026
  > Projects completed: 12 | In progress: 1
  > Certifications earned: 24`,

  'download resume': `__DOWNLOAD_RESUME__`,

  clear: `__CLEAR__`,

  exit: `__EXIT__`,

  q: `__EXIT__`,
}

export const commandList = Object.keys(terminalCommands)
