import { BoutiqueServicePage, type BoutiquePageContent } from "@/components/studio/BoutiqueServicePage";
import { StructuredData } from "@/components/seo/StructuredData";
import { serviceMetadata } from "@/lib/serviceMetadata";
import { serviceGraph } from "@/lib/structuredData";

const page: BoutiquePageContent = {
  kind: "film",
  slug: "boutique-video-production-company-kolkata",
  eyebrow: "SPARKLINES STUDIO / FASHION FILMS",
  title: "Boutique Video Production Company",
  accent: "Kolkata",
  intro: "Fashion films, collection launches and product videos built around how your clothes move, feel and fit. From a single lookbook shoot to a set of reels and ads, we plan footage your boutique can actually use.",
  promise: "For independent labels, designer boutiques, bridal studios and clothing brands in Kolkata.",
  tags: ["Fashion films", "Boutique reels", "Product videos", "Campaign edits"],
  situationTitle: "Will a beautiful film help someone choose your clothes?",
  situation: "A buyer may love a still image but still wonder about drape, texture, scale or how an outfit looks in motion. Video can answer those questions while showing the character of your label.",
  situationDetail: "We start with the buying moment: a new collection, bridal consultation, Instagram discovery, website product page or paid campaign. That determines the shot list, styling, framing and final cutdowns.",
  servicesTitle: "What can a boutique shoot include?",
  servicesIntro: "Choose the formats your team has a real place to publish. A focused production plan can produce several useful assets from one day of filming.",
  services: [
    { title: "Collection films", body: "A campaign or lookbook film that gives a seasonal collection a visual idea, not just a sequence of outfits.", output: "A hero edit with agreed cutdowns" },
    { title: "Reels and short ads", body: "Vertical edits with an opening hook, product detail and a clear next step for Instagram, Meta ads or other short-form placements.", output: "Platform-ready vertical files" },
    { title: "Product and detail video", body: "Close views of fabric, embroidery, fit and movement for product pages or direct messages where shoppers need more detail.", output: "Short product-focused clips" },
    { title: "Designer and craft stories", body: "Introduce the person, process or material behind the pieces with a considered mix of interview and visual footage.", output: "A story edit and social excerpts" },
    { title: "Store and launch coverage", body: "Show the space, styling appointments, launch event or in-store experience to help customers picture a visit.", output: "A location or event film" },
    { title: "Photography add-on planning", body: "If you also need stills, we can discuss a shared shot plan so the same garments, models and location work harder.", output: "A combined asset plan when scoped" },
  ],
  planningTitle: "How we turn a brief into usable footage",
  planningIntro: "The practical decisions happen before the camera comes out. Your proposal sets out what is included and who is responsible for each part.",
  steps: [
    { title: "Define the use", body: "We agree on the collection, audience, channels, launch date and the action each film should invite.", output: "Creative and deliverable brief" },
    { title: "Plan the shoot", body: "We map garments, looks, models, styling, location, permissions, lighting and a realistic schedule.", output: "Shot list and production plan" },
    { title: "Film and edit", body: "We direct movement and capture material details, then assemble the agreed films with sound, colour and graphics as scoped.", output: "Review cuts" },
    { title: "Deliver for each channel", body: "We apply the agreed feedback and export the final aspect ratios, lengths and formats for their intended use.", output: "Approved final files" },
  ],
  investmentTitle: "What affects boutique video production cost?",
  investment: [
    "The fee depends on shoot duration, locations, crew, models, styling, number of looks, production needs and how many edits and aspect ratios you require. A simple product session and a campaign film have different scopes.",
    "Send your collection size, launch date, references and where the films will run. We will return a proposed scope with deliverables, review rounds, usage terms and fee before work begins.",
  ],
  comparisonTitle: "Before booking, confirm:",
  comparison: ["Which garments and looks are shoot-ready", "Who supplies models, styling and location", "Required formats and cutdown lengths", "Music, talent and footage usage rights", "Review rounds and delivery deadline"],
  faqs: [
    { question: "Do you only film high-fashion campaigns?", answer: "No. We can plan boutique reels, a product video shoot, a designer story or a larger fashion film. The right scope depends on the products, channel and budget, not a preset style." },
    { question: "Can you make videos for Instagram ads and product pages?", answer: "Yes. Tell us the placements before filming so we can frame the clothes safely for vertical ads, social posts and website pages. The proposal lists each format and cutdown." },
    { question: "Do you arrange models, makeup, styling and locations?", answer: "We can discuss and scope production support, or work with your existing team. These costs and responsibilities should be agreed in the brief, particularly for multi-look shoots." },
    { question: "How many outfits can we film in one day?", answer: "That depends on changes, styling complexity, locations, model availability and how much detail each look needs. We build a shot schedule after seeing the collection rather than promise a fixed count." },
    { question: "Can we use the footage in paid ads?", answer: "Tell us that at the briefing stage. We will specify the agreed use of finished films and account for any talent, music, stock or location permissions that affect paid media." },
    { question: "How long does production take, and how do revisions work?", answer: "Timing depends on pre-production, shoot availability and edit volume. We agree on a delivery schedule, review rounds and the point at which major concept changes would need a new scope." },
    { question: "Do we receive raw footage?", answer: "Finished edits are the standard deliverable. If you need raw footage or project files, raise it before quoting so storage, handover and usage can be defined." },
    { question: "Can you also help the videos reach customers?", answer: "Yes. Our boutique marketing page covers social, ads, SEO and launch planning. Video production and distribution can be scoped together or separately." },
  ],
  related: [
    { href: "/best-marketing-company-for-boutiques", label: "Boutique marketing", body: "Plan the channels that put your collection films in front of buyers." },
    { href: "/brand-film-production-kolkata", label: "Brand films", body: "Explore a broader storytelling approach for a brand or founder." },
    { href: "/video-gallery", label: "Video gallery", body: "Watch more clothing and other films from the studio." },
  ],
  inquiry: { slug: "boutique-video-production-company-kolkata", name: "Boutique Video Production Company Kolkata", prompt: "Tell us about the collection, launch date, where the films will run and the formats you need." },
};

const description = "Boutique video production company in Kolkata for fashion films, clothing reels, lookbooks and product videos. Explore work, process, deliverables and costs.";
export const metadata = serviceMetadata({ slug: page.slug, title: page.title + " Kolkata", description }, { title: page.title + " Kolkata", description });

export default function Page() { return <><StructuredData data={serviceGraph({ slug: page.slug, name: "Boutique video production", title: page.title + " Kolkata", description, faqs: page.faqs })} /><BoutiqueServicePage page={page} /></>; }
