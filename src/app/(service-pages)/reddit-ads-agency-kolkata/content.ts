import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "reddit-ads-agency-kolkata",
  name: "Reddit Ads",
  title: "Reddit Ads Agency in Kolkata",
  family: "Paid advertising",
  description: "Reddit Ads agency Kolkata for community-informed audience research, clear creative, conversion planning and measured tests for relevant products and services.",
  hero: [
    "Understand the conversation.",
    "Earn a useful response."
  ],
  intro: "Test Reddit Ads when your buyers already compare tools or discuss a specialist problem on Reddit. We help Kolkata software and niche ecommerce teams build a focused campaign and measure what visitors do after the click.",
  insight: {
    title: "Start with a problem the audience recognises.",
    paragraphs: [
      "A Kolkata software team selling abroad could find recurring complaints about a workflow and test one ad that shows how its product handles that task.",
      "Send visitors to a demo or trial that matches the ad. Agree what counts as a useful trial, such as completing the first workflow, and use that event to judge the test."
    ]
  },
  decisions: [
    {
      title: "Which conversations reveal a real problem?",
      body: "Look for repeated questions, evaluation criteria and reasons people reject alternatives. Translate that research into a useful advertising proposition without impersonating community members or fabricating endorsements."
    },
    {
      title: "What should the advert explain?",
      body: "Use a clear headline and an honest product demonstration or resource. Match the landing page to the claim so a curious visitor can assess it without hunting for basic information."
    },
    {
      title: "What is a proportionate experiment?",
      body: "Agree the audience hypotheses, creative variants, conversion event and budget limits. Review website behaviour and qualified responses before treating inexpensive traffic as commercial success."
    }
  ],
  deliverables: [
    {
      title: "Audience and conversation brief",
      body: "Community themes, keyword ideas, buyer objections and an assessment of channel fit."
    },
    {
      title: "A focused campaign test",
      body: "Agreed targeting, creative variants, landing-page checks and event setup."
    },
    {
      title: "An evidence-based recommendation",
      body: "Observed response, conversion quality and a reasoned decision to iterate, expand or stop."
    }
  ],
  example: {
    title: "Test a specialist tool with a credible use case",
    brief: "An illustrative Kolkata software business sells a workflow tool to an international technical audience.",
    plan: "Research relevant workflow discussions, produce a practical demonstration and compare a problem-led advert with a feature-led variation. Keep the trial journey clear.",
    measure: "Track engaged product evaluations and qualified trials rather than page visits alone."
  },
  faqs: [
    [
      "Can you guarantee placement inside a specific subreddit?",
      "No. Community-based audience targeting should not be confused with guaranteed placement within that community. We explain the selected targeting and placement options in the plan."
    ],
    [
      "Do you post fake recommendations as part of advertising?",
      "No. We plan identifiable advertising and useful creative. We do not manufacture customer discussions, reviews or community endorsements."
    ],
    [
      "Should a local-only Kolkata business use Reddit Ads?",
      "Only if the audience and commercial case support a test. Google Search or Meta may be a more practical starting point for some local offers."
    ]
  ],
  related: [
    "paid-ads-agency-kolkata",
    "saas-video-agency-kolkata",
    "b2b-saas-seo-agency-pricing",
    "google-ads-agency-kolkata"
  ],
  reading: [
    "brand-authenticity-strategy",
    "b2b-saas-marketing-funnel"
  ],
  sources: [
    {
      title: "Reddit audience targeting explained",
      url: "https://www.business.reddit.com/learning-hub/articles/everything-about-audience-targeting-reddit"
    }
  ]
};

export const depth: ServiceDepth = {
goal:"Test whether a specific conversation or interest creates a sensible advertising opportunity, using a message that respects the audience’s context and a destination worth visiting.",
question:"Do you understand the conversation before joining it?",
guide:[
["Listen for the actual problem","Read how people describe frustrations, trade-offs and alternatives before writing the advert. A community name alone does not explain what members want to hear. Find questions the product can answer and identify where the offer would interrupt without contributing. This research should shape the creative and the decision to test at all."],
["Assess geography honestly","A business based in the city does not automatically have a viable local-only audience on every platform. Review the available geographic and audience options against the actual offer. Community targeting should not be described as a promise that delivery occurs only inside that community. If the reachable audience and commercial need do not align, the recommendation may be to use a different channel."],
["Make the advert recognisably useful","Explain the problem and offer plainly, with a level of detail appropriate to the subject. Technical buyers may need a concrete example or limitation before trusting a claim. Avoid pretending an advertisement is an unsolicited personal recommendation. The landing page should continue the same conversation and make it easy to understand the product, evidence and terms without navigating a broad sales pitch."],
["Bound the test and read the response","Agree a budget boundary, observation period and success definition before launch. Consider the quality of visits and meaningful actions, not only clicks. A small test may show that the message or audience assumption needs revision rather than establish a scalable channel. Document what was learned and the conditions under which another test would be justified before committing more spend."]],
evidence:["Inspect a conversation research note, audience-fit hypothesis and an advert-to-page comparison. These provide concrete evidence of preparation without implying a platform endorsement or a record of results that has not been supplied.","A future case study should state the targeting context, dates, spend and actual conversion definition. Report findings with the limitations of the sample, and distinguish product interest from qualified demand or completed purchases."],
handover:"Retain the research, approved creative, audience decisions and review notes in the business-owned account documentation. Keep a record of why the channel was selected and what the test must establish before a later budget increase."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Reddit Ads Agency Kolkata",
  opening: "Our Reddit Ads agency in Kolkata helps you assess whether Reddit fits a specific audience and offer. We start with the questions and objections people discuss, then scope a campaign test with a relevant landing page and a clear way to evaluate it.",
  brief: "Send the offer, audience, examples of relevant communities and what a successful test would tell you.",
};
