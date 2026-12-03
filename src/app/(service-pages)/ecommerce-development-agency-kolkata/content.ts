import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "ecommerce-development-agency-kolkata",
  name: "Ecommerce Development",
  title: "Ecommerce Development Agency Kolkata",
  family: "Web & commerce",
  description: "Ecommerce development agency in Kolkata for online stores, product pages, catalogue setup and checkout journeys, designed for mobile shoppers and your operations.",
  hero: [
    "Make choosing easier.",
    "Make buying work."
  ],
  intro: "Kolkata ecommerce businesses need a store that keeps product information, checkout and daily operations connected. We plan catalogue structure, payment and fulfilment requirements together so the launch reflects how the business will actually sell and maintain its range.",
  insight: {
    title: "The store is part of an operating system.",
    paragraphs: [
      "Variants, inventory, delivery rules and customer communication all affect the purchase experience. We document these requirements before recommending a theme, platform or custom integration. A beautiful product grid cannot compensate for unclear stock or a broken checkout.",
      "Migration adds another layer. Product data, customer records, existing URLs and integrations need an explicit plan and validation. We agree what transfers, what changes and how old destinations should behave after launch."
    ]
  },
  decisions: [
    {
      title: "How is the catalogue structured?",
      body: "Define categories, variants, product attributes and the information needed to choose. Keep the model practical for staff to update."
    },
    {
      title: "How does an order move through the business?",
      body: "Map payments, shipping, stock handling, returns information and customer notifications. Identify responsibilities and external service costs."
    },
    {
      title: "What needs testing before launch?",
      body: "Run representative purchase journeys, including relevant device, payment and order scenarios. Check migrated data and redirect destinations where applicable."
    }
  ],
  deliverables: [
    {
      title: "Store design & development",
      body: "Responsive storefronts with category navigation, collection pages and reusable product templates."
    },
    {
      title: "Product & catalogue setup",
      body: "Product attributes, variations and collections organised to make discovery and management easier."
    },
    {
      title: "Payments & shipping integrations",
      body: "Configure supported payment and fulfilment services around your market and operational needs."
    },
    {
      title: "Measurement & handover",
      body: "Agreed ecommerce events, content training and launch checks for your team."
    }
  ],
  example: {
    title: "Move a catalogue into a dependable checkout journey",
    brief: "An illustrative Kolkata retailer takes orders manually but wants a manageable online store.",
    plan: "Structure the product data, agree delivery rules and test the order process from the product page through the team’s fulfilment workflow.",
    measure: "Verify complete orders, correct operational information and a maintainable catalogue."
  },
  faqs: [
    [
      "Can you build a Shopify store?",
      "Shopify can be an option depending on your requirements. We review catalogue complexity, integrations, regional support and budget before recommending a platform."
    ],
    [
      "Can you migrate an existing store?",
      "We can scope a migration after auditing products, customers, URLs and integrations. Redirect planning and data validation are included where agreed."
    ],
    [
      "Are payment fees included?",
      "Payment processing, platform subscriptions and third-party app fees are separate recurring costs. We identify expected dependencies during scoping."
    ]
  ],
  related: [
    "ecommerce-seo-retainer-pricing",
    "product-video-production-kolkata",
    "google-ads-agency-kolkata",
    "website-development-agency-kolkata"
  ],
  reading: [
    "choose-website-framework-for-business",
    "how-to-do-keyword-research"
  ]
};

export const depth: ServiceDepth = {
goal:"Create an online shop with a clear product journey and manageable operations, connecting browsing, ordering and post-purchase responsibilities in one coherent system.",
question:"Can customers buy confidently and can your team fulfil it?",
guide:[
["Understand the catalogue first","Products with sizes, custom options, bundles or limited availability need different structures. Map the actual catalogue and how the team updates it before choosing page templates. Product information should support comparison and selection. A shop that looks finished with three demonstration items may become difficult to operate once the real variants, images and inventory rules are introduced."],
["Connect purchase and operations","Shipping coverage, delivery charges, taxes and payment methods affect the journey and the back office. Confirm the business rules and the providers responsible for each function. Development should implement those agreed rules rather than inventing policy wording. Exceptions such as an unavailable delivery area or a failed payment need a clear customer-facing response and a practical route for staff to resolve them."],
["Design for confidence","A product page needs accurate details, useful imagery and visible information about delivery and returns. The cart and checkout should make quantities, variants and totals understandable. Test on mobile with representative products and addresses. Reducing uncertainty is often more valuable than adding decorative interaction, particularly when a customer is checking the final amount or trying to understand whether an item will fit their needs."],
["Rehearse the full order lifecycle","A test order should cover confirmation, inventory updates, fulfilment and the agreed refund or cancellation process. The team needs to know where an order appears and what happens next. Plan migration and URL handling if the store already exists. Launch is stronger when staff have practised the operational workflow rather than discovering it through the first customer complaint."],
],
evidence:["Inspect a representative catalogue setup, a test checkout and the order-processing checklist. These demonstrate working behaviour. Payment and delivery integrations should be verified in the appropriate test environment before any live transaction is attempted.","A future store case study should explain catalogue complexity, the previous problem and the implemented workflow. Revenue or conversion claims need comparable periods and context for promotions, product availability and traffic sources."],
handover:"Provide guidance for products, variants, fulfilment, returns and access management. Document the third-party services and ongoing charges the business is responsible for, with a clear support route for operational issues after launch."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Ecommerce Development Agency Kolkata",
  opening: "Our ecommerce development agency in Kolkata builds stores around how your catalogue, checkout and fulfilment actually work. We agree the product data, integrations and order scenarios that need testing so the people running the store can take it over with confidence.",
  brief: "Send your platform, catalogue size, shipping and payment needs, plus any migration or launch deadline.",
};
