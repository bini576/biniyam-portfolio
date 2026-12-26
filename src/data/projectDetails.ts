import type { CuratedProject, ProjectEnrichment } from '../types/portfolio';

export const PROJECT_ENRICHMENTS: Record<string, ProjectEnrichment> = {
  'ye-bet-lij': {
    architectureType: 'ye-bet-lij',
    scopeMetrics: [
      { label: 'Platform', value: 'Android · Kotlin' },
      { label: 'Languages', value: '4 (EN/AM/OM/TI)' },
      { label: 'Storage', value: 'Room · DataStore' },
      { label: 'Auth Security', value: 'Biometric · PBKDF2' },
    ],
    methodology: [
      'Designed an adaptive Material 3 interface in Jetpack Compose with a child Bento dashboard and 5-tab parent control center supporting phones and tablets.',
      'Implemented live 4-language runtime switching across English, Amharic (አማርኛ), Afaan Oromo, and Tigrigna with bundled Noto Sans Ethiopic typography and System/Light/Dark themes.',
      'Integrated real Android PackageManager and AppOpsManager checks for installed app scanning, VPN bypass detection, per-app screen-time limits (0–180 min), schedules, and adult-domain filtering.',
      'Hardened parent controls locally with BiometricPrompt and salted PBKDF2-hashed PIN verification (constant-time check, no hardcoded default PIN) while disabling Android Auto Backup and device extraction.',
    ],
    prerequisites: ['Android Studio (latest)', 'JDK 17+', 'Android SDK / Emulator or physical device'],
    cliCommands: [
      {
        label: 'Clone repository',
        command: 'git clone https://github.com/bini576/ye-bet-lij.git && cd ye-bet-lij',
      },
      {
        label: 'Build debug APK via Gradle',
        command: './gradlew assembleDebug',
        note: 'Outputs debug APK under app/build/outputs/apk/debug/.',
      },
      {
        label: 'Run unit tests',
        command: './gradlew test',
      },
    ],
    hygieneNotes: [
      'Add emulator screenshots under docs/screenshots/ to replace the Coming soon placeholders in README.md.',
      'Attach a signed release APK on GitHub Releases when ready for families to install directly.',
    ],
    readmeTemplate: `# Ye bet lij / የ ቤት ልጅ\n\nOffline-first Android parental control app built with Kotlin & Jetpack Compose.\n\n**Repository:** https://github.com/bini576/ye-bet-lij\n`,
    embeddable: false,
    embedNote:
      'Ye bet lij is a native offline-first Android application built with Kotlin and Jetpack Compose. Visit the GitHub repository to explore the source code, architecture, and Gradle build instructions.',
  },

  antcrowd101: {
    architectureType: 'antcrowd',
    scopeMetrics: [
      { label: 'Backend APIs', value: '12 Render Services' },
      { label: 'Web Frontends', value: '15 Vercel Apps' },
      { label: 'Persistence', value: 'Neon · B2 · Brevo' },
      { label: 'Mobile Client', value: 'Expo React Native' },
    ],
    methodology: [
      'Defined distinct role boundaries for organizations, triagers, and security researchers covering VDP, PTaaS, bug bounty, AI red teaming, code review, training, and GRC.',
      'Architected 12 polyglot microservices (Node.js Auth, Go, Python FastAPI) with shared session introspection and isolated Neon Postgres databases.',
      'Configured same-origin Vercel Edge rewrites so HttpOnly/SameSite session cookies and sub-frontends work seamlessly over HTTPS.',
      'Connected Backblaze B2 S3 for private evidence storage, Brevo SMTP for 2FA/verification, and the AntCrowdResearcher Expo mobile app.',
    ],
    prerequisites: ['Git', 'Docker & Docker Compose', 'Make (optional)', 'Modern browser for live demo'],
    cliCommands: [
      {
        label: 'Clone repository',
        command: 'git clone https://github.com/bini576/antcrowd101.git && cd antcrowd101',
      },
      {
        label: 'Inspect project structure',
        command: 'ls -la services frontend infra shared docs',
        note: 'Verifies modular directories before starting services.',
      },
      {
        label: 'Start local stack with Docker Compose',
        command: 'docker compose up --build',
        note: 'Review docker-compose.yml and .env requirements inside docs/ first.',
      },
    ],
    hygieneNotes: [
      'Remove the scratch file `Terminal output.txt` from the repository root (or move relevant excerpts into `docs/`).',
      'Add a concise architecture diagram and screenshot gallery to the top of `README.md`.',
      'Document exact environment variables required by `services/` inside a `.env.example` file.',
      'Add GitHub topics (`cybersecurity`, `pentesting`, `bug-bounty`, `docker`) for discoverability.',
    ],
    readmeTemplate: `# AntCrowd — Crowdsourced Penetration Testing Platform

Modular security collaboration platform connecting organizations with vetted researchers across vulnerability disclosure (VDP), PTaaS, bug bounty, and AI red teaming workflows. Built as a B.Sc. Cyber Security graduation capstone at Bahir Dar University.

**Live App:** https://antcrowd.vercel.app
**Mobile Companion:** https://github.com/bini576/AntCrowdResearcher

## Architecture

- \`frontend/\` — Web interface for program owners, triagers, and researchers
- \`services/\` — Core backend domain services
- \`shared/\` — Shared types, schemas, and utilities
- \`infra/\` & \`docker/\` — Container definitions and infrastructure templates
- \`docs/\` — Technical specifications and design notes
- \`demo/\` — Interactive walkthrough demonstration

## Key Capabilities

- Structured vulnerability disclosure and triage lifecycle
- Modular support for 8 core security testing services
- Reproducible container setup with \`docker-compose.yml\` and \`Makefile\`

## Running Locally

\`\`\`bash
git clone https://github.com/bini576/antcrowd101.git
cd antcrowd101
docker compose up --build
\`\`\`

## Author

Biniyam Ademasu Afework — [GitHub](https://github.com/bini576) · [LinkedIn](https://linkedin.com/in/biniyam-ademasu)
`,
    embeddable: true,
  },

  'AI-based-intrusion-detection-System': {
    architectureType: 'ai-ids',
    scopeMetrics: [
      { label: 'Web Interface', value: 'Streamlit app.py' },
      { label: 'Workflow', value: '2 Notebooks' },
      { label: 'Data Split', value: 'Train & Test CSV' },
      { label: 'Runtime', value: 'Python' },
    ],
    methodology: [
      'Prepared labeled normal and malicious network traffic records split cleanly across training and testing datasets.',
      'Explored feature selection and model classification inside Jupyter notebooks (`IDS_train (2).ipynb` and `tester (2).ipynb`).',
      'Wrapped prediction logic inside `app.py` with Streamlit configuration (`.streamlit/`) for interactive browser-based testing.',
      'Deployed the application live on Streamlit Community Cloud so evaluators can test inference directly without local setup.',
    ],
    prerequisites: ['Python 3.10+', 'pip', 'Virtual environment recommended'],
    cliCommands: [
      {
        label: 'Clone repository',
        command:
          'git clone https://github.com/bini576/AI-based-intrusion-detection-System.git && cd AI-based-intrusion-detection-System',
      },
      {
        label: 'Create environment & install dependencies',
        command: 'python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt',
        note: 'On Windows PowerShell use: .venv\\Scripts\\Activate.ps1',
      },
      {
        label: 'Launch Streamlit web app',
        command: 'streamlit run app.py',
      },
    ],
    hygieneNotes: [
      'Rename duplicate browser-download filenames: `Train_data (2).csv` → `data/train_data.csv`, `Test_data (2).csv` → `data/test_data.csv`, `IDS_train (2).ipynb` → `notebooks/ids_train.ipynb`, and `tester (2).ipynb` → `notebooks/model_evaluation.ipynb`.',
      'Add a confusion matrix, precision/recall/F1 table, and dataset citation directly in `README.md`.',
      'Update paths inside `app.py` and the notebooks after renaming files.',
    ],
    readmeTemplate: `# AI-Based Intrusion Detection System

Machine learning pipeline and interactive Streamlit dashboard that classifies network traffic records as benign or malicious.

**Live App:** https://bini576-ai-ids.streamlit.app

## Overview

Traditional signature-based IDS tools struggle against evolving traffic anomalies. This project trains a supervised ML classifier on labeled normal and attack traffic records and exposes live prediction through a lightweight Streamlit web app.

## Project Structure

- \`app.py\` — Interactive Streamlit inference interface
- \`requirements.txt\` — Python dependency lock list
- \`.streamlit/\` — Streamlit UI configuration
- \`IDS_train (2).ipynb\` — Feature engineering and model training notebook
- \`tester (2).ipynb\` — Testing and evaluation notebook
- \`Train_data (2).csv\` / \`Test_data (2).csv\` — Labeled network traffic datasets

## Quick Start

\`\`\`bash
git clone https://github.com/bini576/AI-based-intrusion-detection-System.git
cd AI-based-intrusion-detection-System
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
streamlit run app.py
\`\`\`

## Author

Biniyam Ademasu Afework — [GitHub](https://github.com/bini576) · [LinkedIn](https://linkedin.com/in/biniyam-ademasu)
`,
    embeddable: false,
    embedNote:
      'Streamlit Community Cloud restricts inline iframe embedding on external domains. Open the live app directly to test interactive classification.',
  },

  'Secure-compuse-network-design': {
    architectureType: 'campus-network',
    scopeMetrics: [
      { label: 'Topology File', value: 'compus.pkt' },
      { label: 'CLI Config', value: 'Switch & Router' },
      { label: 'Host Context', value: 'Jinka PTC' },
      { label: 'Walkthrough', value: 'Web Demo' },
    ],
    methodology: [
      'Assessed flat campus connectivity pain points at Jinka Polytechnic College during the Jul–Sep 2025 ICT Directorate internship.',
      'Segmented academic, administrative, and infrastructure traffic into isolated VLANs inside Cisco Packet Tracer (`compus.pkt`).',
      'Documented switch port security, access control lists (ACLs), and administrative routing hardening in `configuration code for campus network.txt`.',
      'Published an interactive browser walkthrough inside `demo/` for non-technical reviewers without Packet Tracer installed.',
    ],
    prerequisites: ['Cisco Packet Tracer 8.x (to open compus.pkt)', 'Modern browser for interactive walkthrough'],
    cliCommands: [
      {
        label: 'Clone repository',
        command: 'git clone https://github.com/bini576/Secure-compuse-network-design.git && cd Secure-compuse-network-design',
      },
      {
        label: 'Inspect device configuration snippets',
        command: 'less "configuration code for campus network.txt"',
        note: 'Contains VLAN, ACL, and port security commands used in the topology.',
      },
    ],
    hygieneNotes: [
      'The repository slug contains a small typo (`compuse`). Your portfolio displays the corrected title **Secure Campus Network Design** while keeping your link intact.',
      'If you ever rename the repo on GitHub, remember to update links in your README and CV (GitHub auto-redirects old links, but clean URLs are better).',
      'Rename `compus.pkt` → `jinka-ptc-campus.pkt` and `configuration code for campus network.txt` → `docs/ios-configurations.txt` with a high-res topology PNG exported from Packet Tracer.',
    ],
    readmeTemplate: `# Secure Campus Network Design (Jinka Polytechnic College)

Segmented multi-VLAN enterprise campus network topology and IOS hardening configuration designed during my IT Internship at the Jinka Polytechnic College ICT Directorate (Jul–Sep 2025).

**Interactive Walkthrough:** https://bini576.github.io/Secure-compuse-network-design/demo/

## Contents

- \`compus.pkt\` — Complete Cisco Packet Tracer topology simulation
- \`configuration code for campus network.txt\` — Router/switch CLI configuration reference
- \`demo/\` — Browser-based architecture walkthrough

## Security Controls Implemented

- Departmental VLAN segmentation separating administrative and academic traffic
- Switch port security policies reducing unauthorized access risk
- Access Control Lists (ACLs) limiting lateral movement paths
- Hardened administrative access and routing layout

## How to Open

1. Clone this repository: \`git clone https://github.com/bini576/Secure-compuse-network-design.git\`
2. Open \`compus.pkt\` in **Cisco Packet Tracer 8.x**
3. Review CLI snippets in \`configuration code for campus network.txt\`

## Author

Biniyam Ademasu Afework — [GitHub](https://github.com/bini576) · [LinkedIn](https://linkedin.com/in/biniyam-ademasu)
`,
    embeddable: true,
  },

  AsymmetricEncryption: {
    architectureType: 'cryptography',
    scopeMetrics: [
      { label: 'Language', value: 'Java' },
      { label: 'Algorithm', value: 'RSA Asymmetric' },
      { label: 'Source Folder', value: 'src/' },
      { label: 'Walkthrough', value: 'Web Demo' },
    ],
    methodology: [
      'Generated RSA public/private key pairs via standard Java cryptography APIs (`java.security.KeyPairGenerator` / `Cipher`).',
      'Built an interactive menu allowing users to encrypt a target file, decrypt ciphertext back to plaintext, or exit cleanly.',
      'Documented Java cryptographic architecture notes (`KeyFactorySpi.docx`) alongside a sample input file (`bini.txt`) for quick testing.',
      'Published an interactive browser demo illustrating asymmetric key exchange and decryption flow.',
    ],
    prerequisites: ['JDK 17+ (`javac` and `java`)', 'Modern browser for interactive walkthrough'],
    cliCommands: [
      {
        label: 'Clone repository',
        command: 'git clone https://github.com/bini576/AsymmetricEncryption.git && cd AsymmetricEncryption',
      },
      {
        label: 'List Java source files',
        command: 'find src -name "*.java"',
      },
      {
        label: 'Compile Java source files',
        command: 'javac -d bin $(find src -name "*.java")',
        note: 'Run your main class from bin/ with: java -cp bin <MainClass>',
      },
    ],
    hygieneNotes: [
      'Add a `.gitignore` excluding compiled bytecode (`out/`, `bin/`) and IntelliJ metadata (`MyProject.iml`, `.idea/`).',
      'Convert `KeyFactorySpi.docx` into Markdown inside `docs/notes.md` so reviewers can read it directly on GitHub without downloading a Word file.',
      'Mention clearly in the README that textbook RSA file encryption is for educational demonstration (production systems use hybrid RSA+AES-GCM).',
    ],
    readmeTemplate: `# RSA Asymmetric File Encryption (Java)

Educational Java application demonstrating RSA public-key encryption and private-key decryption workflows for files via an interactive CLI menu.

**Interactive Demo:** https://bini576.github.io/AsymmetricEncryption/demo/

## Contents

- \`src/\` — Java source files implementing key generation, encryption, and decryption
- \`demo/\` — Interactive browser walkthrough
- \`bini.txt\` — Sample input file for local testing

## Compile & Run

\`\`\`bash
git clone https://github.com/bini576/AsymmetricEncryption.git
cd AsymmetricEncryption
javac -d bin $(find src -name "*.java")
java -cp bin Main
\`\`\`

*(Replace \`Main\` with the entry class name in \`src/\` if different.)*

## Educational Note

Designed for learning asymmetric cryptography primitives. Production systems typically pair RSA/ECDH key encapsulation with authenticated symmetric encryption (AES-GCM).

## Author

Biniyam Ademasu Afework — [GitHub](https://github.com/bini576) · [LinkedIn](https://linkedin.com/in/biniyam-ademasu)
`,
    embeddable: true,
  },

  'phishing-awaireness-project': {
    architectureType: 'phishing',
    scopeMetrics: [
      { label: 'GitHub Stars', value: '1 star' },
      { label: 'Stack', value: 'JS · HTML · CSS' },
      { label: 'Purpose', value: 'Education Only' },
      { label: 'Walkthrough', value: 'Web Demo' },
    ],
    methodology: [
      'Created a safe, awareness-only demonstration contrasting genuine web flows with cloned social-engineering layouts.',
      'Highlighted practical inspection signals: domain mismatches, deceptive redirect patterns, and subtle visual anomalies.',
      'Scoped all assets (`bit/`, `demo/`) strictly for defensive training sessions without external credential harvesting.',
    ],
    prerequisites: ['Modern web browser', 'Python 3 (optional local static server)'],
    cliCommands: [
      {
        label: 'Clone repository',
        command: 'git clone https://github.com/bini576/phishing-awaireness-project.git && cd phishing-awaireness-project',
      },
      {
        label: 'Serve demo locally',
        command: 'python3 -m http.server 8000 --directory demo',
        note: 'Open http://localhost:8000 in your browser.',
      },
    ],
    hygieneNotes: [
      'Portfolio displays the corrected title **Phishing Awareness Demonstration** while preserving the exact `phishing-awaireness-project` URL.',
      'Keep a clear **Ethical Use & Educational Disclaimer** at the very top of `README.md` so automated scanners and recruiters see responsible intent immediately.',
    ],
    readmeTemplate: `# Phishing Awareness Demonstration

> **Educational Purpose Only:** Created strictly for cybersecurity awareness training to help users identify cloned login interfaces and social-engineering indicators.

**Live Walkthrough:** https://bini576.github.io/phishing-awaireness-project/demo/

## Learning Objectives

- Understand how minor DOM and visual edits can mimic legitimate portals
- Practice inspecting URLs, TLS domains, and form actions before signing in
- Support staff and student security awareness workshops

## Run Locally

\`\`\`bash
git clone https://github.com/bini576/phishing-awaireness-project.git
cd phishing-awaireness-project
python3 -m http.server 8000 --directory demo
\`\`\`

Then open \`http://localhost:8000\`.

## Author

Biniyam Ademasu Afework — [GitHub](https://github.com/bini576) · [LinkedIn](https://linkedin.com/in/biniyam-ademasu)
`,
    embeddable: true,
  },

  'Key-Logger': {
    architectureType: 'key-logger',
    scopeMetrics: [
      { label: 'Scripts', value: '2 Python files' },
      { label: 'Encryption', value: 'AES Symmetric' },
      { label: 'Decryptor', value: 'logdecryptor.py' },
      { label: 'Walkthrough', value: 'Web Demo' },
    ],
    methodology: [
      'Separated log collection (`main.py`) from authorized inspection (`logdecryptor.py`) to demonstrate confidentiality at rest.',
      'Encrypted stored output (`log.txt`) with AES symmetric cryptography instead of writing plaintext logs to disk.',
      'Verified round-trip recovery through explicit passphrase decryption writing output to `decrypted_text.txt`.',
    ],
    prerequisites: ['Python 3.9+', 'pycryptodome / pynput (per README)'],
    cliCommands: [
      {
        label: 'Clone repository',
        command: 'git clone https://github.com/bini576/Key-Logger.git && cd Key-Logger',
      },
      {
        label: 'Run AES logger demo (isolated lab only)',
        command: 'python3 main.py',
        note: 'Run only on systems you own or have explicit authorization to test.',
      },
      {
        label: 'Decrypt stored log file',
        command: 'python3 logdecryptor.py',
      },
    ],
    hygieneNotes: [
      'Add a `requirements.txt` listing exact Python package versions (`pynput`, `pycryptodome`, etc.).',
      'Remove runtime output artifacts (`log.txt`, `decrypted_text.txt`) from Git tracking and add them to `.gitignore`.',
      'Place a prominent authorized-lab ethical disclaimer at the top of `README.md`.',
    ],
    readmeTemplate: `# AES-Encrypted Key Logger Study

> **Authorized Lab Use Only:** Educational endpoint-security study demonstrating symmetric AES encryption for logs at rest. Never deploy without explicit owner consent.

**Interactive Demo:** https://bini576.github.io/Key-Logger/demo/

## Files

- \`main.py\` — Captures input in a lab environment and encrypts output with AES
- \`logdecryptor.py\` — Decrypts stored log files using the configured passphrase
- \`demo/\` — Safe browser-based conceptual walkthrough

## Local Lab Execution

\`\`\`bash
git clone https://github.com/bini576/Key-Logger.git
cd Key-Logger
python3 main.py
python3 logdecryptor.py
\`\`\`

## Author

Biniyam Ademasu Afework — [GitHub](https://github.com/bini576) · [LinkedIn](https://linkedin.com/in/biniyam-ademasu)
`,
    embeddable: true,
  },

  'Soldier-Management-System': {
    architectureType: 'soldier-system',
    scopeMetrics: [
      { label: 'Language', value: 'C++' },
      { label: 'Source', value: 'Single CPP file' },
      { label: 'Focus', value: 'Data Structures' },
      { label: 'Walkthrough', value: 'Web Demo' },
    ],
    methodology: [
      'Modeled personnel record entities using core C++ data structures without external database dependencies.',
      'Implemented structured create, lookup, update, and display flows inside `soldier management system.cpp`.',
      'Published an interactive browser walkthrough (`demo/`) illustrating data operations cleanly.',
    ],
    prerequisites: ['g++ (GCC) or Clang C++17 compiler'],
    cliCommands: [
      {
        label: 'Clone repository',
        command: 'git clone https://github.com/bini576/Soldier-Management-System.git && cd Soldier-Management-System',
      },
      {
        label: 'Compile C++ source',
        command: 'g++ -std=c++17 "soldier management system.cpp" -o soldier_manager',
      },
      {
        label: 'Run executable',
        command: './soldier_manager',
      },
    ],
    hygieneNotes: [
      'Consider renaming `soldier management system.cpp` → `src/main.cpp` (avoiding spaces in source filenames simplifies build scripts).',
      'Document sample console output and time complexity of core search/insert operations in `README.md`.',
    ],
    readmeTemplate: `# Soldier Management System (C++)

Data structures application written in C++ for structured storage, search, and management of personnel records.

**Interactive Demo:** https://bini576.github.io/Soldier-Management-System/demo/

## Features

- Structured record creation, lookup, update, and listing
- Implemented with core C++ data structures and zero external dependencies

## Compile & Run

\`\`\`bash
git clone https://github.com/bini576/Soldier-Management-System.git
cd Soldier-Management-System
g++ -std=c++17 "soldier management system.cpp" -o soldier_manager
./soldier_manager
\`\`\`

## Author

Biniyam Ademasu Afework — [GitHub](https://github.com/bini576) · [LinkedIn](https://linkedin.com/in/biniyam-ademasu)
`,
    embeddable: true,
  },
};

export function getProjectEnrichment(project: CuratedProject): ProjectEnrichment {
  const existing = PROJECT_ENRICHMENTS[project.repoName];
  if (existing) {
    return existing;
  }

  return {
    architectureType: 'generic',
    scopeMetrics: [
      { label: 'Category', value: project.category },
      { label: 'Year', value: project.year },
      { label: 'Stack Items', value: `${project.techStack.length} tools` },
      { label: 'Repository', value: project.repoName },
    ],
    methodology: [
      project.challenge,
      project.solution,
      ...project.outcomes.slice(0, 2),
    ].filter(Boolean),
    prerequisites: ['Git', ...project.techStack.slice(0, 2)],
    cliCommands: [
      {
        label: 'Clone repository',
        command: `git clone ${project.repoUrl}.git`,
      },
    ],
    hygieneNotes: [
      'Add a clear problem statement, architecture diagram, and setup steps at the top of README.md.',
      'Ensure runtime artifacts, secrets, and IDE files are excluded via .gitignore.',
    ],
    readmeTemplate: `# ${project.title}\n\n${project.summary}\n\n## Highlights\n\n${project.outcomes
      .map((o) => `- ${o}`)
      .join('\n')}\n\n## Tech Stack\n\n${project.techStack.join(', ')}\n\n## Repository\n\n${project.repoUrl}\n`,
    embeddable: Boolean(project.liveDemoUrl && project.liveDemoUrl.includes('github.io')),
  };
}
