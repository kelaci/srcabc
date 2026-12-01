export interface ActionLink {
  href: string;
  label: string;
}

export type NavItem = ActionLink;

export interface AlternateLocale {
  href: string;
  hreflang: string;
  locale: string;
}

export interface SiteMeta {
  title: string;
  titleTemplate: string;
  defaultPageTitle: string;
  description: string;
  email: string;
  telephone: string;
  telephoneDisplay: string;
  url: string;
  siteName: string;
  locale: string;
  ogImage: string;
  ogImageAlt: string;
  keywords: string[];
  sameAs: string[];
  alternateLocales?: AlternateLocale[];
  founder: {
    name: string;
    jobTitle: string;
    image: string;
    imageAlt: string;
    knowsLanguage: string[];
    sameAs?: string[];
  };
}

export interface HeaderContent {
  navItems: NavItem[];
  secondaryAction?: ActionLink;
  contactAction: ActionLink;
}

export interface FooterContent {
  summary: string;
  note: string;
  links: NavItem[];
  references: ActionLink[];
  contactAction: ActionLink;
}

export interface HeroMetric {
  label: string;
  title: string;
  description: string;
  link?: ActionLink;
}

export interface CoreCard {
  icon: "search" | "play" | "grid" | "check";
  title: string;
  subtitle: string;
  description: string;
}

export interface HeroContent {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  intro: string;
  primaryAction: ActionLink;
  secondaryAction: ActionLink;
  metrics: HeroMetric[];
  statusChips: string[];
  panelLabel: string;
  panelTitle: string;
  panelKicker: string;
  panelCopy: string;
  coreCards: CoreCard[];
  panelAction: ActionLink;
}

export interface OfferTab {
  id: string;
  label: string;
}

export interface Offer {
  title: string;
  description: string;
  meta: string[];
  kinds: string[];
  emphasis?: boolean;
  bullets: string[];
}

export interface SectionIntroContent {
  eyebrow: string;
  title: string;
  description: string;
}

export interface OffersSectionContent extends SectionIntroContent {
  tabs: OfferTab[];
  items: Offer[];
}

export interface ResearchArea {
  label: string;
  question: string;
  answer: string;
}

export interface ProcessSectionContent extends SectionIntroContent {
  areas: ResearchArea[];
}

export interface ProblemSectionContent extends SectionIntroContent {
  lines: string[];
  conclusion: string;
  bullets: string[];
}

export interface ProofItem {
  title: string;
  description: string;
  meta: string[];
  link?: ActionLink;
  status?: string;
}

export interface ProofSectionContent extends SectionIntroContent {
  items: ProofItem[];
}

export interface FitCard {
  label: string;
  title: string;
  bullets: string[];
}

export interface FitSectionContent extends SectionIntroContent {
  cards: FitCard[];
}

export interface FaqItem {
  label: string;
  question: string;
  answer: string | string[];
}

export interface FaqSectionContent extends SectionIntroContent {
  items: FaqItem[];
}

export interface ContactPerson {
  name: string;
  photo: string;
  photoAlt: string;
  email: ActionLink;
  phone: ActionLink;
}

export interface ContactSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  pills: string[];
  person: ContactPerson;
}

export interface PanelStep {
  index: string;
  label: string;
  detail: string;
}

export interface NotabotHeroContent {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  intro: string;
  primaryAction: ActionLink;
  secondaryAction: ActionLink;
  signalLabel: string;
  signalItems: string[];
  metrics: HeroMetric[];
  statusChips: string[];
  panelLabel: string;
  panelTitle: string;
  panelCopy: string;
  panelSteps: PanelStep[];
  panelNote: string;
}

export interface NotabotProblemContent extends SectionIntroContent {
  lines: string[];
  conclusion: string;
  refusalLabel: string;
  refusals: string[];
}

export interface NumberedStep {
  index: string;
  title: string;
  description: string;
}

export interface NotabotMechanismContent extends SectionIntroContent {
  steps: NumberedStep[];
}

export interface EngineeringItem {
  title: string;
  description: string;
}

export interface NotabotEngineeringContent extends SectionIntroContent {
  items: EngineeringItem[];
}

export interface StackRow {
  name: string;
  responsibility: string;
}

export interface NotabotStackContent extends SectionIntroContent {
  caption: string;
  rows: StackRow[];
}

export interface EvidenceItem {
  title: string;
  description: string;
  link?: ActionLink;
}

export interface NotabotEvidenceContent extends SectionIntroContent {
  publicLabel: string;
  publicItems: EvidenceItem[];
  absentLabel: string;
  absentItems: string[];
  note: string;
}

export interface MakerPerson {
  name: string;
  role: string;
  initials: string;
  photo?: string;
  photoAlt?: string;
}

export interface MethodRow {
  label: string;
  title: string;
  description: string;
}

export interface NotabotMakersContent extends SectionIntroContent {
  creed: string;
  people: MakerPerson[];
  workBullets: string[];
  email: ActionLink;
  method: MethodRow[];
}

export interface NotabotPageData {
  description: string;
  hero: NotabotHeroContent;
  problem: NotabotProblemContent;
  mechanism: NotabotMechanismContent;
  engineering: NotabotEngineeringContent;
  stack: NotabotStackContent;
  evidence: NotabotEvidenceContent;
  makers: NotabotMakersContent;
  contact: ContactSectionContent;
}

export interface HomePageData {
  hero: HeroContent;
  problem: ProblemSectionContent;
  offers: OffersSectionContent;
  process: ProcessSectionContent;
  proof: ProofSectionContent;
  fit: FitSectionContent;
  faq: FaqSectionContent;
  contact: ContactSectionContent;
}

export type StructuredData = Record<string, unknown>;
