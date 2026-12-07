import { weddingPhotography, weddingVideography, type WeddingFaq } from "./weddings";

export type WeddingDiscipline = "photography" | "videography";

export const weddingLandings = {
  photography: {
    path: weddingPhotography,
    title: "Wedding Photoshoot Company In India",
    description: "Wedding photoshoot company in India for candid wedding photography, traditional family portraits, bridal shoots and pre-wedding sessions. Plan your coverage with Sparklines Studio.",
    hero: "Candid moments, family portraits and all the details you chose. Wedding photography planned around your people and your celebrations, anywhere in India.",
    introTitle: "Photographs of the day. And everyone who made it yours.",
    intro: "A wedding photoshoot needs room for both the planned pictures and everything happening around them. Our photographers make time for your couple portraits and family groups, then stay close to the moments you cannot schedule.",
    details: [
      ["Candid wedding photography", "The conversations, reactions and celebrations as they happen. We work around your rituals and give gentle direction when you need it."],
      ["Traditional photographs & portraits", "A clear family photo list, bridal and groom portraits, and photographs of your outfits, jewellery and venue details."],
      ["An edited photo collection", "A curated digital gallery of edited photographs. Albums, priority selections and extra sessions are listed separately in your proposal."],
    ],
    planningTitle: "A little planning makes better photographs.",
    planning: "Share your ceremony schedule, venues and the family photographs that matter to you. If both sides are getting ready at different locations, we plan separate photographers. For outdoor portraits, we choose a practical window with comfortable light and a weather alternative.",
    pricing: "Wedding photography packages depend on the number of events, coverage hours, photographer count and travel. Tell us your budget and we will explain what can fit, including editing, albums and any venue or travel charges. A budget range is a starting point, not a confirmed package price.",
    faqs: [
      ["Do you offer wedding photoshoots across India?", "Yes. We are based in Kolkata and take wedding photography enquiries across India. Share your city, venues and dates so we can confirm availability, travel and accommodation before booking."],
      ["Can we book candid and traditional wedding photography together?", "Yes. We plan candid coverage alongside family groups, ceremony photographs and couple portraits. Your proposal specifies the photographers, events and hours included."],
      ["How much does a wedding photoshoot cost?", "The cost depends on your events, hours, locations, team size and final deliverables. Choose a budget range in the form and tell us your plans. We will send a scope with the costs and optional extras clearly listed."],
      ["Do you cover pre-wedding, haldi and mehndi photoshoots?", "Yes. You can book individual celebrations or combine pre-wedding photography, engagement, haldi, mehndi, sangeet, wedding-day and reception coverage."],
      ["When will we receive our wedding photographs?", "We agree the selection process, editing schedule and delivery date in your proposal. Tell us before booking if you need selected photographs early for an invitation or announcement."],
      ["Can we add wedding videography?", "Yes. Photography and videography can share one coverage plan. We agree the film formats, recording requirements and team size separately so you know exactly what is included."],
    ] as readonly WeddingFaq[],
  },
  videography: {
    path: weddingVideography,
    title: "Wedding Videoshoot Company In India",
    description: "Wedding videoshoot company in India for cinematic wedding films, ceremony recordings, pre-wedding videos and wedding reels. Plan your videography with Sparklines Studio.",
    hero: "Your vows, your family’s voices and a dance floor worth remembering. Wedding videography and cinematic films for celebrations across India.",
    introTitle: "A wedding film with your people at its heart.",
    intro: "A good wedding video gives you more than a sequence of beautiful shots. We plan the filming around your events, the voices you want to keep and the way you want to watch it back. Your traditions and your schedule shape the coverage.",
    details: [
      ["Cinematic wedding films", "An edited highlights film built around the people and moments of your wedding. We agree the style, approximate length and music approach before filming."],
      ["Ceremony & performance recordings", "Longer recordings of rituals, speeches or sangeet performances can be included. Continuous coverage and sound access are planned in advance."],
      ["Pre-wedding videos & wedding reels", "A couple film before the wedding, a save-the-date video or short vertical edits for sharing. Each format is scoped in your proposal."],
    ],
    planningTitle: "The sound matters as much as the picture.",
    planning: "Tell us which vows, speeches and family messages you want recorded. We coordinate with your officiant, venue and sound team for microphone access and camera positions. Share the running order and filming restrictions so we can plan continuous coverage where it is needed.",
    pricing: "Wedding videography packages depend on the events, filming hours, camera crew, audio setup and edits you choose. A short cinematic highlights film and a full ceremony recording are different deliverables. Your quote lists each film, its format, delivery schedule and any travel costs.",
    faqs: [
      ["Do you travel across India for wedding videoshoots?", "Yes, subject to date and crew availability. We plan travel, equipment, accommodation and any venue permissions around your wedding location before confirming the booking."],
      ["What is included in a cinematic wedding film?", "A cinematic highlights film combines selected footage into a shorter story. The length, style, spoken audio, music and number of edits are agreed in your proposal. Full ceremony recordings are separate deliverables."],
      ["Can you record complete wedding ceremonies and sangeet performances?", "Yes, when included in the scope. Share the schedule and venue setup so we can plan camera positions, uninterrupted recording and sound access."],
      ["Do you make pre-wedding videos and vertical reels?", "Yes. We can plan a pre-wedding couple film, save-the-date edit and 9:16 wedding reels. The number, duration and delivery dates are confirmed before the shoot."],
      ["How much does wedding videography cost?", "The quote depends on your events, hours, crew, travel and editing requirements. Choose a budget range and share your location in the form. We will explain the coverage and films that can fit."],
      ["Can we book wedding photography with the video team?", "Yes. We can plan wedding photographers and filmmakers together, including separate teams where events overlap. Photography and film deliverables are itemised in your proposal."],
    ] as readonly WeddingFaq[],
  },
};
