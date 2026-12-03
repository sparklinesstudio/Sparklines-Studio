import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "motion-graphics-agency-kolkata",
  name: "Motion Graphics",
  title: "Motion Graphics Agency Kolkata",
  family: "Film & motion",
  description: "Motion graphics agency in Kolkata creating animated explainers, brand motion, kinetic typography and social animations, from storyboard to final delivery.",
  hero: [
    "Give the idea rhythm.",
    "Make the explanation move."
  ],
  intro: "Kolkata teams commissioning motion graphics need design that helps an idea make sense in time. We plan the visual sequence, typography and sound around the message, then animate a coherent system rather than adding movement to every available element.",
  insight: {
    title: "Timing is part of the design.",
    paragraphs: [
      "A label needs time to be read, an interface change needs visual emphasis and a transition should show how ideas connect. We review that logic through storyboards and style frames before committing to detailed animation.",
      "Existing identity assets can provide a useful starting point, but not every logo or illustration arrives in an animation-ready format. We review source files, brand constraints and any rebuilding work during scoping."
    ]
  },
  decisions: [
    {
      title: "What should movement clarify?",
      body: "Identify the product moment, sequence or relationship that benefits from animation. Keep motion purposeful rather than decorative."
    },
    {
      title: "Which design rules should remain consistent?",
      body: "Agree typography, illustration, colour and transition behaviour so related assets feel like one system."
    },
    {
      title: "What production assets are ready?",
      body: "Review vector artwork, fonts, interface screens, voiceover and licensing dependencies before estimating animation effort."
    }
  ],
  deliverables: [
    {
      title: "Animated explainers",
      body: "Script, storyboard, illustration and animation that turn an unfamiliar concept into a clear story."
    },
    {
      title: "Brand motion systems",
      body: "Logo animation, transitions, title treatments and reusable motion rules built around your identity."
    },
    {
      title: "Product & interface animation",
      body: "Screen-led sequences and product walkthroughs that focus attention on the moments that matter."
    },
    {
      title: "Social & campaign assets",
      body: "Kinetic typography, launch teasers and platform-specific edits for your campaign."
    }
  ],
  example: {
    title: "Explain a product sequence",
    brief: "An illustrative Kolkata software team needs to show how information moves through three connected steps.",
    plan: "Use a clear visual hierarchy, preserve orientation between steps and allow enough time for essential labels to be read.",
    measure: "Assess whether viewers can describe the process and understand the next action."
  },
  faqs: [
    [
      "What does a motion graphics project include?",
      "Scope can include scripting, storyboards, style frames, animation, sound design and exports. Voiceover, illustration complexity and source-file handover are agreed in the proposal."
    ],
    [
      "Can you animate our existing brand assets?",
      "Yes. We can work from your logo, typography, illustrations and brand guidelines, after checking that the files are suitable for animation."
    ],
    [
      "What work is shown in the gallery?",
      "The masonry gallery draws from our existing video library. We discuss animation references and your proposed visual style separately before production."
    ]
  ],
  related: [
    "explainer-video-production-kolkata",
    "saas-video-agency-kolkata",
    "logo-design-agency-kolkata",
    "social-media-video-production-kolkata"
  ],
  reading: [
    "b2b-saas-marketing-funnel"
  ],
  gallery: "motion"
};

export const depth: ServiceDepth = {
goal:"Use movement to make an idea easier to follow, giving typography, diagrams and brand elements a consistent behaviour across the places they appear.",
question:"What should movement help people understand?",
guide:[
["Give animation a job","A moving element can direct attention, show a sequence or explain how parts connect. Pick that purpose before choosing effects. A product process might benefit from a diagram, while a brand launch might need a typographic rhythm. Movement becomes more memorable when it supports the subject instead of competing with it."],
["Build the visual grammar","Agree type scale, colour, illustration treatment and motion references together. Easing, transitions and the way objects enter the frame contribute to the brand’s character. A few approved style frames help the team make consistent choices across a longer sequence, rather than treating every scene as an unrelated experiment with a different visual language."],
["Time the explanation","An animatic places rough scenes against the intended voiceover or soundtrack. This exposes crowded moments before detailed animation begins. Important labels need enough time to read, and technical diagrams need clear orientation. If a scene contains too much information, the best fix may be a simpler script rather than faster motion."],
["Design for reuse","A launch film, presentation and social loop can share a motion system when its components are planned sensibly. Discuss whether your team needs reusable title cards, transparent overlays or editable templates. Export formats, fonts and software requirements should be agreed early so the handover works for the people expected to use it."]],
evidence:["Review style frames and an animatic to assess the proposed visual system. The existing film library can inform mood, but mixed live-action footage should not be presented as a dedicated animation case study.","For production, compare approved frames with the final motion and inspect readability, timing and consistency. A clear asset list should identify what is original, supplied or separately licensed for the project."],
handover:"Specify resolution, frame rate, alpha-channel needs and editable source requirements. Include font and plugin dependencies for templates, plus a short usage guide so future adaptations retain the approved timing and visual rules."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Motion Graphics Agency Kolkata",
  opening: "Our motion graphics agency in Kolkata helps teams explain an idea through animation, diagrams or typography. We agree the visual approach and timing before production, then scope the versions and files needed for your film, site or campaign.",
  brief: "Send the script or key message, runtime, channel requirements and available brand assets.",
};
