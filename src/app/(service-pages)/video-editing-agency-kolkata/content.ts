import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "video-editing-agency-kolkata",
  name: "Video Editing",
  title: "Video Editing Agency Kolkata",
  family: "Film & motion",
  description: "Video editing agency Kolkata for story-led edits, campaign cutdowns, colour and sound finishing. Build a practical post-production workflow around your footage.",
  hero: [
    "Find the story.",
    "Shape the final frame."
  ],
  intro: "Kolkata teams with existing footage need an editing partner who can assess what the material supports before promising the finished film. We review the brief, media and delivery requirements, then plan a post-production workflow with clear review stages.",
  insight: {
    title: "The edit starts with a media and story assessment.",
    paragraphs: [
      "Footage quality, coverage, recorded sound and missing moments influence the options available. We identify those limits early and recommend a realistic treatment. Editing can improve structure and emphasis, but it cannot truthfully create an event or demonstration that was never captured.",
      "A shared review process prevents conflicting instructions. We agree who consolidates feedback, which version is under review and when the structure should be approved before detailed finishing. Captions, colour, sound and platform versions then follow a stable edit."
    ]
  },
  decisions: [
    {
      title: "What material and permissions are available?",
      body: "Review footage, audio, graphics, project files and licences. Check the format, transfer method and whether the material can be used for the intended channels."
    },
    {
      title: "Which story can the footage support?",
      body: "Develop an outline around the strongest usable moments. Identify gaps that can be addressed with supplied graphics, additional capture or a narrower brief."
    },
    {
      title: "How will review and delivery work?",
      body: "Agree reviewers, feedback rounds, version naming, deadlines and export requirements. Keep source-file handover and long-term media storage explicit in the scope."
    }
  ],
  deliverables: [
    {
      title: "Media and treatment review",
      body: "A usable-footage assessment and agreed narrative direction."
    },
    {
      title: "Structured edit stages",
      body: "Assembly or rough cut, consolidated reviews and a clear point for picture approval."
    },
    {
      title: "Finishing and delivery",
      body: "Scoped colour, sound, captions, graphics and export versions."
    }
  ],
  example: {
    title: "Turn interview coverage into a focused customer story",
    brief: "An illustrative Kolkata team has a long interview and supporting workplace footage but no approved outline.",
    plan: "Select one customer problem, assemble a concise narrative and use only supporting shots that genuinely relate to the statements.",
    measure: "Review clarity, factual approval and the asset’s usefulness in its intended sales or publishing context."
  },
  faqs: [
    [
      "Can you work with footage from another crew?",
      "Yes, after checking the files, rights, coverage and technical requirements. We flag constraints before confirming the treatment."
    ],
    [
      "Are unlimited revisions included?",
      "Review rounds and the kind of changes they cover are agreed in the proposal. A new concept or new footage can change the scope."
    ],
    [
      "Will we receive the project files?",
      "Project files, linked media, licensed assets and storage arrangements need an explicit handover agreement."
    ]
  ],
  related: [
    "",
    "corporate-video-production-kolkata",
    "social-media-video-production-kolkata",
    "motion-graphics-agency-kolkata"
  ],
  reading: [
    "brand-authenticity-strategy"
  ]
};

export const depth: ServiceDepth = {
goal:"Give existing footage a clear story and consistent finish, with an edit structure that suits where the audience will watch it.",
question:"What is the strongest story inside your footage?",
guide:[
["Audit before promising an edit","The useful scope depends on what was recorded. We check coverage, resolution, frame rates, audio quality and whether the required moments exist. A reference video cannot make missing footage appear. Identifying gaps at the beginning gives you a choice between a revised concept, supplementary assets or a focused pickup shoot."],
["Organise the material","An organised handoff saves review time. Provide original files, folder names, interview transcripts where available and a note identifying key scenes. Proxy workflows can help with larger projects, but originals remain important for finishing. Confirm who owns the supplied footage, music and graphics before including them in an edit intended for public distribution."],
["Approve the spine first","The first assembly should establish the opening, sequence and ending. Comment on missing context, pace and emphasis before fine colour adjustments. Consolidated feedback with timecodes is easier to act on than contradictory messages from several reviewers. We agree who approves the story and who checks factual or brand details."],
["Finish for the destination","A film for a presentation screen needs different checks from a muted mobile feed. Sound levels, readable captions, graphics safe areas and export settings all affect the result. Reframing a horizontal shot can lose important information, so vertical versions may need a different sequence rather than a single automated crop."]],
evidence:["Assess editing through complete sequences: transitions, continuity, sound and the time given to an idea. The studio library offers visible references, without suggesting those films began from the same supplied material as your project.","For an existing-footage brief, an asset audit and sample assembly are more useful evidence than an unexplained showreel. They reveal the available options and any limitations before the full edit progresses."],
handover:"Agree the master exports, caption files, project archive and retention period. A tidy archive should identify licensed assets and linked media, so another editor can understand what is required if the film is updated later."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Video Editing Agency Kolkata",
  opening: "Our video editing agency in Kolkata turns footage you already have into a reviewable story and delivery-ready edits. We agree what needs cutting, which footage and audio are usable and which versions you need before editing starts.",
  brief: "Send a footage inventory, the target lengths and delivery formats. Flag missing media, subtitles, colour work and project-file handover if relevant.",
};
