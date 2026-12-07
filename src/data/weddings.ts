export const weddingHome = "/wedding-video-and-photo-shoot-in-india";
export const weddingPhotography = "/wedding-photoshoot-company-in-india";
export const weddingVideography = "/wedding-videoshoot-company-in-india";
export const weddingGallery = "/weddings/gallery";
export const weddingBudgets = ["Under ₹50,000", "Under ₹1.5 lakh", "Under ₹3 lakh", "Under ₹5 lakh", "More than ₹5 lakh"] as const;
export const weddingShootTypes = ["Haldi", "Mehndi", "Sangeet", "Engagement", "Pre-wedding", "The wedding day", "Reception", "Destination weddings"] as const;
export const weddingArtwork = "/weddings/indian-wedding-garden.webp";

export type WeddingMotif = "flower" | "henna" | "music" | "rings" | "sun" | "lotus" | "palace" | "spark";
export type WeddingFaq = readonly [string, string];

export interface WeddingCelebration {
  slug: string;
  name: string;
  title: string;
  description: string;
  phrase: string;
  intro: string;
  colour: "yellow" | "green" | "maroon" | "red";
  motif: WeddingMotif;
  kind?: "craft";
  moments: readonly [string, string][];
  planning: string;
  deliverables: string;
  faqs: readonly WeddingFaq[];
}

export const weddingCelebrations: WeddingCelebration[] = [
  {
    slug: "haldi-photography-videography-india", name: "Haldi", title: "Haldi Photography & Videography in India",
    description: "Haldi photography and videography across India. Candid family moments, turmeric rituals, colourful portraits and celebration films, planned around your ceremony.",
    phrase: "A little haldi. A whole lot of happy.",
    intro: "Yellow on your cheeks. Flowers in your hair. Everyone you love getting delightfully carried away. We photograph the rituals and film the laughter, leaving you free to enjoy the beautiful mess.",
    colour: "yellow", motif: "sun",
    moments: [["Before the first splash", "The floral jewellery, turmeric bowls, marigold decor and a few clean portraits before the festivities begin."], ["The happy chaos", "Candid coverage of the haldi application, family reactions and spontaneous moments between the planned rituals."], ["Your people, together", "Small family groups and couple portraits after the ceremony, with a practical plan for changing outfits and cleaning up."]],
    planning: "Tell us whether both families are celebrating together or at separate venues. A shaded space helps with midday portraits; a clear area for cameras protects the equipment from splashes without getting in the way of the fun.",
    deliverables: "Edited haldi photographs, a short celebration film and vertical highlights can be included. We agree the photographer and filmmaker count, hours and final formats in your proposal.",
    faqs: [["Can you cover the bride’s and groom’s haldi at different venues?", "Yes, subject to availability. Share both locations and timings so we can propose separate coverage teams and account for travel between venues."], ["Can we book haldi photography without video?", "Yes. Ask for photography only, film only or both. Your quote will identify the coverage and deliverables you choose."], ["What if our haldi is outdoors in strong sunlight?", "We plan portraits around the available shade and light. Share your ceremony timing and venue photographs so we can discuss a practical setup."], ["Do you travel outside Kolkata for haldi ceremonies?", "We take enquiries across India. Team availability, travel, accommodation and local logistics are confirmed before booking."]],
  },
  {
    slug: "mehndi-photography-videography-india", name: "Mehndi", title: "Mehndi Photography & Videography in India",
    description: "Mehndi photography and videography across India, from intricate henna details and bridal portraits to family celebrations and candid mehndi-night films.",
    phrase: "Love, written in the little details.",
    intro: "The patterns on your palms. Your friends singing that one song. The anticipation before everything begins. We make room for the quiet details and the loud, lovely people around them.",
    colour: "green", motif: "henna",
    moments: [["Every intricate line", "Close photographs of the henna application, finished designs, bridal accessories and the hands that hold yours."], ["The in-between stories", "Conversations, games, dancing and family moments while the mehndi artists work."], ["An unhurried portrait", "Comfortable seated portraits and short couple sessions planned around application and drying time."]],
    planning: "Share the artist’s schedule, venue light and when your henna is expected to finish. We can photograph fresh designs as they are completed or plan a second detail session once the stain develops.",
    deliverables: "Your scope can include an edited image gallery, a mehndi highlights film and short vertical edits. Detail shots and the music-led celebration need different kinds of coverage, so we plan both with you.",
    faqs: [["When should we schedule mehndi detail photographs?", "We can capture the application and freshly finished designs during the event. If you want photographs of the developed stain, add a short portrait session on the following day."], ["Will the shoot interrupt the mehndi artist?", "We plan with your artist and keep detail coverage gentle. Portraits can be seated, and we avoid asking you to move while intricate work is underway."], ["Can you cover an intimate mehndi at home?", "Yes. Tell us the space, approximate guest count and timings so we can suggest a suitable team and lighting approach."], ["Can we combine mehndi and sangeet coverage?", "Yes. Send both schedules and venues. We will define the total hours, team requirements and separate or combined film deliverables in the quote."]],
  },
  {
    slug: "sangeet-photography-videography-india", name: "Sangeet", title: "Sangeet Photography & Videography in India",
    description: "Sangeet photography and videography throughout India. Stage performances, couple entries, family reactions and dance-floor stories captured in photographs and film.",
    phrase: "Your favourite people. Their wildest moves.",
    intro: "For the rehearsed routines and the wonderfully unrehearsed ones. We follow the energy on stage and off it, so your sangeet feels just as alive when you watch it again.",
    colour: "maroon", motif: "music",
    moments: [["The big entrance", "Couple and family entrances, outfit details and portraits before the stage programme begins."], ["Every performance", "Planned stage angles, audience reactions and full performance recordings when included in your scope."], ["After the choreography", "The unplanned dance floor, friends cheering from the wings and the moments between performances."]],
    planning: "Send the running order and introduce us to your sound and lighting team. Clean audio access, stage sightlines and any LED-screen flicker need planning; we also agree where cameras can stand without obstructing guests.",
    deliverables: "Choose edited photographs, a sangeet highlights film, full performance edits and social clips. Full-length performances and usable live audio are scoped explicitly rather than assumed.",
    faqs: [["Will we receive every dance performance in full?", "Full performance recordings can be added to the scope. Share the running order so we can plan continuous coverage, camera angles and audio access."], ["Can you record audio directly from the sound desk?", "We can request a feed from the venue’s sound team and plan a backup recording. Access and compatibility must be checked in advance; final audio depends on the source provided."], ["Can you cover low-light dance floors?", "We plan camera and lighting needs around your venue. Tell us about lasers, LED screens and lighting restrictions so these can be discussed with your production team."], ["Can we include rehearsal footage?", "Yes, if scheduled as an additional session. It can add context to a sangeet film and help us anticipate key performance moments."]],
  },
  {
    slug: "engagement-photography-videography-india", name: "Engagement", title: "Engagement Photography & Videography in India",
    description: "Engagement photography and videography across India. Ring ceremonies, couple portraits, intimate family celebrations and engagement highlights films.",
    phrase: "The yes before the forever.",
    intro: "A ring, a room full of love and the start of something wonderful. From intimate roka ceremonies to a full engagement celebration, we keep the photographs personal and the film full of feeling.",
    colour: "red", motif: "rings",
    moments: [["The promise", "Ring exchanges, blessings and the reactions that make your engagement feel like yours."], ["The two of you", "Gently guided portraits with time for jewellery, outfits and a few relaxed moments together."], ["Families becoming family", "Introductions, formal group photographs, speeches and the small connections happening around the room."]],
    planning: "Allow a short portrait window before guests arrive and share the ring ceremony sequence. A family photo list helps us organise groups quickly, especially when relatives are travelling or elderly guests need a seated setup.",
    deliverables: "An edited engagement gallery, a short event film and announcement-ready vertical edits can be scoped together or separately. Tell us if you need selected images for invitations and agree the timing in advance.",
    faqs: [["Do you cover roka and ring ceremonies?", "Yes. Describe your traditions, the order of events and any moments that should be photographed discreetly so the plan reflects your family’s celebration."], ["Can we book a small engagement celebration?", "Yes. We scope the team around your timings, venue and the photography or film coverage you want."], ["Can we use the photographs for our wedding invitations?", "Tell us which images you need and your invitation deadline. We will agree selection, editing and delivery timing before the event."], ["Can you photograph a surprise proposal?", "We can discuss a discreet proposal session. Share the location and plan privately so access, timing, permissions and a backup meeting point can be arranged."]],
  },
  {
    slug: "pre-wedding-photo-video-shoot-india", name: "Pre-wedding", title: "Pre-Wedding Photo & Video Shoot in India",
    description: "Plan a pre-wedding photo and video shoot anywhere in India. Natural couple portraits, story-led films, location planning and a shoot that feels like you.",
    phrase: "Before the big day, just us.",
    intro: "A city you fell in love in. A quiet shoreline. Your everyday coffee spot. A pre-wedding shoot can be an adventure or something beautifully ordinary, with space to be yourselves.",
    colour: "green", motif: "flower",
    moments: [["A place with meaning", "Location-led portraits built around your story, available light and the permissions needed to photograph there."], ["Comfort over choreography", "Simple prompts, walking, conversation and pauses that help you relax rather than perform for the camera."], ["Your story in motion", "A short couple film, personal audio or a save-the-date edit when included in your chosen scope."]],
    planning: "We discuss location access, outfit changes, walking distances and a weather alternative. Sunrise or late-afternoon light often works well; travel, permits, venue fees and styling are itemised separately where applicable.",
    deliverables: "Choose an edited portrait gallery, a pre-wedding film or both, with optional save-the-date and vertical formats. The proposal sets the locations, hours, outfit changes and editing approach.",
    faqs: [["Can you help us choose a pre-wedding location in India?", "Yes. Tell us your preferred region, travel comfort and visual references. We can discuss location options, access, timing and permit requirements before you make bookings."], ["We are camera shy. Will this work for us?", "We allow time to settle in and use simple prompts rather than a long list of poses. Tell us what feels comfortable and which kinds of photographs you like."], ["Are outfits, makeup and location fees included?", "Only if explicitly listed in your proposal. We clarify styling, travel, accommodation, entry fees and permits before confirming the shoot."], ["What happens if it rains?", "We discuss a sheltered alternative or rescheduling options before booking. The agreed terms will explain what happens to travel costs and venue charges."]],
  },
  {
    slug: "wedding-day-photography-videography-india", name: "The wedding day", title: "Wedding Day Photography & Videography in India",
    description: "Wedding day photography and videography across India. Candid moments, traditional ceremonies, family portraits and cinematic wedding films planned around your rituals.",
    phrase: "The big moments. The almost-missed ones.",
    intro: "The deep breath before the entrance. A parent trying not to cry. The rituals, the vows and the faces in the crowd. We build a coverage plan around your traditions and the people who matter most.",
    colour: "maroon", motif: "lotus",
    moments: [["Getting ready, together apart", "Preparations, outfits, meaningful details and family interactions at one or both locations, depending on team size."], ["The heart of your ceremony", "Entrances, vows or rituals and family reactions, planned with your officiant and venue restrictions in mind."], ["A moment to yourselves", "Couple portraits, essential family groups and the quieter moments before the next celebration begins."]],
    planning: "We map your actual ceremony rather than assuming one set of rituals. Share both preparation venues, the officiant’s guidance, important family names and any moments that should remain private. Parallel events may need separate teams.",
    deliverables: "Your wedding-day scope can include candid and traditional photography, a cinematic highlights film, longer ceremony edits and vertical clips. Hours, team size, film duration, audio, revisions and delivery dates are agreed in writing.",
    faqs: [["Do you cover different wedding traditions?", "We plan around the ceremony you are having. Tell us the rituals, timings, languages, venue rules and any restrictions so we can prepare a respectful coverage plan."], ["Can you cover both partners getting ready?", "Yes, when the locations and team plan allow it. If preparations happen at the same time in different places, we quote for the separate coverage needed."], ["Are candid and traditional photography both available?", "Yes. We can combine documentary-style moments with organised family portraits and traditional ceremony coverage. Your proposal identifies the roles assigned to each part."], ["Are drone shots included?", "Drone footage is optional and subject to venue consent, local permissions, safe conditions and operator availability. We do not promise aerial footage for every location."]],
  },
  {
    slug: "reception-photography-videography-india", name: "Reception", title: "Wedding Reception Photography & Videography in India",
    description: "Wedding reception photography and videography across India. Couple portraits, guest greetings, speeches, stage photographs and dance-floor celebration films.",
    phrase: "And then, we celebrate.",
    intro: "The formal portraits your family will frame. The speeches you will want to hear again. The party that goes on a little longer than planned. We make space for all of it.",
    colour: "yellow", motif: "spark",
    moments: [["Dressed for the evening", "Portraits of the two of you, reception outfits and venue details before the guest queue begins."], ["Everyone who came for you", "Stage greetings, family groups, toasts and the people travelling to celebrate with you."], ["The last song", "Cake cutting, first dances, performances and candid party coverage within your booked hours."]],
    planning: "Share guest numbers, stage access and the evening’s running order. We can plan separate guest-greeting and candid coverage, and a portrait window before the reception helps keep the rest of your evening relaxed.",
    deliverables: "Edited reception photographs, an evening highlights film, speech recordings and vertical party edits can be included. We confirm coverage hours and any overtime terms before the event.",
    faqs: [["Can you photograph every guest on stage?", "We can plan dedicated stage coverage, but individual photographs depend on the flow of guests, timings and access. A family coordinator helps organise priority groups."], ["Can we book reception coverage separately?", "Yes. Share the city, venue, date and timings and we can scope a reception-only photography or film team."], ["Can you record speeches in full?", "Full speech edits can be added. We coordinate with the sound team on a suitable audio feed and plan camera positions in advance."], ["What if the party runs late?", "Your proposal defines the covered hours and how any additional coverage is agreed and charged, subject to the team’s availability."]],
  },
  {
    slug: "destination-wedding-photography-videography-india", name: "Destination weddings", title: "Destination Wedding Photography & Videography in India",
    description: "Destination wedding photography and videography throughout India. Plan multi-day wedding coverage, travel, ceremony teams and story-led films for your celebration.",
    phrase: "Somewhere special. Everyone you love.",
    intro: "Palace courtyards, coastal sunsets or a place that simply feels like home. We plan the photography and films around your destination, your people and the rhythm of a wedding that unfolds over days.",
    colour: "red", motif: "palace",
    moments: [["The place you chose", "Venue details, arrivals and atmospheric location shots, with access and permissions arranged ahead of time."], ["The whole wedding weekend", "Welcome dinners, haldi, mehndi, sangeet, the ceremony and the reception, each with an agreed team and schedule."], ["A story that stays together", "A consistent photography and film direction across events, with time for couple portraits and quieter family moments."]],
    planning: "We coordinate travel days, accommodation, venue access, equipment logistics and a weather plan. Remote venues, simultaneous ceremonies and late finishes need specific crew arrangements. Travel costs and any recce are agreed separately.",
    deliverables: "A multi-event edited gallery, an overall wedding highlights film, event films and social edits can be scoped to your itinerary. We specify which events, days and travel arrangements are included.",
    faqs: [["Which destinations in India can we enquire about?", "You can enquire for any destination in India, including Rajasthan, Goa, Kerala, the hills and major cities. Availability, local access and logistics are checked before we confirm a booking."], ["Are crew travel and accommodation included?", "The quote will show whether travel, transfers, accommodation, meals and equipment transport are included or arranged by you. These depend on the destination and schedule."], ["Can one team cover the entire wedding weekend?", "We can plan a consistent team across multiple events, subject to availability. Simultaneous events or venues may require additional photographers and filmmakers."], ["Do you work with our wedding planner?", "Yes. We coordinate the event timeline, venue rules, portrait windows and vendor contacts with your planner while confirming creative priorities directly with you."]],
  },
];

weddingCelebrations.push(
  {
    slug: "candid-wedding-photography-india", name: "Candid photography", title: "Candid Wedding Photography in India", kind: "craft",
    description: "Candid wedding photography across India. Natural couple portraits, family stories and unscripted moments, from pre-wedding celebrations to the final dance.",
    phrase: "The best moments don’t know they’re being photographed.",
    intro: "A look across the room. Your friends losing themselves on the dance floor. A parent’s hand in yours. Our candid coverage makes space for the day to happen, with gentle direction for the portraits you want to keep.",
    colour: "green", motif: "flower",
    moments: [["People over poses", "We learn who matters to you and stay attentive to their reactions, conversations and connections throughout the event."], ["A little gentle guidance", "Simple prompts and a calm portrait window help you feel comfortable while keeping the pictures personal."], ["The story around the ceremony", "Preparations, quiet pauses, rituals and celebration all belong in the same photographic story."]],
    planning: "Introduce us to your immediate family, tell us about any sensitive moments and choose someone who can help organise group portraits. Candid coverage works alongside traditional photography; parallel events need an appropriate team.",
    deliverables: "A curated edited digital gallery, with the event coverage, team size and delivery schedule defined in your proposal. Albums, additional photographers and priority selections can be scoped separately.",
    faqs: [["What is candid wedding photography?", "It focuses on genuine interactions and moments as they unfold. We still plan around your ceremony and can guide portraits when you want them."], ["Can we have traditional family photographs as well?", "Yes. We build a family photo list and agree when to take the groups. If you need continuous candid and traditional coverage at once, we discuss the team required."], ["Do you photograph haldi and mehndi candidly?", "Yes. These celebrations often have wonderful spontaneous moments. Share the timings, venues and rituals so we can plan the coverage."], ["Will you travel for candid wedding photography?", "We take enquiries across India and confirm dates, crew, travel and local arrangements before booking."]],
  },
  {
    slug: "cinematic-wedding-films-india", name: "Cinematic wedding films", title: "Cinematic Wedding Films in India", kind: "craft",
    description: "Cinematic wedding films across India. Story-led wedding videography, meaningful sound, celebration highlights and portrait films planned around your people and traditions.",
    phrase: "Not just how it looked. How it felt.",
    intro: "The voices you know by heart. The breath before the vows. The song that brings everyone to their feet. We bring the sights, sounds and small stories of your wedding into a film with a feeling of its own.",
    colour: "maroon", motif: "music",
    moments: [["A story, before the edit", "We discuss your people, your celebrations and the mood of the film before deciding which moments and sounds to follow."], ["Voices worth keeping", "Vows, speeches and family messages can be recorded when planned, with sound access and permissions arranged in advance."], ["From the first frame to the last", "Preparations, ritual details, candid reactions and celebration footage give the edit its rhythm and emotional shape."]],
    planning: "Share your running order, venue restrictions and the audio you want to preserve. Film duration, music use, spoken language, vertical formats, full ceremony edits and revisions should all be agreed before the shoot.",
    deliverables: "A cinematic highlights film with optional individual event films, full performances, ceremony recordings and short vertical edits. Your proposal specifies exactly which versions, lengths and delivery dates are included.",
    faqs: [["Is a cinematic film different from a full wedding recording?", "Yes. A highlights film is edited to tell a story. A full ceremony or performance recording follows the event at greater length and is a separate deliverable when included in your scope."], ["Can we get vertical wedding reels too?", "Yes. We can plan 9:16 social edits alongside your main film, with the number, length and delivery timing agreed in your proposal."], ["Can you include our vows and speeches?", "Yes, when sound access and coverage are arranged. We coordinate with the officiant, sound team and venue, and discuss any restrictions before the event."], ["Can you film a destination wedding in India?", "Yes, subject to date and crew availability. We plan travel, event coverage, permissions and equipment logistics around your destination."]],
  },
  {
    slug: "bridal-portrait-photography-india", name: "Bridal portraits", title: "Bridal Portrait Photography in India", kind: "craft",
    description: "Bridal portrait photography across India. Thoughtful getting-ready photographs, outfit and jewellery details, natural bridal portraits and wedding-day photo sessions.",
    phrase: "A little quiet. A little you. A whole lot of beautiful.",
    intro: "You chose every detail with feeling. We give your bridal portraits that same care, with a calm window for your outfit, jewellery and the version of you stepping into a new chapter.",
    colour: "red", motif: "lotus",
    moments: [["The finishing touches", "Makeup, jewellery, the dupatta and the people helping you get ready, captured with your comfort and privacy in mind."], ["A portrait that feels like you", "Gentle direction, considered light and enough time to settle in without turning your wedding into a long photo session."], ["The people beside you", "Portraits with parents, siblings and friends, plus small details and heirlooms with a story of their own."]],
    planning: "Allow a portrait window between getting ready and your entrance. Share the makeup schedule, preparation room, outfit changes and any photography boundaries, so we can work with your team and keep the day moving.",
    deliverables: "Edited bridal portraits and getting-ready photographs within an agreed session or wedding-day plan. A dedicated portrait film, separate studio session or priority selection can be added to the scope.",
    faqs: [["When should bridal portraits happen?", "Usually after makeup and dressing, before the ceremony entrance. We agree a practical portrait window with you and your makeup artist so the schedule feels comfortable."], ["Can I book a separate bridal portrait session?", "Yes. Tell us your city, outfits and location ideas so we can discuss a dedicated session, travel and any venue fees."], ["Can family members join the portraits?", "Yes. A short priority list helps us make room for meaningful photographs with your parents, siblings and close friends."], ["Can you photograph the groom getting ready as well?", "Yes. If preparations overlap at separate venues, we plan the additional team needed to cover both locations."]],
  },
);

export function weddingHref(celebration: WeddingCelebration) { return `/weddings/${celebration.slug}`; }
export function weddingBySlug(slug: string) { return weddingCelebrations.find(page => page.slug === slug); }

export function relatedWeddingPages(page: WeddingCelebration) {
  const relationships: Record<string, string[]> = {
    "haldi-photography-videography-india": ["mehndi-photography-videography-india", "candid-wedding-photography-india", "wedding-day-photography-videography-india"],
    "mehndi-photography-videography-india": ["haldi-photography-videography-india", "sangeet-photography-videography-india", "bridal-portrait-photography-india"],
    "sangeet-photography-videography-india": ["cinematic-wedding-films-india", "reception-photography-videography-india", "wedding-day-photography-videography-india"],
    "engagement-photography-videography-india": ["pre-wedding-photo-video-shoot-india", "candid-wedding-photography-india", "wedding-day-photography-videography-india"],
    "pre-wedding-photo-video-shoot-india": ["engagement-photography-videography-india", "cinematic-wedding-films-india", "destination-wedding-photography-videography-india"],
    "wedding-day-photography-videography-india": ["bridal-portrait-photography-india", "cinematic-wedding-films-india", "reception-photography-videography-india"],
    "reception-photography-videography-india": ["sangeet-photography-videography-india", "cinematic-wedding-films-india", "candid-wedding-photography-india"],
    "destination-wedding-photography-videography-india": ["pre-wedding-photo-video-shoot-india", "wedding-day-photography-videography-india", "cinematic-wedding-films-india"],
    "candid-wedding-photography-india": ["haldi-photography-videography-india", "pre-wedding-photo-video-shoot-india", "wedding-day-photography-videography-india"],
    "cinematic-wedding-films-india": ["pre-wedding-photo-video-shoot-india", "sangeet-photography-videography-india", "destination-wedding-photography-videography-india"],
    "bridal-portrait-photography-india": ["mehndi-photography-videography-india", "wedding-day-photography-videography-india", "candid-wedding-photography-india"],
  };
  return (relationships[page.slug] ?? []).map(weddingBySlug).filter((item): item is WeddingCelebration => !!item);
}

export const weddingFaqs: readonly WeddingFaq[] = [
  ["Do you offer wedding video and photo shoots across India?", "Yes. Our studio is based in Kolkata and we take wedding photography and videography enquiries throughout India. Share your city, venues and dates so we can check team availability and work out the travel plan before confirming."],
  ["Can we book photography and videography together?", "Yes. We can build one coverage plan for both, or quote photography only or film only. We specify the photographers, filmmakers, hours and final deliverables so you know what is included."],
  ["How much does wedding photography and videography cost?", "We quote for your actual celebration. The number of events, coverage hours, team size, location, travel and final photo and film deliverables determine the fee. Send your dates and outline for an itemised proposal."],
  ["What will we receive, and when?", "Your proposal sets out the edited photographs, film formats and lengths, delivery schedule and revision terms. Albums, full ceremony recordings, raw footage and short social edits are discussed separately and included only when listed."],
  ["Can you cover our traditions and family priorities?", "Tell us about your ceremony, important rituals, languages, family groups and anything that should remain private. We prepare the coverage plan around your event and coordinate with your officiant or planner where needed."],
  ["How do we reserve our wedding dates?", "Send the enquiry below. We check availability, discuss your celebrations and share the scope and booking terms. Your dates are reserved only after the agreed booking process is completed; sending an enquiry does not reserve them."],
];
