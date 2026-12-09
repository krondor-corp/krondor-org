import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Products and open source tools from Krondor Corp.",
};

type Project = {
  name: string;
  description: string;
  href?: string;
  docs?: string;
  demo?: string;
  language: string;
};

const projects: Project[] = [
  {
    name: "jax",
    description:
      "Local-first encrypted storage with peer-to-peer sync. Content-addressed files, ChaCha20-Poly1305 encryption, and automatic device synchronization built on Iroh. Desktop app and CLI available.",
    href: "https://github.com/jax-protocol/jax-fs",
    demo: "https://jax.krondor.org",
    language: "Rust",
  },
  {
    name: "jig",
    description:
      "Git worktree manager for orchestrating AI coding agents in parallel. Spawn isolated sessions, monitor them from a live dashboard, and let a daemon nudge stuck workers — so you focus on what to build, not the mechanics of how.",
    href: "https://github.com/krondor-corp/jig",
    docs: "https://jig.krondor.org",
    language: "Rust",
  },
  {
    name: "oops",
    description:
      "Fast disk usage diagnostics for macOS and Unix. Parallel scanning, honest on-disk block sizes, and purpose-built commands like drill (auto-follow the biggest child) and sweep (find node_modules, caches, and build artifacts eating your drive).",
    href: "https://github.com/krondor-corp/oops",
    docs: "https://oops.krondor.org",
    language: "Rust",
  },
  {
    name: "generic",
    description:
      "Monorepo template for building and deploying web services to a single server. Batteries-included stack with FastAPI, Axum, and React service templates, wired together by confit config, Terraform provisioning, Ansible bootstrap, and Kamal zero-downtime deploys.",
    href: "https://github.com/krondor-corp/generic",
    docs: "https://generic.krondor.org",
    language: "HCL / Python / Rust",
  },
  {
    name: "geney",
    description:
      "Local-first desktop app for designing DNA cloning workflows. Content-addressed, deterministic operations build verifiable Merkle DAGs of molecular constructs, with A* pathfinding to optimize assembly strategies, restriction enzyme simulation, and GenBank/SnapGene import — fully offline, no cloud.",
    demo: "https://geney.ai",
    language: "Python / Rust",
  },
  {
    name: "libre-mcp",
    description:
      "stdio MCP server for controlling LibreOffice from Claude Code and other MCP clients. Create and edit documents, spreadsheets, and presentations over UNO, run formulas, manage slides, and export to PDF, DOCX, XLSX, and PPTX — all driven by your AI assistant. macOS and Linux.",
    href: "https://github.com/krondor-corp/libre-mcp",
    docs: "https://libre-mcp.krondor.org",
    language: "Python",
  },
  {
    name: "confit",
    description:
      "One config file to rule them all. Define values in confit.toml with interpolation, shell evaluation, and pluggable providers that map URI schemes to any secrets manager or infra tool. Inject env vars, load SSH keys, mask secrets — no more sourcing dotfiles.",
    href: "https://github.com/krondor-corp/confit",
    docs: "https://confit.krondor.org",
    language: "Rust",
  },
];

export default function Projects() {
  return (
    <div className="py-16">
      <div className="max-w-3xl w-full">
        <h1 className="text-4xl font-medium tracking-tight">Work</h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          Products and open source tools built and maintained by{" "}
          <a
            href="https://github.com/krondor-corp"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground"
          >
            Krondor Corp
          </a>
          .
        </p>
        <div className="mt-12 divide-y divide-border border-y border-border">
          {projects.map((project) => (
            <div key={project.name} className="py-8">
              <div className="flex items-center justify-between">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl font-medium tracking-tight hover:opacity-70 transition-opacity"
                  >
                    {project.name}
                  </a>
                ) : (
                  <span className="text-xl font-medium tracking-tight">
                    {project.name}
                  </span>
                )}
                <span className="text-xs font-mono text-muted-foreground">
                  {project.language}
                </span>
              </div>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                {project.description}
              </p>
              <div className="mt-3 flex gap-4">
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    github &rarr;
                  </a>
                )}
                {project.docs && (
                  <a
                    href={project.docs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline underline-offset-2"
                  >
                    docs &rarr;
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline underline-offset-2"
                  >
                    demo &rarr;
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
