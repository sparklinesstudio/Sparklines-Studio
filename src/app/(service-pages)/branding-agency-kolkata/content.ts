import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "branding-agency-kolkata",
  name: "Branding",
  title: "Branding Agency Kolkata",
  family: "Brand & social",
  description: "Branding agency Kolkata for positioning, visual identity, packaging and practical brand guidelines. Explore the House of Kolam identity project.",
  hero: [
    "Less ordinary.",
    "More distinctly you."
  ],
  intro: "Kolkata businesses investing in branding need an identity that makes their offer recognisable across real customer touchpoints. We connect positioning, verbal direction and visual design, then build the files and rules your team needs to use the work consistently.",
  insight: {
    title: "A brand identity is a system of decisions.",
    paragraphs: [
      "A logo cannot carry the entire explanation of a business. Typography, colour, photography, language and layout all influence what a customer recognises and understands. The brief should define the audience, the alternatives they consider and the difference your business can substantiate.",
      "Applications test whether the identity works. Packaging, a presentation, an Instagram post and a website header impose different constraints. We develop representative applications before finalising guidance so the system is practical beyond its launch presentation."
    ]
  },
  decisions: [
    {
      title: "What needs to become clearer?",
      body: "Define the business problem: an unclear offer, inconsistent presentation, a new audience or a genuine change in direction. Avoid treating a visual refresh as the answer to every positioning issue."
    },
    {
      title: "Where will the identity be used?",
      body: "Prioritise actual touchpoints and production requirements. Physical printing, screen layouts and recurring content templates need to be considered before final file delivery."
    },
    {
      title: "Who will maintain the brand?",
      body: "Agree decision-makers, review stages and the people using the assets. Guidelines should explain the decisions a designer, marketer or supplier needs to repeat."
    }
  ],
  deliverables: [
    {
      title: "Positioning and creative direction",
      body: "Audience, message, differentiating evidence and visual reference territories."
    },
    {
      title: "Identity and applications",
      body: "Scoped logo, type, colour and representative brand touchpoints."
    },
    {
      title: "A usable handover",
      body: "Agreed asset formats, templates and practical usage guidance."
    }
  ],
  example: {
    title: "Look at an existing identity system",
    brief: "House of Kolam is a real branding project in the studio portfolio, built around a culinary identity and the art of Kolam.",
    plan: "Explore the mark, typography, packaging and collateral together to see how one visual idea carries across different applications.",
    measure: "Evaluate the coherence and usefulness of the system; the portfolio does not claim unverified sales or revenue results."
  },
  faqs: [
    [
      "Can we commission only a logo?",
      "Yes, through a focused logo-design brief. A broader identity is useful when the business also needs consistent typography, layout and applications."
    ],
    [
      "Will you rename our business?",
      "Naming, research and clearance are distinct tasks. If naming is required, the scope and specialist checks are agreed separately."
    ],
    [
      "Can you work with an existing identity?",
      "Yes. We can assess what should be retained, clarified or extended before deciding whether a complete redesign is warranted."
    ]
  ],
  related: [
    "brand-strategy-agency-kolkata",
    "logo-design-agency-kolkata",
    "brand-film-production-kolkata",
    "web-design-agency-kolkata"
  ],
  reading: [
    "brand-authenticity-strategy"
  ]
};

export const depth: ServiceDepth = {
goal:"Give the business a recognisable identity that communicates its character and stays coherent across the everyday things customers see and use.",
question:"What should people recognise before they read the name?",
guide:[
["Start with the character of the business","A brand identity should have a reason behind its visual choices. Discuss the audience, experience, category conventions and the qualities the business can credibly express. This creates a basis for judging concepts beyond personal preference. A direction can feel distinctive while still making the offer understandable to someone encountering the business for the first time."],
["Design a system, not an isolated mark","Typography, colour, composition, imagery and language need to work together. The logo is important, but customers often meet the brand through a menu, package, sign or social post. Develop a few meaningful applications alongside the identity so the team can see whether the direction behaves consistently beyond a presentation cover or a carefully controlled mockup."],
["Test the ordinary uses","An identity needs to survive small sizes, single-colour printing and content that was not created by the original designer. Review practical applications early: a narrow sign, an invoice, a busy package or a mobile profile image. These checks expose fragile decisions before the business invests in production and help establish rules that staff can use confidently."],
["Make launch a manageable change","A rollout involves replacing old assets, coordinating suppliers and deciding what needs to change first. Create an application inventory and identify the people who will implement each part. A phased launch may be appropriate when packaging, signage and digital updates have different lead times. The identity handover should support that reality rather than ending at a collection of unexplained files."]],
evidence:["House of Kolam is an existing studio identity project you can inspect. The presentation shows the visual system and applications; it does not establish a revenue result or customer growth figure.","For your brief, the evidence should connect the agreed brand character with concept decisions and practical applications. Review the work in real formats and sizes rather than judging only the most polished presentation image."],
handover:"Receive the agreed logo variants, colour values, typography guidance and application files. Confirm font licences and production specifications with the relevant suppliers, with a named owner for keeping the approved master assets organised."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Branding Agency Kolkata",
  opening: "Our branding agency in Kolkata helps teams establish an identity they can use across packaging, presentations and digital channels. We agree what the brand needs to communicate, which applications have to work at launch and who will maintain the system.",
  brief: "Send your launch date, existing brand materials and the first places the new identity needs to appear.",
};
