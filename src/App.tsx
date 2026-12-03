import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Globe, Filter, Search, X, Mail, Linkedin, Link as LinkIcon } from "lucide-react";
import './App.css'
/**
 * 🚀 Template de Portfólio em React + Tailwind
 *
 * Instruções rápidas:
 * - Edite o array `PROJECTS` com seus projetos reais.
 * - Ajuste os links em `SOCIALS`.
 * - Opcional: troque a paleta nas classes Tailwind (cores via `bg-*`, `text-*`).
 * - Pronto para ser usado com Vite. Exporte este componente como App.tsx/App.jsx.
 */

// 1) Dados de exemplo — substitua pelos seus
const PROJECTS: Project[] = [
  {
    id: "cardapio-digital",
    name: "Cardápio Digital (SaaS)",
    description:
      "Sistema multi-estabelecimento para bares e restaurantes (Go + React PWA + DynamoDB).",
    tech: ["Go", "React", "DynamoDB", "AWS", "PWA"],
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
    github: "https://github.com/IgorBaio/cardapio-digital-server",
    demo: "https://baiosystems.com.br/portfolio/cardapio-digital",
    highlights: [
      "Multi-tenant, escalável",
      "Pedidos por QR Code e app do garçom",
      "Integração n8n/automations",
    ],
  },
  {
    id: "catalogo-virtual",
    name: "Catálogo Virtual",
    description:
      "PWA para lojistas exibirem seus produtos com links e WhatsApp integrado.",
    tech: ["React", "Vite", "Tailwind"],
    image:
      "https://images.unsplash.com/photo-1518085250887-2f903c200fee?q=80&w=1600&auto=format&fit=crop",
    github: "https://github.com/IgorBaio/catalogo-virtual-admin",
    demo: "https://igorbaio.github.io/catalogo-virtual-admin/",
    highlights: ["Mobile-first", "Deploy no GitHub Pages"],
  },
  {
    id: "crawler-app",
    name: "CrawlerApp (Android)",
    description:
      "Coleta infos de filmes/séries e integra com app Android (Compose + Hilt).",
    tech: ["Kotlin", "Compose", "Hilt", "Java"],
    image:
      "https://images.unsplash.com/photo-1559066653-e8d23213f55f?q=80&w=1600&auto=format&fit=crop",
    github: "https://github.com/IgorBaio",
    demo: "#",
    highlights: ["Pipelines de scraping", "Arquitetura modular"],
  },
];

const SOCIALS = {
  email: "mailto:igorbaiosoares@gmail.com",
  linkedin: "https://www.linkedin.com/in/igorbaio/",
  github: "https://github.com/IgorBaio",
  site: "https://baiosystems.com.br",
};

// 2) Tipos
type Project = {
  id: string;
  name: string;
  description: string;
  tech: string[];
  image?: string;
  github?: string;
  demo?: string;
  highlights?: string[];
};

// 3) Componentes utilitários simples (Button/Badge)
function Button({ className = "", children, ...rest }: any) {
  return (
    <button
      className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium shadow-sm hover:shadow transition-all active:scale-[.98] ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

function Badge({ children, className = "" }: any) {
  return (
    <span className={`rounded-full border px-3 py-1 text-xs ${className}`}>{children}</span>
  );
}

// 4) Card do projeto
function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  return (
    <motion.div
      layout
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border bg-white/60 backdrop-blur dark:bg-neutral-900/60"
    >
      <div className="h-44 w-full overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-tight">{project.name}</h3>
          <div className="flex items-center gap-2">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="opacity-80 hover:opacity-100">
                <Github className="h-5 w-5" />
              </a>
            )}
            {project.demo && project.demo !== "#" && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="opacity-80 hover:opacity-100">
                <Globe className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge key={t} className="border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-200">
              {t}
            </Badge>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button
            className="bg-neutral-900 text-white hover:brightness-110 dark:bg_white dark:text-neutral-900"
            onClick={() => onOpen(project)}
          >
            Ver detalhes
            <LinkIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

// 5) Modal simples (dialog nativo)
function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white p-0 shadow-2xl dark:bg-neutral-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full overflow-hidden">
              {project.image && (
                <img src={project.image} alt={project.name} className="h-full w-full object-cover" />
              )}
              <button
                onClick={onClose}
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg_white/90 shadow hover:bg_white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold">{project.name}</h3>
                  <p className="mt-1 text-neutral-600 dark:text-neutral-300">{project.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Button className="bg-neutral-900 text-white hover:brightness-110 dark:bg_white dark:text-neutral-900">
                        <Github className="h-4 w-4" /> GitHub
                      </Button>
                    </a>
                  )}
                  {project.demo && project.demo !== "#" && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      <Button className="border bg_white hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:bg-neutral-800">
                        <Globe className="h-4 w-4" /> Demo
                      </Button>
                    </a>
                  )}
                </div>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="mt-6">
                  <h4 className="mb-2 text-sm font-medium uppercase tracking-wide text-neutral-500">Destaques</h4>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="mt-1 inline-block h-2 w-2 rounded-full bg-neutral-900 dark:bg_white" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <h4 className="mb-2 text-sm font-medium uppercase tracking-wide text-neutral-500">Tecnologias</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <Badge key={t} className="border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-200">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 6) Página principal
export default function Portfolio() {
  const [query, setQuery] = useState("");
  const [techFilter, setTechFilter] = useState<string>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [sortKey, setSortKey] = useState<string>("name");

  const techOptions = useMemo(() => {
    const set = new Set<string>();
    PROJECTS.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(() => {
    let list = PROJECTS.filter((p) => {
      const mQuery = `${p.name} ${p.description} ${p.tech.join(" ")}`.toLowerCase();
      const okQuery = mQuery.includes(query.toLowerCase());
      const okTech = techFilter === "All" || p.tech.includes(techFilter);
      return okQuery && okTech;
    });

    list = list.sort((a, b) => {
      if (sortKey === "name") return a.name.localeCompare(b.name);
      if (sortKey === "techCount") return b.tech.length - a.tech.length;
      return 0;
    });

    return list;
  }, [query, techFilter, sortKey]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to_WHITE text-neutral-900 dark:from-neutral-950 dark:to-neutral-900 dark:text-neutral-100">
      {/* Header */}
      <header className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Igor Baio — Portfólio</h1>
            <p className="mt-2 max-w-2xl text-neutral-600 dark:text-neutral-300">
              Backend & Fullstack Engineer — Java/Spring, Go, React, AWS. Projetos selecionados abaixo.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-neutral-500">
              <a href={SOCIALS.email} className="inline-flex items-center gap-1 hover:underline"><Mail className="h-4 w-4" /> E-mail</a>
              <span>•</span>
              <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline"><Linkedin className="h-4 w-4" /> LinkedIn</a>
              <span>•</span>
              <a href={SOCIALS.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline"><Github className="h-4 w-4" /> GitHub</a>
              <span>•</span>
              <a href={SOCIALS.site} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline"><Globe className="h-4 w-4" /> Site</a>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-70" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nome, descrição ou tecnologia..."
              className="w-full rounded-2xl border bg_white px-10 py-2 outline-none ring-neutral-200 focus:ring-2 dark:border-neutral-800 dark:bg-neutral-900"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm text-neutral-500">
              <Filter className="h-4 w-4" /> Filtrar por tecnologia
            </div>
            <select
              value={techFilter}
              onChange={(e) => setTechFilter(e.target.value)}
              className="mt-1 w-full rounded-2xl border bg_white px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900"
            >
              {techOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm text-neutral-500">Ordenar</div>
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value)}
              className="mt-1 w-full rounded-2xl border bg_white px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <option value="name">Nome (A→Z)</option>
              <option value="techCount">Mais tecnologias</option>
            </select>
          </div>
        </div>
      </header>

      {/* Grid de projetos */}
      <main className="mx-auto max-w-7xl px-4 pb-20">
        <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={setSelected} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-20 text-center text-neutral-500">Nenhum projeto encontrado para essa busca.</div>
        )}
      </main>

      {/* Rodapé */}
      <footer className="border-t bg_white/60 py-8 text-center text-sm text-neutral-500 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/40">
        <div className="mx-auto max-w-7xl px-4">
          Feito com ❤️ em React + Tailwind. © {new Date().getFullYear()} Igor Baio.
        </div>
      </footer>

      {/* Modal */}
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
