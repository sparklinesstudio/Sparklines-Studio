import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "brand-strategy-agency-kolkata",
  name: "Brand Strategy",
  title: "Brand Strategy Agency Kolkata",
  family: "Brand & social",
  description: "Brand strategy agency Kolkata for audience priorities, positioning, message architecture and practical creative briefs. Decide what your brand should stand for.",
  hero: [
    "Find the difference.",
    "Make it worth choosing."
  ],
  intro: "Kolkata businesses developing a brand strategy need to decide who the offer serves, which alternatives matter and what makes the choice credible. We turn those decisions into positioning and messaging that can guide identity, content and campaigns.",
  insight: {
    title: "A useful strategy makes a choice.",
    paragraphs: [
      "Serving everyone with the same promise makes it difficult to explain a distinctive offer. We review customer needs, commercial priorities and existing proof before selecting the audience and problem the brand should lead with. That does not require abandoning other customers; it gives communication a clear starting point.",
      "A positioning statement is only useful when it changes the brief. The resulting strategy should help your team choose a message, reject an unsuitable idea and explain the offer consistently. We connect the thinking to representative website, content or campaign applications."
    ]
  },
  decisions: [
    {
      title: "What do customers compare you with?",
      body: "Consider competing providers, internal teams and the choice to do nothing. Understanding those alternatives is more useful than only collecting competitors with similar-looking websites."
    },
    {
      title: "Which difference can you substantiate?",
      body: "Separate an ambition from a claim the business can support. Use delivery knowledge, customer evidence and service constraints to develop a credible reason to choose the offer."
    },
    {
      title: "How will the strategy be used?",
      body: "Build message priorities, proof points and a creative brief around real touchpoints. Assign decision ownership so the work does not remain an unused presentation."
    }
  ],
  deliverables: [
    {
      title: "Discovery and audience priorities",
      body: "Agreed research inputs, customer needs and commercial context."
    },
    {
      title: "Positioning and message architecture",
      body: "A clear offer, relevant differentiation, proof and verbal direction."
    },
    {
      title: "Creative implementation brief",
      body: "Practical guidance for the identity, website, content or campaign team."
    }
  ],
  example: {
    title: "Clarify a consultancy’s competing offers",
    brief: "An illustrative Kolkata consultancy presents training, implementation and advisory work as one undifferentiated service.",
    plan: "Identify the priority buyer and problem, distinguish the engagement models and build a message hierarchy that helps a visitor select the right conversation.",
    measure: "Assess message clarity with stakeholders and review whether enquiries better reflect the intended offer."
  },
  faqs: [
    [
      "Is brand strategy the same as a marketing plan?",
      "No. Strategy clarifies the audience, offer and positioning. Channel selection, budgets and campaign execution are connected but different decisions."
    ],
    [
      "Do we need customer research?",
      "We agree an appropriate evidence base. Existing customer interviews, sales insights and service data can inform the brief; new research is scoped where needed."
    ],
    [
      "What happens after the strategy?",
      "The outputs can guide identity, the website, founder communication and campaigns. Those implementation workstreams are scoped separately."
    ]
  ],
  related: [
    "branding-agency-kolkata",
    "personal-branding-agency-kolkata",
    "social-media-marketing-agency-kolkata",
    "brand-film-production-kolkata"
  ],
  reading: [
    "brand-authenticity-strategy",
    "b2b-saas-marketing-funnel"
  ]
};

export const depth: ServiceDepth = {
goal:"Make the business’s positioning and message easier to choose and use, giving design, content and sales a shared basis for explaining the offer.",
question:"Why should the right customer choose you?",
guide:[
["Look for a meaningful distinction","Different does not have to mean unprecedented. A useful distinction can come from a particular customer, process, point of view or combination of capabilities. Examine what the business can demonstrate and what customers actually value. A vague claim such as quality or innovation needs a specific explanation before it can guide a convincing message or creative decision."],
["Use conversations as evidence","Founder and team interviews reveal intention; customer conversations and sales questions reveal how the business is understood. Keep those perspectives distinct. Look for repeated needs, objections and mismatches rather than selecting only flattering remarks. The strategy should identify what is known, what is assumed and what might need further research before the business commits to a major change."],
["Turn positioning into usable language","A positioning statement is valuable when it influences the headline, introduction, sales conversation and content priorities. Develop message pillars with supporting evidence and examples of how they adapt to different audiences. The goal is a consistent idea expressed naturally, rather than a single formal paragraph pasted into every channel regardless of what the reader needs to know."],
["Make the choices visible","Strategy involves deciding what to emphasise and what to leave out. Explain the recommended audience, value proposition and boundaries clearly enough that a new team member can apply them. Test the direction against actual situations: a service launch, a price conversation or an unfamiliar prospect. If it cannot help resolve those decisions, it needs more work before it becomes a design brief."],
],
evidence:["The House of Kolam identity offers a visible example of a coherent brand expression. It can support a discussion of design choices, while any claim about the research behind a strategy needs its own approved documentation.","For a strategy engagement, inspect the interview synthesis, positioning rationale and message examples. Those working documents show how evidence becomes a recommendation rather than relying on an attractive brand manifesto alone."],
handover:"Keep the positioning, audience definition, message pillars and supporting evidence in an accessible guide. Include examples for the website and sales team, plus a short list of unresolved assumptions that need testing as the business evolves."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Brand Strategy Agency Kolkata",
  opening: "Our brand strategy agency in Kolkata helps teams make decisions about audience, positioning and message before they commission a redesign or launch. We turn interviews and existing evidence into a brief that explains who you serve, what buyers should remember and how to express it.",
  brief: "Send the business decision you’re facing, the audiences involved and who can share customer or sales evidence.",
};
