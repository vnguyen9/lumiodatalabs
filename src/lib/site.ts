/**
 * Single source of truth for everything that appears in more than one place.
 * Copy lives here as plain strings so pages render it through JSX expressions,
 * which keeps apostrophes and dashes readable instead of HTML entities.
 */

/** Display wordmark. */
export const ORG = "Lumio Data Labs";

/**
 * Exact registered form, kept verbatim — Apple matches the site against the
 * D-U-N-S record, so this string should not be restyled.
 */
export const LEGAL_NAME = "LUMIO DATA LABS INC.";

export const EMAIL = "hello@lumiodatalabs.com";
export const SITE_URL = "https://lumiodatalabs.com";

/** The consumer app label. Overmade's own site calls itself the app side of
 * this practice, so the two should point at each other. */
export const OVERMADE = "Overmade";
export const OVERMADE_URL = "https://getovermade.com";
export const OVERMADE_BLURB =
  "Our own apps ship under Overmade — a separate label for the small, overly finished things we build when nobody has to approve the scope.";

export const DESCRIPTION =
  "Lumio Data Labs is an independent engineering practice building data platforms, machine learning systems, and the cloud infrastructure that carries them.";

export const HERO_LEAD = "We build the systems that move, model, and serve data.";
export const HERO_ACCENT = "Designed to run in production, not in a demo.";

export const HERO_SUB =
  "Lumio Data Labs is an independent engineering practice. We work on data platforms, machine learning systems, and the cloud infrastructure that carries them.";

export const CAPABILITIES = [
  {
    id: "platforms",
    title: "Data platforms and pipelines",
    body: "Ingestion, transformation, and warehousing. We build the pipelines that carry data from where it is produced to where it is useful, along with the models and tests that keep it trustworthy once it arrives.",
    detail: ["Batch and streaming ingestion", "Warehouse and lakehouse modelling", "Transformation, testing, and lineage", "Orchestration and backfill strategy"],
  },
  {
    id: "ml",
    title: "Machine learning and AI systems",
    body: "Model integration, inference infrastructure, and LLM-backed applications. Most of the difficulty sits in the engineering around a model — retrieval, evaluation, latency, and cost — and that is the part we focus on.",
    detail: ["Inference services and serving infrastructure", "Retrieval and context pipelines", "Evaluation harnesses and regression suites", "Cost and latency profiling"],
  },
  {
    id: "cloud",
    title: "Cloud and infrastructure",
    body: "Architecture on major cloud platforms, containerised services, and infrastructure as code, plus the observability and cost work that decides whether a system is still maintainable a year after launch.",
    detail: ["Service architecture and deployment", "Infrastructure as code", "Observability, alerting, and runbooks", "Cost and reliability review"],
  },
] as const;

export const PRINCIPLES = [
  {
    title: "Start with the data, not the diagram",
    body: "Before proposing an architecture we look at what the data actually is: its volume, its shape, how often it changes, and where it already breaks. Designs that skip this step tend to be elegant and wrong.",
  },
  {
    title: "Ship the smallest thing that runs in production",
    body: "A pipeline carrying real traffic teaches more in a week than a design document does in a month. We prefer a narrow system that runs to a broad one that is still being specified.",
  },
  {
    title: "Leave it maintainable",
    body: "Infrastructure as code, tests around the transformations, and documentation written for whoever inherits the system. The measure of the work is how it holds up once we are no longer looking at it.",
  },
] as const;

export const ABOUT = [
  "Lumio Data Labs is an independent engineering practice. It was founded on years of experience building and operating data systems inside large technology companies and Fortune 100 organisations.",
  "That work was mostly the unglamorous part of the stack: pipelines that could not silently drop records, models that had to answer inside a latency budget, and infrastructure that had to survive a bad day without anyone being paged. It is a useful education in what actually fails.",
  "We apply the same standard to the systems we build today. The practice is deliberately small, which means the people scoping the work are the people doing it.",
] as const;

/** Shown beside the contact block — was its own page before the site went single-page. */
export const CONTACT_HELP = [
  "What the system does today, and roughly what scale it runs at",
  "The stack it lives in — cloud provider, warehouse, orchestration",
  "What is going wrong, or what you are trying to add",
  "Any timeline you are working against",
] as const;
