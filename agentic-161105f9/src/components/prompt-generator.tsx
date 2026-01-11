"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Sparkles, Wand2 } from "lucide-react";

type BudgetTier = "shoestring" | "bootstrap" | "grant";

type FormState = {
  brandName: string;
  industry: string;
  archetype: string;
  audience: string;
  challenge: string;
  vibe: string;
  tone: string;
  northStar: string;
  deliverables: string[];
  budget: BudgetTier;
};

const defaultState: FormState = {
  brandName: "Luminara Atelier",
  industry: "Boutique wellness and ritual goods",
  archetype: "The Visionary Sage",
  audience: "Burnt-out high-performers seeking ritualized calm",
  challenge: "inconsistent visuals and messaging across touchpoints",
  vibe: "Opulent minimalism with grounded warmth",
  tone: "Poetic, restorative, and quietly confident",
  northStar: "A sanctuary brand that feels couture but remains radically accessible",
  deliverables: ["identity-system", "social-series", "launch-kit"],
  budget: "shoestring",
};

const archetypeSuggestions = [
  {
    label: "The Visionary Sage",
    detail: "Leading with thought leadership, foresight, and guided transformation.",
  },
  {
    label: "The Magnetic Muse",
    detail: "Invites people into an expressive, art-forward sense of wonder.",
  },
  {
    label: "The Maverick Challenger",
    detail: "Breaks category norms with daring ideas and unapologetic presence.",
  },
  {
    label: "The Empathic Nurturer",
    detail: "Builds trust through intimacy, softness, and radical listening.",
  },
];

const vibeSuggestions = [
  "Opulent minimalism",
  "Neo-deco futurism",
  "Botanical couture",
  "Architectural serenity",
  "Sculptural maximalism",
];

const deliverableOptions = [
  {
    id: "identity-system",
    label: "Micro Identity System",
    benefit: "Palette, typography, and mark refresh aligned to luxury cues.",
  },
  {
    id: "packaging-concepts",
    label: "Packaging or Collateral Concepts",
    benefit: "Affordable dielines and material swaps that retain prestige.",
  },
  {
    id: "social-series",
    label: "Social Story Series",
    benefit: "Narrative-led carousel & short-form script prompts.",
  },
  {
    id: "launch-kit",
    label: "Lean Launch Kit",
    benefit: "Email, landing page, and partnership outreach prompts.",
  },
  {
    id: "experience-design",
    label: "Signature Experience",
    benefit: "Pop-up, atelier, or event blueprint on a grassroots budget.",
  },
];

const budgetLabels: Record<BudgetTier, string> = {
  shoestring: "Shoestring ($0 - $500)",
  bootstrap: "Bootstrap ($500 - $2.5k)",
  grant: "Grant-backed ($2.5k - $7k)",
};

const budgetAngles: Record<BudgetTier, string> = {
  shoestring:
    "Prioritize high-impact assets that can be executed with time, Canva Pro, and community barter. Leverage free AI render tools and print-on-demand partners.",
  bootstrap:
    "Invest modestly in cornerstone assets (type license, retouching) and stretch with hybrid templates, micro-influencer swaps, and limited-run tactile moments.",
  grant:
    "Allocate funds to a flagship shoot, tactile packaging proofs, and a modular design system while still negotiating founder-friendly retainers.",
};

function buildPrompt(state: FormState) {
  const { brandName, industry, archetype, audience, challenge, vibe, tone, northStar, deliverables, budget } =
    state;

  const deliverableLines = deliverables.length
    ? deliverables
        .map((item) => {
          const matched = deliverableOptions.find((option) => option.id === item);
          if (!matched) return "";
          return `- ${matched.label}: ${matched.benefit}`;
        })
        .filter(Boolean)
        .join("\n")
    : "- Curate a lightweight priority stack that balances perception and feasibility.";

  return [
    `You are an elite brand alchemist helping ${brandName} — a ${industry} brand — feel ultra-luxury without overspending.`,
    "",
    `**Context Inputs**`,
    `- Brand archetype: ${archetype}`,
    `- Target audience: ${audience}`,
    `- Current friction: ${challenge}`,
    `- Desired aesthetic: ${vibe}`,
    `- Brand voice: ${tone}`,
    `- North star: ${northStar}`,
    `- Budget reality: ${budgetLabels[budget]}`,
    "",
    `**Deliverables to Craft**`,
    deliverableLines,
    "",
    `**What to Output**`,
    `1. A cinematic brand narrative paragraph (80-120 words) that merges the archetype with the target audience's emotional drives.`,
    `2. A three-pillar visual direction that references luxury design cues while listing scrappy execution tactics (include color, typography, texture, and art direction).`,
    `3. Messaging architecture (tagline, elevator pitch, 3 social carousel hooks, and one founder-led CTA) tuned to the voice described.`,
    `4. A resource-aware activation roadmap for the next 30 days with weekly focuses, recommended no-cost assets, and bartering or community leverage opportunities.`,
    `5. A premium-feeling packaging or experience detail that can be prototyped for under ${budget === "grant" ? "$600" : "$250"}.`,
    "",
    `**Constraints & Angle**`,
    budgetAngles[budget],
    `Reference high-fashion and boutique hospitality benchmarks, but always translate them into accessible, modular systems.`,
  ].join("\n");
}

const quickWins: Record<BudgetTier, string[]> = {
  shoestring: [
    "Host a brand lab on Instagram Live to co-create visual language with your community.",
    "Trade a micro-brand audit for professional photography hours with emerging creatives.",
    "Use luxe paper texture mockups and duo-tone overlays to elevate DIY collateral.",
  ],
  bootstrap: [
    "Commission a single hero photoshoot and recycle assets across web, email, and out-of-home mockups.",
    "Bundle a collaborative offer with a complementary brand to stretch perceived value.",
    "Invest in a bespoke typeface license and build the remainder of the system around it.",
  ],
  grant: [
    "Prototype a pop-up atelier showcasing tactile materials and capture reactions for social proof.",
    "Build a founder-in-residence series with aligned spaces to embed the brand in cultural hotspots.",
    "Reserve budget for influence seeding kits that pair limited-run packaging with handwritten notes.",
  ],
};

export function PromptGenerator() {
  const [formState, setFormState] = useState<FormState>(defaultState);
  const [hasGenerated, setHasGenerated] = useState<boolean>(true);
  const [copied, setCopied] = useState(false);

  const prompt = useMemo(() => buildPrompt(formState), [formState]);

  const handleToggleDeliverable = (id: string) => {
    setFormState((prev) => {
      const exists = prev.deliverables.includes(id);
      const deliverables = exists
        ? prev.deliverables.filter((item) => item !== id)
        : [...prev.deliverables, id];
      return { ...prev, deliverables };
    });
  };

  const handleCopy = async () => {
    if (!navigator?.clipboard) {
      return;
    }
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="space-y-12">
      <form
        className="grid gap-6 rounded-3xl border border-white/40 bg-white/80 p-8 shadow-xl shadow-indigo-100 backdrop-blur"
        onSubmit={(event) => {
          event.preventDefault();
          setHasGenerated(true);
        }}
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-900">
            <Sparkles className="h-4 w-4" />
            Agent About AI
          </span>
          <h1 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Luxury brand prompt generator for scrappy founders
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
            Feed your favourite AI with a couture-level creative brief that bends budget limits.
            Map your brand&apos;s future identity, messaging, and launch moves in one go.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Brand name or flagship offer</span>
            <input
              required
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
              value={formState.brandName}
              onChange={(event) => setFormState((prev) => ({ ...prev, brandName: event.target.value }))}
              placeholder="e.g. Luminara Atelier"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Industry / category</span>
            <input
              required
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
              value={formState.industry}
              onChange={(event) => setFormState((prev) => ({ ...prev, industry: event.target.value }))}
              placeholder="e.g. Boutique wellness and ritual goods"
            />
          </label>

          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-sm font-medium text-slate-700">Brand archetype</span>
            <select
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
              value={formState.archetype}
              onChange={(event) => setFormState((prev) => ({ ...prev, archetype: event.target.value }))}
            >
              {archetypeSuggestions.map((item) => (
                <option key={item.label} value={item.label}>
                  {item.label}
                </option>
              ))}
            </select>
            <p className="text-sm text-slate-500">
              {archetypeSuggestions.find((item) => item.label === formState.archetype)?.detail ??
                "Choose the narrative energy that best fits the brand."}
            </p>
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Who we serve most</span>
            <input
              required
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
              value={formState.audience}
              onChange={(event) => setFormState((prev) => ({ ...prev, audience: event.target.value }))}
              placeholder="Describe the primary audience"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Biggest brand friction</span>
            <input
              required
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
              value={formState.challenge}
              onChange={(event) => setFormState((prev) => ({ ...prev, challenge: event.target.value }))}
              placeholder="e.g. inconsistent visuals and messaging"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Luxury vibe to channel</span>
            <input
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
              value={formState.vibe}
              onChange={(event) => setFormState((prev) => ({ ...prev, vibe: event.target.value }))}
              placeholder="Describe textures, colors, inspiration"
              list="vibe-suggestions"
            />
            <datalist id="vibe-suggestions">
              {vibeSuggestions.map((vibe) => (
                <option key={vibe} value={vibe} />
              ))}
            </datalist>
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Brand tone / voice</span>
            <input
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
              value={formState.tone}
              onChange={(event) => setFormState((prev) => ({ ...prev, tone: event.target.value }))}
              placeholder="e.g. Poetic, restorative, quietly confident"
            />
          </label>

          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-sm font-medium text-slate-700">North star intention</span>
            <textarea
              rows={3}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
              value={formState.northStar}
              onChange={(event) => setFormState((prev) => ({ ...prev, northStar: event.target.value }))}
              placeholder="Summarize the desired perception and promise."
            />
          </label>
        </div>

        <fieldset className="space-y-4 rounded-2xl border border-slate-200 p-6">
          <legend className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            High-impact deliverables
          </legend>
          <div className="grid gap-4 md:grid-cols-2">
            {deliverableOptions.map((deliverable) => {
              const selected = formState.deliverables.includes(deliverable.id);
              return (
                <button
                  key={deliverable.id}
                  type="button"
                  onClick={() => handleToggleDeliverable(deliverable.id)}
                  className={`flex h-full flex-col items-start gap-2 rounded-2xl border px-4 py-4 text-left transition ${
                    selected
                      ? "border-indigo-300 bg-indigo-50 shadow-sm shadow-indigo-100"
                      : "border-slate-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/40"
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <Wand2 className="h-4 w-4 text-indigo-500" />
                    {deliverable.label}
                  </div>
                  <p className="text-sm text-slate-500">{deliverable.benefit}</p>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-6">
          <legend className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Budget reality
          </legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {(Object.keys(budgetLabels) as BudgetTier[]).map((tier) => {
              const active = formState.budget === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setFormState((prev) => ({ ...prev, budget: tier }))}
                  className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "border-indigo-300 bg-indigo-500/10 text-indigo-900 shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-800"
                  }`}
                >
                  {budgetLabels[tier]}
                </button>
              );
            })}
          </div>
          <p className="text-sm text-slate-500">{budgetAngles[formState.budget]}</p>
        </fieldset>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-indigo-950"
        >
          <Sparkles className="h-4 w-4" />
          Craft the prompt
        </button>
      </form>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4 rounded-3xl border border-indigo-100 bg-white/70 p-6 shadow-xl shadow-indigo-100 backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-slate-900">AI-ready brand alchemy prompt</h2>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-900 transition hover:bg-indigo-100"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="rounded-2xl border border-indigo-100 bg-slate-950/90 p-5 font-mono text-xs leading-relaxed text-slate-100 shadow-inner shadow-indigo-900/30">
            {hasGenerated ? (
              <pre className="whitespace-pre-wrap">{prompt}</pre>
            ) : (
              <pre className="whitespace-pre-wrap text-slate-400">
                Fill the brief above to conjure your luxury-grade prompt.
              </pre>
            )}
          </div>
        </div>

        <aside className="flex flex-col gap-6 rounded-3xl border border-indigo-100 bg-white/70 p-6 shadow-xl shadow-indigo-100 backdrop-blur">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
              Strategy snapshot
            </h3>
            <p className="mt-2 text-base text-slate-700">
              Anchor every output to your north star: <span className="font-semibold">{formState.northStar}</span>.
              Translate couture cues into modular assets and proof-of-concept experiences.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
              Budget quick wins
            </h4>
            <ul className="mt-2 space-y-2 text-sm text-slate-600">
              {quickWins[formState.budget].map((idea) => (
                <li key={idea} className="rounded-2xl bg-indigo-50/70 px-4 py-3 text-slate-700">
                  {idea}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
              Founder reminders
            </h4>
            <ul className="mt-2 space-y-2 text-sm text-slate-600">
              <li className="rounded-2xl bg-slate-100 px-4 py-3">
                Luxury lives in choreography: reuse assets smartly, pair digital touchpoints with tactile
                details.
              </li>
              <li className="rounded-2xl bg-slate-100 px-4 py-3">
                Document every small launch move; turn process into thought leadership content.
              </li>
              <li className="rounded-2xl bg-slate-100 px-4 py-3">
                Build a guild of collaborators willing to barter — photographers, stylists, writers, technologists.
              </li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
