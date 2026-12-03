import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "logo-design-agency-kolkata",
  name: "Logo Design",
  title: "Logo Design Agency Kolkata",
  family: "Brand & social",
  description: "Logo design agency Kolkata for distinctive marks, wordmarks and practical logo systems. Plan scale, legibility, file formats and usage guidance.",
  hero: [
    "A simple mark.",
    "A considered beginning."
  ],
  intro: "Kolkata businesses commissioning a logo need a mark that remains recognisable in the places it will actually appear. We develop the idea, typography and supporting variations around the brief, then test legibility, scale and production use before handover.",
  insight: {
    title: "A logo should survive outside the presentation slide.",
    paragraphs: [
      "A refined symbol can fail when reduced to a small avatar, reproduced in a single colour or placed on packaging. The intended applications should influence the design work early. We test relevant sizes and backgrounds rather than relying only on a large mockup.",
      "The mark also needs a clear role in the wider identity. A wordmark, symbol and combination lockup may serve different uses, but unnecessary versions create inconsistency. We define which files should be used where and explain any font or asset licensing dependencies."
    ]
  },
  decisions: [
    {
      title: "What should the mark communicate?",
      body: "Agree the business context, audience and desired character. References are used to discuss direction rather than to imitate another organisation’s identity."
    },
    {
      title: "Which applications are non-negotiable?",
      body: "Identify the website, social profile, packaging, signage or print requirements. Check the mark against those constraints, including one-colour use where relevant."
    },
    {
      title: "What needs to be handed over?",
      body: "Specify vector and raster formats, approved variations, colour references and basic usage rules. Trademark clearance and font licensing require their own appropriate checks."
    }
  ],
  deliverables: [
    {
      title: "Direction and concept development",
      body: "A brief-led design approach with the agreed presentation and review stages."
    },
    {
      title: "A tested logo system",
      body: "Approved mark, lockups and relevant colour or monochrome variations."
    },
    {
      title: "Production-ready handover",
      body: "Agreed file formats and guidance on spacing, backgrounds and reproduction."
    }
  ],
  example: {
    title: "A mark used on both a label and a screen",
    brief: "An illustrative Kolkata food business needs a logo for small packaging labels and digital profiles.",
    plan: "Test the wordmark at practical label sizes, develop a suitable small-use variation and specify files for print and screen.",
    measure: "Review legibility and consistent reproduction across the agreed applications."
  },
  faqs: [
    [
      "Do you provide vector files?",
      "The agreed vector and raster deliverables are specified in the proposal and supplied at handover."
    ],
    [
      "Is trademark registration included?",
      "No. Legal clearance and registration are separate specialist tasks. We can identify where your team should arrange those checks."
    ],
    [
      "How many concepts and revisions are included?",
      "The concept presentation and review rounds are agreed before work begins; a new direction may require a revised scope."
    ]
  ],
  related: [
    "branding-agency-kolkata",
    "brand-strategy-agency-kolkata",
    "motion-graphics-agency-kolkata",
    "web-design-agency-kolkata"
  ],
  reading: [
    "brand-authenticity-strategy"
  ]
};

export const depth: ServiceDepth = {
goal:"Create a distinctive, usable mark with the variations and rules needed for the places your business will actually display it.",
question:"Will your logo work beyond its first presentation?",
guide:[
["Agree the job of the mark","Discuss the name, audience, category and practical uses before exploring symbols. A wordmark, monogram and illustrative mark each create different possibilities and constraints. References should help explain the desired character, not become instructions to reproduce another identity. The brief needs enough context to evaluate whether a concept feels appropriate as well as visually appealing."],
["Judge the idea before the mockup","A concept should make sense in a simple presentation before it appears on a dramatic sign or textured package. Review the relationship between symbol, lettering and spacing, and understand the reasoning behind it. Realistic applications are useful for testing; they should not distract from a weak core mark or imply that every shown production item is included in the project."],
["Test difficult conditions","Check small digital sizes, monochrome output, reversed colour and narrow spaces. Fine detail and subtle contrast can disappear in practical use. A family of approved lockups may solve those problems more effectively than forcing one arrangement everywhere. Review sample outputs with your likely production methods, especially where embroidery, signage or economical printing imposes physical limits on the design."],
["Clarify rights and responsibilities","Agree originality expectations, the scope of revisions and the assets supplied at completion. A design engagement should not be confused with a legal trademark clearance. If the business needs registration or formal availability advice, that requires the appropriate specialist review. Keeping those responsibilities clear helps prevent assumptions about what a finished artwork file establishes or permits."],
],
evidence:["The House of Kolam project contains an existing identity and logo applications that can be inspected at different scales. Review the mark alongside the surrounding visual system to understand how the elements work together.","For your project, concept rationale, small-size tests and a final export checklist provide reviewable evidence. The final delivery should show which variations are approved and how to avoid distortion or inconsistent colour use."],
handover:"Specify vector and raster formats, colour and monochrome versions, clear-space rules and minimum-size guidance. Keep a master folder with readable filenames and confirm any font or third-party asset licences needed for continued business use."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Logo Design Agency Kolkata",
  opening: "Our logo design agency in Kolkata develops marks for the places your customers will actually see them. We agree requirements for small screens, printing, signage and dark or light backgrounds, then define the files and usage guidance in the handover.",
  brief: "Send the brand name, any existing assets and the smallest or most demanding places the logo needs to work.",
};
