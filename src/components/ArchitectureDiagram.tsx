import type { ArchitectureType } from '../types/portfolio';

interface ArchitectureDiagramProps {
  type: ArchitectureType;
  title: string;
}

interface NodeSpec {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: boolean;
}

interface EdgeSpec {
  from: [number, number];
  to: [number, number];
}

const DIAGRAMS: Record<ArchitectureType, { viewBox: string; caption: string; nodes: NodeSpec[]; edges: EdgeSpec[] }> = {
  'ye-bet-lij': {
    viewBox: '0 0 720 220',
    caption: 'Offline-first Android architecture combining Jetpack Compose UI, local Room/DataStore storage, Android system APIs, and Biometric + PBKDF2 security.',
    nodes: [
      { x: 20, y: 74, w: 144, h: 72, label: 'Compose UI', sub: '4 Languages · M3', accent: true },
      { x: 204, y: 24, w: 148, h: 64, label: 'Parent Security', sub: 'Biometric + PBKDF2', accent: true },
      { x: 204, y: 132, w: 148, h: 64, label: 'StateFlow Layer', sub: 'Limits & Schedules' },
      { x: 394, y: 24, w: 144, h: 64, label: 'Room & DataStore', sub: 'Offline-First Storage' },
      { x: 394, y: 132, w: 144, h: 64, label: 'Domain Shield', sub: '18+ & Blocklist' },
      { x: 576, y: 66, w: 124, h: 88, label: 'Android APIs', sub: 'AppOps · VPN Scan', accent: true },
    ],
    edges: [
      { from: [164, 96], to: [204, 56] },
      { from: [164, 124], to: [204, 164] },
      { from: [352, 56], to: [394, 56] },
      { from: [352, 164], to: [394, 164] },
      { from: [538, 56], to: [576, 92] },
      { from: [538, 164], to: [576, 128] },
    ],
  },
  antcrowd: {
    viewBox: '0 0 720 236',
    caption: 'Production free-tier architecture: Vercel edge rewrites preserve first-party HttpOnly cookies into 12 Render APIs backed by Neon Postgres, Backblaze B2 S3, and Brevo SMTP.',
    nodes: [
      { x: 16, y: 78, w: 132, h: 80, label: 'Vercel Edge', sub: '15 SPAs · Rewrites', accent: true },
      { x: 186, y: 26, w: 158, h: 64, label: 'Auth & Go APIs', sub: 'Node + 5 Go Services', accent: true },
      { x: 186, y: 146, w: 158, h: 64, label: 'Python APIs', sub: '6 FastAPI Services' },
      { x: 388, y: 26, w: 142, h: 64, label: 'Introspection', sub: 'HttpOnly Cookie Auth' },
      { x: 388, y: 146, w: 142, h: 64, label: 'Neon Postgres', sub: '12 Logical DBs · SSL', accent: true },
      { x: 568, y: 26, w: 136, h: 64, label: 'Brevo SMTP', sub: 'Email Verification' },
      { x: 568, y: 146, w: 136, h: 64, label: 'Backblaze B2 S3', sub: 'antcrowd-vdp · SSL' },
    ],
    edges: [
      { from: [148, 102], to: [186, 58] },
      { from: [148, 134], to: [186, 178] },
      { from: [344, 58], to: [388, 58] },
      { from: [265, 146], to: [388, 72] },
      { from: [344, 72], to: [388, 162] },
      { from: [344, 178], to: [388, 178] },
      { from: [530, 58], to: [568, 58] },
      { from: [344, 84], to: [568, 152] },
    ],
  },
  cargolink: {
    viewBox: '0 0 720 220',
    caption: 'CargoLink three-app marketplace architecture: Cargo Owner and Driver Android apps paired with an Admin web dashboard over Firebase (source repository kept private).',
    nodes: [
      { x: 20, y: 24, w: 162, h: 66, label: 'Cargo Owner App', sub: 'Android · Post Loads', accent: true },
      { x: 20, y: 130, w: 162, h: 66, label: 'Driver App', sub: 'Android · Accept Jobs', accent: true },
      { x: 262, y: 66, w: 176, h: 88, label: 'Firebase Backend', sub: 'Auth · Cloud DB · Rules', accent: true },
      { x: 518, y: 24, w: 180, h: 66, label: 'Admin Dashboard', sub: 'Web · Oversight & Ops' },
      { x: 518, y: 130, w: 180, h: 66, label: 'Security Boundary', sub: 'Private Repo · Reviewed' },
    ],
    edges: [
      { from: [182, 57], to: [262, 92] },
      { from: [182, 163], to: [262, 128] },
      { from: [438, 92], to: [518, 57] },
      { from: [438, 128], to: [518, 163] },
    ],
  },
  'ai-ids': {
    viewBox: '0 0 720 190',
    caption: 'Supervised machine learning intrusion detection pipeline from raw traffic records to Streamlit inference.',
    nodes: [
      { x: 16, y: 56, w: 132, h: 78, label: 'Network Data', sub: 'Train / Test CSV' },
      { x: 184, y: 56, w: 136, h: 78, label: 'Preprocessing', sub: 'Feature Scaling' },
      { x: 356, y: 56, w: 150, h: 78, label: 'ML Classifier', sub: 'Training Notebook', accent: true },
      { x: 542, y: 24, w: 160, h: 62, label: 'Streamlit App', sub: 'app.py Live UI', accent: true },
      { x: 542, y: 106, w: 160, h: 62, label: 'Classification', sub: 'Normal / Malicious' },
    ],
    edges: [
      { from: [148, 95], to: [184, 95] },
      { from: [320, 95], to: [356, 95] },
      { from: [506, 80], to: [542, 55] },
      { from: [506, 110], to: [542, 137] },
    ],
  },
  'campus-network': {
    viewBox: '0 0 720 220',
    caption: 'Segmented multi-VLAN campus architecture designed for Jinka Polytechnic College in Cisco Packet Tracer.',
    nodes: [
      { x: 26, y: 76, w: 126, h: 68, label: 'Core Router', sub: 'ACL Enforcement', accent: true },
      { x: 204, y: 76, w: 136, h: 68, label: 'Core Switch', sub: '802.1Q Trunks', accent: true },
      { x: 396, y: 18, w: 144, h: 52, label: 'Admin VLAN', sub: 'Port Security' },
      { x: 396, y: 84, w: 144, h: 52, label: 'Academic VLAN', sub: 'Labs & Faculty' },
      { x: 396, y: 150, w: 144, h: 52, label: 'Server / Mgmt', sub: 'Restricted Access' },
      { x: 580, y: 66, w: 118, h: 88, label: 'Policy Audit', sub: 'Packet Tracer Sim' },
    ],
    edges: [
      { from: [152, 110], to: [204, 110] },
      { from: [340, 92], to: [396, 44] },
      { from: [340, 110], to: [396, 110] },
      { from: [340, 128], to: [396, 176] },
      { from: [540, 44], to: [580, 90] },
      { from: [540, 110], to: [580, 110] },
      { from: [540, 176], to: [580, 130] },
    ],
  },
  cryptography: {
    viewBox: '0 0 720 186',
    caption: 'RSA asymmetric file encryption and private-key decryption workflow implemented in Java.',
    nodes: [
      { x: 20, y: 54, w: 128, h: 78, label: 'Plaintext File', sub: 'bini.txt Input' },
      { x: 188, y: 20, w: 144, h: 62, label: 'Public Key', sub: 'Encrypt Cipher', accent: true },
      { x: 188, y: 104, w: 144, h: 62, label: 'Private Key', sub: 'Authorized Decrypt' },
      { x: 374, y: 54, w: 148, h: 78, label: 'Ciphertext', sub: 'Protected Bytes', accent: true },
      { x: 562, y: 54, w: 138, h: 78, label: 'Restored File', sub: 'Verified Plaintext' },
    ],
    edges: [
      { from: [148, 84], to: [188, 51] },
      { from: [332, 51], to: [374, 84] },
      { from: [332, 135], to: [374, 108] },
      { from: [522, 93], to: [562, 93] },
    ],
  },
  phishing: {
    viewBox: '0 0 720 180',
    caption: 'Awareness-only inspection flow contrasting spoofed site indicators with defender verification steps.',
    nodes: [
      { x: 24, y: 52, w: 144, h: 76, label: 'Lure Vector', sub: 'Deceptive Link' },
      { x: 208, y: 52, w: 152, h: 76, label: 'Cloned Portal', sub: 'Demo Walkthrough', accent: true },
      { x: 400, y: 52, w: 148, h: 76, label: 'Signal Audit', sub: 'URL · TLS · DOM' },
      { x: 584, y: 52, w: 114, h: 76, label: 'User Defense', sub: 'Safe Action', accent: true },
    ],
    edges: [
      { from: [168, 90], to: [208, 90] },
      { from: [360, 90], to: [400, 90] },
      { from: [548, 90], to: [584, 90] },
    ],
  },
  'key-logger': {
    viewBox: '0 0 720 180',
    caption: 'Encrypted-at-rest logging flow separating capture (main.py) from passphrase decryption (logdecryptor.py).',
    nodes: [
      { x: 24, y: 52, w: 140, h: 76, label: 'Lab Input', sub: 'main.py Capture' },
      { x: 202, y: 52, w: 148, h: 76, label: 'AES Cipher', sub: 'Encrypted Storage', accent: true },
      { x: 388, y: 52, w: 138, h: 76, label: 'Protected Log', sub: 'log.txt Ciphertext' },
      { x: 564, y: 52, w: 136, h: 76, label: 'Decryptor', sub: 'logdecryptor.py', accent: true },
    ],
    edges: [
      { from: [164, 90], to: [202, 90] },
      { from: [350, 90], to: [388, 90] },
      { from: [526, 90], to: [564, 90] },
    ],
  },
  'soldier-system': {
    viewBox: '0 0 720 180',
    caption: 'Deterministic C++ record engine built around core data structures and zero external database dependencies.',
    nodes: [
      { x: 24, y: 52, w: 140, h: 76, label: 'Console CLI', sub: 'Menu Controller' },
      { x: 204, y: 52, w: 152, h: 76, label: 'Data Structure', sub: 'C++ Records', accent: true },
      { x: 396, y: 52, w: 142, h: 76, label: 'CRUD Engine', sub: 'Add · Find · Edit' },
      { x: 576, y: 52, w: 120, h: 76, label: 'Output View', sub: 'Listing & Reports' },
    ],
    edges: [
      { from: [164, 90], to: [204, 90] },
      { from: [356, 90], to: [396, 90] },
      { from: [538, 90], to: [576, 90] },
    ],
  },
  generic: {
    viewBox: '0 0 720 170',
    caption: 'High-level system architecture from input interface through processing and verified output.',
    nodes: [
      { x: 40, y: 48, w: 160, h: 74, label: 'Input Layer', sub: 'Interface / Data' },
      { x: 280, y: 48, w: 160, h: 74, label: 'Core Engine', sub: 'Logic & Security', accent: true },
      { x: 520, y: 48, w: 160, h: 74, label: 'Output', sub: 'Result / Demo' },
    ],
    edges: [
      { from: [200, 85], to: [280, 85] },
      { from: [440, 85], to: [520, 85] },
    ],
  },
};

export function ArchitectureDiagram({ type, title }: ArchitectureDiagramProps) {
  const diagram = DIAGRAMS[type] || DIAGRAMS.generic;

  return (
    <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={diagram.viewBox}
          className="w-full min-w-[540px] h-auto"
          role="img"
          aria-label={`Architecture diagram for ${title}`}
        >
          <defs>
            <marker
              id={`arrow-${type}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
            </marker>
          </defs>

          {diagram.edges.map((edge, idx) => (
            <line
              key={idx}
              x1={edge.from[0]}
              y1={edge.from[1]}
              x2={edge.to[0]}
              y2={edge.to[1]}
              strokeWidth="1.5"
              markerEnd={`url(#arrow-${type})`}
              className="stroke-slate-300 dark:stroke-slate-600"
            />
          ))}

          {diagram.nodes.map((node) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="8"
                strokeWidth="1.25"
                className={
                  node.accent
                    ? 'fill-blue-50 dark:fill-blue-950/60 stroke-[#1D4ED8] dark:stroke-[#3B82F6]'
                    : 'fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700'
                }
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + node.h / 2 - (node.sub ? 5 : -4)}
                textAnchor="middle"
                fontSize="12.5"
                fontWeight="600"
                className={
                  node.accent
                    ? 'fill-[#1E3A8A] dark:fill-blue-100'
                    : 'fill-slate-900 dark:fill-slate-100'
                }
              >
                {node.label}
              </text>
              {node.sub && (
                <text
                  x={node.x + node.w / 2}
                  y={node.y + node.h / 2 + 13}
                  textAnchor="middle"
                  fontSize="10.5"
                  className="fill-slate-500 dark:fill-slate-400"
                >
                  {node.sub}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
        {diagram.caption}
      </figcaption>
    </figure>
  );
}
