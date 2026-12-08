import { BoutiqueServicePage, type BoutiquePageContent } from "@/components/studio/BoutiqueServicePage";
import { StructuredData } from "@/components/seo/StructuredData";
import { serviceMetadata } from "@/lib/serviceMetadata";
import { serviceGraph } from "@/lib/structuredData";

const page: BoutiquePageContent = {
  kind: "marketing",
  slug: "best-marketing-company-for-boutiques",
  eyebrow: "SPARKLINES STUDIO / BOUTIQUE GROWTH",
  title: "Marketing Company for",
  accent: "Boutiques",
  intro: "Make your boutique easier to discover, easier to trust and easier to buy from. We connect social content, paid ads, search and your website around the pieces you want to sell.",
  promise: "For independent boutiques, fashion labels, bridal studios and clothing stores in Kolkata and beyond.",
  tags: ["Social media", "Meta and Google ads", "Boutique SEO", "Launch planning"],
  situationTitle: "Where does a shopper meet your label, then decide to buy?",
  situation: "Someone may find a reel, search your store name, inspect the collection and message you days later. A good fashion marketing plan connects those moments instead of treating every post or ad as a separate campaign.",
  situationDetail: "We begin with your product margin, stock, buying path and sales goal. Then we choose the channels that can help now, whether you sell through appointments, WhatsApp, a boutique showroom or an ecommerce site.",
  servicesTitle: "Marketing channels, chosen for the job",
  servicesIntro: "You do not need every channel at once. We build a practical mix and make the offer, creative and next step clear in each place.",
  services: [
    { title: "Social media strategy", body: "Plan content around collections, styling questions, customer concerns, launches and the people behind your label.", output: "Content themes and publishing plan", href: "/social-media-marketing-agency-kolkata", linkLabel: "Explore social media marketing" },
    { title: "Meta ads", body: "Test creative and audiences for discovery, launches, catalogue interest or enquiries, with landing pages and follow-up considered.", output: "Campaign setup and review plan", href: "/meta-ads-agency-kolkata", linkLabel: "Explore Meta ads" },
    { title: "Google ads", body: "Capture relevant searches for products, categories or local shopping intent when there is enough demand and a suitable destination.", output: "Search or shopping campaign scope", href: "/google-ads-agency-kolkata", linkLabel: "Explore Google ads" },
    { title: "SEO for boutiques", body: "Improve collection and product pages, local discovery, internal links and useful answers to searches about fit, style and availability.", output: "Prioritised search opportunities", href: "/seo-agency-kolkata", linkLabel: "Explore SEO services" },
    { title: "Creative and video", body: "Plan photography, reels and product films around actual placements so one shoot can support both organic content and campaigns.", output: "Asset and creative brief", href: "/boutique-video-production-company-kolkata", linkLabel: "Explore boutique video" },
    { title: "Email and retention", body: "Use launches, back-in-stock messages and customer follow-up where your store has permission and enough first-party data.", output: "Retention flow recommendations" },
  ],
  planningTitle: "How a boutique marketing plan is built",
  planningIntro: "The first decision is not which platform is fashionable. It is which products, customers and purchase path can support a campaign.",
  steps: [
    { title: "Understand the business", body: "We review bestselling categories, margins, stock, seasonality, locations, customer questions and the current buying path.", output: "Goals and baseline" },
    { title: "Choose priorities", body: "We select channels, products and offers that fit the budget, and define what the website or enquiry route needs to do.", output: "Channel and creative plan" },
    { title: "Launch the work", body: "We produce or use approved assets, set up the agreed campaigns or pages, and check tracking before increasing spend.", output: "Live, reviewable activity" },
    { title: "Learn and improve", body: "We review relevant traffic, enquiries, purchases and creative signals where data is available, then adjust the next cycle.", output: "Clear next actions" },
  ],
  investmentTitle: "What should a boutique budget for marketing?",
  investment: [
    "Your budget has two parts: the fee for strategy, creative and management, and the media spend paid to ad platforms. Photography, video, site changes or email tools may be separate depending on the scope.",
    "We consider your margins, average order value, stock and current conversion path before suggesting spend. A smaller boutique may be better served by fixing product pages and testing one focused campaign than launching across every channel.",
  ],
  comparisonTitle: "How to judge an agency:",
  comparison: ["A plan tied to your products and margins", "Clear separation of fee and ad spend", "Access to your own ad and analytics accounts", "Creative that shows garments accurately", "Reporting on useful actions, not vanity metrics"],
  faqs: [
    { question: "What is the best marketing company for boutiques?", answer: "The best fit is a team that understands your customer, products, margins and how orders or appointments happen. Ask for a channel plan, concrete deliverables, account ownership and a measurement approach before comparing fees. We would start with that discovery rather than claim one universal answer." },
    { question: "Should my boutique start with Instagram, ads or SEO?", answer: "It depends on your buying path. Social can show styling and brand personality; ads can test demand or support a launch; SEO can help people already searching for relevant products or local stores. We check your website and offer before recommending a sequence." },
    { question: "Do you manage both social media and paid ads?", answer: "Yes, when both make sense. Organic content and paid creative can share ideas, but the cadence, budgets and success measures are scoped separately." },
    { question: "Can you work with a boutique that sells mainly through WhatsApp or appointments?", answer: "Yes. We would define what qualifies as a useful enquiry, make the path to messaging or booking easy, and review lead quality as well as clicks. Tracking will be less complete than a fully instrumented checkout, so we set expectations accordingly." },
    { question: "How soon will we see sales from marketing?", answer: "Paid tests can produce feedback after launch, but results depend on the offer, creative, audience, site and budget. SEO and organic content usually need sustained work. We agree on early checks and longer review points without promising a sales figure." },
    { question: "Are ad spend, content creation and video included in the fee?", answer: "The proposal separates management fees, platform spend and any production or website work. It lists deliverables, approval responsibilities and the review schedule so you can compare the total commitment." },
    { question: "Will we own the ad accounts, creative and website changes?", answer: "We prefer to work in client-owned accounts with agreed access. Asset usage, source files and website handover are specified in the scope before work begins." },
    { question: "What do you report for a boutique campaign?", answer: "We look at the goal you actually set: qualified appointment requests, product enquiries, orders or other agreed actions. We also review spend, creative response and landing-page issues. Where attribution is limited, we say so rather than overstate results." },
  ],
  related: [
    { href: "/boutique-video-production-company-kolkata", label: "Boutique video production", body: "Create collection films, product clips and reels for the channels you choose." },
    { href: "/seo-agency-kolkata", label: "SEO agency Kolkata", body: "Understand the wider search strategy and investment questions." },
    { href: "/video-gallery", label: "Video gallery", body: "See how clothing can be shown through motion and story." },
  ],
  inquiry: { slug: "best-marketing-company-for-boutiques", name: "Boutique Marketing", prompt: "Tell us what you sell, where customers buy, which channels you use and what you want to improve." },
};

const description = "Marketing company for boutiques: social media, Meta and Google ads, SEO, fashion content and retention. Learn how to choose channels, budgets and an agency.";
export const metadata = serviceMetadata({ slug: page.slug, title: "Marketing Company for Boutiques", description }, { title: "Marketing Company for Boutiques | Ads, Social & SEO", description });

export default function Page() { return <><StructuredData data={serviceGraph({ slug: page.slug, name: "Boutique marketing", title: "Marketing Company for Boutiques", description, faqs: page.faqs })} /><BoutiqueServicePage page={page} /></>; }
