import Link from "next/link";
import { ArrowDown, ArrowUpRight, Asterisk, BarChart3, Check, Code2, FileText, Globe2, MessageCircle, Search, Sparkles } from "lucide-react";
import { serviceBySlug, serviceTrail } from "@/data/services/catalog";
import { serviceMetadata } from "@/lib/serviceMetadata";
import { serviceGraph } from "@/lib/structuredData";
import { findServiceInquiry } from "@/lib/serviceInquiry";
import { HeaderNavigation } from "@/components/Home Page Components/HeaderNavigation";
import { BrandFooterBanner } from "@/components/Home Page Components/BrandFooterBanner";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { MotionSwitch, StudioMotion } from "@/components/studio/StudioMotion";
import { ServicePointerCard } from "@/components/studio/ServicePointerCard";
import { FounderPortraits } from "@/components/studio/FounderBrief";
import { ContactForm } from "@/components/studio/ContactForm";
import { AiSeoMascot, SearchOrbit, VisibilityArtwork } from "@/components/studio/AiSeoArtwork";
import { AiSeoMotion } from "./AiSeoMotion";
import "@/components/studio/supporting-services.css";
import "@/components/studio/service-editorial.css";
import styles from "./ai-seo.module.css";

const service = serviceBySlug("ai-seo-agency-kolkata")!;
const title = "AI SEO Company in Kolkata";
const description = "See how your brand appears in Google AI Overviews, ChatGPT and Gemini. Get technical SEO, buyer-focused content and a plan to turn discovery into enquiries.";
export const metadata = {
  ...serviceMetadata(service, { title, description }),
  keywords: null,
};

const platforms = ["Google Search", "AI Overviews", "ChatGPT", "Gemini", "Perplexity"];

const workstreams = [
  {
    icon: Search,
    title: "AI search visibility audit",
    body: "We test a defined set of buyer questions, record which brands and sources appear, and compare your visibility with relevant competitors.",
    output: "A baseline with prompts, mentions and sources",
  },
  {
    icon: Code2,
    title: "Technical SEO",
    body: "We check whether important pages can be crawled and indexed. Then we prioritise fixes to site structure, internal links and relevant structured data.",
    output: "A list of fixes in priority order",
  },
  {
    icon: MessageCircle,
    title: "Content for buying decisions",
    body: "We use your team’s expertise to write or improve service pages, comparisons and FAQs that answer questions about fit, cost and what’s included.",
    output: "Content briefs or page copy, depending on scope",
  },
  {
    icon: Globe2,
    title: "Consistent business information",
    body: "We review how your services, location and areas served are described across your site and relevant public profiles, then flag conflicting information.",
    output: "Specific updates for your site and profiles",
  },
  {
    icon: FileText,
    title: "Evidence buyers can check",
    body: "We help you identify original examples, expert commentary and project details that substantiate your claims and give buyers something to evaluate.",
    output: "An evidence plan for priority pages",
  },
  {
    icon: BarChart3,
    title: "Visibility and enquiry reporting",
    body: "With ongoing support, we revisit the same questions and review search performance, identifiable AI referrals and enquiry quality where data is available.",
    output: "A report on what changed and what to improve next",
  },
];

const process = [
  ["Agree on the goal", "Pick the services you want to sell, the buyers you want to reach and what makes an enquiry a good fit.", "A focused brief"],
  ["Gather the evidence", "Test the agreed questions and review the pages that should answer them. Check what competitors explain that your site leaves out.", "A baseline and priorities"],
  ["Improve priority pages", "With implementation in scope, we agree who handles each change and review the copy and technical updates with your team.", "Changes ready for review"],
  ["Check what changed", "For ongoing work, we repeat the sample and look at the available site and enquiry data before deciding what to improve next.", "The next set of priorities"],
] as const;

const faqs = [
  ["What is AI SEO, and how does it fit with regular SEO?", "AI SEO builds on technical SEO and useful content. It adds a closer look at how tools such as ChatGPT, Gemini and Google AI Overviews answer buying questions, which sources they use and what information they can find about your business. You may also hear it called answer engine optimisation (AEO) or generative engine optimisation (GEO)."],
  ["Can I hire you for an audit alone?", "Yes. A focused review gives your team a documented baseline and a prioritised list of changes. If you want help with technical fixes, page copy or ongoing reporting, we can scope that separately and agree who owns each part."],
  ["How much does AI SEO cost?", "We quote after reviewing the brief. Pricing depends on the website, the number of services or markets we need to cover and how much implementation is involved. You’ll know the deliverables, responsibilities and fee before work starts."],
  ["How long does it take to see progress?", "We agree on a delivery schedule once we know the scope. You can review audit findings and completed changes as they’re delivered. Changes in mentions, traffic or enquiries depend on how quickly improvements go live and how search platforms discover and use them."],
  ["Can you guarantee a mention or ranking?", "Each platform chooses which sources to cite, and results vary with the prompt, location and timing. We commit to the agreed work and report what we observe across a defined sample of questions."],
  ["Do you only work with Kolkata businesses?", "Our studio is based in Kolkata, and we can collaborate remotely. We tailor the review to where you actually sell or deliver your services, whether that’s Kolkata, across India or overseas."],
] as const;

function EnquiryLink({ light = false }: { light?: boolean }) {
  return (
    <a href="#ai-enquiry-form" className={light ? `${styles.cta} ${styles.ctaLight}` : styles.cta}>
      Request an AI SEO proposal
    </a>
  );
}

export default function AiSeoPage() {
  const trail = serviceTrail(service);

  return (
    <StudioMotion>
      <AiSeoMotion className={`svc-page svc-editorial ${styles.page}`}>
        <HeaderNavigation />
        <main id="main-content">
          <StructuredData data={serviceGraph({
            ...service,
            title,
            description,
            breadcrumbs: trail,
            faqs: faqs.map(([question, answer]) => ({ question, answer })),
          })} />
          <div className="svc-breadcrumbs"><Breadcrumbs items={trail} /></div>

          <section className={styles.hero} aria-labelledby="ai-title">
            <div className={styles.heroPaper}>
              <div className={styles.heroCopy}>
                <h1 id="ai-title">{title}</h1>
                <p className={styles.heroTagline}>Get found before buyers shortlist.</p>
                <p className={styles.heroDetail}>
                  Find out what buyers see when they ask ChatGPT, Gemini or Google for a recommendation.
                  We check where you show up and identify which pages to improve so buyers can compare their options and get in touch.
                </p>
                <div className={styles.actions}>
                  <EnquiryLink />
                  <a className={styles.textLink} href="#ai-services">See what’s included <ArrowDown size={16} aria-hidden="true" /></a>
                </div>
                <span className={styles.microcopy}>Start with a visibility audit or ask about ongoing support.</span>
              </div>
              <div className={styles.heroCollage} data-ai-scene aria-hidden="true">
                <ServicePointerCard className={styles.questionCard}>
                  <span>WHAT BUYERS ASK</span>
                  <Search size={23} />
                  <p>“Who should I<br /><em>work with?”</em></p>
                </ServicePointerCard>
                <div className={styles.heroMascot}><AiSeoMascot /></div>
                <ServicePointerCard className={styles.answerCard}>
                  <div><Sparkles size={18} /><span>WHAT YOUR SITE CAN SHOW</span></div>
                  <strong>What you do.<br />Who you help.</strong>
                  <div className={styles.sourceTags}><span>Services</span><span>Projects</span><span>Expertise</span></div>
                </ServicePointerCard>
                <Asterisk className={styles.collageSpark} size={78} strokeWidth={1.2} />
              </div>
              <div className={styles.heroBottom}><MotionSwitch /></div>
            </div>
          </section>

          <div className={styles.platforms}>
            <span>CHANNELS WE CAN REVIEW</span>
            <div>{platforms.map(name => <span key={name}><Asterisk size={15} aria-hidden="true" />{name}</span>)}</div>
          </div>

          <section id="ai-approach" className={`${styles.section} ${styles.opportunity}`} aria-labelledby="opportunity-title">
            <div data-ai-reveal>
              <h2 id="opportunity-title">What do buyers find <em>when they ask?</em></h2>
              <p>Before they contact a supplier, buyers want to know who serves their area, what’s included and who has done similar work. When they ask an AI assistant to compare providers, gaps in your public information can leave buyers with fewer reasons to shortlist you.</p>
              <p>As an AI SEO agency in Kolkata, we start with the services you want to sell and the questions your sales team already hears. We record the answers and sources we find, then recommend what to fix first.</p>
            </div>
            <figure className={styles.answerScene} data-ai-scene>
              <div className={styles.exampleQuery}><Search size={19} aria-hidden="true" /><span>Which interior designers handle full-home renovations in New Town?</span></div>
              <div className={styles.signalConnector} aria-hidden="true" />
              <div className={styles.signalRow}>{["Service area", "Project scope", "Past work"].map(item => <span key={item}><Check size={13} aria-hidden="true" />{item}</span>)}</div>
              <div className={styles.exampleAnswer}>
                <div><Sparkles size={21} aria-hidden="true" /><span>ILLUSTRATIVE AUDIT FINDING</span></div>
                <p>The portfolio shows completed projects. <em>The service page leaves the scope unclear.</em></p>
              </div>
              <figcaption>First fix. Explain what a full renovation includes and link to a relevant New Town project.</figcaption>
            </figure>
          </section>

          <section id="ai-investment" className={`${styles.section} ${styles.investment}`} aria-labelledby="investment-title">
            <div data-ai-reveal>
              <h2 id="investment-title">When is AI SEO <em>worth the investment?</em></h2>
              <p>Start with one service where buyers compare providers and a qualified enquiry is valuable. If your team keeps answering the same questions about price, scope or experience, check whether your website answers them and whether those answers appear in the searches you sample.</p>
              <p>Make the decision in stages. An audit shows which buying questions are worth addressing and what it would take to answer them. If core pages are hard to find or your offer is unclear, fix those first. Fund ongoing work when there are specific changes to make and a way to measure the enquiries they’re meant to generate.</p>
            </div>
            <div className={styles.investmentCard} data-ai-scene>
              <h3>How many new customers would cover the fee?</h3>
              <div className={styles.formula}>
                <span>Project fee</span>
                <span className={styles.formulaDivider}><span className="sr-only">divided by</span></span>
                <span>Profit per new customer after direct costs</span>
              </div>
              <p>Round up, then use your usual close rate to estimate how many additional qualified enquiries you’d need.</p>
              <p><strong>Measure what matters.</strong> Use mentions and referrals to see where discovery changes. Use qualified enquiries and sales over your normal sales cycle to assess the investment.</p>
            </div>
          </section>

          <section className={styles.orangeCta} aria-labelledby="visibility-title">
            <div className={styles.orangeInner}>
              <div className={styles.orbit} data-ai-scene><SearchOrbit /></div>
              <div data-ai-reveal>
                <span className={styles.eyebrow}>WAYS TO WORK TOGETHER</span>
                <h2 id="visibility-title">Start with an audit. <em>Get help with the fixes.</em></h2>
                <p><strong>One-off audit.</strong> Get a snapshot of your AI visibility and a prioritised plan your team can implement.</p>
                <p><strong>Ongoing support.</strong> Agree which pages and fixes we’ll handle, then review visibility and enquiry data as the changes go live.</p>
                <EnquiryLink />
              </div>
            </div>
          </section>

          <section id="ai-services" className={styles.services} aria-labelledby="services-title">
            <div className={styles.section}>
              <div className={styles.sectionHeader} data-ai-reveal>
                <div><h2 id="services-title">What your AI SEO <em>scope can include.</em></h2></div>
                <p>Your proposal identifies the pages we’ll focus on, what you’ll receive and who owns each change.</p>
              </div>
              <div className={styles.serviceGrid}>
                {workstreams.map(({ icon: Icon, title, body, output }) => (
                  <ServicePointerCard key={title}>
                    <article className={styles.serviceCard} data-ai-reveal>
                      <div className={styles.cardTop}><Icon size={27} strokeWidth={1.5} aria-hidden="true" /></div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                      <span className={styles.cardOutput}><Check size={15} aria-hidden="true" />{output}</span>
                    </article>
                  </ServicePointerCard>
                ))}
              </div>
              <div className={styles.servicesFooter}><EnquiryLink light /></div>
            </div>
          </section>

          <section id="ai-process" className={styles.section} aria-labelledby="process-title">
            <div className={styles.sectionHeader} data-ai-reveal>
              <div><h2 id="process-title">From buyer questions <em>to site improvements.</em></h2></div>
            </div>
            <ol className={styles.processGrid} role="list">
              {process.map(([title, body, output], index) => (
                <li key={title} data-ai-reveal>
                  <span className={styles.processNumber} aria-hidden="true">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <span className={styles.processOutput}>{output}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className={`${styles.section} ${styles.fit}`} aria-labelledby="fit-title">
            <div className={styles.fitVisual} data-ai-scene><VisibilityArtwork /></div>
            <div data-ai-reveal>
              <h2 id="fit-title">Is AI SEO <em>a fit for you?</em></h2>
              <p>This work is most relevant when buyers research or compare their options before making a decision.</p>
              <ul className={styles.fitList}>
                <li><Check size={18} aria-hidden="true" /><span><strong>B2B and SaaS.</strong> Explain who your product is for, how it integrates and what onboarding involves.</span></li>
                <li><Check size={18} aria-hidden="true" /><span><strong>Local and professional services.</strong> Make it easy to check where you work, what you handle and how to request a quote.</span></li>
                <li><Check size={18} aria-hidden="true" /><span><strong>Ecommerce.</strong> Help shoppers compare materials, compatibility or product options before ordering.</span></li>
              </ul>
            </div>
          </section>

          <section className={`${styles.section} ${styles.faq}`} aria-labelledby="faq-title">
            <div data-ai-reveal>
              <h2 id="faq-title">AI SEO <em>FAQs.</em></h2>
              <Asterisk size={80} strokeWidth={1} className={styles.faqSpark} aria-hidden="true" />
            </div>
            <div className={styles.faqList} data-ai-reveal>
              {faqs.map(([question, answer]) => (
                <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>
              ))}
            </div>
          </section>

          <section id="ai-enquiry" className={styles.enquiry} aria-labelledby="enquiry-title">
            <div className={`${styles.section} ${styles.enquiryInner}`}>
              <div data-ai-reveal>
                <h2 id="enquiry-title">What happens <em>after you enquire?</em></h2>
                <p>Tell us which service you want more enquiries for and who you want to reach. Include your website if you have one.</p>
                <ol className={styles.nextSteps}>
                  <li>We review your brief and contact you to discuss your priorities.</li>
                  <li>We recommend an audit or implementation scope and confirm deliverables and pricing before work starts.</li>
                </ol>
                <FounderPortraits />
                <a href="tel:+919641861932" className={styles.textLink}>Call +91 96418 61932</a>
              </div>
              <div id="ai-enquiry-form" className={styles.formWrap} tabIndex={-1}>
                <div className={styles.formHeading}><h3>Request an AI SEO proposal</h3><Sparkles size={24} aria-hidden="true" /></div>
                <ContactForm inquiry={findServiceInquiry(service.slug)} showInquiryIntro={false} />
              </div>
            </div>
          </section>

          <nav className={`${styles.section} ${styles.related}`} aria-label="Related search services">
            <span>RELATED SERVICES</span>
            {[
              ["SEO services", "/seo-agency-kolkata"],
              ["ChatGPT SEO", "/chatgpt-seo-agency-kolkata"],
              ["Gemini SEO", "/gemini-seo-agency-kolkata"],
            ].map(([label, href]) => <Link key={href} href={href}>{label}<ArrowUpRight size={17} aria-hidden="true" /></Link>)}
          </nav>
        </main>
        <BrandFooterBanner />
      </AiSeoMotion>
    </StudioMotion>
  );
}
