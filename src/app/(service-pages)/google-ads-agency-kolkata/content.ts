import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "google-ads-agency-kolkata",
  name: "Google Ads",
  title: "Google Ads Agency in Kolkata",
  family: "Paid advertising",
  description: "Google Ads management in Kolkata for Search, Shopping and PPC lead generation, with conversion tracking and campaign reviews.",
  hero: [
    "Reach buyers while they’re searching.",
    "See how we plan Google Ads."
  ],
  intro: "Get in front of people already looking for what you sell. We manage Google Search campaigns for Kolkata businesses and assess Shopping for online stores. We connect each campaign to the landing page, call, enquiry or purchase it needs to drive.",
  insight: {
    title: "Turn the right searches into enquiries.",
    paragraphs: [
      "A Kolkata fit-out company could bid for “office fit-out Salt Lake”, exclude job and course searches, and send buyers to a page with relevant work and a quote form.",
      "Review the search terms and the quality of the enquiries together. Ask sales to flag suitable briefs, then check which campaigns are bringing them in."
    ]
  },
  decisions: [
    {
      title: "Which searches indicate a buying decision?",
      body: "Group terms by the job the customer wants done, their urgency and their buying stage. Check actual search-term reports after launch and refine negative keywords as irrelevant patterns emerge."
    },
    {
      title: "Which locations can you actually serve?",
      body: "Agree the service radius and how location settings will be reviewed. A Kolkata office does not automatically mean every enquiry from West Bengal is commercially useful."
    },
    {
      title: "What should bidding learn from?",
      body: "Audit form, call and purchase events before treating them as primary conversions. Where your CRM supports it, discuss qualified-outcome feedback and attribution limits with the team managing sales."
    }
  ],
  deliverables: [
    {
      title: "Intent and exclusion map",
      body: "Keyword themes, initial negatives, location assumptions and campaign structure."
    },
    {
      title: "Message-to-page alignment",
      body: "Ad copy, asset recommendations and a landing-page review tied to each campaign."
    },
    {
      title: "Search quality reviews",
      body: "Conversion checks, search-term findings and budget decisions explained in plain language."
    }
  ],
  example: {
    title: "Separate a commercial requirement from general interest",
    brief: "An illustrative Kolkata fit-out business wants workplace projects rather than training enquiries or residential repair calls.",
    plan: "Split workplace requirements into focused ad groups, exclude training and job terms, and send traffic to a commercial fit-out brief rather than a generic homepage.",
    measure: "Compare qualified project enquiries, quoted opportunities and acquisition cost by search theme."
  },
  faqs: [
    [
      "Should we start with Search or Performance Max?",
      "For a Kolkata service business with a clear offer, Search can be a good first test because you can review the searches that drove clicks. For an online shop, check the product feed and purchase tracking before testing Shopping or Performance Max."
    ],
    [
      "Can you work with our existing account?",
      "Yes. We first review access, historical campaign changes, conversion definitions and existing exclusions before changing live settings."
    ],
    [
      "Why are my Google Ads leads coming from outside Kolkata?",
      "Check the campaign’s location settings and the locations customers actually enter on forms. If you only serve people in and around Kolkata, review whether the campaign should target people present in the area. Confirm serviceability with a locality or PIN-code field."
    ],
    [
      "What does Google Ads management cost in Kolkata?",
      "The fee depends on account size, the number of offers or locations and the tracking or feed work needed. The media budget is paid separately to Google. For a quote, share your target areas, monthly budget range and the types of leads or sales you want."
    ]
  ],
  related: [
    "paid-ads-agency-kolkata",
    "local-seo-packages-for-small-business",
    "ecommerce-seo-retainer-pricing"
  ],
  reading: [
    "what-is-local-search-engine-marketing",
    "how-to-do-keyword-research"
  ],
  sources: [
    {
      title: "Google Ads campaign and ad formats",
      url: "https://support.google.com/google-ads/answer/1722124"
    }
  ]
};

export const depth: ServiceDepth = {
goal:"Reach people expressing relevant demand and give them a clear route to the right offer, while keeping search intent, cost and lead quality visible.",
question:"Are you paying for demand you can actually serve?",
guide:[
["Read the intent behind the query","A service enquiry, a job search and a request for training can share words while representing completely different needs. Build the campaign around the customer’s task and review search terms where available. Keyword lists are a starting point; the business needs a routine for identifying unsuitable intent and deciding whether to exclude it or change the message."],
["Match each promise to a page","A narrow advert should not send someone to a homepage that makes them search again. Choose a destination with the relevant service, eligibility details and a clear contact route. If different campaigns imply different offers, make sure those differences are reflected truthfully on the page. Consistency makes it easier to interpret the response and improves the experience after the click."],
["Define a meaningful conversion","A form opening, a click on a phone number and a verified qualified enquiry are not interchangeable. Agree what can be measured reliably and how duplicate or unsuitable contacts will be handled. Where sales follow-up happens offline, the team needs a practical way to feed quality information back into review rather than judging success entirely by the cheapest recorded action."],
["Control the experiment","Geography, scheduling, campaign structure and budget should reflect the actual service area and capacity. Review changes with enough context to avoid reacting to a small, noisy sample. A clear account structure helps identify what generated interest and where waste may be occurring. Optimisation should follow evidence about intent and commercial value rather than chasing a headline click-through rate."]],
evidence:["Useful project evidence includes an intent map, negative-intent review, landing-page checklist and a tested conversion definition. These reveal the decisions behind the account rather than presenting a busy dashboard as proof of strategy.","Future results should include the reporting period, spend, conversion definition and feedback on enquiry quality. Claims about return need a stated revenue source and attribution method, especially when the sales process continues outside the website."],
handover:"Keep ownership of the advertising account, approved ads and measurement documentation. Record the reason for major exclusions and structural decisions so another team member can understand the account without rebuilding its history from scratch."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Google Ads Agency Kolkata",
  opening: "Our Google Ads agency in Kolkata helps businesses reach people already searching for a relevant offer. We review query intent, landing pages and conversion tracking, then agree the campaign structure and the enquiries or sales you want to evaluate.",
  brief: "Send priority offers, target areas, a rough media budget and any account or tracking problems you already know about.",
};
