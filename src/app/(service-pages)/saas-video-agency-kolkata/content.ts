import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "saas-video-agency-kolkata",
  name: "SaaS Video",
  title: "SaaS Video Agency Kolkata",
  family: "Film & motion",
  description: "SaaS video agency in Kolkata for product demos, explainer videos, launch films and onboarding content. Help buyers understand your software and its value.",
  hero: [
    "Less interface noise.",
    "More product understanding."
  ],
  intro: "Kolkata SaaS teams need product videos that connect a customer problem to a useful product moment. We choose a focused workflow, write the explanation around it and plan the screen capture or animation required to make the value understandable.",
  insight: {
    title: "A demo is not a tour of every menu.",
    paragraphs: [
      "The strongest product sequence usually follows a task the buyer recognises. We establish the starting problem, show the relevant action and explain the result without making the viewer learn the whole application at once. A feature list and an outcome-led demonstration are different briefs.",
      "The interface version matters. We agree which screens are approved, how sample data will be prepared and whether future product changes are likely to require new capture. Sensitive customer information should not enter the recording set."
    ]
  },
  decisions: [
    {
      title: "Which workflow earns its place?",
      body: "Choose a task tied to buyer value. Keep setup, action and outcome clear enough for someone unfamiliar with the application."
    },
    {
      title: "What is real capture and what is an illustration?",
      body: "Agree the role of interface recordings, rebuilt screens and conceptual animation so the final asset does not misrepresent functionality."
    },
    {
      title: "Where does the video sit in the journey?",
      body: "Distinguish a launch introduction, sales demo and onboarding tutorial. Each assumes a different level of product knowledge."
    }
  ],
  deliverables: [
    {
      title: "Product demo videos",
      body: "Benefit-led walkthroughs that pair real interface recordings with a clear narrative for prospective buyers."
    },
    {
      title: "SaaS explainer films",
      body: "A concise introduction to the problem, your approach and the value of your software."
    },
    {
      title: "Launch & feature videos",
      body: "Launch films, feature announcements and short cutdowns for websites, email and social channels."
    },
    {
      title: "Onboarding & education",
      body: "Task-based tutorials and getting-started videos that help customers take their next step."
    }
  ],
  example: {
    title: "Show one useful reporting task",
    brief: "An illustrative Kolkata SaaS product helps operations teams turn input data into a reviewable report.",
    plan: "Prepare safe sample data, show the key decisions and connect the output with the business task it supports.",
    measure: "Review demo comprehension, useful product enquiries and the intended next-step behaviour."
  },
  faqs: [
    [
      "Do you need access to our product?",
      "A demo workspace, product walkthrough or approved screen recordings help us represent your software accurately. We agree on safe demo data before recording."
    ],
    [
      "Can you work with a product that has not launched?",
      "Yes. We can build from approved design files or a staging environment, with clear sign-off on what the video represents."
    ],
    [
      "Can you make sales and onboarding versions?",
      "Yes. We can plan a shared asset library and create separate scripts and edits for acquisition, sales enablement and customer education."
    ]
  ],
  related: [
    "explainer-video-production-kolkata",
    "b2b-saas-seo-agency-pricing",
    "linkedin-ads-agency-kolkata",
    "motion-graphics-agency-kolkata"
  ],
  reading: [
    "b2b-saas-marketing-funnel"
  ]
};

export const depth: ServiceDepth = {
goal:"Make a software product’s value tangible by showing one meaningful workflow, the problem it solves and the next action a suitable buyer can take.",
question:"Can a buyer see the value before booking a demo?",
guide:[
["Choose a recognisable workflow","A feature tour often follows the navigation menu instead of the customer’s task. Pick a use case with a clear starting point and outcome: preparing a report, approving a request or resolving an operational bottleneck. The viewer should understand why the workflow matters before being asked to admire the interface or learn unfamiliar product terminology."],
["Prepare a trustworthy demo environment","Use representative sample data and remove confidential information before recording. Agree the product version and feature availability with the team. A polished interface animation should not imply that a proposed function already exists. Keep a record of the screens used so a later release can trigger a focused update instead of a complete remake."],
["Match the film to the buying stage","An awareness film introduces the problem; a product explanation shows the mechanism; a detailed walkthrough supports evaluation. Trying to combine all three can make the opening slow and the demonstration shallow. Plan the intended placement, audience familiarity and next action before deciding the level of technical detail that belongs in the sequence."],
["Plan for product change","Software interfaces evolve. Modular scenes, reusable motion components and a maintained script make revisions more manageable. Discuss which parts are likely to change and whether editable files are needed. The initial scope should distinguish routine export variations from rebuilding a sequence after a major product redesign or change in the underlying workflow."]],
evidence:["A product-specific storyboard and approved screen sequence provide useful evidence of understanding. Generic studio footage can show finishing style, but cannot prove expertise in an interface or workflow that has not been reviewed.","Ask for a scene-to-feature checklist, a timed rough cut and confirmation from the product owner. These checks help catch inaccurate labels and unsupported claims before the final soundtrack and motion are completed."],
handover:"Keep the final film, captions, script and product-version notes together. Agree whether clean UI recordings and editable motion scenes are included, enabling your team to assess exactly what needs updating after a release."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "SaaS Video Agency Kolkata",
  opening: "Our SaaS video agency in Kolkata helps product teams show a workflow buyers need to see before scheduling a demo. We agree the product state, sample data and feature claims for the recording, then plan versions for sales, launch or onboarding.",
  brief: "Share the workflow, target viewer, demo environment and the next action you want the viewer to take.",
};
