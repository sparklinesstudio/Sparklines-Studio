import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "explainer-video-production-kolkata",
  name: "Explainer Videos",
  title: "Explainer Video Production Kolkata",
  family: "Film & motion",
  description: "Explainer video production Kolkata for unfamiliar products, services and processes. Develop the script, storyboard and visual logic before animation.",
  hero: [
    "Untangle the idea.",
    "Bring the explanation to life."
  ],
  intro: "Kolkata teams selling an unfamiliar service or product need an explainer that helps the audience follow a clear argument. We develop the problem, useful change and next step before deciding how live action, design or animation should support the story.",
  insight: {
    title: "Clarity comes from the script, not the animation budget.",
    paragraphs: [
      "An explainer can become confusing when it introduces several audiences, too many features and an abstract metaphor at once. We choose one audience and one primary job for the film. Supporting details can become a second asset instead of making the opening explanation harder to follow.",
      "The storyboard is where the spoken and visual explanations need to work together. Showing an interface while the narration discusses an unrelated benefit creates unnecessary work for the viewer. We review each sequence for that alignment before production moves forward."
    ]
  },
  decisions: [
    {
      title: "What does the audience already understand?",
      body: "Establish the terms and concepts that need explanation. Avoid both unexplained jargon and a long introduction telling an expert audience what it already knows."
    },
    {
      title: "Which visual treatment helps the idea?",
      body: "Use an interface demonstration, illustration, real people or a combination when it clarifies the message. A fashionable style is not automatically the best explanatory device."
    },
    {
      title: "What should happen after the explanation?",
      body: "Agree the next step and viewing context. A sales presentation, onboarding flow and homepage introduction need different assumptions about attention and prior knowledge."
    }
  ],
  deliverables: [
    {
      title: "Script and message structure",
      body: "A defined audience, narrative outline and approved spoken explanation."
    },
    {
      title: "Storyboard and style frames",
      body: "Visual sequence, on-screen text and the relationship between narration and image."
    },
    {
      title: "Finished explanation",
      body: "Agreed production, sound, captions and final exports."
    }
  ],
  example: {
    title: "Explain a process without explaining the whole company",
    brief: "An illustrative Kolkata service business needs to show how a new customer moves from enquiry to delivery.",
    plan: "Use one representative journey, explain the decisions at each stage and keep exceptions in a supporting resource rather than the main film.",
    measure: "Assess comprehension and the usefulness of the next step in the intended journey."
  },
  faqs: [
    [
      "How long should an explainer be?",
      "Long enough to complete its one job. The audience, complexity and viewing context determine the recommended duration."
    ],
    [
      "Can we change the script during animation?",
      "Changes are possible, but late structural revisions can affect schedule and cost. Script and storyboard approvals reduce that risk."
    ],
    [
      "Do you handle voiceover?",
      "Voiceover casting, recording, language and usage requirements can be included in the agreed scope."
    ]
  ],
  related: [
    "motion-graphics-agency-kolkata",
    "saas-video-agency-kolkata",
    "",
    "product-video-production-kolkata"
  ],
  reading: [
    "b2b-saas-marketing-funnel"
  ]
};

export const depth: ServiceDepth = {
goal:"Turn a complicated offer into a clear explanation that helps the right viewer understand the problem, the mechanism and the next step.",
question:"Where does your explanation lose people?",
guide:[
["Find the missing connection","Start with questions from sales conversations or support requests. People may understand what a product is yet struggle to see when they would use it. The script needs to bridge that gap. Explaining every feature in order usually creates an inventory, while following one recognisable problem creates a useful narrative."],
["Write for the first viewing","A viewer cannot reread a spoken sentence as easily as a paragraph. Use short statements, introduce unfamiliar terms in context and leave room for the picture to explain. Reading the draft aloud exposes awkward pacing. A timed script also helps decide whether the concept fits the proposed runtime before animation begins."],
["Choose the right visual mechanism","Live action, diagrams, interface capture and character animation solve different problems. A process may need a simple diagram; a physical interaction may be clearer on camera. We select the treatment around the explanation and available assets, then approve key frames so the finished piece feels connected to the brand."],
["Review meaning before polish","Approve the script, storyboard and rough timing before detailed animation or finishing. At each stage, ask an unfamiliar viewer to explain the message back in their own words. That feedback is more useful than asking whether they like the colour. Late structural changes affect illustrations, voiceover, captions and timing together."]],
evidence:["Review a storyboard against the script: each scene should explain a relationship, show a change or provide orientation. Decorative scenes can be challenged before they consume animation time.","A reviewable evidence pack includes the timed script, style frames and rough sequence. Mixed studio films can inform tone, while animation-specific references should be agreed separately for your brief."],
handover:"Include a transcript, captions and an approved glossary for product terms. Confirm whether source illustrations, animation files and alternative language versions belong in the handover, particularly when the explanation will need future updates."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Explainer Video Production Kolkata",
  opening: "Explainer video production in Kolkata for an offer buyers take too long to understand. Bring the question sales hears most. We’ll turn the answer into a script and visual plan, then agree animation, live action or screen capture around what has to be demonstrated.",
  brief: "Share the audience, one idea the viewer needs to understand and the materials you can provide. Include the publishing date.",
};
