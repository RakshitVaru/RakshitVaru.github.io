import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Database, Bot, BarChart3, FileText, Shield, TrendingUp, Rocket } from "lucide-react";
import DisplayCards from "@/components/ui/display-cards";
import type { DisplayCardProps } from "@/components/ui/display-cards";

interface Project {
  id: string;
  tag: string;
  title: string;
  short: string;
  description: string;
  chips: string[];
  link?: string;
  linkLabel?: string;
  icon: React.ReactNode;
}

const PROJECTS: Project[] = [
  {
    id: "01",
    tag: "Production · RBC",
    title: "Multi-agent DBT validation",
    short: "Agents that catch what humans miss",
    description:
      "A workflow of cooperating agents that validates 500+ interconnected DBT models across 50+ source systems against their source specifications before any pipeline reaches production. Backed by a custom MCP server for scoped tool access and a RAG knowledge base so each check is grounded in real documentation - not model inference. Replaced slow, error-prone manual review entirely.",
    chips: ["Multi-agent", "MCP", "RAG", "DBT", "Python"],
    icon: <Bot size={15} style={{ color: 'var(--accent)' }} />,
  },
  {
    id: "02",
    tag: "Production · RBC",
    title: "AI-assisted source onboarding",
    short: "2 weeks of onboarding cut to 4 days",
    description:
      "A set of AI skills, backed by a dedicated MCP server, that analyze a new source system's BAU code and standard mapping documents and auto-generate the DBT models/macros plus Oracle and PostgreSQL onboarding scripts - including unit tests - needed to bring it online. Cut onboarding time per source from 2 weeks to 4 days, enabling 4+ source systems onboarded in a single week.",
    chips: ["MCP", "DBT", "Oracle", "PostgreSQL", "Automation"],
    icon: <Rocket size={15} style={{ color: 'var(--accent)' }} />,
  },
  {
    id: "03",
    tag: "Production · RBC",
    title: "ETL-OTIS-CORE consolidation",
    short: "Three legacy pipelines merged into one",
    description:
      "Merging three legacy data flows - ETL, OTIS, and CORE - into a single Spark and DBT pipeline running on OpenShift and PostgreSQL. End-to-end processing cut from 2-3 hours to under 30 minutes across the board (4 hours to under 1 hour for the most data-intensive sources). Owns architecture decisions and guides the team on delivery and production readiness.",
    chips: ["Spark", "DBT", "OpenShift", "PostgreSQL"],
    icon: <Database size={15} style={{ color: 'var(--accent)' }} />,
  },
  {
    id: "04",
    tag: "Open source",
    title: "RetailInsights",
    short: "Full-stack analytics platform",
    description:
      "A full-stack analytics platform: FastAPI backend serving insights, Streamlit visualizations for interactive exploration, Dockerized deployment on AWS EC2, with Snowflake SQL powering real-time sales trend queries. Built as an end-to-end showcase of the modern data stack outside the enterprise context.",
    chips: ["FastAPI", "Snowflake", "Docker", "AWS", "Streamlit"],
    link: "https://github.com/RakshitVaru/RetailInsights",
    linkLabel: "GitHub",
    icon: <BarChart3 size={15} style={{ color: 'var(--accent)' }} />,
  },
  {
    id: "05",
    tag: "Published research",
    title: "ARMatrix",
    short: "Market-basket analysis, visualized",
    description:
      "A 2D item-to-rule matrix for interactive association-rule analysis of market-basket data. Lets analysts explore large rule sets visually rather than scanning flat tables - highlighting support, confidence, and lift at a glance. Published in the MDPI Journal of Electronics.",
    chips: ["Pandas", "NumPy", "Association rules", "Research"],
    link: "https://www.mdpi.com/1600930",
    linkLabel: "Read paper",
    icon: <FileText size={15} style={{ color: 'var(--accent)' }} />,
  },
  {
    id: "06",
    tag: "Open source",
    title: "RiskETL Pipeline",
    short: "Config-driven ETL with data quality gates",
    description:
      "A config-driven ETL pipeline that extracts public financial datasets (CFPB Consumer Complaints, UCI Bank Marketing), enforces schema contracts with Pandera, loads into DuckDB, and surfaces findings through a Streamlit dashboard with embedded data-quality reports. Zero-cost architecture demonstrating production-grade practices: quality gates before load, JSON and HTML DQ reports, and Airflow-ready orchestration.",
    chips: ["Python", "DuckDB", "Pandera", "Streamlit", "Airflow"],
    link: "https://github.com/RakshitVaru/ETL_Project",
    linkLabel: "GitHub",
    icon: <Shield size={15} style={{ color: 'var(--accent)' }} />,
  },
  {
    id: "07",
    tag: "Open source",
    title: "VideoGame Analytics",
    short: "Snowflake-native analytics for gaming data",
    description:
      "An interactive analytics dashboard that visualizes video game sales across platforms, genres, and regions using Snowflake as the warehouse and Snowpark for in-warehouse computation. Runs natively inside Snowflake as a Streamlit app - no external server needed. Covers regional breakdowns, critic-score vs. sales correlations, and revenue trends across thousands of titles.",
    chips: ["Snowflake", "Snowpark", "Streamlit", "Python", "Plotly"],
    link: "https://github.com/RakshitVaru/VideoGame_Analytics",
    linkLabel: "GitHub",
    icon: <TrendingUp size={15} style={{ color: 'var(--accent)' }} />,
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

// Stack classNames: fixed back → front order
const OVERLAY = "before:absolute before:w-full before:h-full before:rounded-xl before:content-[''] before:bg-[rgba(10,13,15,0.72)] grayscale hover:before:opacity-0 before:transition-opacity before:duration-300 hover:grayscale-0 before:left-0 before:top-0 before:z-10";
const STACK_CLASSES = [
  `[grid-area:stack] z-[1] hover:-translate-y-10 ${OVERLAY}`,
  `[grid-area:stack] z-[2] translate-x-8 translate-y-4 hover:-translate-y-8 ${OVERLAY}`,
  `[grid-area:stack] z-[3] translate-x-16 translate-y-8 hover:-translate-y-6 ${OVERLAY}`,
  `[grid-area:stack] z-[4] translate-x-24 translate-y-12 hover:-translate-y-4 ${OVERLAY}`,
  `[grid-area:stack] z-[5] translate-x-32 translate-y-16 hover:-translate-y-2 ${OVERLAY}`,
  `[grid-area:stack] z-[6] translate-x-40 translate-y-20 hover:-translate-y-1 ${OVERLAY}`,
  `[grid-area:stack] z-[7] translate-x-48 translate-y-24 hover:translate-y-[80px] ${OVERLAY}`,
];

// Selected card: lifts 16px up from its fan slot to expose header, no z override
const SELECTED_AT_STACK = [
  `[grid-area:stack] z-[1] -translate-y-4 border-[rgba(55,212,149,.65)] ring-1 ring-[rgba(55,212,149,.2)] bg-[#0e1315] grayscale-0`,
  `[grid-area:stack] z-[2] translate-x-8 translate-y-0 border-[rgba(55,212,149,.65)] ring-1 ring-[rgba(55,212,149,.2)] bg-[#0e1315] grayscale-0`,
  `[grid-area:stack] z-[3] translate-x-16 translate-y-4 border-[rgba(55,212,149,.65)] ring-1 ring-[rgba(55,212,149,.2)] bg-[#0e1315] grayscale-0`,
  `[grid-area:stack] z-[4] translate-x-24 translate-y-8 border-[rgba(55,212,149,.65)] ring-1 ring-[rgba(55,212,149,.2)] bg-[#0e1315] grayscale-0`,
  `[grid-area:stack] z-[5] translate-x-32 translate-y-12 border-[rgba(55,212,149,.65)] ring-1 ring-[rgba(55,212,149,.2)] bg-[#0e1315] grayscale-0`,
  `[grid-area:stack] z-[6] translate-x-40 translate-y-16 border-[rgba(55,212,149,.65)] ring-1 ring-[rgba(55,212,149,.2)] bg-[#0e1315] grayscale-0`,
  `[grid-area:stack] z-[7] translate-x-48 translate-y-[80px] border-[rgba(55,212,149,.65)] ring-1 ring-[rgba(55,212,149,.2)] bg-[#0e1315] grayscale-0`,
];

// Fixed order: back → front. projectIdx 0 (Multi-agent) always at front slot.
const FIXED_ORDER = [6, 5, 4, 3, 2, 1, 0];

export default function Work() {
  const [selected, setSelected] = useState<number>(0);

  const cards: DisplayCardProps[] = FIXED_ORDER.map((projectIdx, stackIdx) => {
    const isSelected = selected === projectIdx;
    return {
      cardKey: projectIdx,
      icon: PROJECTS[projectIdx].icon,
      title: PROJECTS[projectIdx].title,
      description: PROJECTS[projectIdx].short,
      date: PROJECTS[projectIdx].id + " · " + PROJECTS[projectIdx].tag,
      className: isSelected ? SELECTED_AT_STACK[stackIdx] : STACK_CLASSES[stackIdx],
      onClick: () => setSelected(projectIdx),
      isSelected,
      titleClassName: "text-[#37d495]",
    };
  });

  const project = PROJECTS[selected];

  return (
    <section
      id="work"
      style={{ background: 'var(--bg)', borderTop: '1px solid var(--border-faint)', transition: 'background 0.3s ease' }}
      className="py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-20"
        >
          <span
            className="text-xs tracking-widest uppercase mb-3 block"
            style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: 'var(--text3)' }}
          >
            Work
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold leading-tight mb-3"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: 'var(--text)' }}
          >
            Things I've built.
          </h2>
          <p style={{ color: 'var(--text2)' }} className="text-lg max-w-[52ch]">
            Production pipelines, open-source data tools, and published research - five years of shipping across enterprise and personal projects.
          </p>
        </motion.div>

        {/* Cards + detail */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">

          {/* Mobile: tap list (hidden on lg+) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:hidden w-full"
          >
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: 'var(--text3)' }}
            >
              Tap a project
            </p>
            <div className="flex flex-col gap-2">
              {PROJECTS.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setSelected(idx)}
                  className="flex items-center gap-3 w-full text-left rounded-xl px-4 py-3 border transition-all duration-200"
                  style={{
                    background: selected === idx ? 'var(--bg-card)' : 'transparent',
                    borderColor: selected === idx ? 'rgba(55,212,149,.55)' : 'var(--border)',
                    outline: selected === idx ? '1px solid rgba(55,212,149,.15)' : 'none',
                  }}
                >
                  <span
                    className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                    style={{
                      background: 'color-mix(in srgb, var(--accent) 10%, transparent)',
                      border: '1px solid color-mix(in srgb, var(--accent) 20%, transparent)',
                    }}
                  >
                    {p.icon}
                  </span>
                  <span className="flex flex-col min-w-0">
                    <span
                      className="text-[11px] tracking-widest uppercase"
                      style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--text3)' }}
                    >
                      {p.id} · {p.tag}
                    </span>
                    <span
                      className="text-sm font-medium truncate"
                      style={{ color: selected === idx ? 'var(--accent)' : 'var(--text)' }}
                    >
                      {p.title}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Desktop: Stacked DisplayCards (hidden on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="hidden lg:block shrink-0 w-[33rem] pb-24"
          >
            <p
              className="text-xs tracking-widest uppercase mb-8"
              style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: 'var(--text3)' }}
            >
              Click a card to explore
            </p>
            <div className="-translate-x-5 translate-y-3">
              <DisplayCards cards={cards} />
            </div>
          </motion.div>

          {/* Detail panel */}
          <div className="flex-1 min-h-[320px] flex items-start">
            <AnimatePresence mode="wait">
              {project ? (
                <motion.div
                  key={selected}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="w-full rounded-2xl p-8"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    transition: 'background 0.3s ease, border-color 0.3s ease',
                  }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{
                          background: 'color-mix(in srgb, var(--accent) 10%, transparent)',
                          border: '1px solid color-mix(in srgb, var(--accent) 20%, transparent)',
                        }}
                      >
                        {project.icon}
                      </span>
                      <div>
                        <span
                          className="text-xs block mb-0.5"
                          style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: 'var(--text3)' }}
                        >
                          {project.id} · {project.tag}
                        </span>
                        <h3
                          className="text-2xl md:text-3xl font-bold leading-tight"
                          style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: 'var(--text)' }}
                        >
                          {project.title}
                        </h3>
                      </div>
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm shrink-0 px-4 py-2 rounded-full transition-all"
                        style={{
                          color: 'var(--accent)',
                          border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
                          fontFamily: "'Hanken Grotesk', system-ui, sans-serif",
                        }}
                        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'color-mix(in srgb, var(--accent) 10%, transparent)'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}
                      >
                        {project.linkLabel}
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-[15px] leading-relaxed mb-7" style={{ color: 'var(--text2)' }}>
                    {project.description}
                  </p>

                  {/* Tech chips */}
                  <div className="flex flex-wrap gap-2">
                    {project.chips.map(chip => (
                      <span
                        key={chip}
                        className="text-xs px-3 py-1 rounded-full"
                        style={{
                          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                          color: 'var(--text2)',
                          background: 'var(--chip-bg)',
                          border: '1px solid var(--chip-border)',
                        }}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full flex items-center justify-center min-h-[260px]"
                >
                  <p
                    className="text-sm"
                    style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: 'var(--text3)' }}
                  >
                    ← Select a project
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
