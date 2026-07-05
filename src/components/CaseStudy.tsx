import { motion, useReducedMotion } from "framer-motion";

const FADE_UP = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-8%" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

const METRICS = [
  { value: "500+", label: "DBT models validated per run" },
  { value: "50+", label: "Source systems covered" },
  { value: "<30 min", label: "Pipeline runtime, down from 2-3 hrs" },
  { value: "0", label: "Manual spec reviews remaining" },
];

const MOBILE_FLOW = [
  { step: "01", title: "Source specs & DBT models", desc: "50+ source systems, 500+ interconnected models queued for promotion" },
  { step: "02", title: "Multi-agent validation", desc: "Agents cross-check schema, lineage, and logic against the spec" },
  { step: "03", title: "MCP server + RAG grounding", desc: "Scoped, least-privilege tools; every check grounded in project docs" },
  { step: "04", title: "Findings gate production", desc: "Gaps surface before promotion - nothing unverified ships" },
];

// Shared node styling for the SVG diagram
const nodeBox = {
  fill: "var(--bg-card)",
  stroke: "var(--border)",
  strokeWidth: 1,
  rx: 12,
} as const;

const nodeLabel = {
  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
  fontSize: 10,
  letterSpacing: ".12em",
  fill: "var(--accent)",
} as const;

const nodeText = {
  fontFamily: "'Hanken Grotesk', system-ui, sans-serif",
  fontSize: 13.5,
  fontWeight: 600,
  fill: "var(--text)",
} as const;

const nodeSub = {
  fontFamily: "'Hanken Grotesk', system-ui, sans-serif",
  fontSize: 11.5,
  fill: "var(--text2)",
} as const;

const wire = { stroke: "var(--border)", strokeWidth: 1 } as const;

export default function CaseStudy() {
  const reduceMotion = useReducedMotion();
  return (
    <section
      id="case-study"
      style={{ background: 'var(--bg)', borderTop: '1px solid var(--border-faint)', transition: 'background 0.3s ease' }}
      className="py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        {/* Header */}
        <motion.div {...FADE_UP} className="mb-12">
          <span
            className="text-xs tracking-widest uppercase mb-3 block"
            style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: 'var(--text3)' }}
          >
            Case Study
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold leading-tight mb-3"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: 'var(--text)' }}
          >
            Agents that review the pipeline before production does.
          </h2>
          <p style={{ color: 'var(--text2)' }} className="text-lg max-w-[58ch]">
            Promoting 500+ interconnected DBT models used to require a senior engineer
            manually diffing specs against implementations. I replaced that review with a
            multi-agent system that does it on every run - grounded in the project's own
            documentation, not model guesswork.
          </p>
        </motion.div>

        {/* Problem / approach columns */}
        <motion.div {...FADE_UP} className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16">
          <div>
            <h3
              className="text-sm font-semibold mb-3 uppercase tracking-widest"
              style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: 'var(--text3)' }}
            >
              The problem
            </h3>
            <p style={{ color: 'var(--text2)' }} className="text-[15px] leading-relaxed">
              Every model promotion risked silent schema drift: a column renamed upstream,
              a join key that no longer matched the spec, logic that quietly diverged from
              the documented business rule. Catching that manually across 50+ source
              systems didn't scale - and missing it meant bad data in production at a bank.
            </p>
          </div>
          <div>
            <h3
              className="text-sm font-semibold mb-3 uppercase tracking-widest"
              style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace", color: 'var(--text3)' }}
            >
              The approach
            </h3>
            <p style={{ color: 'var(--text2)' }} className="text-[15px] leading-relaxed">
              A custom <b style={{ color: 'var(--text)' }}>MCP server</b> exposes scoped,
              least-privilege tools to a team of validation agents. A{' '}
              <b style={{ color: 'var(--text)' }}>RAG knowledge base</b> built from project
              documentation grounds every check in the actual spec - so findings cite the
              source, and hallucinated approvals can't happen. Gaps surface before
              promotion, not after.
            </p>
          </div>
        </motion.div>

        {/* Architecture diagram — desktop */}
        <motion.div
          {...FADE_UP}
          className="hidden md:block mb-16 p-8 rounded-[20px]"
          style={{ border: '1px solid var(--border)', background: 'var(--bg-card2)', transition: 'background 0.3s ease, border-color 0.3s ease' }}
        >
          <svg viewBox="0 0 920 400" width="100%" role="img" aria-label="Architecture diagram: sources and DBT models flow into a multi-agent validator backed by an MCP server and RAG knowledge base, producing findings that gate production promotion">
            <defs>
              <marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0,0.5 L7,4 L0,7.5 Z" fill="color-mix(in srgb, var(--accent) 55%, transparent)" />
              </marker>
            </defs>

            {/* ── Left: inputs ── */}
            <rect x="10" y="60" width="200" height="84" {...nodeBox} />
            <text x="30" y="88" {...nodeLabel}>INPUT</text>
            <text x="30" y="110" {...nodeText}>50+ source systems</text>
            <text x="30" y="128" {...nodeSub}>schemas · contracts · feeds</text>

            <rect x="10" y="256" width="200" height="84" {...nodeBox} />
            <text x="30" y="284" {...nodeLabel}>INPUT</text>
            <text x="30" y="306" {...nodeText}>500+ DBT models</text>
            <text x="30" y="324" {...nodeSub}>staged for promotion</text>

            {/* ── Center: agents ── */}
            <rect x="330" y="128" width="260" height="144" fill="var(--bg-card)" stroke="color-mix(in srgb, var(--accent) 45%, var(--border))" strokeWidth="1.2" rx="14" />
            <text x="354" y="158" {...nodeLabel}>ORCHESTRATION</text>
            <text x="354" y="182" {...nodeText}>Multi-agent validator</text>
            <text x="354" y="203" {...nodeSub}>schema checks · lineage diffs</text>
            <text x="354" y="220" {...nodeSub}>logic-vs-spec comparison</text>
            <circle cx="565" cy="152" r="4" fill="var(--accent)">
              {!reduceMotion && <animate attributeName="opacity" values="1;.25;1" dur="2.2s" repeatCount="indefinite" />}
            </circle>

            {/* ── Bottom center: grounding ── */}
            <rect x="270" y="316" width="180" height="72" {...nodeBox} />
            <text x="290" y="342" {...nodeLabel}>TOOLS</text>
            <text x="290" y="363" {...nodeText}>MCP server</text>
            <text x="290" y="379" {...nodeSub}>scoped · least-privilege</text>

            <rect x="472" y="316" width="180" height="72" {...nodeBox} />
            <text x="492" y="342" {...nodeLabel}>GROUNDING</text>
            <text x="492" y="363" {...nodeText}>RAG knowledge base</text>
            <text x="492" y="379" {...nodeSub}>project documentation</text>

            {/* ── Right: outcome ── */}
            <rect x="710" y="60" width="200" height="84" {...nodeBox} />
            <text x="730" y="88" {...nodeLabel}>OUTPUT</text>
            <text x="730" y="110" {...nodeText}>Findings report</text>
            <text x="730" y="128" {...nodeSub}>gaps cited to the spec</text>

            <rect x="710" y="256" width="200" height="84" fill="var(--bg-card)" stroke="color-mix(in srgb, var(--accent) 45%, var(--border))" strokeWidth="1.2" rx="12" />
            <text x="730" y="284" {...nodeLabel}>GATE</text>
            <text x="730" y="306" {...nodeText}>Production promotion</text>
            <text x="730" y="324" {...nodeSub}>only verified models ship</text>

            {/* ── Wires ── */}
            {/* inputs -> agents */}
            <path d="M210,102 H270 Q290,102 290,122 V180 Q290,200 310,200 H326" fill="none" {...wire} markerEnd="url(#arr)" />
            <path d="M210,298 H270 Q290,298 290,278 V220 Q290,200 310,200 H326" fill="none" {...wire} markerEnd="url(#arr)" />
            {/* grounding -> agents (bidirectional feel: up arrows) */}
            <path d="M360,316 V276" fill="none" {...wire} markerEnd="url(#arr)" />
            <path d="M562,316 V276" fill="none" {...wire} markerEnd="url(#arr)" />
            {/* agents -> outputs */}
            <path d="M590,200 H630 Q650,200 650,180 V122 Q650,102 670,102 H706" fill="none" {...wire} markerEnd="url(#arr)" />
            <path d="M810,144 V252" fill="none" {...wire} markerEnd="url(#arr)" />

            {/* Flow dots */}
            {!reduceMotion && (
              <>
                <circle r="3.5" fill="var(--accent)">
                  <animateMotion dur="3.6s" repeatCount="indefinite" path="M210,102 H270 Q290,102 290,122 V180 Q290,200 310,200 H326" />
                </circle>
                <circle r="3.5" fill="var(--accent)">
                  <animateMotion dur="3.6s" begin="1.2s" repeatCount="indefinite" path="M210,298 H270 Q290,298 290,278 V220 Q290,200 310,200 H326" />
                </circle>
                <circle r="3.5" fill="var(--accent)">
                  <animateMotion dur="3.2s" begin="0.6s" repeatCount="indefinite" path="M590,200 H630 Q650,200 650,180 V122 Q650,102 670,102 H706" />
                </circle>
              </>
            )}
          </svg>
        </motion.div>

        {/* Architecture flow — mobile */}
        <motion.div {...FADE_UP} className="md:hidden mb-16 flex flex-col gap-2">
          {MOBILE_FLOW.map((f, i) => (
            <div key={f.step} className="flex gap-4">
              {/* Step rail */}
              <div className="flex flex-col items-center">
                <span
                  className="flex items-center justify-center w-9 h-9 rounded-full text-[11px] shrink-0"
                  style={{
                    fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                    color: 'var(--accent)',
                    border: '1px solid var(--border)',
                    background: 'var(--bg-card)',
                  }}
                >
                  {f.step}
                </span>
                {i < MOBILE_FLOW.length - 1 && (
                  <span className="w-px flex-1 my-1" style={{ background: 'var(--border)' }} />
                )}
              </div>
              <div className="pb-6">
                <h4 className="text-[15px] font-semibold mb-1" style={{ color: 'var(--text)' }}>{f.title}</h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Results */}
        <motion.div
          {...FADE_UP}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-[20px] overflow-hidden"
          style={{ border: '1px solid var(--border)', background: 'var(--border)' }}
        >
          {METRICS.map(m => (
            <div key={m.label} className="p-6 md:p-8" style={{ background: 'var(--bg-card2)', transition: 'background 0.3s ease' }}>
              <div
                className="text-3xl md:text-4xl font-bold mb-2"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: 'var(--accent)' }}
              >
                {m.value}
              </div>
              <div className="text-sm leading-snug" style={{ color: 'var(--text2)' }}>{m.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
