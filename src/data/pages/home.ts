import { siteMeta } from "../../config/site";
import type { HomePageData } from "../../types/site";

const emailAction = {
  href: `mailto:${siteMeta.email}`,
  label: siteMeta.email,
};

const phoneAction = {
  href: `tel:${siteMeta.telephone}`,
  label: siteMeta.telephoneDisplay,
};

export const homePageData: HomePageData = {
  hero: {
    eyebrow: "SRCABC",
    titleLead: "The cybersecurity team behind ",
    titleAccent: "Notabot",
    intro:
      "We’re László Kenyeres and Sujith B. We develop and operate Notabot, our bot protection product. We offer integration guidance and tailored support for our existing products.",
    primaryAction: { href: "https://notabot.srcabc.com/captcha", label: "Try the Notabot demo" },
    secondaryAction: { href: "#contact", label: "Request product support" },
    metrics: [
      {
        label: "Our product",
        title: "Notabot",
        description:
          "Our bot protection SaaS brings together a browser widget, API, neural inference, developer portal, and server-side verification.",
      },
      {
        label: "Support",
        title: "Integration guidance",
        description:
          "Ask us where to place the widget and how to verify the result in your application.",
      },
      {
        label: "Privacy",
        title: "Gesture data",
        description:
          "Notabot processes the gesture in the visitor’s browser. The raw pointer path stays on the device.",
        link: { href: "https://notabot.srcabc.com/security-review", label: "Review the security evidence" },
      },
    ],
    statusChips: ["Bot protection", "Cybersecurity"],
    panelLabel: "Inside Notabot",
    panelTitle: "Bot protection is a system of security decisions.",
    panelKicker: "Research, machine learning, privacy, and secure verification.",
    panelCopy:
      "Notabot brings together behavioural research, neural inference, cryptography, and operational engineering. Each part addresses a different challenge: distinguishing automated attempts, limiting exposed data, and making verification trustworthy for the application that relies on it.",
    coreCards: [
      {
        icon: "search",
        title: "Behavioural research and inference",
        subtitle: "One deliberate gesture",
        description:
          "A server-chosen shape provides a controlled gesture. A route classifier and specialist neural models evaluate derived features; ambient cursor movement is not used.",
      },
      {
        icon: "grid",
        title: "Privacy at the data boundary",
        subtitle: "Features derived in the browser",
        description:
          "The gesture is reduced to a feature vector on the device. The raw pointer trail is deleted before the encrypted vector is sent for scoring.",
      },
      {
        icon: "check",
        title: "Verification and abuse resistance",
        subtitle: "A proof the backend can validate",
        description:
          "Proof-of-work precedes scoring. A successful check produces a short-lived, single-use token that the customer's backend validates through a signed request.",
      },
      {
        icon: "play",
        title: "An operable product",
        subtitle: "From widget to developer portal",
        description:
          "The browser widget, API, inference engine, developer portal, and supporting systems are designed to work together as one product.",
      },
    ],
    panelAction: { href: "/notabot", label: "Explore the Notabot case study" },
  },
  problem: {
    eyebrow: "# our approach",
    title: "Security is built into the details.",
    description:
      "A security product needs to fit the systems it protects and respect the people who use them.",
    lines: [
      "We start with a concrete security problem and the people affected by it.",
      "We design how our products handle data, access, and potential abuse.",
      "We maintain and improve the products and help customers integrate them.",
    ],
    conclusion: "We bring these pieces together in our products from the beginning.",
    bullets: [
      "Research grounded in a real product problem.",
      "Working prototypes for uncertain technical decisions.",
      "Security and privacy considered in the architecture.",
      "Production software designed to be understood and maintained.",
    ],
  },
  offers: {
    eyebrow: "Product support",
    title: "Support for our existing products.",
    description:
      "Contact the product team for help integrating Notabot, reviewing how it handles data, or troubleshooting an existing SRCABC product.",
    tabs: [
      { id: "all", label: "All" },
      { id: "integration", label: "Integration" },
      { id: "security", label: "Security" },
      { id: "support", label: "Support" },
    ],
    items: [
      {
        title: "Integration guidance",
        description:
          "Talk to us about adding the Notabot widget and server-side verification to your application.",
        meta: ["Widget", "Server-side validation"],
        kinds: ["all", "integration"],
        bullets: ["Integration questions", "Verification flow"],
      },
      {
        title: "Security and privacy questions",
        description:
          "Discuss how Notabot handles verification, data, and security boundaries in the context of your requirements.",
        meta: ["Security", "Privacy"],
        kinds: ["all", "security"],
        bullets: ["Product security", "Data handling"],
      },
      {
        title: "Tailored product support",
        description:
          "Describe how you use the product and where you are getting stuck so we can suggest a next step.",
        meta: ["Troubleshooting"],
        kinds: ["all", "support"],
        emphasis: true,
        bullets: ["Configuration questions", "Unexpected verification results"],
      },
    ],
  },
  process: {
    eyebrow: "How we develop Notabot",
    title: "The engineering behind Notabot",
    description:
      "These questions guide our research, our choice of models, and the way we operate the service.",
    areas: [
      {
        label: "Behavioural research",
        question: "What can a gesture tell us?",
        answer: "The visitor traces a shape chosen by Notabot. We study how people make that deliberate movement and which of its characteristics the browser can describe while keeping the raw path on the device.",
      },
      {
        label: "Model evaluation",
        question: "How do we assess different gestures?",
        answer: "A classifier identifies the type of gesture and routes its features to a specialist neural model. We evaluate each model separately because a result for one shape may not carry over to another.",
      },
      {
        label: "Security architecture",
        question: "What must your server verify?",
        answer: "After a successful check, Notabot issues a short-lived, single-use token. Before accepting a signup or another protected action, your server sends a signed request to Notabot to validate that token.",
      },
      {
        label: "Operations",
        question: "How do we keep the widget and API working together?",
        answer: "We test how requests reach the widget and API and check those routes against the deployment configuration. Developers can use the Notabot portal to manage site keys and inspect verification events for their integration.",
      },
    ],
  },
  proof: {
    eyebrow: "Our work",
    title: "Meet the products and ideas behind our approach.",
    description:
      "Explore our products and research, including Notabot, our bot protection product.",
    items: [
      {
        title: "Notabot",
        description:
          "Our bot protection SaaS uses a deliberate gesture for verification. The browser derives features locally, while the customer's server validates the resulting proof.",
        meta: ["Bot protection", "Built in-house", "Case study"],
        status: "Our product",
        link: { href: "/notabot", label: "Explore the case study" },
      },
      {
        title: "llmaudit PRO",
        description:
          "A SaaS control layer for LLM cost, access, and auditable evaluation workflows, with tenant-scoped isolation and encrypted provider credentials.",
        meta: ["LLM cost control", "Access management", "Auditability"],
        status: "In development",
      },
      {
        title: "ORTHOS",
        description:
          "A public research repository and architecture sandbox for documenting and exploring technical ideas.",
        meta: ["Open source", "Research"],
        link: { href: "https://github.com/kelaci/orthos", label: "Open repository" },
      },
    ],
  },
  fit: {
    eyebrow: "Who Notabot helps",
    title: "Bot protection for teams and their users.",
    description:
      "Notabot is designed for teams that want bot protection for their websites and applications, with support from the people who build it.",
    cards: [
      {
        label: "Who Notabot is for",
        title: "Teams protecting their applications",
        bullets: [
          "Teams protecting signups, logins, checkouts, or forms from automated abuse.",
          "Developers integrating bot protection into an existing application.",
          "Organisations that care about privacy and the visitor experience.",
          "Teams with questions about fitting Notabot into their environment.",
        ],
      },
      {
        label: "Our focus",
        title: "What you can expect",
        bullets: [
          "A bot protection product built and supported by its own team.",
          "Technical guidance for integrating Notabot.",
          "Security and privacy considered in the product design.",
          "Tailored support for your Notabot integration.",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "About SRCABC and our products.",
    description: "Our focus, security expertise, and product support.",
    items: [
      {
        label: "Identity",
        question: "What does SRCABC do?",
        answer: [
          "We develop, operate, and support our own products, including Notabot, and bring cybersecurity expertise to their design and operation.",
        ],
      },
      {
        label: "Scope",
        question: "Which products can I request support for?",
        answer: [
          "We offer tailored product support exclusively for existing SRCABC products. For Notabot, that includes widget integration, server-side verification, and questions about how the product handles data.",
        ],
      },
      {
        label: "Security",
        question: "How does cybersecurity fit into your work?",
        answer: [
          "We consider threats, privacy, access, and abuse in the design and operation of our products. Notabot applies that approach to bot protection.",
        ],
      },
      {
        label: "Team",
        question: "Who does the work?",
        answer: [
          "László Kenyeres and Sujith B work directly on product and engineering decisions for Notabot.",
        ],
      },
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Need help with one of our products?",
    description:
      "Tell us which SRCABC product you use, where you’re integrating it, and what you need help with.",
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
