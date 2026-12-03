import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "product-video-production-kolkata",
  name: "Product Videos",
  title: "Product Video Production Kolkata",
  family: "Film & motion",
  description: "Product video production Kolkata for demonstrations, feature stories and ecommerce assets. Explain use, scale and detail with planned visuals.",
  hero: [
    "Show the detail.",
    "Make the value obvious."
  ],
  intro: "Kolkata product businesses need video that helps someone understand what an item does and whether it suits them. We plan demonstrations, close-ups and use cases around purchasing questions rather than relying only on attractive beauty shots.",
  insight: {
    title: "A demonstration should remove a real uncertainty.",
    paragraphs: [
      "For one product, the useful detail may be size or capacity; for another, it may be setup, texture or a mechanical action. We collect those questions from product and sales teams before building the shot list. This makes the filming brief more specific than simply asking for a premium-looking video.",
      "The product, props and preparation matter. Samples should match the version being sold, surfaces and packaging need to be camera-ready, and any demonstrated result should be achievable. We agree responsibility for samples, claims and preparation in the production plan."
    ]
  },
  decisions: [
    {
      title: "Which buying question should each shot answer?",
      body: "Map features to visible demonstrations. Distinguish a genuine scale reference, a use case and a decorative shot so the sequence communicates more than appearance."
    },
    {
      title: "What needs to be prepared for the shoot?",
      body: "Check samples, colour variants, props, supporting hands or talent and required locations. Identify any reset, cleaning or assembly time before scheduling the session."
    },
    {
      title: "How will the assets be used?",
      body: "Plan a main demonstration and any product-page, marketplace or advertising variants. Framing, text placement and captions should suit their actual destination."
    }
  ],
  deliverables: [
    {
      title: "Product demonstration brief",
      body: "Buying questions, claims to approve and a detailed shot plan."
    },
    {
      title: "Purposeful capture",
      body: "Agreed close-ups, use sequences, lighting and product handling."
    },
    {
      title: "Channel-ready assets",
      body: "Edited demonstrations and scoped cutdowns, captions or still-frame requirements."
    }
  ],
  example: {
    title: "Answer a capacity question with a simple demonstration",
    brief: "An illustrative Kolkata homeware brand receives repeated questions about what fits inside a storage product.",
    plan: "Show realistic contents, a consistent scale reference and the opening mechanism. Keep beauty shots as supporting detail rather than the entire message.",
    measure: "Review the usefulness of the product-page asset and changes in the kinds of questions buyers ask."
  },
  faqs: [
    [
      "Do you provide props and models?",
      "Props, styling and talent can be scoped. We identify what the studio supplies and what your team needs to prepare."
    ],
    [
      "Can one shoot cover multiple products?",
      "Often, but the plan depends on lighting changes, variants, handling and the number of distinct demonstrations."
    ],
    [
      "Will you create paid-ad variants too?",
      "Yes, where agreed. An advert may need a different opening or offer from a product-page explanation."
    ]
  ],
  related: [
    "",
    "ecommerce-seo-retainer-pricing",
    "meta-ads-agency-kolkata",
    "social-media-video-production-kolkata"
  ],
  reading: [
    "brand-authenticity-strategy",
    "how-to-do-keyword-research"
  ]
};

export const depth: ServiceDepth = {
goal:"Make the product easier to understand and evaluate, showing its detail, use and context rather than relying on decorative movement alone.",
question:"What should a buyer understand after watching?",
guide:[
["Pick the buying hesitation","A product film can show scale, texture, assembly or a use case that photographs leave unclear. Choose the most important hesitation first. A skincare product may need application detail; a piece of furniture may need proportions in a room. This keeps the script connected to a real buying question."],
["Prepare the right sample","Supply a clean, production-ready sample and a spare when possible. Packaging damage, inconsistent labels and missing accessories become expensive problems under close lighting. Confirm any prototype differences before filming so the finished edit does not imply that an unavailable feature is already part of the product being sold."],
["Design the sequence","A useful sequence introduces the object, demonstrates the feature and shows its relevance. Macro shots can reveal materials, but need wider views for orientation. Plan hands, surfaces and props around actual use. Styling should support the product’s character without distracting from the detail the viewer came to inspect."],
["Keep the claims defensible","Performance claims, comparisons and before-and-after demonstrations need supporting evidence supplied by the business. We can show how a feature works without inventing a benefit. Agree required disclaimers and representative conditions early, especially when the same footage will appear on a product page, marketplace listing and an advertisement."]],
evidence:["The food, hospitality and lifestyle films provide existing references for close detail, texture and composition. They demonstrate visual treatment, not a promise about your product’s advertising performance.","Ask for a shot list that connects every priority feature to a specific demonstration. A sample approval and claim checklist should be completed before production commits to a treatment."],
handover:"Request product names or SKU references in the export list, clean versions where needed and agreed crops for your selling channels. Record which claims and packaging version appear in the film so later updates stay accurate."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Product Video Production Kolkata",
  opening: "Product video production in Kolkata for ecommerce teams that need to show what an item does, how it fits or why its details matter. We agree the demonstrations, products and placements before shooting a master and any agreed cutdowns.",
  brief: "Send the product list, sample availability and one question a buyer needs the video to answer. Include the placements and aspect ratios you need.",
};
