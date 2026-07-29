import { useState } from "react";
import {
  Home,
  FolderOpen,
  Globe,
  Zap,
  Shield,
  Tag,
  Settings,
  BookOpen,
  FileText,
  Search,
  ChevronRight,
  ArrowLeft,
  Lock,
  User,
  X,
  Monitor,
  RefreshCw,
  Upload,
  ArrowRight,
  Code,
  Database,
  Image,
  Server,
  Key,
} from "lucide-react";

type Screen =
  | "import-sources"
  | "import-github-unauthed"
  | "import-github-authed"
  | "import-bitbucket"
  | "import-figma"
  | "import-lovable"
  | "import-bolt"
  | "import-base44"
  | "import-vercel"
  | "import-spreadsheet"
  | "import-zip"
  | "import-empty";

type ModalScreen = "connect-github-modal" | "loading-blank" | "connecting-modal" | null;

const REPOS = [
  { name: "Game-All", time: "20 hours ago" },
  { name: "Liao-Clone", time: "1 day ago" },
  { name: "UXIONA-Brand-Guidelines", time: "1 day ago" },
  { name: "chat-component", time: "3 days ago" },
  { name: "zune-ai-brand-D", time: "5 days ago" },
  { name: "Fintech-Style-R", time: "1 day ago" },
];

// ─── Icons / Logos ────────────────────────────────────────────────────────────

function ReplitLogo({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="4" fill="#F26207" />
      <path d="M5 5h6a3 3 0 0 1 3 3v3H5V5ZM14 13h5v2a3 3 0 0 1-3 3H5v-5h9Z" fill="white" />
    </svg>
  );
}

function GitHubLogo({ size = 20, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function BitbucketLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="white">
      <path d="M.778 1.213a.768.768 0 0 0-.768.892l3.263 19.81c.084.5.515.865 1.022.865h15.41a.765.765 0 0 0 .764-.653l3.263-20.02a.768.768 0 0 0-.768-.892L.778 1.213zM14.54 15.61H9.46L8.022 8.39h7.957l-1.44 7.22z" />
    </svg>
  );
}

function FigmaLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size * (57 / 38)} viewBox="0 0 38 57" fill="none">
      <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
      <path d="M9.5 47.5a9.5 9.5 0 0 1 9.5-9.5h9.5v9.5a9.5 9.5 0 0 1-19 0Z" fill="#0ACF83" />
      <path d="M9.5 19A9.5 9.5 0 0 1 19 9.5h9.5V28.5H19A9.5 9.5 0 0 1 9.5 19Z" fill="#FF7262" />
      <path d="M9.5 9.5H19A9.5 9.5 0 1 1 9.5 19V9.5Z" fill="#F24E1E" />
      <path d="M28.5 9.5H19V28.5h9.5a9.5 9.5 0 0 0 0-19Z" fill="#A259FF" />
    </svg>
  );
}

// ─── Shared atoms ─────────────────────────────────────────────────────────────

function UserAvatar({ letter = "L", bg = "#e83e8c", size = 6 }: { letter?: string; bg?: string; size?: number }) {
  const px = size * 4;
  return (
    <div
      className={`rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}
      style={{ width: px, height: px, background: bg, fontSize: px * 0.4 }}
    >
      {letter}
    </div>
  );
}

function BlueButton({ children, onClick, className = "" }: { children: React.ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium text-white rounded-md ${className}`}
      style={{ background: "#0066ff" }}
    >
      {children}
    </button>
  );
}

function BackBreadcrumb({ onBack }: { onBack: () => void }) {
  return (
    <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 mb-5 transition-colors">
      <ArrowLeft size={14} />
      All import sources
    </button>
  );
}

function OwnerRow({
  freeApps,
  onImport,
  importLabel,
  showProgress = false,
}: {
  freeApps?: number;
  onImport?: () => void;
  importLabel: string;
  showProgress?: boolean;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-700 mb-2">Owner</p>
      <div className="flex items-center gap-2">
        <UserAvatar size={7} />
        <input
          type="text"
          defaultValue="lucyaiswap"
          className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <BlueButton onClick={onImport}>{importLabel}</BlueButton>
      </div>
      {freeApps !== undefined && (
        <div className="flex items-center gap-3 mt-2">
          <span className="text-xs text-gray-400">You have {freeApps} free apps left</span>
          {showProgress && (
            <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden max-w-[120px]">
              <div className="h-full bg-blue-400 rounded-full" style={{ width: `${(freeApps / 10) * 100}%` }} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SidebarDocsButton() {
  return (
    <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-300 rounded px-2.5 py-1.5 hover:bg-white transition-colors mt-3">
      <FileText size={12} /> Docs
    </button>
  );
}

function WhatWeImportItem({ icon: Icon, label, badge }: { icon: React.ElementType; label: string; badge?: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-gray-500">
      <Icon size={12} className="text-gray-400" />
      <span>{label}</span>
      {badge && <span className="text-xs text-gray-400">{badge}</span>}
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function Sidebar({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  return (
    <aside className="w-[210px] min-w-[210px] flex flex-col h-full overflow-y-auto" style={{ background: "#0e1117", color: "#c9d1d9" }}>
      <div className="flex items-center gap-2 px-3 py-3 border-b border-white/10">
        <UserAvatar size={6} />
        <span className="text-sm font-medium text-white/90 truncate">Lucyaiswap's Workspace</span>
        <ChevronRight size={14} className="text-white/50 flex-shrink-0 rotate-90" />
      </div>

      <div className="px-3 py-2 border-b border-white/10">
        <button className="flex items-center gap-2 text-sm text-white/70 hover:text-white py-1 w-full">
          <span className="text-white/50">+</span> Create something new
        </button>
        <button
          className="flex items-center gap-2 text-sm text-white/70 hover:text-white py-1 w-full"
          onClick={() => onNavigate("import-sources")}
        >
          <FileText size={13} className="text-white/50" /> Import code or design
        </button>
      </div>

      <nav className="px-3 py-2 flex flex-col gap-0.5 flex-1">
        {[
          { icon: Home, label: "Home" },
          { icon: FolderOpen, label: "Projects" },
          { icon: Globe, label: "Published Projects" },
          { icon: Zap, label: "Integrations" },
          { icon: Shield, label: "Security" },
          { icon: Tag, label: "Promotions" },
          { icon: Settings, label: "Settings" },
        ].map(({ icon: Icon, label }) => (
          <button key={label} className="flex items-center gap-2.5 text-sm text-white/70 hover:text-white py-1.5 px-2 rounded hover:bg-white/10 w-full text-left">
            <Icon size={14} className="text-white/50" />
            {label}
          </button>
        ))}
      </nav>

      <div className="px-3 py-2 border-t border-white/10 mt-auto">
        <button className="flex items-center gap-2 text-sm text-white/50 hover:text-white py-1 w-full">
          <BookOpen size={13} /> Learn
        </button>
        <button className="flex items-center gap-2 text-sm text-white/50 hover:text-white py-1 w-full">
          <FileText size={13} /> Documentation
        </button>

        <div className="mt-2 mb-1">
          <p className="text-xs text-white/40 font-medium mb-1.5">Your Starter Plan</p>
          <div className="flex items-center gap-2 py-0.5">
            <div className="grid grid-cols-3 gap-0.5 w-4 h-4 flex-shrink-0">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="bg-white/30 rounded-sm" />
              ))}
            </div>
            <div>
              <p className="text-xs text-white/70">Agent credits</p>
              <p className="text-xs text-white/40">0% used</p>
            </div>
          </div>
          <div className="flex items-center gap-2 py-0.5">
            <div className="w-4 h-4 flex-shrink-0 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full border border-white/30" />
            </div>
            <div>
              <p className="text-xs text-white/70">Cloud credits</p>
              <p className="text-xs text-white/40">0% used</p>
            </div>
          </div>
        </div>

        <button className="w-full flex items-center justify-center gap-1.5 text-sm font-medium text-white py-1.5 px-3 rounded mt-1" style={{ background: "#0066ff" }}>
          <span className="text-base leading-none">+</span> Upgrade
        </button>

        <div className="mt-2 text-xs text-white/30 flex items-center gap-1">
          <span>Install Replit on</span>
          <Monitor size={11} />
          <Monitor size={11} />
          <span>•</span>
          <span>Changelog</span>
        </div>
      </div>
    </aside>
  );
}

// ─── Import Sources grid ──────────────────────────────────────────────────────

function ImportSourcesPage({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  const sources = [
    {
      id: "github", icon: <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center"><GitHubLogo size={16} /></div>,
      label: "GitHub", desc: "Import any repository or existing app. Agent may be less predictable.", badge: null,
      onClick: () => onNavigate("import-github-unauthed"),
    },
    {
      id: "bitbucket", icon: <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: "#0052CC" }}><BitbucketLogo size={16} /></div>,
      label: "Bitbucket", desc: "Import a repository or existing app. Agent support may be limited.", badge: null,
      onClick: () => onNavigate("import-bitbucket"),
    },
    {
      id: "figma",
      icon: (
        <div className="w-6 h-6 rounded bg-black flex items-center justify-center overflow-hidden">
          <svg width="14" height="21" viewBox="0 0 38 57" fill="none">
            <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
            <path d="M9.5 47.5a9.5 9.5 0 0 1 9.5-9.5h9.5v9.5a9.5 9.5 0 0 1-19 0Z" fill="#0ACF83" />
            <path d="M9.5 19A9.5 9.5 0 0 1 19 9.5h9.5V28.5H19A9.5 9.5 0 0 1 9.5 19Z" fill="#FF7262" />
            <path d="M9.5 9.5H19A9.5 9.5 0 1 1 9.5 19V9.5Z" fill="#F24E1E" />
            <path d="M28.5 9.5H19V28.5h9.5a9.5 9.5 0 0 0 0-19Z" fill="#A259FF" />
          </svg>
        </div>
      ),
      label: "Figma Design", desc: "Convert your designs into live Apps using Replit Agent", badge: null,
      onClick: () => onNavigate("import-figma"),
    },
    {
      id: "lovable", icon: <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: "#ff6b6b" }}><span className="text-white text-xs font-bold">L</span></div>,
      label: "Lovable", desc: "Migrate your site to make it production ready", badge: "New",
      onClick: () => onNavigate("import-lovable"),
    },
    {
      id: "bolt", icon: <div className="w-6 h-6 rounded bg-black flex items-center justify-center"><Zap size={14} fill="white" stroke="none" /></div>,
      label: "Bolt", desc: "Migrate your prototype to make it production ready", badge: null,
      onClick: () => onNavigate("import-bolt"),
    },
    {
      id: "base44", icon: <div className="w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold" style={{ background: "#7c3aed" }}>B</div>,
      label: "Base44", desc: "Migrate your site to make it production ready", badge: "New",
      onClick: () => onNavigate("import-base44"),
    },
    {
      id: "vercel", icon: <div className="w-6 h-6 rounded bg-black flex items-center justify-center"><svg width="12" height="12" viewBox="0 0 116 100" fill="white"><path d="M57.5 0L115 100H0L57.5 0Z" /></svg></div>,
      label: "Vercel", desc: "Migrate your app from Vercel to make it production ready", badge: null,
      onClick: () => onNavigate("import-vercel"),
    },
    {
      id: "spreadsheet", icon: <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: "#0f9d58" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-8 14H7v-2h4v2zm0-4H7v-2h4v2zm0-4H7V7h4v2zm6 8h-4v-2h4v2zm0-4h-4v-2h4v2zm0-4h-4V7h4v2z" /></svg></div>,
      label: "Spreadsheet", desc: "Create an app from Excel, CSV, or Google Sheets data", badge: null,
      onClick: () => onNavigate("import-spreadsheet"),
    },
    {
      id: "zip", icon: <div className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center"><FileText size={14} className="text-gray-500" /></div>,
      label: "Zip file", desc: "Import from a zip file", badge: null,
      onClick: () => onNavigate("import-zip"),
    },
    {
      id: "empty", icon: <div className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center"><span className="text-gray-400 text-xs">∅</span></div>,
      label: "Empty", desc: "Start from a completely empty project without Agent setup or scaffolding.", badge: null,
      onClick: () => onNavigate("import-empty"),
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
      <h1 className="text-2xl font-semibold text-gray-900 mb-1">Import to Replit</h1>
      <p className="text-sm text-gray-500 mb-6">Migrate data, code, and designs from other apps into Replit</p>
      <div className="grid grid-cols-2 gap-3 max-w-3xl">
        {sources.map((src) => (
          <button key={src.id} onClick={src.onClick} className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all text-left group">
            <div className="flex-shrink-0 mt-0.5">{src.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-medium text-gray-900">{src.label}</span>
                {src.badge && (
                  <span className="text-xs font-medium px-1.5 py-0.5 rounded-full" style={{ background: "#d1fae5", color: "#065f46" }}>{src.badge}</span>
                )}
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{src.desc}</p>
            </div>
            <ChevronRight size={16} className="text-gray-400 group-hover:text-gray-600 flex-shrink-0 mt-1" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Info Sidebar variants ────────────────────────────────────────────────────

function InfoSidebarGitHub() {
  return (
    <aside className="w-[220px] min-w-[220px] p-5 border-l border-gray-200" style={{ background: "#f5f5f5" }}>
      <h3 className="text-sm font-semibold text-gray-900 mb-2">Importing from GitHub</h3>
      <p className="text-xs text-gray-500 leading-relaxed mb-3">
        To get started, copy your GitHub repository into the field or connect your GitHub account to search your repositories.
      </p>
      <SidebarDocsButton />
    </aside>
  );
}

function InfoSidebarBitbucket() {
  return (
    <aside className="w-[220px] min-w-[220px] p-5 border-l border-gray-200" style={{ background: "#f5f5f5" }}>
      <h3 className="text-sm font-semibold text-gray-900 mb-2">Importing from Bitbucket</h3>
      <p className="text-xs text-gray-500 leading-relaxed mb-3">
        To get started, copy your Bitbucket repository URL into the field or connect your Bitbucket account to search your repositories.
      </p>
      <SidebarDocsButton />
    </aside>
  );
}

function InfoSidebarFigma() {
  return (
    <aside className="w-[220px] min-w-[220px] p-5 border-l border-gray-200" style={{ background: "#f5f5f5" }}>
      <h3 className="text-sm font-semibold text-gray-900 mb-2">Importing frames from Figma</h3>
      <p className="text-xs text-gray-500 leading-relaxed mb-1">
        Getting started is easy: 1. Connect your Figma account 2. In Figma, select the frame you want to build in Replit 3. Copy the frame URL and paste it
      </p>
      <SidebarDocsButton />
      <div className="mt-4">
        <p className="text-xs font-semibold text-gray-700 mb-2">What we'll import:</p>
        <div className="space-y-1.5">
          <WhatWeImportItem icon={Globe} label="Theme & components" />
          <WhatWeImportItem icon={Image} label="Assets & icons" />
          <WhatWeImportItem icon={FileText} label="App scaffolding" />
        </div>
      </div>
    </aside>
  );
}

function InfoSidebarLovable() {
  return (
    <aside className="w-[220px] min-w-[220px] p-5 border-l border-gray-200 overflow-y-auto" style={{ background: "#f5f5f5" }}>
      <h3 className="text-sm font-semibold text-gray-900 mb-2">Exporting from Lovable</h3>
      <ol className="text-xs text-gray-500 space-y-1.5 leading-relaxed list-none mb-3">
        {[
          "Copy the export prompt below.",
          "Paste it into Lovable's chat so it builds you a Replit-ready zip.",
          "Download the zip from Lovable.",
          "Drop the zip on the upload area here — Replit will import your app.",
          "Copy export prompt",
        ].map((step, i) => (
          <li key={i} className="flex gap-1.5">
            <span className="text-gray-400 font-medium">{i + 1}.</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <SidebarDocsButton />
      <div className="mt-4">
        <p className="text-xs font-semibold text-gray-700 mb-2">What we'll import:</p>
        <div className="space-y-1.5">
          <WhatWeImportItem icon={Code} label="Code" />
          <WhatWeImportItem icon={Globe} label="Design and styles" badge="β" />
          <WhatWeImportItem icon={ArrowRight} label="Routes" />
          <WhatWeImportItem icon={Server} label="Backend functionality" />
          <WhatWeImportItem icon={Database} label="Database schema" />
        </div>
      </div>
    </aside>
  );
}

function InfoSidebarBolt() {
  return (
    <aside className="w-[220px] min-w-[220px] p-5 border-l border-gray-200 overflow-y-auto" style={{ background: "#f5f5f5" }}>
      <h3 className="text-sm font-semibold text-gray-900 mb-2">Exporting from Bolt</h3>
      <p className="text-xs text-gray-500 leading-relaxed mb-1">
        To get started, export your Bolt project to GitHub. Then simply connect your GitHub account to Replit and select your new Bolt project repo for import.
      </p>
      <SidebarDocsButton />
      <div className="mt-4">
        <p className="text-xs font-semibold text-gray-700 mb-2">What we'll import:</p>
        <div className="space-y-1.5">
          <WhatWeImportItem icon={Code} label="Code" />
          <WhatWeImportItem icon={Globe} label="Design and styles" />
          <WhatWeImportItem icon={ArrowRight} label="Routes" />
          <WhatWeImportItem icon={Server} label="Backend functionality" />
          <WhatWeImportItem icon={Database} label="Database schema" />
          <WhatWeImportItem icon={Key} label="Secrets" />
        </div>
        <p className="text-xs font-semibold text-gray-700 mt-3 mb-2">What's not included:</p>
        <div className="space-y-1.5">
          <WhatWeImportItem icon={Database} label="Database content" />
          <WhatWeImportItem icon={Key} label="Secrets" />
        </div>
      </div>
    </aside>
  );
}

function InfoSidebarBase44() {
  return (
    <aside className="w-[220px] min-w-[220px] p-5 border-l border-gray-200 overflow-y-auto" style={{ background: "#f5f5f5" }}>
      <h3 className="text-sm font-semibold text-gray-900 mb-2">Exporting from Base44</h3>
      <p className="text-xs text-gray-500 leading-relaxed mb-1">
        To get started, export your Base44 project to GitHub. Then simply connect your GitHub account to Replit and select your new Base44 project repo for import.
      </p>
      <SidebarDocsButton />
      <div className="mt-4">
        <p className="text-xs font-semibold text-gray-700 mb-2">What we'll import:</p>
        <div className="space-y-1.5">
          <WhatWeImportItem icon={Code} label="Code" />
          <WhatWeImportItem icon={Globe} label="Design and styles" />
          <WhatWeImportItem icon={ArrowRight} label="Routes" />
          <WhatWeImportItem icon={Server} label="API Logic" />
        </div>
        <p className="text-xs font-semibold text-gray-700 mt-3 mb-2">What's not included:</p>
        <div className="space-y-1.5">
          <WhatWeImportItem icon={Database} label="Base44 backend services/agents (BDR)" />
          <WhatWeImportItem icon={Key} label="Base44 authentication and data" />
        </div>
      </div>
    </aside>
  );
}

function InfoSidebarVercel() {
  return (
    <aside className="w-[220px] min-w-[220px] p-5 border-l border-gray-200 overflow-y-auto" style={{ background: "#f5f5f5" }}>
      <h3 className="text-sm font-semibold text-gray-900 mb-2">Exporting from Vercel</h3>
      <p className="text-xs text-gray-500 leading-relaxed mb-1">
        To get started, export your Vercel project to GitHub. Then simply connect your GitHub account to Replit and select your new Vercel project repo for import.
      </p>
      <SidebarDocsButton />
      <div className="mt-4">
        <p className="text-xs font-semibold text-gray-700 mb-2">What we'll import:</p>
        <div className="space-y-1.5">
          <WhatWeImportItem icon={Code} label="Code" />
          <WhatWeImportItem icon={Globe} label="Design and styles" />
          <WhatWeImportItem icon={ArrowRight} label="Routes" />
          <WhatWeImportItem icon={Server} label="Backend functionality" />
          <WhatWeImportItem icon={Database} label="Database schema" />
        </div>
        <p className="text-xs font-semibold text-gray-700 mt-3 mb-2">What's not included:</p>
        <div className="space-y-1.5">
          <WhatWeImportItem icon={Database} label="Other Database" />
          <WhatWeImportItem icon={Key} label="Secrets" />
        </div>
      </div>
    </aside>
  );
}

function InfoSidebarSpreadsheet() {
  return (
    <aside className="w-[220px] min-w-[220px] p-5 border-l border-gray-200 overflow-y-auto" style={{ background: "#f5f5f5" }}>
      <h3 className="text-sm font-semibold text-gray-900 mb-2">How it works</h3>
      <p className="text-xs text-gray-500 leading-relaxed mb-3">
        Upload a spreadsheet file like .xlsx, .csv or paste a public Google Sheets URL. Replit Agent will analyze your data and build a complete app around it
      </p>
      <div className="mt-2">
        <p className="text-xs font-semibold text-gray-700 mb-2">What to expect:</p>
        <div className="space-y-1.5 text-xs text-gray-500">
          <p>• Agent reads your spreadsheet structure and data</p>
          <p>• Builds a full stack app with a database seeded from your data</p>
          <p>• Creates a UI to view, search, and manage your records</p>
        </div>
      </div>
      <SidebarDocsButton />
      <div className="mt-4">
        <p className="text-xs font-semibold text-gray-700 mb-2">What we'll import:</p>
        <div className="space-y-1.5">
          <WhatWeImportItem icon={Database} label="Spreadsheet data structure and data" />
          <WhatWeImportItem icon={Code} label="Auto-generated app code" />
          <WhatWeImportItem icon={Globe} label="UI to view, search, manage data" />
          <WhatWeImportItem icon={Key} label="Authentication" />
        </div>
      </div>
    </aside>
  );
}

function InfoSidebarZip() {
  return (
    <aside className="w-[220px] min-w-[220px] p-5 border-l border-gray-200 overflow-y-auto" style={{ background: "#f5f5f5" }}>
      <p className="text-xs text-gray-700 mb-1">
        Preparing your <code className="font-mono bg-gray-100 px-1 rounded">.zip</code> file
      </p>
      <p className="text-xs text-gray-500 leading-relaxed mb-1">
        To get started, compress your project's folder to a zip.
      </p>
      <SidebarDocsButton />
      <div className="mt-4">
        <p className="text-xs font-semibold text-gray-700 mb-2">What we'll import:</p>
        <div className="space-y-1.5">
          <WhatWeImportItem icon={Code} label="Code" />
          <WhatWeImportItem icon={Globe} label="Design and styles" />
          <WhatWeImportItem icon={Image} label="Assets" />
          <WhatWeImportItem icon={Server} label="Backend functionality" />
          <WhatWeImportItem icon={Database} label="Database schema" />
        </div>
        <p className="text-xs font-semibold text-gray-700 mt-3 mb-2">What's not included:</p>
        <div className="space-y-1.5">
          <WhatWeImportItem icon={Database} label="Database content" />
          <WhatWeImportItem icon={Key} label="Secrets" />
        </div>
      </div>
    </aside>
  );
}

function InfoSidebarEmpty() {
  return (
    <aside className="w-[220px] min-w-[220px] p-5 border-l border-gray-200" style={{ background: "#f5f5f5" }}>
      <h3 className="text-sm font-semibold text-gray-900 mb-2">When to use this</h3>
      <p className="text-xs text-gray-500 leading-relaxed mb-3">
        Best for power users who want complete control. This path creates an empty project without starting AI, selecting a framework, or configuring tools for you.
      </p>
      <SidebarDocsButton />
    </aside>
  );
}

// ─── GitHub screens ───────────────────────────────────────────────────────────

function ImportGitHubUnauthed({ onNavigate, onBack }: { onNavigate: (s: Screen | "connect-github-modal") => void; onBack: () => void }) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
        <BackBreadcrumb onBack={onBack} />
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Import from GitHub</h1>
        <p className="text-sm text-gray-500 mb-6">Import a repository or existing app. Agent support may be limited.</p>
        <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">GitHub Repo URL</label>
            <input type="text" placeholder="https://github.com/username/repo" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">Or select a repo from your account</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
          <div className="flex flex-col items-center py-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center" style={{ background: "#F26207" }}>
                <ReplitLogo size={28} />
              </div>
              <RefreshCw size={16} className="text-gray-400" />
              <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
                <GitHubLogo size={24} />
              </div>
            </div>
            <p className="text-sm font-semibold text-gray-900 mb-1">Connect to GitHub</p>
            <p className="text-xs text-gray-500 mb-4">Get started by logging in with your <strong>GitHub</strong> account</p>
            <BlueButton onClick={() => onNavigate("connect-github-modal")}>Connect your GitHub account</BlueButton>
          </div>
        </div>
      </div>
      <InfoSidebarGitHub />
    </div>
  );
}

function ImportGitHubAuthed({ onBack }: { onBack: () => void }) {
  const [selectedRepo, setSelectedRepo] = useState<string | null>(null);
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
        <BackBreadcrumb onBack={onBack} />
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Import from GitHub</h1>
        <p className="text-sm text-gray-500 mb-6">Import a repository or existing app. Agent support may be limited.</p>
        <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">GitHub Repo URL</label>
            <input type="text" placeholder="https://github.com/username/repo" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">Or select a repo from your account</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <button className="flex items-center gap-1.5 border border-gray-200 rounded-md px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 bg-white">
              <UserAvatar size={5} />
              <span className="truncate max-w-[120px]">ElucidatorFCo...</span>
            </button>
            <div className="flex-1 relative">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search" className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div className="border border-gray-200 rounded-md overflow-hidden mb-5">
            {REPOS.map((repo, i) => (
              <button key={repo.name} onClick={() => setSelectedRepo(repo.name)} className={`flex items-center justify-between w-full px-4 py-3 text-sm text-left hover:bg-gray-50 transition-colors ${i < REPOS.length - 1 ? "border-b border-gray-100" : ""} ${selectedRepo === repo.name ? "bg-blue-50" : "bg-white"}`}>
                <span className={`font-medium ${selectedRepo === repo.name ? "text-blue-600" : "text-gray-800"}`}>{repo.name}</span>
                <span className="text-xs text-gray-400">{repo.time}</span>
              </button>
            ))}
          </div>
          <OwnerRow importLabel="+ Import from GitHub" />
          <p className="text-xs text-gray-400 mt-2">Missing a repository? <a href="#" className="text-blue-500 hover:underline">See docs for Help ↗</a></p>
        </div>
      </div>
      <InfoSidebarGitHub />
    </div>
  );
}

// ─── Bitbucket ────────────────────────────────────────────────────────────────

function ImportBitbucket({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
        <BackBreadcrumb onBack={onBack} />
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Import from Bitbucket</h1>
        <p className="text-sm text-gray-500 mb-6">Import a repository or existing app. Agent support may be limited.</p>
        <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Bitbucket Repo URL</label>
            <input type="text" placeholder="https://bitbucket.org/workspace/repo" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">Or select a repo from your account</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
          <div className="flex flex-col items-center py-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center" style={{ background: "#F26207" }}>
                <ReplitLogo size={28} />
              </div>
              <RefreshCw size={16} className="text-gray-400" />
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#0052CC" }}>
                <BitbucketLogo size={22} />
              </div>
            </div>
            <p className="text-sm font-semibold text-gray-900 mb-1">Connect to Bitbucket</p>
            <p className="text-xs text-gray-500 mb-4">Get started by logging in with your <strong>Bitbucket</strong> account</p>
            <BlueButton>Connect your Bitbucket account</BlueButton>
          </div>
        </div>
      </div>
      <InfoSidebarBitbucket />
    </div>
  );
}

// ─── Figma ────────────────────────────────────────────────────────────────────

function ImportFigma({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
        <BackBreadcrumb onBack={onBack} />
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Import Figma Design into Replit</h1>
        <p className="text-sm text-gray-500 mb-6">Convert your designs into live Apps using Replit Agent</p>
        <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex flex-col items-center py-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-black flex items-center justify-center overflow-hidden">
                <FigmaLogo size={22} />
              </div>
              <ArrowRight size={18} className="text-gray-400" />
              <div className="w-11 h-11 rounded-xl overflow-hidden flex items-center justify-center" style={{ background: "#F26207" }}>
                <ReplitLogo size={30} />
              </div>
            </div>
            <p className="text-sm font-semibold text-gray-900 mb-1">Connect Figma to Replit</p>
            <p className="text-xs text-gray-500 mb-5">Get started by logging in with your <strong>Figma</strong> account</p>
            <button className="flex items-center gap-2 px-5 py-2 text-sm font-medium text-white rounded-md" style={{ background: "#0066ff" }}>
              Log in with Figma <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
      <InfoSidebarFigma />
    </div>
  );
}

// ─── Lovable ──────────────────────────────────────────────────────────────────

function ImportLovable({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<"zip" | "github">("zip");
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
        <BackBreadcrumb onBack={onBack} />
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Migrate from Lovable to Replit</h1>
        <p className="text-sm text-gray-500 mb-6">Export your project from Lovable and import it to Replit</p>
        <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
          {/* Tabs */}
          <div className="flex gap-1 mb-5 border-b border-gray-200">
            {(["zip", "github"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${tab === t ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
                {t === "zip" ? "Zip upload" : "GitHub"}
              </button>
            ))}
          </div>

          {/* Steps */}
          <p className="text-sm font-medium text-gray-700 mb-3">Here's what will happen:</p>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              "We'll import your code and run a security check",
              "Your database will be migrated to Replit",
              "(Optional) You can choose to import any existing user data",
            ].map((step, i) => (
              <div key={i} className="flex gap-2">
                <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</div>
                <p className="text-xs text-gray-500 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>

          {tab === "zip" ? (
            <>
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">Select a zip file</label>
                <label className="flex items-center gap-2 border border-dashed border-gray-300 rounded-md px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors">
                  <Upload size={14} className="text-gray-400" />
                  <span className="text-sm text-gray-500">Choose zip file or drag here</span>
                  <input type="file" className="hidden" accept=".zip" />
                </label>
              </div>
              <OwnerRow importLabel="Import from Lovable" freeApps={9} showProgress />
            </>
          ) : (
            <>
              <GitHubRepoSection />
              <OwnerRow importLabel="Import from Lovable" />
            </>
          )}
        </div>
      </div>
      <InfoSidebarLovable />
    </div>
  );
}

// ─── GitHub repo section (shared by Bolt / Base44 / Vercel) ──────────────────

function GitHubRepoSection() {
  return (
    <>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">GitHub Repo URL</label>
        <input type="text" placeholder="https://github.com/username/repo" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <div className="flex items-center gap-3 mb-3">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs text-gray-400">Or select a repo from your account</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>
      <div className="flex items-center gap-2 mb-3">
        <button className="flex items-center gap-1.5 border border-gray-200 rounded-md px-3 py-1.5 text-sm text-gray-700 bg-white hover:bg-gray-50">
          <UserAvatar size={5} />
          <span className="truncate max-w-[120px]">lucyaiswap</span>
        </button>
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search" className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>
      <div className="border border-gray-200 rounded-md mb-5 py-8 flex items-center justify-center">
        <p className="text-xs text-gray-400 text-center">No repositories found.<br />Try selecting a different GitHub account or organisation.</p>
      </div>
    </>
  );
}

// ─── Bolt ─────────────────────────────────────────────────────────────────────

function ImportBolt({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
        <BackBreadcrumb onBack={onBack} />
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Migrate from Bolt to Replit</h1>
        <p className="text-sm text-gray-500 mb-6">Export your project from Bolt and import it to Replit</p>
        <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
          <GitHubRepoSection />
          <OwnerRow importLabel="Import from Bolt" />
          <p className="text-xs text-gray-400 mt-2">Missing a repository? <a href="#" className="text-blue-500 hover:underline">See docs for Help ↗</a></p>
        </div>
      </div>
      <InfoSidebarBolt />
    </div>
  );
}

// ─── Base44 ───────────────────────────────────────────────────────────────────

function ImportBase44({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
        <BackBreadcrumb onBack={onBack} />
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Migrate from Base44 to Replit</h1>
        <p className="text-sm text-gray-500 mb-6">Export your project from Base44 and import it to Replit</p>
        <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
          <GitHubRepoSection />
          <OwnerRow importLabel="Import from Base44" />
          <p className="text-xs text-gray-400 mt-2">Missing a repository? <a href="#" className="text-blue-500 hover:underline">See docs for Help ↗</a></p>
        </div>
      </div>
      <InfoSidebarBase44 />
    </div>
  );
}

// ─── Vercel ───────────────────────────────────────────────────────────────────

function ImportVercel({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
        <BackBreadcrumb onBack={onBack} />
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Migrate from Vercel to Replit</h1>
        <p className="text-sm text-gray-500 mb-6">Export your project from Vercel and import it to Replit</p>
        <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
          <GitHubRepoSection />
          <OwnerRow importLabel="Import from Vercel" />
          <p className="text-xs text-gray-400 mt-2">Missing a repository? <a href="#" className="text-blue-500 hover:underline">See docs for Help ↗</a></p>
        </div>
      </div>
      <InfoSidebarVercel />
    </div>
  );
}

// ─── Spreadsheet ──────────────────────────────────────────────────────────────

function ImportSpreadsheet({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
        <BackBreadcrumb onBack={onBack} />
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Create an app from a spreadsheet</h1>
        <p className="text-sm text-gray-500 mb-6">Upload an Excel or CSV file, or paste a Google Sheets URL. Agent will build an app to view and manage your data.</p>
        <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
          {/* Google Sheets URL */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Paste a Google Sheets URL</label>
            <input type="text" placeholder="https://docs.google.com/spreadsheets/..." className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-1.5" />
            <p className="text-xs text-gray-400">The spreadsheet must be publicly accessible or shared with "Anyone with the link"</p>
          </div>

          {/* File upload */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Upload a spreadsheet file</label>
            <label className="flex items-center gap-2 border border-dashed border-gray-300 rounded-md px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors mb-1.5">
              <Upload size={14} className="text-gray-400" />
              <span className="text-sm text-gray-500">Choose spreadsheet file or drag here</span>
              <input type="file" className="hidden" accept=".xlsx,.xls,.csv,.tsv" />
            </label>
            <p className="text-xs text-gray-400">Supported formats: xlsx, xls, csv, tsv</p>
          </div>

          <OwnerRow importLabel="Create app from spreadsheet" freeApps={9} showProgress />
        </div>
      </div>
      <InfoSidebarSpreadsheet />
    </div>
  );
}

// ─── Zip ──────────────────────────────────────────────────────────────────────

function ImportZip({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
        <BackBreadcrumb onBack={onBack} />
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Import a Zip file in to Replit</h1>
        <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select a zip file</label>
            <label className="flex items-center gap-2 border border-dashed border-gray-300 rounded-md px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors">
              <Upload size={14} className="text-gray-400" />
              <span className="text-sm text-gray-500">Choose zip file or drag here</span>
              <input type="file" className="hidden" accept=".zip" />
            </label>
          </div>
          <div className="border-t border-gray-100 pt-4">
            <OwnerRow importLabel="Import from zip" freeApps={9} showProgress />
          </div>
        </div>
      </div>
      <InfoSidebarZip />
    </div>
  );
}

// ─── Empty ────────────────────────────────────────────────────────────────────

function ImportEmpty({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-8" style={{ background: "#f5f5f5" }}>
        <BackBreadcrumb onBack={onBack} />
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Create an empty project</h1>
        <p className="text-sm text-gray-500 mb-6">
          For people who know how to code, are comfortable configuring advanced Replit features, and don't want to start with the Agent.
        </p>
        <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">Create a completely empty project</h2>
          <p className="text-xs text-gray-400 mb-3">This creates a completely empty project in your currently selected workspace.</p>
          <ul className="space-y-2 mb-6">
            {[
              "No framework, dependencies, or project structure pre-configured",
              "Agent will not start automatically",
              "Best for power users who want to configure everything manually",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-gray-500">
                <span className="text-gray-300 mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="border-t border-gray-100 pt-4">
            <OwnerRow importLabel="Create empty project" freeApps={9} showProgress />
            <p className="text-xs text-gray-400 mt-2">Hint: This project is zero-generated. You can rename it after creation.</p>
          </div>
        </div>
      </div>
      <InfoSidebarEmpty />
    </div>
  );
}

// ─── Modals ───────────────────────────────────────────────────────────────────

function ConnectGitHubModal({ onContinue, onClose }: { onContinue: () => void; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.3)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-[380px] p-8 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={18} /></button>
        <div className="flex items-center justify-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#F26207" }}><ReplitLogo size={26} /></div>
          <span className="text-gray-400 text-lg font-light">–</span>
          <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center"><GitHubLogo size={24} /></div>
        </div>
        <h2 className="text-lg font-bold text-gray-900 text-center mb-6">Connect GitHub</h2>
        <div className="space-y-5 mb-7">
          {[
            { icon: Globe, title: "You're connecting to GitHub", desc: "This page may redirect to the provider's authentication page." },
            { icon: Lock, title: "Private and secure", desc: "Replit will only use your data to enable this integration and provide the related services." },
            { icon: User, title: "You're in control", desc: "You can always withdraw any permissions granted." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-3">
              <Icon size={18} className="text-gray-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-0.5">{title}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <button onClick={onContinue} className="w-full py-2.5 text-sm font-medium text-white rounded-lg" style={{ background: "#0066ff" }}>Continue to GitHub</button>
      </div>
    </div>
  );
}

function LoadingBlankModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.3)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-[380px] h-[480px] relative flex items-center justify-center">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={18} /></button>
        <div className="w-8 h-8 rounded-full border-2 border-gray-200 border-t-gray-700 animate-spin" />
      </div>
    </div>
  );
}

function ConnectingModal({ onClose, onFinish }: { onClose: () => void; onFinish: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.3)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-[380px] h-[480px] relative flex flex-col items-center justify-center px-10">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={18} /></button>
        <p className="text-lg font-bold text-gray-900 mb-5">Connecting...</p>
        <div className="w-8 h-8 rounded-full border-2 border-gray-200 border-t-blue-600 animate-spin mb-6" />
        <p className="text-sm text-gray-600 text-center leading-relaxed">
          A new window should have opened for <strong>GitHub</strong>. Please complete the authorization there.
        </p>
        <button onClick={onFinish} className="mt-8 text-xs text-blue-500 hover:underline">(Demo: simulate success →)</button>
      </div>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState<Screen>("import-sources");
  const [modal, setModal] = useState<ModalScreen>(null);

  const navigate = (s: Screen | "connect-github-modal") => {
    if (s === "connect-github-modal") { setModal("connect-github-modal"); return; }
    setScreen(s as Screen);
  };

  const handleContinueToGitHub = () => {
    setModal("loading-blank");
    setTimeout(() => setModal("connecting-modal"), 800);
  };

  const handleConnectSuccess = () => {
    setModal(null);
    setScreen("import-github-authed");
  };

  const goBack = () => setScreen("import-sources");

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Sidebar onNavigate={(s) => setScreen(s)} />

      <div className="flex flex-1 overflow-hidden">
        {screen === "import-sources" && <ImportSourcesPage onNavigate={navigate} />}
        {screen === "import-github-unauthed" && <ImportGitHubUnauthed onNavigate={navigate} onBack={goBack} />}
        {screen === "import-github-authed" && <ImportGitHubAuthed onBack={goBack} />}
        {screen === "import-bitbucket" && <ImportBitbucket onBack={goBack} />}
        {screen === "import-figma" && <ImportFigma onBack={goBack} />}
        {screen === "import-lovable" && <ImportLovable onBack={goBack} />}
        {screen === "import-bolt" && <ImportBolt onBack={goBack} />}
        {screen === "import-base44" && <ImportBase44 onBack={goBack} />}
        {screen === "import-vercel" && <ImportVercel onBack={goBack} />}
        {screen === "import-spreadsheet" && <ImportSpreadsheet onBack={goBack} />}
        {screen === "import-zip" && <ImportZip onBack={goBack} />}
        {screen === "import-empty" && <ImportEmpty onBack={goBack} />}
      </div>

      {modal === "connect-github-modal" && <ConnectGitHubModal onContinue={handleContinueToGitHub} onClose={() => setModal(null)} />}
      {modal === "loading-blank" && <LoadingBlankModal onClose={() => setModal(null)} />}
      {modal === "connecting-modal" && <ConnectingModal onClose={() => setModal(null)} onFinish={handleConnectSuccess} />}
    </div>
  );
}
