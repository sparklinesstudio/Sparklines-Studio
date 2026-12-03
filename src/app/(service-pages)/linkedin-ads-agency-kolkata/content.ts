import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "linkedin-ads-agency-kolkata",
  name: "LinkedIn Ads",
  title: "LinkedIn Ads Agency in Kolkata",
  family: "Paid advertising",
  description: "LinkedIn Ads agency Kolkata for B2B campaign strategy, buying-group messaging, lead forms and qualified pipeline measurement. Connect campaigns to sales.",
  hero: [
    "Reach the right roles.",
    "Start better conversations."
  ],
  intro: "Reach the people who influence a B2B purchase. We build LinkedIn Ads for Kolkata software, industrial and professional services teams and connect campaign responses to sales-ready enquiries and meetings.",
  insight: {
    title: "Give the buying group a reason to reply.",
    paragraphs: [
      "A Salt Lake SaaS team could offer operations leads a workflow checklist and invite companies with an active requirement to a tailored demo.",
      "Agree with sales on company fit and the signs of an active buying project. Review the cost of meetings that actually happen alongside the cost of form submissions."
    ]
  },
  decisions: [
    {
      title: "Who influences the decision?",
      body: "Describe company characteristics, relevant functions and seniority alongside the problem being solved. Review potential audience scale before fragmenting a campaign into very narrow segments."
    },
    {
      title: "What is worth exchanging details for?",
      body: "Use an offer that helps the target role make progress: a practical benchmark, a focused guide or a useful product discussion. A broad company brochure may not earn the same response."
    },
    {
      title: "What happens after the form?",
      body: "Agree the fields, consent wording, lead routing and sales follow-up. Discuss CRM reconciliation before evaluating the channel only through on-platform lead cost."
    }
  ],
  deliverables: [
    {
      title: "Buying-group and offer map",
      body: "Audience hypotheses, role-specific messages and campaign-stage recommendations."
    },
    {
      title: "Campaign-ready assets",
      body: "Agreed ads, document or landing-page requirements and lead-form setup."
    },
    {
      title: "Pipeline review",
      body: "Lead quality, follow-up outcomes and campaign decisions connected to the sales cycle."
    }
  ],
  example: {
    title: "A more useful invitation for an enterprise buyer",
    brief: "An illustrative Salt Lake SaaS team wants conversations with operations leaders rather than general software downloads.",
    plan: "Build an operational workflow guide, test role-specific ads and offer a focused demonstration to respondents who match the agreed requirements.",
    measure: "Track accepted leads, meetings held and sales-stage progression alongside media cost."
  },
  faqs: [
    [
      "When is LinkedIn Ads worth the budget for a Kolkata B2B company?",
      "Consider it when you can describe the companies and roles involved in a sale, offer something useful to those buyers, and follow up promptly. Use deal margin and the rate at which sales meetings close to decide what you can afford to pay for a meeting."
    ],
    [
      "Can you target named companies?",
      "We can assess company-based audience options and the data or permissions required. Reach and matching depend on the platform and the quality of your inputs."
    ],
    [
      "How do you report a long sales cycle?",
      "We separate immediate campaign response from later CRM outcomes and agree how to review influenced and directly attributed opportunities."
    ]
  ],
  related: [
    "b2b-saas-seo-agency-pricing",
    "saas-video-agency-kolkata",
    "personal-branding-agency-kolkata",
    "paid-ads-agency-kolkata"
  ],
  reading: [
    "b2b-saas-marketing-funnel"
  ],
  sources: [
    {
      title: "LinkedIn campaign planning",
      url: "https://business.linkedin.com/advertise/ads/how-to-advertise-on-linkedin"
    }
  ]
};

export const depth: ServiceDepth = {
goal:"Reach a commercially relevant professional audience with a specific proposition, giving your sales team useful context rather than a list of loosely related contacts.",
question:"Why should this professional give you their attention?",
guide:[
["Define the account and role","An industry label is rarely enough to describe the ideal buyer. Establish company characteristics, the role involved in the decision and the problem that role is trying to solve. A narrow audience still needs sufficient opportunity to support a useful test. The brief should explain why the selected group is relevant instead of assuming professional targeting makes every response qualified."],
["Offer something worth the interruption","A practical guide, event, diagnostic or product conversation needs a clear value exchange. Explain what the person will receive and whether it is appropriate to their stage of evaluation. Broad claims about transformation are easy to ignore. Specific insight and an honest description of the next step give the audience a better reason to respond than a generic invitation to learn more."],
["Make sales follow-up coherent","The person following up should know which advert and offer generated the response. Agree what is delivered automatically, what the first conversation covers and how unsuitable contacts are identified. A useful form collects enough context for that process without becoming a full procurement questionnaire. Poor follow-up can make a sound campaign appear ineffective and waste the audience’s initial interest."],
["Set expectations for the buying cycle","An enterprise contact may need several conversations and internal approvals before a purchase. Review qualified responses and progression using definitions agreed with sales. Separate the cost of a form submission from the cost of a genuine opportunity. Attribution remains limited when decisions happen across channels, so reporting should make the source of each claim and the observation window clear."]],
evidence:["Review an account-and-role hypothesis, the offered resource and a follow-up map. These show whether the campaign is built around a real buying situation rather than job-title targeting alone.","A future case study should include the audience definition, spend and sales qualification rules. Pipeline claims need an explained connection to the campaign and should distinguish influenced opportunities from directly sourced business."],
handover:"Keep targeting decisions, approved offers, lead definitions and sales feedback together. Ensure the team can trace a contact to the resource requested, with appropriate access to campaign records and a clear owner for follow-up."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "LinkedIn Ads Agency Kolkata",
  opening: "Our LinkedIn Ads agency in Kolkata helps B2B teams decide which accounts and buying roles deserve paid coverage. We work backward from a qualified meeting to the offer, creative, form and follow-up your sales team can support.",
  brief: "Bring your target roles or account criteria, available proof and the questions sales asks when qualifying a new lead.",
};
