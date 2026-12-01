import { siteMeta } from "../../config/site";
import type { NotabotPageData } from "../../types/site";

const emailAction = {
  href: `mailto:${siteMeta.email}`,
  label: siteMeta.email,
};

const phoneAction = {
  href: `tel:${siteMeta.telephone}`,
  label: siteMeta.telephoneDisplay,
};

export const notabotPageData: NotabotPageData = {
  description:
    "How SRCABC built Notabot: a bot protection SaaS combining browser-side privacy, neural inference, and server-side verification.",
  hero: {
    eyebrow: "Case study · Notabot",
    titleLead: "Bot protection with ",
    titleAccent: "one deliberate gesture.",
    intro:
      "Notabot is our bot protection SaaS. It uses a deliberate gesture for verification, bringing together a browser widget, an Elixir backend, neural models, and a developer portal. It shows how we approach product development, cybersecurity, and privacy as one connected system.",
    primaryAction: { href: "https://notabot.srcabc.com/", label: "Visit Notabot" },
    secondaryAction: { href: "#mechanism", label: "How the check works" },
    signalLabel: "In short:",
    signalItems: [
      "One gesture, no puzzle",
      "Raw pointer trail stays on the device",
      "Security and privacy by design",
      "Built by SRCABC",
    ],
    metrics: [
      {
        label: "Built by",
        title: "SRCABC",
        description:
          "The cybersecurity and product team behind Notabot, from architecture through implementation.",
      },
      {
        label: "Backend",
        title: "5 OTP applications",
        description:
          "An Elixir umbrella for the API, core, inference, dataset, and store, plus a static Next.js frontend.",
      },
      {
        label: "Payload",
        title: "51 features",
        description:
          "The browser reduces the gesture to a feature vector. Raw coordinates never leave the device.",
      },
    ],
    statusChips: ["Live product", "Security-first"],
    panelLabel: "Verification path",
    panelTitle: "One gesture. One proof.",
    panelCopy:
      "The visitor scratches a card and draws the shape the server chose. The browser turns that motion into numbers, encrypts them, and sends only the result. The customer's server decides what happens next.",
    panelSteps: [
      {
        index: "01",
        label: "Server-chosen shape",
        detail: "A circle, a zigzag, or a generic route. Nothing to read and nothing to solve.",
      },
      {
        index: "02",
        label: "Browser-side features",
        detail: "WASM converts the gesture into 51 dimensions. The raw trail is deleted here.",
      },
      {
        index: "03",
        label: "Signed scoring request",
        detail: "Encrypted, bound to the session, challenge, origin, and timestamp.",
      },
      {
        index: "04",
        label: "Single-use proof",
        detail: "The customer's backend validates the token over an HMAC-signed call.",
      },
    ],
    panelNote: "No image grid, no hidden traffic lights, no ambient cursor scoring.",
  },
  problem: {
    eyebrow: "# why it exists",
    title: "A CAPTCHA asks the wrong person to do the work.",
    description:
      "Puzzle-based checks put the burden on the visitor and treat a solved puzzle as evidence of a person. Both halves of that assumption are getting weaker.",
    lines: [
      "A person is asked to read distorted text, pick fire hydrants, or drag a slider before they can finish what they came for.",
      "Verification can add friction to an otherwise straightforward task.",
      "Some verification systems also rely on fingerprinting or cross-site signals, raising questions about privacy.",
    ],
    conclusion: "The test should measure the motion of a hand, not the patience of a person.",
    refusalLabel: "What Notabot refuses",
    refusals: [
      "Puzzles, image grids, and traffic-light selection.",
      "Canvas, WebGL, audio, or font probing for identity.",
      "Sending the raw pointer trail to a server.",
      "Trusting a frontend \"verified\" state as the gate.",
    ],
  },
  mechanism: {
    eyebrow: "How it works",
    title: "Six steps from a gesture to a proof.",
    description:
      "Verification happens on one deliberate gesture. It is not ambient cursor tracking, and it is not a script that scores mouse movement.",
    steps: [
      {
        index: "01",
        title: "The server picks the shape.",
        description:
          "Each challenge carries a shape such as a circle or a zigzag. The visitor scratches a card and draws it, so there is nothing to read and nothing to solve.",
      },
      {
        index: "02",
        title: "The visitor makes one deliberate gesture.",
        description:
          "That single gesture is the evidence. Idle or ambient cursor movement is never classified, because random movement cannot honestly be called human or bot.",
      },
      {
        index: "03",
        title: "The browser turns motion into features.",
        description:
          "A WebAssembly module reduces the gesture to a 51-dimensional feature vector: submovement structure, speed and curvature, timing jitter, and path efficiency.",
      },
      {
        index: "04",
        title: "The payload is encrypted and bound.",
        description:
          "The vector is AES-encrypted inside a signed envelope bound to the session, challenge, origin, and timestamp. The raw (x, y, t) trail is deleted before anything leaves the device.",
      },
      {
        index: "05",
        title: "The server scores it, after proof-of-work.",
        description:
          "Proof-of-work is checked before scoring. A route classifier feeds three specialist heads, all ONNX models running natively on the BEAM.",
      },
      {
        index: "06",
        title: "The customer's backend holds the gate.",
        description:
          "A pass issues a single-use proof token, valid for about a minute. The customer's server validates it over an HMAC-signed request with a timestamp and nonce. A frontend \"verified\" state is UX only.",
      },
    ],
  },
  engineering: {
    eyebrow: "Security notes",
    title: "The interesting part is what the server never receives.",
    description:
      "These design decisions show how security and privacy are built into the product.",
    items: [
      {
        title: "Privacy is a mechanism, not a promise.",
        description:
          "The raw trail is deleted in the browser, so the server cannot receive coordinates even if it wanted them. That is a property of the data flow, not a paragraph in a policy.",
      },
      {
        title: "Inference without a Python service.",
        description:
          "Four ONNX models load at boot and run on the BEAM through Nx. One runtime, one deploy, and no sidecar model server to keep in sync with the API.",
      },
      {
        title: "The proof lives on your server.",
        description:
          "Tokens are random, time-limited, and burned on first use with an atomic write. Validation is HMAC-signed with a timestamp and nonce, so replay is rejected structurally.",
      },
      {
        title: "Every public path has one owner.",
        description:
          "One nginx routes /api and the widget to Phoenix and everything else to the static site. Every path is declared in a route manifest, and a script fails the build when config and manifest drift.",
      },
    ],
  },
  stack: {
    eyebrow: "Architecture",
    title: "Five applications, one static frontend, one edge.",
    description:
      "Notabot is an Elixir umbrella of five OTP applications plus a standalone Next.js frontend. The split is by responsibility, not by layer count.",
    caption: "The Notabot architecture and the responsibilities of its components.",
    rows: [
      {
        name: "tpac_web",
        responsibility:
          "Phoenix: the JSON API, widget delivery, WebSocket channels, admin, and the developer portal.",
      },
      {
        name: "tpac_core",
        responsibility:
          "Persistence, session lifecycle, proof-of-work, HMAC signing, challenge verification, and rate limiting.",
      },
      {
        name: "tpac_gaia",
        responsibility:
          "ONNX neural inference and model fusion, run natively on the BEAM with no Python in production.",
      },
      {
        name: "tpac_dataset",
        responsibility:
          "Ingest, labelling, quarantine, retention, and privacy-preserving export.",
      },
      {
        name: "tpac_store",
        responsibility:
          "ETS table lifecycle and distributed counters for sub-microsecond rate-limit checks.",
      },
      {
        name: "notabot-web",
        responsibility:
          "The public site and developer portal UI. A static Next.js export served by nginx, calling the Phoenix API directly.",
      },
      {
        name: "edge",
        responsibility:
          "One nginx in front of both tiers. Route ownership lives in a manifest, and the build proves the two never drift.",
      },
    ],
  },
  evidence: {
    eyebrow: "Evidence",
    title: "What you can check today, and what isn't there yet.",
    description:
      "Explore the product and its technical documentation, and see which results we do not claim.",
    publicLabel: "Public today",
    publicItems: [
      {
        title: "Live demo",
        description:
          "Try the widget and verification flow in the live demo.",
        link: { href: "https://notabot.srcabc.com/captcha", label: "Try the gesture" },
      },
      {
        title: "Security review",
        description:
          "A published security review and evidence register, including where the product is unfinished.",
        link: { href: "https://notabot.srcabc.com/security-review", label: "Read the review" },
      },
      {
        title: "Whitepaper and specs",
        description:
          "The design argument, plus three technical specifications under /docs/specs.",
        link: { href: "https://notabot.srcabc.com/whitepaper", label: "Read the whitepaper" },
      },
      {
        title: "Legal set",
        description:
          "Terms, privacy policy, a DPA, and a separate cookie policy, written for a buyer's DPO.",
        link: { href: "https://notabot.srcabc.com/legal", label: "Open the legal set" },
      },
    ],
    absentLabel: "Not public yet",
    absentItems: [
      "No customer logos.",
      "No customer testimonials or customer case studies.",
      "No uptime figures.",
      "No published benchmark numbers.",
    ],
    note:
      "We do not claim customer results or performance figures that have not been published.",
  },
  makers: {
    eyebrow: "The makers",
    title: "Built by a team of product and cybersecurity specialists.",
    description:
      "SRCABC is László Kenyeres and Sujith B. Notabot brings our product development and cybersecurity work together, from research and prototyping to architecture, implementation, and operation.",
    creed:
      "We build products with care for their users, their security, and the people who operate them.",
    people: [
      {
        name: siteMeta.founder.name,
        role: "Founder and software systems lead",
        initials: "LK",
        photo: siteMeta.founder.image,
        photoAlt: siteMeta.founder.imageAlt,
      },
      {
        name: "Sujith B",
        role: "Co-founder",
        initials: "SB",
      },
    ],
    workBullets: [
      "Founders work directly on the system: browser, API, data layer, inference, and operations.",
      "The stack spans Elixir/OTP, TypeScript, Rust/WASM, and Python for the offline ML pipeline.",
      "Operated by a Hungarian individual entrepreneur. English and Hungarian.",
    ],
    email: emailAction,
    method: [
      {
        label: "Research",
        title: "Answer the question before writing the model.",
        description:
          "Which signals are cheap for a person and expensive for a script? Submovement structure, curvature, timing jitter, and path efficiency. The model exists because the question was answered first.",
      },
      {
        label: "Prototype",
        title: "Put the real thing in front of people.",
        description:
          "The demo at /captcha lets visitors try the widget and see the verification flow.",
      },
      {
        label: "Blueprint",
        title: "Draw the boundaries before the build.",
        description:
          "Two tiers with explicit ownership: Phoenix for the API and widget, a static Next.js export for everything else, one nginx at the edge, and a route manifest that decides every public path.",
      },
      {
        label: "Build",
        title: "Ship the whole system, then operate it.",
        description:
          "The product brings together OTP applications, ONNX models, browser-side processing, a developer portal, billing, and operational tooling.",
      },
    ],
  },
  contact: {
    eyebrow: "Notabot support",
    title: "Need help with Notabot?",
    description:
      "Tell us where you’re integrating Notabot and what you need help with. If a verification fails, describe what you expected and what happened.",
    pills: ["Integration guidance", "Tailored product support"],
    person: {
      name: siteMeta.founder.name,
      photo: siteMeta.founder.image,
      photoAlt: siteMeta.founder.imageAlt,
      email: emailAction,
      phone: phoneAction,
    },
  },
};
