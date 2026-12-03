import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "web-design-agency-kolkata",
  name: "Web Design",
  title: "Web Design Agency Kolkata",
  family: "Web & commerce",
  description: "Web design agency in Kolkata for responsive UI/UX, business websites and landing pages. Clear content, thoughtful interactions and a distinctive visual identity.",
  hero: [
    "A clearer first impression.",
    "A better next step."
  ],
  intro: "Kolkata businesses planning a website design need pages that explain the offer and guide a real decision. We organise content, visual hierarchy and interaction around those needs, then develop responsive layouts your team can build and maintain.",
  insight: {
    title: "A layout should make a choice easier.",
    paragraphs: [
      "Visitors should be able to identify the service, assess relevant evidence and choose a sensible next step. We use content hierarchy and page structure to support that sequence instead of relying on decoration to create an impression of clarity.",
      "Responsive design needs more than smaller type. Navigation, image framing, forms and dense content need deliberate treatment on narrow screens. We review the layouts with realistic copy and assets so problems appear before development."
    ]
  },
  decisions: [
    {
      title: "What needs to be understood first?",
      body: "Prioritise the audience, offer and evidence. Match the page’s visual emphasis to the decision a visitor is trying to make."
    },
    {
      title: "Which content and assets are real?",
      body: "Design around approved copy, genuine work and practical media requirements. Flag missing content before a polished placeholder becomes a launch dependency."
    },
    {
      title: "How will the design become a working site?",
      body: "Agree responsive behaviour, interaction states and the handoff to development. Important forms and navigation need complete specifications."
    }
  ],
  deliverables: [
    {
      title: "Website strategy & UX",
      body: "Content audits, user journeys and wireframes that give each page a clear purpose."
    },
    {
      title: "Responsive interface design",
      body: "Layouts, typography and components designed for mobile, tablet and desktop."
    },
    {
      title: "Landing page design",
      body: "Campaign pages with focused messaging, useful proof and an obvious next action."
    },
    {
      title: "Design systems & handoff",
      body: "Reusable components, interaction notes and organised files for a consistent build."
    }
  ],
  example: {
    title: "Clarify a studio’s service choices",
    brief: "An illustrative Kolkata practice has several offers but a homepage that only shows an abstract slogan.",
    plan: "Introduce the actual services, place relevant work beside each offer and give visitors a clear way to describe their project.",
    measure: "Assess comprehension and task completion with representative journeys rather than visual preference alone."
  },
  faqs: [
    [
      "Can you redesign our current website?",
      "Yes. We review the existing structure, content and visitor journeys, then agree which parts to retain, refine or replace."
    ],
    [
      "Does web design include development?",
      "Design can be a standalone engagement or part of a complete website project. We make the deliverables explicit in the proposal."
    ],
    [
      "Do you design mobile layouts?",
      "Yes. We plan responsive behaviour and review how navigation, content and forms work on smaller screens."
    ]
  ],
  related: [
    "website-development-agency-kolkata",
    "branding-agency-kolkata",
    "technical-seo-audit-pricing",
    "ecommerce-development-agency-kolkata"
  ],
  reading: [
    "choose-website-framework-for-business",
    "brand-authenticity-strategy"
  ]
};

export const depth: ServiceDepth = {
goal:"Make the website easier to understand and use, with a visual direction that feels like the business and a structure that supports its most important customer journeys.",
question:"Can a visitor understand the offer without working for it?",
guide:[
["Build a clear hierarchy","Visitors need to understand the offer, assess relevance and find the next step. Organise page content around that sequence rather than giving every message equal visual weight. A useful wireframe establishes what belongs above and below each decision point. It should also expose missing evidence or unclear copy before polished design makes the structure harder to reconsider."],
["Translate the brand into behaviour","Typography, colour, imagery and motion should express the brand while helping navigation and reading. A distinctive identity can still use familiar interaction patterns where they make a task easier. References help discuss the intended character, but the layout should be shaped by your actual content rather than copying a composition that only works with someone else’s material."],
["Design the awkward states","Long service names, uneven descriptions and missing images are ordinary content conditions. Components should accommodate them without broken alignment or confusing hierarchy. Mobile layouts need deliberate spacing and touch targets, not simply narrower desktop columns. Specify hover, focus and active states, with equivalent access for people using keyboards or touch rather than relying on animation alone to reveal essential information."],
["Make the handoff unambiguous","The approved design should include responsive behaviour, reusable components and notes explaining interactions. Clarify whether copy, imagery and development are included or supplied separately. Working through a representative page with the implementation team can reveal assumptions before the entire design is considered finished. The aim is a system that can be built and maintained, not only a polished presentation."],
],
evidence:["Review wireframes against the visitor’s task, then inspect a responsive prototype with real content. The studio’s identity work can inform visual character, while website usability claims need observation of the relevant interface and journey.","A future case study should show the original communication problem, the design decisions and the resulting page behaviour. Conversion improvements need comparable measurement and should not be implied by before-and-after screenshots alone."],
handover:"Include component states, spacing and type rules, responsive references and an asset inventory. Define the review points during development so the intended design survives implementation and future pages can use the same system coherently."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Web Design Agency Kolkata",
  opening: "Our web design agency in Kolkata helps teams make the offer easier to understand and the next action easier to find. We use your priority buyer journeys to decide on page structure, mobile layouts and developer handover.",
  brief: "Send the site, top buyer journeys and examples of where people get stuck. Tell us who will build and approve the design.",
};
