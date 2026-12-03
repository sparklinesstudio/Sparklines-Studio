import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "paid-ads-agency-kolkata",
  name: "Paid Advertising",
  title: "Paid Ads & PPC Agency in Kolkata",
  family: "Paid advertising",
  description: "Paid ads management in Kolkata for local services, ecommerce and B2B. Compare Google, Meta and LinkedIn Ads and see what a lead, booking or sale can be worth.",
  hero: [
    "Lead generation, bookings and ecommerce sales.",
    "Plan your PPC budget."
  ],
  intro: "Fill weekday tables, book more site visits or sell more of the products that make you money. We manage Google, Meta and LinkedIn Ads for Kolkata businesses and measure what happens after someone clicks, from a qualified WhatsApp enquiry to a paid order.",
  insight: {
    title: "How much can you pay for one customer?",
    paragraphs: [
      "Start with the amount you keep after delivering the sale. Say a product leaves ₹750 after product, delivery and return costs. If you spend ₹450 to acquire a delivered order, you have ₹300 left per order before management fees and overhead. On 40 incremental orders, that’s ₹12,000 in contribution after media. Use the same calculation for a booking or a signed project, and check that the sale would not have come through anyway.",
      "A useful channel plan gives each platform a job. Search can capture an existing requirement; social creative can demonstrate an unfamiliar product; professional targeting can reach a buying committee. We scope a focused starting point rather than spreading a small budget across every platform."
    ]
  },
  decisions: [
    {
      title: "What counts as a conversion?",
      body: "Separate form submissions, qualified conversations and completed sales. Test the tracking path and record where lead quality is assessed so bidding decisions are not built around spam or duplicate events."
    },
    {
      title: "Where should the first test run?",
      body: "Use existing demand, available creative and the buying journey to choose a channel. A product people already search for and a new category requiring explanation need different launch plans."
    },
    {
      title: "When is a change justified?",
      body: "Agree on the observation period and decision thresholds before launch. Review search terms, creative response, landing-page behaviour and sales outcomes together; a low click-through rate alone does not tell the whole story."
    }
  ],
  deliverables: [
    {
      title: "PPC strategy and budget",
      body: "Choose the platform, service areas and offer to test. Agree on media spend and what counts as a qualified lead, booking or sale."
    },
    {
      title: "Campaign setup and conversion tracking",
      body: "Set up the account structure, keywords or audiences, ad copy and campaign assets. Review the landing page and test the agreed enquiry or purchase events before launch."
    },
    {
      title: "Campaign management and reporting",
      body: "Review spend, search terms or creative performance and lead quality. See which campaigns to keep, adjust or pause and why."
    }
  ],
  example: {
    title: "A considered starting point for a B2B supplier",
    brief: "An illustrative Kolkata equipment supplier receives enquiries but cannot distinguish purchasing teams from job seekers.",
    plan: "Start with commercial search terms, add qualification fields to the enquiry journey and feed sales dispositions into the reporting process. Expand channels after that baseline is usable.",
    measure: "Track cost per qualified opportunity and downstream sales progress alongside raw lead volume."
  },
  faqs: [
    [
      "Should I run ads for a brand-new company in Kolkata?",
      "Yes, if you want to start bringing in business and have an offer ready to sell. A new Kolkata interiors firm could test one consultation offer in the neighbourhoods it can serve. Set a budget cap, send every enquiry to someone who can reply, and review how many suitable prospects book a consultation before expanding."
    ],
    [
      "Can I run ads myself with AI, or should I hire a specialist who uses AI?",
      "DIY can work for one straightforward offer if you can verify tracking, review the enquiries and manage the account each week. AI can help draft ad variants and summarise reports. A specialist can set up and check measurement, design a controlled test and use your sales feedback to decide what to change. That support matters more when several campaigns share a budget or sales close offline."
    ],
    [
      "Should a Kolkata business start with Google Ads or Instagram ads?",
      "Start with Google Search when customers already look for your service, such as office fit-outs in Salt Lake. Try Instagram or Facebook when seeing the product helps people decide, such as a home décor brand demonstrating how a piece fits in a small flat. Put a small test budget behind one clear offer on the channel that suits it."
    ],
    [
      "How much should I budget if I have never run ads before?",
      "Work out what you can pay for a customer from the gross profit available per sale. If you can afford ₹5,000 per new customer and you expect one in five qualified leads to buy, that implies a target of ₹1,000 per qualified lead. Use that as a planning assumption, set a spend cap and revise your estimates when you have actual sales data."
    ],
    [
      "Can I run ads only in the Kolkata areas I serve?",
      "Yes. If you can take jobs in Salt Lake and New Town, start with the coverage you can deliver. Check where qualified enquiries actually come from and ask for the customer’s locality or PIN code when they enquire. Use that feedback to refine targeting and explain your service area on the landing page."
    ],
    [
      "My ads get WhatsApp clicks. How do I know if they bring in customers?",
      "Record the WhatsApp click as an early signal. Have whoever answers label conversations by whether the person was a fit, booked or bought, and record the campaign source where you can. Review cost per qualified conversation and booked sale alongside the click count."
    ],
    [
      "What's worth fixing if I get clicks and no booked work?",
      "Check the enquiry path on a mobile phone and send yourself a test message or form. If enquiries arrive but rarely qualify, review the search terms, location and offer. If qualified leads arrive but stall, compare response times, quotes and follow-up before paying for more traffic."
    ],
    [
      "How much does PPC management cost in Kolkata?",
      "We quote management separately from the media budget you pay to the ad platforms. The fee depends on the channels, campaign complexity and whether you need new creative, landing-page work or conversion tracking. Tell us your offer, target areas and budget range so we can scope a first campaign or an account takeover."
    ],
    [
      "Do you need control of our accounts?",
      "Your business should retain account ownership. We request the access needed for the agreed work and document measurement dependencies."
    ],
    [
      "Can you guarantee leads or a fixed return?",
      "No. Demand, competition, the offer and your sales process all affect results. We agree on measurable tests and report observed outcomes."
    ]
  ],
  related: [
    "google-ads-agency-kolkata",
    "meta-ads-agency-kolkata",
    "linkedin-ads-agency-kolkata",
    "reddit-ads-agency-kolkata"
  ],
  reading: [
    "b2b-saas-marketing-funnel",
    "how-to-do-keyword-research"
  ]
};

export const depth: ServiceDepth = {
goal:"Use a controlled advertising budget to learn which audience, message and destination produce enquiries or sales that make sense for your business.",
question:"What has to be true before more spend makes sense?",
guide:[
["Start with a commercial boundary","Define the value of a suitable enquiry or sale, the margin available and the team’s capacity to follow up. These numbers help set a sensible test budget and review point. More traffic is not useful when the offer cannot support acquisition costs or the business cannot respond to the interest it already receives."],
["Choose the channel for the situation","Someone searching for a supplier behaves differently from someone discovering an unfamiliar product in a feed. Channel selection should reflect that difference, along with creative requirements, audience availability and the buying cycle. Starting everywhere at once can fragment a modest budget. A focused test gives the team a clearer basis for deciding what deserves a second phase."],
["Connect the advert and destination","The landing page must continue the promise made in the advert. Check mobile usability, service scope, relevant evidence and the action being requested. A form should collect enough context to qualify interest without creating unnecessary friction. Confirm that submissions reach the right person and that tracking reflects a completed action rather than merely a button click."],
["Make the learning usable","Agree what will be held steady and what will change during a test. Creative, audience and offer changes made together make results harder to interpret. Review the actual enquiries or orders alongside platform metrics. The outcome should be a decision: improve the proposition, fix the journey, expand a promising approach or stop a test that has not justified further spend."]],
evidence:["Inspect a test brief, destination review and conversion checklist before a campaign launches. These make the hypothesis, budget boundary and measurement conditions visible without requiring an invented performance forecast.","A future campaign case study should state spend, dates, conversion definitions and lead quality. Platform-reported actions should be distinguished from verified sales, with enough context to understand attribution and the effect of other marketing activity."],
handover:"Keep campaign accounts and billing under the business’s ownership. Retain the test log, approved creative, measurement definitions and review decisions so future activity builds on what was learned instead of repeating the same experiment."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Paid Ads Agency Kolkata",
  opening: "Our paid ads agency in Kolkata helps you choose what to advertise, where to run it and how to tell a useful lead or order from a click. We scope account setup, creative and conversion tracking around your target demand and actual ability to follow up.",
  brief: "Send the offer, target locations, approximate media budget and what a useful lead or order looks like.",
};
