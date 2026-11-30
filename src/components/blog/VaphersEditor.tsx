"use client";

import type { NodeViewProps, Editor } from "@tiptap/react";
import { uploadBlogImage } from "./RichTextEditor";
import React, { useRef, useState, Fragment, useEffect } from "react";
import {
  useEditor,
  EditorContent,
  ReactNodeViewRenderer,
  NodeViewWrapper,
  NodeViewContent,
} from "@tiptap/react";
import { Node, mergeAttributes } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { common, createLowlight } from "lowlight";
import Heading from "@tiptap/extension-heading";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import ListItem from "@tiptap/extension-list-item";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import Blockquote from "@tiptap/extension-blockquote";
import HardBreak from "@tiptap/extension-hard-break";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";

import { Dialog, Transition } from "@headlessui/react";

import {
  Bold,
  Italic,
  Strikethrough,
  Underline as UnderlineIcon,
  Code,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link as LinkIcon,
  ImageIcon,
  Undo,
  Redo,
  Table2,
  Minus,
  Columns,
  Link2Off,
  Quote,
  Trash2,
  BetweenHorizonalEnd,
  BetweenVerticalEnd,
  HelpCircle,
  Megaphone,
  Star,
  Terminal,
  Copy,
  Check,
  Calendar,
  Sparkles,
  SearchCheck,
  Crosshair,
  ChevronDown,
  Layers,
  Video as Youtube,
  Globe,
  Images,
  TrendingUp,
  Gift,
  CheckSquare,
  Film,
  Target,
  Lightbulb,
} from "lucide-react";
import { founders } from "@/data/founders";
import {
  YouTubeEmbedNode,
  WebsiteCardNode,
  ImageGalleryNode,
  MediaEmbedNode,
  isLikelyImageUrl,
  validateImageSize,
} from "./EditorEmbedExtensions";

const lowlight = createLowlight(common);

type EditorProps = {
  content: string;
  onChange?: (value: string) => void;
  title: string;
  onTitleChange: (value: string) => void;
  hideWidgets?: boolean;
  sourceMode?: boolean;
  onSourceModeChange?: (value: boolean) => void;
};

const Divider = () => (
  <div className="w-[1px] h-4 bg-[#e5e5e5] mx-1 hidden sm:block" />
);

const CodeBlockComponent = ({ node, updateAttributes }: NodeViewProps) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(node.textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <NodeViewWrapper className="relative group my-6 font-mono">
      <div className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center gap-2">
        <select
          contentEditable={false}
          value={node.attrs.language || "javascript"}
          onChange={(event) =>
            updateAttributes({ language: event.target.value })
          }
          className="text-xs bg-white border border-gray-200 rounded px-2 py-1 text-gray-600 shadow-sm focus:outline-none cursor-pointer"
        >
          <option value="null">auto</option>
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
          <option value="python">Python</option>
          <option value="json">JSON</option>
        </select>
        <button
          onClick={copyToClipboard}
          className="p-1.5 bg-white hover:bg-gray-50 border border-gray-200 rounded text-gray-500 shadow-sm transition-colors flex items-center justify-center cursor-pointer"
          title="Copy code"
        >
          {copied ? (
            <Check size={14} className="text-teal-600" />
          ) : (
            <Copy size={14} />
          )}
        </button>
      </div>
      <pre className="!bg-[#f7f6f3] !rounded-md !p-5 !text-[14px] !leading-relaxed !text-[#eb5757] overflow-x-auto !shadow-none no-scrollbar">
        <NodeViewContent
          as="div"
          className="!bg-transparent !p-0 !text-inherit"
        />
      </pre>
    </NodeViewWrapper>
  );
};

const CustomCodeBlock = CodeBlockLowlight.extend({
  addNodeView() {
    return ReactNodeViewRenderer(CodeBlockComponent);
  },
});

// --- CUSTOM IMAGE COMPONENT FOR CAPTIONS ---
const ImageComponent = ({ node, updateAttributes }: NodeViewProps) => {
  return (
    <NodeViewWrapper
      as="figure"
      className="relative group my-8 flex flex-col items-center max-w-full"
    >
      <img
        src={node.attrs.src}
        alt={node.attrs.alt}
        title={node.attrs.title}
        style={{
          width: node.attrs.width || "auto",
          height: node.attrs.height || "auto",
        }}
        className="rounded-md shadow-sm max-w-full"
      />
      <input
        type="text"
        className="mt-0 text-[0.875rem] text-center text-[#6b7280] bg-transparent border-none outline-none w-full max-w-md placeholder:text-gray-300 transition-colors hover:bg-gray-50 focus:bg-gray-50 rounded px-2 py-1"
        placeholder="Write a caption..."
        value={node.attrs.caption || ""}
        onChange={(e) => updateAttributes({ caption: e.target.value })}
        onKeyDownCapture={(e) => e.stopPropagation()}
      />
    </NodeViewWrapper>
  );
};

const CustomImage = Image.extend({
  inline: false,
  group: "block",
  draggable: true,

  addAttributes() {
    return {
      src: {},
      alt: { default: "" },
      title: { default: "" },
      width: { default: null },
      height: { default: null },
      style: { default: null },
      caption: { default: "" },
      float: { default: "none" },
    };
  },
  parseHTML() {
    return [
      {
        tag: "figure",
        getAttrs: (dom) => {
          const img = dom.querySelector("img");
          const figcaption = dom.querySelector("figcaption");
          if (!img) return false;
          return {
            src: img.getAttribute("src"),
            alt: img.getAttribute("alt"),
            title: img.getAttribute("title"),
            caption: figcaption
              ? figcaption.textContent || figcaption.innerText
              : "",
            style: dom.getAttribute("style"),
          };
        },
      },
      { tag: "img" },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    const { caption, style, float, width, height, ...imgAttrs } =
      HTMLAttributes;
    const figureStyle =
      `${style || ""} float: ${float || "none"}; width: ${width || "auto"}; height: ${
        height || "auto"
      };`.trim();

    if (caption) {
      return [
        "figure",
        { class: "image-wrapper", style: figureStyle },
        ["img", { ...imgAttrs, style: figureStyle }],
        ["figcaption", {}, caption],
      ];
    }

    return [
      "figure",
      { class: "image-wrapper", style: figureStyle },
      ["img", { ...imgAttrs, style: figureStyle }],
    ];
  },
  addNodeView() {
    return ReactNodeViewRenderer(ImageComponent);
  },
});

const StrategyBox = Node.create({
  name: "strategyBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [
      {
        tag: 'div[data-type="strategy"]',
        contentElement: (node) =>
          (node as HTMLElement).querySelector(".widget-main-col") ||
          (node as HTMLElement),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "strategy",
        class:
          "widget-container relative overflow-hidden bg-[#edf2ff] border-2 border-[#121b34] shadow-[6px_8px_0_#2055e8] px-6 pt-7 pb-0 sm:px-9 sm:pt-9 sm:pb-0 my-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end not-prose",
      }),
      [
        "div",
        {
          class:
            "widget-main-col md:col-span-7 pb-7 sm:pb-9 flex flex-col justify-center text-left [&>h2,&>h3]:!text-[#121b34] [&>h2,&>h3]:!text-2xl sm:[&>h2,&>h3]:!text-3xl [&>h2,&>h3]:!font-extrabold [&>h2,&>h3]:!tracking-tight [&>h2,&>h3]:!mb-3 [&>h2,&>h3]:!mt-0 [&>h2,&>h3]:!leading-[1.08] [&>p:not(:last-of-type)]:!text-[#353d49] [&>p:not(:last-of-type)]:!text-[15px] [&>p:not(:last-of-type)]:!leading-relaxed [&>p:not(:last-of-type)]:!mb-6 [&_a]:!inline-flex [&_a]:!items-center [&_a]:!justify-center [&_a]:!gap-2 [&_a]:!bg-[#f45c2a] hover:[&_a]:!bg-[#2055e8] [&_a]:!text-white [&_a]:!font-bold [&_a]:!py-3.5 [&_a]:!px-7 [&_a]:!rounded-full [&_a]:!text-sm [&_a]:!shadow-[3px_4px_0_#121b34] [&_a]:!transition-all [&_a]:!cursor-pointer [&_a]:!no-underline [&_a]:!w-fit",
        },
        0,
      ],
      [
        "div",
        {
          class:
            "widget-card-col md:col-span-5 relative flex flex-col justify-end select-none pt-2",
          contenteditable: "false",
        },
        [
          "div",
          {
            class:
              "relative bg-[#2055e8] border-2 border-b-0 border-[#121b34] px-4 pt-5 pb-0 text-white shadow-[4px_0_0_#121b34]",
          },
          [
            "div",
            { class: "flex items-center justify-between gap-2 mb-2" },
            [
              "span",
              {
                class:
                  "inline-block font-mono text-[10px] font-bold uppercase tracking-widest bg-[#f45c2a] text-white px-2.5 py-1",
              },
              "✳ FREE GROWTH CALL",
            ],
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-wider text-[#d2ddff]",
              },
              "ASAD & SAIF",
            ],
          ],
          [
            "div",
            {
              class:
                "flex items-end justify-center -space-x-8 pt-2 overflow-visible",
            },
            [
              "img",
              {
                src: founders[0].image,
                alt: `${founders[0].name} — Sparklines Studio Co-Founder`,
                class:
                  "sparklines-founder-wobble !h-48 sm:!h-56 !w-auto !max-w-none object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_10px_18px_rgba(18,27,52,0.45)]",
              },
            ],
            [
              "img",
              {
                src: founders[1].image,
                alt: `${founders[1].name} — Sparklines Studio Co-Founder`,
                class:
                  "sparklines-founder-wobble-alt !h-48 sm:!h-56 !w-auto !max-w-none object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_10px_18px_rgba(18,27,52,0.45)]",
              },
            ],
          ],
        ],
      ],
    ];
  },
});

const AiAuditBox = Node.create({
  name: "aiAuditBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [
      {
        tag: 'div[data-type="ai-audit"]',
        contentElement: (node) =>
          (node as HTMLElement).querySelector(".widget-main-col") ||
          (node as HTMLElement),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "ai-audit",
        class:
          "widget-container relative overflow-hidden bg-[#191c19] text-[#f8f7f3] border-2 border-[#121b34] border-t-4 border-t-[#f45c2a] shadow-[6px_8px_0_#f45c2a] px-6 pt-7 pb-0 sm:px-9 sm:pt-9 sm:pb-0 my-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end not-prose",
      }),
      [
        "div",
        {
          class:
            "widget-main-col md:col-span-7 pb-7 sm:pb-9 flex flex-col justify-center text-left [&>h2,&>h3]:!text-white [&>h2,&>h3]:!text-2xl sm:[&>h2,&>h3]:!text-3xl [&>h2,&>h3]:!font-extrabold [&>h2,&>h3]:!tracking-tight [&>h2,&>h3]:!mb-3 [&>h2,&>h3]:!mt-0 [&>h2,&>h3]:!leading-[1.08] [&>p:not(:last-of-type)]:!text-[#d9dbd5] [&>p:not(:last-of-type)]:!text-[15px] [&>p:not(:last-of-type)]:!leading-relaxed [&>p:not(:last-of-type)]:!mb-6 [&_a]:!inline-flex [&_a]:!items-center [&_a]:!justify-center [&_a]:!gap-2 [&_a]:!bg-[#f45c2a] hover:[&_a]:!bg-[#2055e8] [&_a]:!text-white [&_a]:!font-bold [&_a]:!py-3.5 [&_a]:!px-7 [&_a]:!rounded-full [&_a]:!text-sm [&_a]:!transition-all [&_a]:!cursor-pointer [&_a]:!no-underline [&_a]:!w-fit",
        },
        0,
      ],
      [
        "div",
        {
          class:
            "widget-card-col md:col-span-5 relative flex flex-col items-center justify-end select-none",
          contenteditable: "false",
        },
        [
          "div",
          {
            class:
              "w-full bg-[#2055e8] border-2 border-b-0 border-white/20 px-4 pt-4 pb-0 text-center",
          },
          [
            "div",
            { class: "flex items-center justify-between gap-2 mb-1" },
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-widest bg-[#f45c2a] text-white px-2.5 py-1",
              },
              "✳ FREE AI AUDIT",
            ],
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-wider text-white",
              },
              "48-HR TURNAROUND",
            ],
          ],
          [
            "img",
            {
              src: founders[0].image,
              alt: `${founders[0].name} — AI Search Strategist`,
              class:
                "sparklines-founder-wobble !h-56 sm:!h-64 !w-auto !max-w-none mx-auto object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]",
            },
          ],
        ],
      ],
    ];
  },
});

const SeoAuditBox = Node.create({
  name: "seoAuditBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [
      {
        tag: 'div[data-type="seo-audit"]',
        contentElement: (node) =>
          (node as HTMLElement).querySelector(".widget-main-col") ||
          (node as HTMLElement),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "seo-audit",
        class:
          "widget-container relative overflow-hidden bg-white border-2 border-[#121b34] border-l-8 border-l-[#2055e8] shadow-[6px_8px_0_#2055e8] px-6 pt-7 pb-0 sm:px-9 sm:pt-9 sm:pb-0 my-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end not-prose",
      }),
      [
        "div",
        {
          class:
            "widget-main-col md:col-span-7 pb-7 sm:pb-9 flex flex-col justify-center text-left [&>h2,&>h3]:!text-[#121b34] [&>h2,&>h3]:!text-2xl sm:[&>h2,&>h3]:!text-3xl [&>h2,&>h3]:!font-extrabold [&>h2,&>h3]:!tracking-tight [&>h2,&>h3]:!mb-3 [&>h2,&>h3]:!mt-0 [&>h2,&>h3]:!leading-[1.08] [&>p:not(:last-of-type)]:!text-[#353d49] [&>p:not(:last-of-type)]:!text-[15px] [&>p:not(:last-of-type)]:!leading-relaxed [&>p:not(:last-of-type)]:!mb-6 [&_a]:!inline-flex [&_a]:!items-center [&_a]:!justify-center [&_a]:!gap-2 [&_a]:!bg-[#2055e8] hover:[&_a]:!bg-[#f45c2a] [&_a]:!text-white [&_a]:!font-bold [&_a]:!py-3.5 [&_a]:!px-7 [&_a]:!rounded-full [&_a]:!text-sm [&_a]:!shadow-[3px_4px_0_#121b34] [&_a]:!transition-all [&_a]:!cursor-pointer [&_a]:!no-underline [&_a]:!w-fit",
        },
        0,
      ],
      [
        "div",
        {
          class:
            "widget-card-col md:col-span-5 relative flex flex-col items-center justify-end select-none",
          contenteditable: "false",
        },
        [
          "div",
          {
            class:
              "w-full bg-[#edf2ff] border-2 border-b-0 border-[#121b34] px-4 pt-4 pb-0 text-center",
          },
          [
            "div",
            { class: "flex items-center justify-between gap-2 mb-1" },
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-widest bg-[#2055e8] text-white px-2.5 py-1",
              },
              "✳ FREE SEO ROADMAP",
            ],
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-wider text-[#f45c2a]",
              },
              "$0 AUDIT OFFER",
            ],
          ],
          [
            "img",
            {
              src: founders[1].image,
              alt: `${founders[1].name} — SEO & Content Growth`,
              class:
                "sparklines-founder-wobble-alt !h-56 sm:!h-64 !w-auto !max-w-none mx-auto object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_12px_20px_rgba(18,27,52,0.28)]",
            },
          ],
        ],
      ],
    ];
  },
});

const CompetitorAuditBox = Node.create({
  name: "competitorAuditBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [
      {
        tag: 'div[data-type="competitor-audit"]',
        contentElement: (node) =>
          (node as HTMLElement).querySelector(".widget-main-col") ||
          (node as HTMLElement),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "competitor-audit",
        class:
          "widget-container relative overflow-hidden bg-[#fff0e7] border-2 border-[#121b34] border-t-4 border-t-[#f45c2a] shadow-[6px_8px_0_#121b34] px-6 pt-7 pb-0 sm:px-9 sm:pt-9 sm:pb-0 my-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end not-prose",
      }),
      [
        "div",
        {
          class:
            "widget-main-col md:col-span-7 pb-7 sm:pb-9 flex flex-col justify-center text-left [&>h2,&>h3]:!text-[#121b34] [&>h2,&>h3]:!text-2xl sm:[&>h2,&>h3]:!text-3xl [&>h2,&>h3]:!font-extrabold [&>h2,&>h3]:!tracking-tight [&>h2,&>h3]:!mb-3 [&>h2,&>h3]:!mt-0 [&>h2,&>h3]:!leading-[1.08] [&>p:not(:last-of-type)]:!text-[#353d49] [&>p:not(:last-of-type)]:!text-[15px] [&>p:not(:last-of-type)]:!leading-relaxed [&>p:not(:last-of-type)]:!mb-6 [&_a]:!inline-flex [&_a]:!items-center [&_a]:!justify-center [&_a]:!gap-2 [&_a]:!bg-[#121b34] hover:[&_a]:!bg-[#f45c2a] [&_a]:!text-white [&_a]:!font-bold [&_a]:!py-3.5 [&_a]:!px-7 [&_a]:!rounded-full [&_a]:!text-sm [&_a]:!shadow-[3px_4px_0_#f45c2a] [&_a]:!transition-all [&_a]:!cursor-pointer [&_a]:!no-underline [&_a]:!w-fit",
        },
        0,
      ],
      [
        "div",
        {
          class:
            "widget-card-col md:col-span-5 relative flex flex-col items-center justify-end select-none",
          contenteditable: "false",
        },
        [
          "div",
          {
            class:
              "w-full bg-[#f45c2a] border-2 border-b-0 border-[#121b34] px-4 pt-4 pb-0 text-center",
          },
          [
            "div",
            { class: "flex items-center justify-between gap-2 mb-1" },
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-widest bg-[#121b34] text-white px-2.5 py-1",
              },
              "✳ COMPETITOR X-RAY",
            ],
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-wider text-white",
              },
              "OUTRANK RIVALS",
            ],
          ],
          [
            "img",
            {
              src: founders[0].image,
              alt: `${founders[0].name} — Competitive Strategy`,
              class:
                "sparklines-founder-wobble !h-56 sm:!h-64 !w-auto !max-w-none mx-auto object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_12px_20px_rgba(18,27,52,0.38)]",
            },
          ],
        ],
      ],
    ];
  },
});

const FaqBox = Node.create({
  name: "faqBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [{ tag: 'div[data-type="faq"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    const faqClasses = [
      "relative bg-[#fafbff] border-t border-b border-[#cad4e9] px-6 py-5 my-4 transition-colors hover:border-[#2055e8]",
      "[&>*:first-child]:!text-[#121b34] [&>*:first-child]:!text-[1.05rem] [&>*:first-child]:!font-semibold [&>*:first-child]:!m-0 [&>*:first-child]:!pr-8 [&>*:first-child]:relative",
      '[&>*:first-child]:after:content-["+"] [&>*:first-child]:after:absolute [&>*:first-child]:after:right-0 [&>*:first-child]:after:top-0 [&>*:first-child]:after:text-[#f45c2a] [&>*:first-child]:after:text-xl [&>*:first-child]:after:font-normal',
      "[&>*:not(:first-child)]:!text-[#586274] [&>*:not(:first-child)]:!mt-3 [&>*:not(:first-child)]:!pt-3 [&>*:not(:first-child)]:!border-t [&>*:not(:first-child)]:!border-[#e6ebf5] [&>*:not(:first-child)]:!text-[15px] [&>*:not(:first-child)]:!leading-relaxed",
    ].join(" ");
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "faq",
        class: faqClasses,
      }),
      0,
    ];
  },
});

const CtaBox = Node.create({
  name: "ctaBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [{ tag: 'div[data-type="cta"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    const ctaClasses = [
      "relative overflow-hidden bg-[#2055e8] px-8 py-14 my-10 text-center shadow-[5px_7px_0_#121b34] not-prose",
      'before:content-["✳"] before:block before:text-[#ffa373] before:text-4xl before:mb-4',
      "[&>*]:relative [&>*]:z-10",
      "[&>h2]:!text-white [&>h2]:!text-3xl sm:[&>h2]:!text-4xl [&>h2]:!font-bold [&>h2]:!tracking-tight [&>h2]:!mb-4 [&>h2]:!mt-0",
      "[&>p:not(:last-of-type)]:!text-[#e2e8ff] [&>p:not(:last-of-type)]:!text-base sm:[&>p:not(:last-of-type)]:!text-lg [&>p:not(:last-of-type)]:!mb-8 [&>p:not(:last-of-type)]:!max-w-2xl [&>p:not(:last-of-type)]:!mx-auto",
      "[&_a]:!inline-flex [&_a]:!items-center [&_a]:!gap-2 [&_a]:!bg-[#f45c2a] hover:[&_a]:!bg-[#121b34] [&_a]:!text-white [&_a]:!font-semibold [&_a]:!py-3.5 [&_a]:!px-8 [&_a]:!rounded-full [&_a]:!no-underline [&_a]:!transition-colors [&_a]:!cursor-pointer",
    ].join(" ");
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "cta",
        class: ctaClasses,
      }),
      0,
    ];
  },
});

const TestimonialBox = Node.create({
  name: "testimonialBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [{ tag: 'div[data-type="testimonial"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    const testimonialClasses = [
      "relative overflow-hidden bg-[#f3f3ef] border border-[#d9dbd5] border-l-4 border-l-[#f45c2a] px-6 py-12 md:px-12 my-10 text-center shadow-[4px_6px_0_#2055e8] not-prose",
      "[&>*]:relative [&>*]:z-10",
      "[&>:is(h1,h2,h3,h4,h5,h6)]:!text-[#121b34] [&>:is(h1,h2,h3,h4,h5,h6)]:!text-2xl md:[&>:is(h1,h2,h3,h4,h5,h6)]:!text-3xl [&>:is(h1,h2,h3,h4,h5,h6)]:!font-bold [&>:is(h1,h2,h3,h4,h5,h6)]:!mb-2 [&>:is(h1,h2,h3,h4,h5,h6)]:!mt-0",
      `[&>:first-child]:after:content-["★★★★★"] [&>:first-child]:after:block [&>:first-child]:after:text-[#f45c2a] [&>:first-child]:after:text-2xl [&>:first-child]:after:tracking-[0.2em] [&>:first-child]:after:mx-auto [&>:first-child]:after:mt-3 [&>:first-child]:after:mb-5`,
      "[&>p:not(:last-of-type)]:!text-[#121b34] [&>p:not(:last-of-type)]:!font-serif [&>p:not(:last-of-type)]:!italic [&>p:not(:last-of-type)]:!text-xl md:[&>p:not(:last-of-type)]:!text-2xl [&>p:not(:last-of-type)]:!mb-6 [&>p:not(:last-of-type)]:!max-w-3xl [&>p:not(:last-of-type)]:!mx-auto [&>p:not(:last-of-type)]:!leading-relaxed",
      "[&>p:last-of-type]:!font-mono [&>p:last-of-type]:!text-[#2055e8] [&>p:last-of-type]:!text-xs [&>p:last-of-type]:!font-bold [&>p:last-of-type]:!tracking-[0.14em] [&>p:last-of-type]:!uppercase [&>p:last-of-type]:!m-0",
    ].join(" ");

    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "testimonial",
        class: testimonialClasses,
      }),
      0,
    ];
  },
});

const SeoChecklistBox = Node.create({
  name: "seoChecklistBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [
      {
        tag: 'div[data-type="seo-checklist"]',
        contentElement: (node) =>
          (node as HTMLElement).querySelector(".widget-main-col") ||
          (node as HTMLElement),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "seo-checklist",
        class:
          "widget-container relative overflow-hidden bg-[#2055e8] text-white border-2 border-[#121b34] shadow-[6px_8px_0_#f45c2a] px-6 pt-7 pb-0 sm:px-9 sm:pt-9 sm:pb-0 my-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end not-prose",
      }),
      [
        "div",
        {
          class:
            "widget-main-col md:col-span-7 pb-7 sm:pb-9 flex flex-col justify-center text-left [&>h2,&>h3]:!text-white [&>h2,&>h3]:!text-2xl sm:[&>h2,&>h3]:!text-3xl [&>h2,&>h3]:!font-extrabold [&>h2,&>h3]:!mb-3 [&>h2,&>h3]:!mt-0 [&>h2,&>h3]:!leading-[1.08] [&>p:not(:last-of-type)]:!text-[#e8edff] [&>p:not(:last-of-type)]:!text-[15px] [&>p:not(:last-of-type)]:!leading-relaxed [&>p:not(:last-of-type)]:!mb-5 [&>ul]:!list-none [&>ul]:!pl-0 [&>ul]:!space-y-2 [&>ul]:!mb-6 [&>ul>li]:!relative [&>ul>li]:!pl-6 [&>ul>li]:!text-[14px] [&>ul>li]:!text-white [&>ul>li]:before:!content-['✓'] [&>ul>li]:before:!absolute [&>ul>li]:before:!left-0 [&>ul>li]:before:!text-[#ffa373] [&>ul>li]:before:!font-bold [&_a]:!inline-flex [&_a]:!items-center [&_a]:!justify-center [&_a]:!gap-2 [&_a]:!bg-[#f45c2a] hover:[&_a]:!bg-[#121b34] [&_a]:!text-white [&_a]:!font-bold [&_a]:!py-3.5 [&_a]:!px-7 [&_a]:!rounded-full [&_a]:!text-sm [&_a]:!shadow-[3px_4px_0_#121b34] [&_a]:!transition-all [&_a]:!cursor-pointer [&_a]:!no-underline [&_a]:!w-fit",
        },
        0,
      ],
      [
        "div",
        {
          class:
            "widget-card-col md:col-span-5 relative flex flex-col items-center justify-end select-none",
          contenteditable: "false",
        },
        [
          "div",
          {
            class:
              "w-full bg-[#121b34] border-2 border-b-0 border-white/25 px-4 pt-4 pb-0 text-center",
          },
          [
            "span",
            {
              class:
                "inline-block font-mono text-[10px] font-bold uppercase tracking-widest bg-[#f45c2a] text-white px-2.5 py-1 mb-1",
            },
            "✳ DONE-FOR-YOU SEO ENGINE",
          ],
          [
            "img",
            {
              src: founders[1].image,
              alt: `${founders[1].name} — SEO Growth Partner`,
              class:
                "sparklines-founder-wobble-alt !h-56 sm:!h-64 !w-auto !max-w-none mx-auto object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]",
            },
          ],
        ],
      ],
    ];
  },
});

const AdsAuditBox = Node.create({
  name: "adsAuditBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [
      {
        tag: 'div[data-type="ads-audit"]',
        contentElement: (node) =>
          (node as HTMLElement).querySelector(".widget-main-col") ||
          (node as HTMLElement),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "ads-audit",
        class:
          "widget-container relative overflow-hidden bg-[#121b34] text-white border-2 border-[#121b34] border-t-4 border-t-[#f45c2a] shadow-[6px_8px_0_#f45c2a] px-6 pt-7 pb-0 sm:px-9 sm:pt-9 sm:pb-0 my-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end not-prose",
      }),
      [
        "div",
        {
          class:
            "widget-main-col md:col-span-7 pb-7 sm:pb-9 flex flex-col justify-center text-left [&>h2,&>h3]:!text-white [&>h2,&>h3]:!text-2xl sm:[&>h2,&>h3]:!text-3xl [&>h2,&>h3]:!font-extrabold [&>h2,&>h3]:!tracking-tight [&>h2,&>h3]:!mb-3 [&>h2,&>h3]:!mt-0 [&>h2,&>h3]:!leading-[1.08] [&>p:not(:last-of-type)]:!text-[#d2ddff] [&>p:not(:last-of-type)]:!text-[15px] [&>p:not(:last-of-type)]:!leading-relaxed [&>p:not(:last-of-type)]:!mb-6 [&_a]:!inline-flex [&_a]:!items-center [&_a]:!justify-center [&_a]:!gap-2 [&_a]:!bg-[#f45c2a] hover:[&_a]:!bg-[#2055e8] [&_a]:!text-white [&_a]:!font-bold [&_a]:!py-3.5 [&_a]:!px-7 [&_a]:!rounded-full [&_a]:!text-sm [&_a]:!transition-all [&_a]:!cursor-pointer [&_a]:!no-underline [&_a]:!w-fit",
        },
        0,
      ],
      [
        "div",
        {
          class:
            "widget-card-col md:col-span-5 relative flex flex-col items-center justify-end select-none",
          contenteditable: "false",
        },
        [
          "div",
          {
            class:
              "w-full bg-[#f45c2a] border-2 border-b-0 border-white/25 px-4 pt-4 pb-0 text-center",
          },
          [
            "div",
            { class: "flex items-center justify-between gap-2 mb-1" },
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-widest bg-[#121b34] text-white px-2.5 py-1",
              },
              "✳ FREE AD ACCOUNT TEARDOWN",
            ],
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-wider text-white",
              },
              "4.2X ROAS FOCUS",
            ],
          ],
          [
            "img",
            {
              src: founders[0].image,
              alt: `${founders[0].name} — Paid Ads Director`,
              class:
                "sparklines-founder-wobble !h-56 sm:!h-64 !w-auto !max-w-none mx-auto object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_12px_20px_rgba(18,27,52,0.45)]",
            },
          ],
        ],
      ],
    ];
  },
});

const AdsCreativeBox = Node.create({
  name: "adsCreativeBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [
      {
        tag: 'div[data-type="ads-creative"]',
        contentElement: (node) =>
          (node as HTMLElement).querySelector(".widget-main-col") ||
          (node as HTMLElement),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "ads-creative",
        class:
          "widget-container relative overflow-hidden bg-[#f8f7f3] border-2 border-[#121b34] border-l-8 border-l-[#f45c2a] shadow-[6px_8px_0_#f45c2a] px-6 pt-7 pb-0 sm:px-9 sm:pt-9 sm:pb-0 my-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end not-prose",
      }),
      [
        "div",
        {
          class:
            "widget-main-col md:col-span-7 pb-7 sm:pb-9 flex flex-col justify-center text-left [&>h2,&>h3]:!text-[#121b34] [&>h2,&>h3]:!text-2xl sm:[&>h2,&>h3]:!text-3xl [&>h2,&>h3]:!font-extrabold [&>h2,&>h3]:!mb-3 [&>h2,&>h3]:!mt-0 [&>h2,&>h3]:!leading-[1.08] [&>p:not(:last-of-type)]:!text-[#353d49] [&>p:not(:last-of-type)]:!text-[15px] [&>p:not(:last-of-type)]:!leading-relaxed [&>p:not(:last-of-type)]:!mb-6 [&_a]:!inline-flex [&_a]:!items-center [&_a]:!justify-center [&_a]:!gap-2 [&_a]:!bg-[#121b34] hover:[&_a]:!bg-[#f45c2a] [&_a]:!text-white [&_a]:!font-bold [&_a]:!py-3.5 [&_a]:!px-7 [&_a]:!rounded-full [&_a]:!text-sm [&_a]:!shadow-[3px_4px_0_#2055e8] [&_a]:!transition-all [&_a]:!no-underline [&_a]:!w-fit",
        },
        0,
      ],
      [
        "div",
        {
          class:
            "widget-card-col md:col-span-5 relative flex flex-col items-center justify-end select-none",
          contenteditable: "false",
        },
        [
          "div",
          {
            class:
              "w-full bg-[#fff0e7] border-2 border-b-0 border-[#121b34] px-4 pt-4 pb-0 text-center",
          },
          [
            "div",
            { class: "flex items-center justify-between gap-2 mb-1" },
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-widest bg-[#f45c2a] text-white px-2.5 py-1",
              },
              "✳ HIGH-CONVERTING AD PACKS",
            ],
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-wider text-[#2055e8]",
              },
              "SCRIPT → LAUNCH",
            ],
          ],
          [
            "img",
            {
              src: founders[1].image,
              alt: `${founders[1].name} — Ad Creative Director`,
              class:
                "sparklines-founder-wobble-alt !h-56 sm:!h-64 !w-auto !max-w-none mx-auto object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_12px_20px_rgba(18,27,52,0.28)]",
            },
          ],
        ],
      ],
    ];
  },
});

const VideoBriefBox = Node.create({
  name: "videoBriefBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [
      {
        tag: 'div[data-type="video-brief"]',
        contentElement: (node) =>
          (node as HTMLElement).querySelector(".widget-main-col") ||
          (node as HTMLElement),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "video-brief",
        class:
          "widget-container relative overflow-hidden bg-[#edf2ff] border-2 border-[#121b34] border-t-4 border-t-[#2055e8] shadow-[6px_8px_0_#2055e8] px-6 pt-7 pb-0 sm:px-9 sm:pt-9 sm:pb-0 my-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end not-prose",
      }),
      [
        "div",
        {
          class:
            "widget-main-col md:col-span-7 pb-7 sm:pb-9 flex flex-col justify-center text-left [&>h2,&>h3]:!text-[#121b34] [&>h2,&>h3]:!text-2xl sm:[&>h2,&>h3]:!text-3xl [&>h2,&>h3]:!font-extrabold [&>h2,&>h3]:!tracking-tight [&>h2,&>h3]:!mb-3 [&>h2,&>h3]:!mt-0 [&>h2,&>h3]:!leading-[1.08] [&>p:not(:last-of-type)]:!text-[#353d49] [&>p:not(:last-of-type)]:!text-[15px] [&>p:not(:last-of-type)]:!leading-relaxed [&>p:not(:last-of-type)]:!mb-6 [&_a]:!inline-flex [&_a]:!items-center [&_a]:!justify-center [&_a]:!gap-2 [&_a]:!bg-[#2055e8] hover:[&_a]:!bg-[#f45c2a] [&_a]:!text-white [&_a]:!font-bold [&_a]:!py-3.5 [&_a]:!px-7 [&_a]:!rounded-full [&_a]:!text-sm [&_a]:!shadow-[3px_4px_0_#121b34] [&_a]:!transition-all [&_a]:!cursor-pointer [&_a]:!no-underline [&_a]:!w-fit",
        },
        0,
      ],
      [
        "div",
        {
          class:
            "widget-card-col md:col-span-5 relative flex flex-col items-center justify-end select-none",
          contenteditable: "false",
        },
        [
          "div",
          {
            class:
              "w-full bg-[#2055e8] border-2 border-b-0 border-[#121b34] px-4 pt-4 pb-0 text-center",
          },
          [
            "div",
            { class: "flex items-center justify-between gap-2 mb-1" },
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-widest bg-[#f45c2a] text-white px-2.5 py-1",
              },
              "✳ BOOK A STUDIO SHOOT",
            ],
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-wider text-[#d2ddff]",
              },
              "30 DAYS OF VIDEO",
            ],
          ],
          [
            "img",
            {
              src: founders[1].image,
              alt: `${founders[1].name} — Film Director`,
              class:
                "sparklines-founder-wobble-alt !h-56 sm:!h-64 !w-auto !max-w-none mx-auto object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_12px_20px_rgba(18,27,52,0.45)]",
            },
          ],
        ],
      ],
    ];
  },
});

const VideoSpecBox = Node.create({
  name: "videoSpecBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [
      {
        tag: 'div[data-type="video-spec"]',
        contentElement: (node) =>
          (node as HTMLElement).querySelector(".widget-main-col") ||
          (node as HTMLElement),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "video-spec",
        class:
          "widget-container relative overflow-hidden bg-[#191c19] text-[#f8f7f3] border-2 border-[#121b34] border-t-4 border-t-[#f45c2a] shadow-[6px_8px_0_#2055e8] px-6 pt-7 pb-0 sm:px-9 sm:pt-9 sm:pb-0 my-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end not-prose",
      }),
      [
        "div",
        {
          class:
            "widget-main-col md:col-span-7 pb-7 sm:pb-9 flex flex-col justify-center text-left [&>h2,&>h3]:!text-white [&>h2,&>h3]:!text-2xl sm:[&>h2,&>h3]:!text-3xl [&>h2,&>h3]:!font-extrabold [&>h2,&>h3]:!mb-3 [&>h2,&>h3]:!mt-0 [&>h2,&>h3]:!leading-[1.08] [&>p:not(:last-of-type)]:!text-[#d9dbd5] [&>p:not(:last-of-type)]:!text-[15px] [&>p:not(:last-of-type)]:!leading-relaxed [&>p:not(:last-of-type)]:!mb-6 [&_a]:!inline-flex [&_a]:!items-center [&_a]:!justify-center [&_a]:!gap-2 [&_a]:!bg-[#f45c2a] hover:[&_a]:!bg-[#2055e8] [&_a]:!text-white [&_a]:!font-bold [&_a]:!py-3.5 [&_a]:!px-7 [&_a]:!rounded-full [&_a]:!text-sm [&_a]:!transition-all [&_a]:!cursor-pointer [&_a]:!no-underline [&_a]:!w-fit",
        },
        0,
      ],
      [
        "div",
        {
          class:
            "widget-card-col md:col-span-5 relative flex flex-col items-center justify-end select-none",
          contenteditable: "false",
        },
        [
          "div",
          {
            class:
              "w-full bg-[#121b34] border-2 border-b-0 border-[#2055e8] px-4 pt-4 pb-0 text-center",
          },
          [
            "div",
            { class: "flex items-center justify-between gap-2 mb-1" },
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-widest bg-[#2055e8] text-white px-2.5 py-1",
              },
              "✳ FULL-FUNNEL VIDEO RETAINER",
            ],
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-wider text-[#ffa373]",
              },
              "9:16 + 16:9",
            ],
          ],
          [
            "img",
            {
              src: founders[0].image,
              alt: `${founders[0].name} — Commercial Video Producer`,
              class:
                "sparklines-founder-wobble !h-56 sm:!h-64 !w-auto !max-w-none mx-auto object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]",
            },
          ],
        ],
      ],
    ];
  },
});

const FreebieBox = Node.create({
  name: "freebieBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [
      {
        tag: 'div[data-type="freebie"]',
        contentElement: (node) =>
          (node as HTMLElement).querySelector(".widget-main-col") ||
          (node as HTMLElement),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "freebie",
        class:
          "widget-container relative overflow-hidden bg-[#fafbff] border-2 border-[#121b34] shadow-[6px_8px_0_#f45c2a] px-6 pt-7 pb-0 sm:px-9 sm:pt-9 sm:pb-0 my-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end not-prose",
      }),
      [
        "div",
        {
          class:
            "widget-main-col md:col-span-7 pb-7 sm:pb-9 flex flex-col justify-center text-left [&>h2,&>h3]:!text-[#121b34] [&>h2,&>h3]:!text-2xl sm:[&>h2,&>h3]:!text-3xl [&>h2,&>h3]:!font-extrabold [&>h2,&>h3]:!tracking-tight [&>h2,&>h3]:!mb-3 [&>h2,&>h3]:!mt-0 [&>h2,&>h3]:!leading-[1.08] [&>p:not(:last-of-type)]:!text-[#353d49] [&>p:not(:last-of-type)]:!text-[15px] [&>p:not(:last-of-type)]:!leading-relaxed [&>p:not(:last-of-type)]:!mb-6 [&_a]:!inline-flex [&_a]:!items-center [&_a]:!justify-center [&_a]:!gap-2 [&_a]:!bg-[#f45c2a] hover:[&_a]:!bg-[#2055e8] [&_a]:!text-white [&_a]:!font-bold [&_a]:!py-3.5 [&_a]:!px-7 [&_a]:!rounded-full [&_a]:!text-sm [&_a]:!shadow-[3px_4px_0_#121b34] [&_a]:!transition-all [&_a]:!cursor-pointer [&_a]:!no-underline [&_a]:!w-fit",
        },
        0,
      ],
      [
        "div",
        {
          class:
            "widget-card-col md:col-span-5 relative flex flex-col justify-end select-none",
          contenteditable: "false",
        },
        [
          "div",
          {
            class:
              "bg-[#fff0e7] border-2 border-b-0 border-[#121b34] px-4 pt-4 pb-0 text-center",
          },
          [
            "div",
            { class: "flex items-center justify-between gap-2 mb-1" },
            [
              "span",
              {
                class:
                  "inline-block font-mono text-[10px] font-bold uppercase tracking-widest bg-[#f45c2a] text-white px-2.5 py-1",
              },
              "✳ 100% FREE KIT",
            ],
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-wider text-[#2055e8]",
              },
              "INSTANT DOWNLOAD",
            ],
          ],
          [
            "div",
            { class: "flex items-end justify-center -space-x-8 pt-1 overflow-visible" },
            [
              "img",
              {
                src: founders[0].image,
                alt: `${founders[0].name} — Growth Kit`,
                class:
                  "sparklines-founder-wobble !h-48 sm:!h-56 !w-auto !max-w-none object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_10px_18px_rgba(18,27,52,0.3)]",
              },
            ],
            [
              "img",
              {
                src: founders[1].image,
                alt: `${founders[1].name} — Growth Kit`,
                class:
                  "sparklines-founder-wobble-alt !h-48 sm:!h-56 !w-auto !max-w-none object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_10px_18px_rgba(18,27,52,0.3)]",
              },
            ],
          ],
        ],
      ],
    ];
  },
});

const StudioTipBox = Node.create({
  name: "studioTipBox",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [
      {
        tag: 'div[data-type="studio-tip"]',
        contentElement: (node) =>
          (node as HTMLElement).querySelector(".widget-main-col") ||
          (node as HTMLElement),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "studio-tip",
        class:
          "widget-container relative overflow-hidden bg-[#f3f3ef] border-2 border-[#121b34] border-l-8 border-l-[#2055e8] shadow-[6px_8px_0_#121b34] px-6 pt-7 pb-0 sm:px-9 sm:pt-9 sm:pb-0 my-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end not-prose",
      }),
      [
        "div",
        {
          class:
            "widget-main-col md:col-span-7 pb-7 sm:pb-9 flex flex-col justify-center text-left [&>h2,&>h3,&>h4]:!text-[#121b34] [&>h2,&>h3,&>h4]:!text-2xl sm:[&>h2,&>h3,&>h4]:!text-3xl [&>h2,&>h3,&>h4]:!font-extrabold [&>h2,&>h3,&>h4]:!mb-3 [&>h2,&>h3,&>h4]:!mt-0 [&>h2,&>h3,&>h4]:!leading-[1.08] [&>p:not(:last-of-type)]:!text-[#353d49] [&>p:not(:last-of-type)]:!text-[15px] [&>p:not(:last-of-type)]:!leading-relaxed [&>p:not(:last-of-type)]:!mb-6 [&_a]:!inline-flex [&_a]:!items-center [&_a]:!justify-center [&_a]:!gap-2 [&_a]:!bg-[#2055e8] hover:[&_a]:!bg-[#f45c2a] [&_a]:!text-white [&_a]:!font-bold [&_a]:!py-3.5 [&_a]:!px-7 [&_a]:!rounded-full [&_a]:!text-sm [&_a]:!shadow-[3px_4px_0_#121b34] [&_a]:!transition-all [&_a]:!cursor-pointer [&_a]:!no-underline [&_a]:!w-fit",
        },
        0,
      ],
      [
        "div",
        {
          class:
            "widget-card-col md:col-span-5 relative flex flex-col justify-end select-none",
          contenteditable: "false",
        },
        [
          "div",
          {
            class:
              "bg-[#2055e8] border-2 border-b-0 border-[#121b34] px-4 pt-4 pb-0 text-center",
          },
          [
            "div",
            { class: "flex items-center justify-between gap-2 mb-1" },
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-widest bg-[#f45c2a] text-white px-2.5 py-1",
              },
              "✳ DIRECT FROM FOUNDERS",
            ],
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold uppercase tracking-wider text-white",
              },
              "WORK WITH US",
            ],
          ],
          [
            "div",
            { class: "flex items-end justify-center -space-x-8 pt-1 overflow-visible" },
            [
              "img",
              {
                src: founders[0].image,
                alt: `${founders[0].name} — Co-Founder`,
                class:
                  "sparklines-founder-wobble !h-48 sm:!h-56 !w-auto !max-w-none object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_10px_18px_rgba(18,27,52,0.4)]",
              },
            ],
            [
              "img",
              {
                src: founders[1].image,
                alt: `${founders[1].name} — Co-Founder`,
                class:
                  "sparklines-founder-wobble-alt !h-48 sm:!h-56 !w-auto !max-w-none object-contain object-bottom !m-0 !rounded-none !shadow-none !border-0 drop-shadow-[0_10px_18px_rgba(18,27,52,0.4)]",
              },
            ],
          ],
        ],
      ],
    ];
  },
});

const Tiptap: React.FC<EditorProps> = ({
  content,
  onChange,
  title,
  onTitleChange,
  hideWidgets = false,
  sourceMode = false,
  onSourceModeChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const widgetsMenuRef = useRef<HTMLDivElement>(null);
  const [isWidgetsMenuOpen, setIsWidgetsMenuOpen] = useState(false);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkSelectionActive, setLinkSelectionActive] = useState(false);
  const [activeFormat, setActiveFormat] = useState("0");
  const [pastedImagePrompt, setPastedImagePrompt] = useState<{
    url: string;
    from: number;
    to: number;
  } | null>(null);
  const editorRef = useRef<Editor | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        widgetsMenuRef.current &&
        !widgetsMenuRef.current.contains(event.target as globalThis.Node)
      ) {
        setIsWidgetsMenuOpen(false);
      }
    };
    if (isWidgetsMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isWidgetsMenuOpen]);

  const btnBase =
    "p-1.5 text-[#37352f]/60 rounded hover:bg-[#efefef] hover:text-[#37352f] transition-colors focus:outline-none flex items-center justify-center";
  const btnActive = "bg-[#efefef] text-[#37352f]";

  const updateToolbarState = (editorInstance: Editor) => {
    setLinkSelectionActive(editorInstance.isActive("link"));
    if (editorInstance.isActive("heading", { level: 1 })) setActiveFormat("1");
    else if (editorInstance.isActive("heading", { level: 2 }))
      setActiveFormat("2");
    else if (editorInstance.isActive("heading", { level: 3 }))
      setActiveFormat("3");
    else if (editorInstance.isActive("heading", { level: 4 }))
      setActiveFormat("4");
    else if (editorInstance.isActive("heading", { level: 5 }))
      setActiveFormat("5");
    else if (editorInstance.isActive("heading", { level: 6 }))
      setActiveFormat("6");
    else setActiveFormat("0");
  };

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: false,
        bulletList: false,
        orderedList: false,
        listItem: false,
        codeBlock: false,
        link: false,
        underline: false,
        blockquote: false,
        hardBreak: false,
      }),
      Heading.configure({ levels: [1, 2, 3, 4, 5, 6] }),
      BulletList,
      OrderedList,
      ListItem,
      CustomCodeBlock.configure({ lowlight, defaultLanguage: "javascript" }),
      StrategyBox,
      AiAuditBox,
      SeoAuditBox,
      CompetitorAuditBox,
      FaqBox,
      CtaBox,
      TestimonialBox,
      SeoChecklistBox,
      AdsAuditBox,
      AdsCreativeBox,
      VideoBriefBox,
      VideoSpecBox,
      FreebieBox,
      StudioTipBox,
      CustomImage,
      YouTubeEmbedNode,
      WebsiteCardNode,
      ImageGalleryNode,
      MediaEmbedNode,
      TextAlign.configure({
        types: ["heading", "paragraph", "image"],
        alignments: ["left", "center", "right", "justify"],
      }),
      Link.configure({
        openOnClick: false,
        linkOnPaste: true,
        HTMLAttributes: {
          class:
            "text-[#2055e8] underline underline-offset-2 decoration-[#cad4e9] hover:decoration-[#f45c2a] transition-colors",
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }),
      Underline,
      Blockquote,
      Table.configure({ resizable: true }),
      TableRow,
      TableCell,
      TableHeader,
      HardBreak,
    ],
    content: content,
    onCreate: ({ editor: created }) => {
      editorRef.current = created;
    },
    onUpdate: ({ editor: updated }) => {
      editorRef.current = updated;
      onChange?.(updated.getHTML());
      updateToolbarState(updated);
    },
    onSelectionUpdate: ({ editor: selected }) => updateToolbarState(selected),
    editorProps: {
      handleKeyDown(view, event) {
        if (event.key === "Enter" && event.shiftKey) {
          editor?.chain().focus().setHardBreak().run();
          return true;
        }
        return false;
      },
      handlePaste(view, event) {
        const text = event.clipboardData?.getData("text/plain")?.trim() || "";
        if (!/^https?:\/\/\S+$/i.test(text)) {
          return false;
        }
        const from = view.state.selection.from;
        const promptIfImage = async () => {
          const activeEditor = editorRef.current;
          if (!activeEditor) return;
          const docText = activeEditor.state.doc.textBetween(
            from,
            Math.min(activeEditor.state.doc.content.size, from + text.length + 4),
            "",
          );
          const to = docText.includes(text)
            ? from + docText.indexOf(text) + text.length
            : activeEditor.state.selection.to;

          if (isLikelyImageUrl(text)) {
            setPastedImagePrompt({ url: text, from, to });
            return;
          }

          // Probe extensionless image URLs in the browser
          const loaded = await new Promise<boolean>((resolve) => {
            const img = new window.Image();
            const timer = window.setTimeout(() => {
              img.src = "";
              resolve(false);
            }, 3000);
            img.onload = () => {
              window.clearTimeout(timer);
              resolve(true);
            };
            img.onerror = () => {
              window.clearTimeout(timer);
              resolve(false);
            };
            img.src = text;
          });
          if (loaded) {
            setPastedImagePrompt({ url: text, from, to });
          }
        };
        window.setTimeout(() => void promptIfImage(), 20);
        return false;
      },
      attributes: {
        class:
          "prose max-w-none focus:outline-none min-h-[500px] pb-32 text-[#37352f] prose-p:leading-[1.6] prose-p:my-2 prose-headings:font-bold prose-headings:text-[#37352f] prose-h1:text-[32px] prose-h1:mt-8 prose-h1:mb-4 prose-h2:text-[24px] prose-h2:mt-6 prose-h2:mb-3 prose-h3:text-[20px] prose-h3:mt-4 prose-h3:mb-2 prose-blockquote:border-l-4 prose-blockquote:border-[#37352f] prose-blockquote:pl-4 prose-blockquote:text-[#37352f] prose-blockquote:not-italic prose-blockquote:bg-transparent prose-img:rounded-md prose-img:shadow-sm prose-li:my-0.5 prose-ul:my-2 prose-ol:my-2 w-full selection:bg-[#cce2ff]",
      },
    },
  });

  const openLinkModal = () => {
    if (!editor) return;
    if (editor.isActive("link"))
      setLinkUrl(editor.getAttributes("link").href || "");
    else setLinkUrl("");
    setIsLinkModalOpen(true);
  };

  const applyLink = () => {
    if (!editor) return;
    if (linkUrl) {
      let validUrl = linkUrl.trim();
      if (
        !/^https?:\/\//i.test(validUrl) &&
        !/^mailto:/i.test(validUrl) &&
        !/^tel:/i.test(validUrl)
      ) {
        validUrl = `https://${validUrl}`;
      }
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({
          href: validUrl,
          target: "_blank",
          rel: "noopener noreferrer",
        })
        .run();
    } else {
      editor.chain().focus().unsetLink().run();
    }
    setIsLinkModalOpen(false);
  };

  const unlink = () => {
    if (!editor) return;
    editor.chain().focus().unsetLink().run();
    setIsLinkModalOpen(false);
  };

  const addImage = () => fileInputRef.current?.click();

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (!editor) return;
    const file = event.target.files?.[0];
    if (!file) return;

    // Strict image size limit check (< 200KB)
    const sizeCheck = validateImageSize(file);
    if (!sizeCheck.valid) {
      alert(sizeCheck.error);
      event.target.value = "";
      return;
    }

    try {
      const url = await uploadBlogImage(file);
      editor.chain().focus().setImage({ src: url }).run();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      event.target.value = "";
    }
  };

  const handleHeadingChange = (value: string) => {
    if (!editor) return;
    setActiveFormat(value);
    if (value === "0") editor.chain().focus().setParagraph().run();
    else
      editor
        .chain()
        .focus()
        .toggleHeading({ level: Number(value) as 1 | 2 | 3 | 4 | 5 | 6 })
        .run();
  };

  const insertStrategy = () => {
    if (!editor) return;
    const section = [
      {
        type: "strategyBox",
        content: [
          {
            type: "heading",
            attrs: { level: 2 },
            content: [
              { type: "text", text: "Turn Readers Into Paying Clients — Book Your Free Strategy Call" },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Get a 1-on-1 growth roadmap directly from founders Asad & Saif. Walk away with a concrete 90-day video, SEO, and paid ads plan built to multiply qualified leads.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                marks: [
                  {
                    type: "link",
                    attrs: {
                      href: "/contact",
                      target: "_blank",
                    },
                  },
                ],
                text: "Claim Your Free Strategy Call →",
              },
            ],
          },
        ],
      },
      { type: "paragraph" },
    ];
    editor.chain().focus().insertContent(section).run();
  };

  const insertAiAudit = () => {
    if (!editor) return;
    const section = [
      {
        type: "aiAuditBox",
        content: [
          {
            type: "heading",
            attrs: { level: 2 },
            content: [
              { type: "text", text: "Get Recommended First in ChatGPT & Google AI" },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Don’t let competitors steal high-intent buyers inside AI search. Grab a free 48-hour AI Visibility Audit showing exact citation wins our studio can unlock for your brand.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                marks: [
                  {
                    type: "link",
                    attrs: {
                      href: "/contact",
                      target: "_blank",
                    },
                  },
                ],
                text: "Get My Free AI Visibility Audit →",
              },
            ],
          },
        ],
      },
      { type: "paragraph" },
    ];
    editor.chain().focus().insertContent(section).run();
  };

  const insertSeoAudit = () => {
    if (!editor) return;
    const section = [
      {
        type: "seoAuditBox",
        content: [
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Rank #1 for Buyer Keywords & Own Google Search" }],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Claim a complimentary Sparklines SEO Growth Audit. We pinpoint the exact technical fixes, money pages, and local signals blocking your revenue growth.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                marks: [
                  {
                    type: "link",
                    attrs: {
                      href: "/contact",
                      target: "_blank",
                    },
                  },
                ],
                text: "Claim Free SEO Growth Audit →",
              },
            ],
          },
        ],
      },
      { type: "paragraph" },
    ];
    editor.chain().focus().insertContent(section).run();
  };

  const insertCompetitorAudit = () => {
    if (!editor) return;
    const section = [
      {
        type: "competitorAuditBox",
        content: [
          {
            type: "heading",
            attrs: { level: 2 },
            content: [
              { type: "text", text: "Steal Your Top Competitors’ Best Traffic & Ad Funnels" },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "See the exact keywords, offers, and landing pages winning deals in your market — and let Sparklines Studio build an unfair growth advantage around your brand.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                marks: [
                  {
                    type: "link",
                    attrs: {
                      href: "/contact",
                      target: "_blank",
                    },
                  },
                ],
                text: "Unlock Your Competitor X-Ray →",
              },
            ],
          },
        ],
      },
      { type: "paragraph" },
    ];
    editor.chain().focus().insertContent(section).run();
  };

  const insertFaq = () => {
    if (!editor) return;
    const faqSection = [
      {
        type: "heading",
        attrs: { level: 2 },
        content: [{ type: "text", text: "Frequently Asked Questions" }],
      },
      {
        type: "faqBox",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "How do you structure an effective marketing campaign?",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              { type: "text", text: "Start typing your answer here..." },
            ],
          },
        ],
      },
    ];
    editor.chain().focus().insertContent(faqSection).run();
  };

  const insertCta = () => {
    if (!editor) return;
    const ctaSection = [
      {
        type: "ctaBox",
        content: [
          {
            type: "heading",
            attrs: { level: 2 },
            content: [
              {
                type: "text",
                text: "Scale Faster and Smarter with Sparklines Studio",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "From visibility to conversions, Sparklines Studio builds high-performance digital systems designed to attract, convert, and scale your revenue consistently.",
              },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                marks: [
                  {
                    type: "link",
                    attrs: {
                      href: "https://www.sparklinesstudio.com",
                      target: "_blank",
                    },
                  },
                ],
                text: "Grow with Sparklines Studio",
              },
            ],
          },
        ],
      },
      { type: "paragraph" },
    ];
    editor.chain().focus().insertContent(ctaSection).run();
  };

  const insertTestimonial = () => {
    if (!editor) return;
    const testimonialSection = [
      {
        type: "testimonialBox",
        content: [
          {
            type: "heading",
            attrs: { level: 2 },
            content: [
              { type: "text", text: "Hear What It’s Like to Work With Us" },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "“Sparklines Studio is a fantastic partner. They provide the reporting I need, the results I want, and proactive growth strategies.”",
              },
            ],
          },
          {
            type: "paragraph",
            content: [{ type: "text", text: "SATISFIED CLIENT" }],
          },
        ],
      },
      { type: "paragraph" },
    ];
    editor.chain().focus().insertContent(testimonialSection).run();
  };

  const insertYouTube = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent({ type: "youtubeEmbed", attrs: { src: "" } })
      .run();
  };

  const insertWebsiteCard = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent({ type: "websiteCard", attrs: { url: "" } })
      .run();
  };

  const insertImageGallery = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent({
        type: "imageGallery",
        attrs: { images: [], columns: 2 },
      })
      .run();
  };

  const insertMediaEmbed = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent({
        type: "mediaEmbed",
        attrs: { url: "", kind: "webpage" },
      })
      .run();
  };

  const insertSeoChecklist = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent([
        {
          type: "seoChecklistBox",
          content: [
            {
              type: "heading",
              attrs: { level: 2 },
              content: [{ type: "text", text: "Stop Losing Buyers to Page 2 — Let Us Build Your SEO Engine" }],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Partner with Sparklines Studio for done-for-you technical SEO, high-intent landing pages, and compounding organic leads every single month.",
                },
              ],
            },
            {
              type: "bulletList",
              content: [
                {
                  type: "listItem",
                  content: [
                    {
                      type: "paragraph",
                      content: [{ type: "text", text: "High-converting service & comparison pages written to rank" }],
                    },
                  ],
                },
                {
                  type: "listItem",
                  content: [
                    {
                      type: "paragraph",
                      content: [{ type: "text", text: "Full Google Search, Maps & AI citation optimization" }],
                    },
                  ],
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  marks: [{ type: "link", attrs: { href: "/seo-agency-kolkata", target: "_blank" } }],
                  text: "Launch Your SEO Growth Plan →",
                },
              ],
            },
          ],
        },
        { type: "paragraph" },
      ])
      .run();
  };

  const insertAdsAudit = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent([
        {
          type: "adsAuditBox",
          content: [
            {
              type: "heading",
              attrs: { level: 2 },
              content: [{ type: "text", text: "Scale Profitable ROAS — Get a Free Paid Ads Teardown" }],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Stop burning budget on weak hooks and broken funnels. Let Asad personally audit your Google & Meta ad accounts and show you where fast revenue wins are hiding.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  marks: [{ type: "link", attrs: { href: "/contact", target: "_blank" } }],
                  text: "Book Your Free Ads Audit →",
                },
              ],
            },
          ],
        },
        { type: "paragraph" },
      ])
      .run();
  };

  const insertAdsCreative = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent([
        {
          type: "adsCreativeBox",
          content: [
            {
              type: "heading",
              attrs: { level: 2 },
              content: [{ type: "text", text: "Need Ad Creatives That Actually Lower Your CPA?" }],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Our studio scripts, shoots, edits, and launches scroll-stopping video ads paired with conversion-tested landing pages built to scale your spend profitably.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  marks: [{ type: "link", attrs: { href: "/paid-ads-agency-kolkata", target: "_blank" } }],
                  text: "Order Your Winning Ad Pack →",
                },
              ],
            },
          ],
        },
        { type: "paragraph" },
      ])
      .run();
  };

  const insertVideoBrief = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent([
        {
          type: "videoBriefBox",
          content: [
            {
              type: "heading",
              attrs: { level: 2 },
              content: [{ type: "text", text: "One Studio Shoot. 30 Days of High-Converting Brand Video." }],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Book film director Saif and our production crew for your next flagship brand film, founder reels, and paid video ad library — scripted, shot, and edited end-to-end.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  marks: [{ type: "link", attrs: { href: "/contact", target: "_blank" } }],
                  text: "Reserve Your Shoot Date →",
                },
              ],
            },
          ],
        },
        { type: "paragraph" },
      ])
      .run();
  };

  const insertVideoSpec = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent([
        {
          type: "videoSpecBox",
          content: [
            {
              type: "heading",
              attrs: { level: 2 },
              content: [{ type: "text", text: "Ready-to-Launch Reels, YouTube & Ad Video Retainers" }],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Get studio-grade 9:16 Reels, 4:5 paid social cuts, and 16:9 YouTube hero films delivered on a predictable monthly schedule built to convert prospects into calls.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  marks: [{ type: "link", attrs: { href: "/contact", target: "_blank" } }],
                  text: "See Video Production Packages →",
                },
              ],
            },
          ],
        },
        { type: "paragraph" },
      ])
      .run();
  };

  const insertFreebie = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent([
        {
          type: "freebieBox",
          content: [
            {
              type: "heading",
              attrs: { level: 2 },
              content: [{ type: "text", text: "Free Download: Sparklines Studio High-ROI Growth Kit" }],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Steal the exact ad hook scripts, video brief templates, and SEO conversion checklists Asad & Saif use to scale high-growth client campaigns.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  marks: [{ type: "link", attrs: { href: "/contact", target: "_blank" } }],
                  text: "Unlock the Free Kit Now →",
                },
              ],
            },
          ],
        },
        { type: "paragraph" },
      ])
      .run();
  };

  const insertStudioTip = () => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent([
        {
          type: "studioTipBox",
          content: [
            {
              type: "heading",
              attrs: { level: 2 },
              content: [{ type: "text", text: "Work Directly With Founders Asad & Saif — Zero Junior Handoffs" }],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "We only take on a select roster each quarter so your brand films, SEO rankings, and paid acquisition stay directly in our founders’ hands.",
                },
              ],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  marks: [{ type: "link", attrs: { href: "/contact", target: "_blank" } }],
                  text: "Book a Founder Discovery Call →",
                },
              ],
            },
          ],
        },
        { type: "paragraph" },
      ])
      .run();
  };

  const switchMode = (nextSource: boolean) => {
    if (nextSource === sourceMode) return;
    if (!nextSource && editor) {
      editor.commands.setContent(content || "<p></p>", { emitUpdate: false });
      updateToolbarState(editor);
    }
    onSourceModeChange?.(nextSource);
  };

  const convertPastedLinkToImage = () => {
    if (!editor || !pastedImagePrompt) return;
    const { url, from, to } = pastedImagePrompt;
    const maxPos = editor.state.doc.content.size;
    const safeFrom = Math.max(0, Math.min(from, maxPos));
    const safeTo = Math.max(safeFrom, Math.min(to, maxPos));
    const currentText = editor.state.doc.textBetween(safeFrom, safeTo, "");

    if (currentText.trim() === url) {
      editor
        .chain()
        .focus()
        .deleteRange({ from: safeFrom, to: safeTo })
        .insertContentAt(safeFrom, {
          type: "image",
          attrs: { src: url, alt: "" },
        })
        .run();
    } else {
      editor
        .chain()
        .focus()
        .setImage({ src: url, alt: "" })
        .run();
    }
    setPastedImagePrompt(null);
  };

  return (
    <div className="min-h-screen bg-white text-[#37352f] selection:bg-[#cce2ff] font-sans no-scrollbar">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .hljs-comment, .hljs-quote { color: #9ca3af; font-style: italic; }
        .hljs-keyword, .hljs-selector-tag, .hljs-type, .hljs-literal, .hljs-built_in { color: #d946ef; }
        .hljs-string, .hljs-symbol, .hljs-bullet, .hljs-attr { color: #10b981; }
        .hljs-title, .hljs-section, .hljs-attribute { color: #2563eb; }
        .hljs-variable, .hljs-template-variable { color: #f59e0b; }
        .hljs-number { color: #f97316; }
        .hljs-meta { color: #64748b; }
        .hljs-property { color: #37352f; }
        .hljs-operator { color: #37352f; }
        .hljs-punctuation { color: #37352f; }
        .ProseMirror p.is-editor-empty:first-child::before {
          color: #37352f;
          opacity: 0.3;
          content: attr(data-placeholder);
          float: left;
          height: 0;
          pointer-events: none;
        }
        @keyframes sparklines-founder-wobble {
          0%, 100% {
            transform: rotate(-3deg) translateX(-4px);
          }
          50% {
            transform: rotate(3deg) translateX(4px);
          }
        }
        .sparklines-founder-wobble {
          display: inline-block;
          transform-origin: 50% 65%;
          animation: sparklines-founder-wobble 2s steps(1, end) infinite;
        }
        .sparklines-founder-wobble-alt {
          display: inline-block;
          transform-origin: 50% 65%;
          animation: sparklines-founder-wobble 2s steps(1, end) infinite;
          animation-delay: -1s;
        }
        @media (prefers-reduced-motion: reduce) {
          .sparklines-founder-wobble,
          .sparklines-founder-wobble-alt {
            animation: none;
          }
        }
      `,
        }}
      />

      {/* Fixed / Sticky Top Formatting Toolbar */}
      <div className="sticky top-0 z-45 bg-white/95 backdrop-blur-md border-b border-[#cad4e9] w-full px-4 py-2 flex flex-wrap items-center gap-1 shadow-[0_2px_10px_rgba(18,27,52,0.05)] no-scrollbar">
        <div className={`flex flex-wrap items-center gap-1 ${sourceMode ? "opacity-40 pointer-events-none select-none" : ""}`}>
        <div className="flex items-center gap-0.5">
          <button
            onClick={() => editor?.chain().focus().undo().run()}
            disabled={!editor?.can().undo()}
            className={`${btnBase} disabled:opacity-30`}
            title="Undo"
          >
            <Undo size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().redo().run()}
            disabled={!editor?.can().redo()}
            className={`${btnBase} disabled:opacity-30`}
            title="Redo"
          >
            <Redo size={16} />
          </button>
        </div>

        <Divider />

        <div className="flex items-center">
          <select
            value={activeFormat}
            onChange={(e) => handleHeadingChange(e.target.value)}
            className="h-7 px-2 text-[13px] font-medium border-0 bg-transparent text-[#37352f] hover:bg-[#efefef] rounded focus:ring-0 cursor-pointer appearance-none outline-none w-[110px]"
            title="Text style"
          >
            <option value="0">Text</option>
            <option value="1">Heading 1</option>
            <option value="2">Heading 2</option>
            <option value="3">Heading 3</option>
            <option value="4">Heading 4</option>
            <option value="5">Heading 5</option>
            <option value="6">Heading 6</option>
          </select>
        </div>

        <Divider />

        <div className="flex items-center gap-0.5">
          <button
            onClick={() => editor?.chain().focus().toggleBold().run()}
            className={`${btnBase} ${editor?.isActive("bold") ? btnActive : ""}`}
            title="Bold"
          >
            <Bold size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleItalic().run()}
            className={`${btnBase} ${editor?.isActive("italic") ? btnActive : ""}`}
            title="Italic"
          >
            <Italic size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleUnderline().run()}
            className={`${btnBase} ${editor?.isActive("underline") ? btnActive : ""}`}
            title="Underline"
          >
            <UnderlineIcon size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleStrike().run()}
            className={`${btnBase} ${editor?.isActive("strike") ? btnActive : ""}`}
            title="Strikethrough"
          >
            <Strikethrough size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleCode().run()}
            className={`${btnBase} ${editor?.isActive("code") ? btnActive : ""}`}
            title="Inline Code"
          >
            <Code size={16} />
          </button>
        </div>

        <Divider />

        <div className="flex items-center gap-0.5">
          <button
            onClick={openLinkModal}
            className={`${btnBase} ${linkSelectionActive ? btnActive : ""}`}
            title="Link"
          >
            <LinkIcon size={16} />
          </button>
          {linkSelectionActive && (
            <button
              onClick={() => {
                editor?.chain().focus().unsetLink().run();
                setLinkSelectionActive(false);
              }}
              className={`${btnBase} text-red-500 hover:bg-red-50`}
              title="Remove Link"
            >
              <Link2Off size={16} />
            </button>
          )}
          <button onClick={addImage} className={btnBase} title="Upload Image">
            <ImageIcon size={16} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            onClick={() => editor?.chain().focus().toggleBlockquote().run()}
            className={`${btnBase} ${editor?.isActive("blockquote") ? btnActive : ""}`}
            title="Quote"
          >
            <Quote size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleCodeBlock().run()}
            className={`${btnBase} ${editor?.isActive("codeBlock") ? btnActive : ""}`}
            title="Code Block"
          >
            <Terminal size={16} />
          </button>

          {/* Insert Widgets Dropdown */}
          {!hideWidgets && (
            <div
              className="relative inline-block text-left ml-1"
              ref={widgetsMenuRef}
            >
              <button
                type="button"
                onClick={() => setIsWidgetsMenuOpen((prev) => !prev)}
                className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-white bg-[#2055e8] hover:bg-[#f45c2a] rounded-full transition-colors cursor-pointer"
                title="Insert Studio Widgets & Media"
              >
                <Layers size={13} />
                <span>+ Widgets</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${
                    isWidgetsMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isWidgetsMenuOpen && (
                <div className="absolute left-0 mt-2 w-84 max-h-[75vh] overflow-y-auto rounded-lg bg-white shadow-2xl ring-1 ring-[#121b34]/10 focus:outline-none z-50 p-2 border border-[#cad4e9]">
                  <div className="px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-wider text-[#2055e8] uppercase">
                    SEO & Search Growth
                  </div>
                  <div className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        insertSeoAudit();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#edf2ff] text-[#2055e8] group-hover:bg-[#2055e8] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <SearchCheck size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">Free SEO Growth Audit</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Promotional SEO offer + wobbling Saif cutout</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertAiAudit();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#fff0e7] text-[#f45c2a] group-hover:bg-[#f45c2a] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Sparkles size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">AI Search Visibility Offer</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Win ChatGPT & AI answers + wobbling Asad</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertCompetitorAudit();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#fff0e7] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#fff0e7] text-[#f45c2a] group-hover:bg-[#f45c2a] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Crosshair size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">Competitor Steal Offer</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Competitor X-Ray promo + wobbling Asad</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertSeoChecklist();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#edf2ff] text-[#2055e8] group-hover:bg-[#2055e8] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <CheckSquare size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">Done-For-You SEO Engine</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Commercial SEO retainer + wobbling Saif</div>
                      </div>
                    </button>
                  </div>

                  <div className="my-1.5 border-t border-[#e6ebf5]" />

                  <div className="px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#f45c2a] uppercase">
                    Paid Ads & Performance
                  </div>
                  <div className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        insertAdsAudit();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#fff0e7] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#fff0e7] text-[#f45c2a] group-hover:bg-[#f45c2a] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Target size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">Free Paid Ads Teardown</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Scale ROAS offer + big wobbling Asad</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertAdsCreative();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#fff0e7] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#edf2ff] text-[#2055e8] group-hover:bg-[#2055e8] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <TrendingUp size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">Winning Ad Creative Pack</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Ad creative offer + big wobbling Saif</div>
                      </div>
                    </button>
                  </div>

                  <div className="my-1.5 border-t border-[#e6ebf5]" />

                  <div className="px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#2055e8] uppercase">
                    Video Marketing
                  </div>
                  <div className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        insertVideoBrief();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#edf2ff] text-[#2055e8] group-hover:bg-[#2055e8] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Film size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">Book a Studio Video Shoot</div>
                        <div className="text-[11px] text-[#586274] leading-tight">30 days of video promo + wobbling Saif</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertVideoSpec();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#191c19] text-white shrink-0 mt-0.5">
                        <Youtube size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">Video Production Retainer</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Full-funnel video offer + wobbling Asad</div>
                      </div>
                    </button>
                  </div>

                  <div className="my-1.5 border-t border-[#e6ebf5]" />

                  <div className="px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#f45c2a] uppercase">
                    Freebies & Founder Offers
                  </div>
                  <div className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        insertFreebie();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#fff0e7] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#fff0e7] text-[#f45c2a] group-hover:bg-[#f45c2a] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Gift size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">Free High-ROI Growth Kit</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Lead magnet offer + wobbling Asad & Saif</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertStudioTip();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#edf2ff] text-[#2055e8] group-hover:bg-[#2055e8] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Lightbulb size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">Work With Asad & Saif Direct</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Founders guarantee + dual wobbling cutouts</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertStrategy();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#edf2ff] text-[#2055e8] group-hover:bg-[#2055e8] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Calendar size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">Free Strategy Call (Founders)</div>
                        <div className="text-[11px] text-[#586274] leading-tight">90-day growth sprint + wobbling Asad & Saif</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertCta();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#2055e8]/10 text-[#2055e8] group-hover:bg-[#2055e8] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Megaphone size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">CTA Banner</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Cobalt studio conversion banner</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertTestimonial();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#fff0e7] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#fff0e7] text-[#f45c2a] group-hover:bg-[#f45c2a] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Star size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">Testimonial Card</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Client review & 5-star rating</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertFaq();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded bg-[#edf2ff] text-[#2055e8] group-hover:bg-[#2055e8] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <HelpCircle size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">FAQ Section</div>
                        <div className="text-[11px] text-[#586274] leading-tight">Frequently asked questions</div>
                      </div>
                    </button>
                  </div>

                  <div className="my-1.5 border-t border-[#e6ebf5]" />

                  <div className="px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#586274] uppercase">
                    Rich Embeds & Media
                  </div>
                  <div className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        insertMediaEmbed();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1 rounded bg-[#2055e8]/10 text-[#2055e8] group-hover:bg-[#2055e8] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Sparkles size={13} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">
                          URL, Image or Video Showcase
                        </div>
                        <div className="text-[11px] text-[#586274] leading-tight">
                          Paste any URL or upload image/video
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertYouTube();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#fff0e7] transition-colors group cursor-pointer"
                    >
                      <div className="p-1 rounded bg-[#fff0e7] text-[#f45c2a] group-hover:bg-[#f45c2a] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Youtube size={13} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">
                          YouTube Video
                        </div>
                        <div className="text-[11px] text-[#586274] leading-tight">
                          Responsive 16:9 video player
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertWebsiteCard();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1 rounded bg-[#edf2ff] text-[#2055e8] group-hover:bg-[#2055e8] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Globe size={13} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">
                          Website Bookmark Card
                        </div>
                        <div className="text-[11px] text-[#586274] leading-tight">
                          Auto-fetches OpenGraph preview
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        insertImageGallery();
                        setIsWidgetsMenuOpen(false);
                      }}
                      className="w-full flex items-start gap-2.5 px-2.5 py-1.5 rounded text-left hover:bg-[#edf2ff] transition-colors group cursor-pointer"
                    >
                      <div className="p-1 rounded bg-[#edf2ff] text-[#2055e8] group-hover:bg-[#2055e8] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <Images size={13} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#121b34]">
                          Multi-Image Gallery
                        </div>
                        <div className="text-[11px] text-[#586274] leading-tight">
                          Responsive 2-4 column grid (&lt; 200KB)
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <Divider />

        <div className="flex items-center gap-0.5">
          <button
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
            className={`${btnBase} ${editor?.isActive("bulletList") ? btnActive : ""}`}
            title="Bulleted list"
          >
            <List size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
            className={`${btnBase} ${editor?.isActive("orderedList") ? btnActive : ""}`}
            title="Numbered list"
          >
            <ListOrdered size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().setTextAlign("left").run()}
            className={`${btnBase} ${editor?.isActive({ textAlign: "left" }) ? btnActive : ""}`}
            title="Align left"
          >
            <AlignLeft size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().setTextAlign("center").run()}
            className={`${btnBase} ${editor?.isActive({ textAlign: "center" }) ? btnActive : ""}`}
            title="Align center"
          >
            <AlignCenter size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().setTextAlign("right").run()}
            className={`${btnBase} ${editor?.isActive({ textAlign: "right" }) ? btnActive : ""}`}
            title="Align right"
          >
            <AlignRight size={16} />
          </button>
        </div>

        <Divider />

        <div className="flex items-center gap-0.5">
          <button
            onClick={() =>
              editor
                ?.chain()
                .focus()
                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                .run()
            }
            className={btnBase}
            title="Insert table"
          >
            <Table2 size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().addColumnBefore().run()}
            className={btnBase}
            title="Add col"
          >
            <BetweenHorizonalEnd size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().addRowAfter().run()}
            className={btnBase}
            title="Add row"
          >
            <BetweenVerticalEnd size={16} />
          </button>
          <button
            onClick={() => editor?.chain().focus().deleteColumn().run()}
            className={btnBase}
            title="Delete col"
          >
            <Columns size={16} className="rotate-90 opacity-50" />
            <Minus size={9} className="absolute ml-2.5 mt-2.5 text-red-500" />
          </button>
          <button
            onClick={() => editor?.chain().focus().deleteRow().run()}
            className={btnBase}
            title="Delete row"
          >
            <Columns size={16} className="opacity-50" />
            <Minus size={9} className="absolute ml-2.5 mt-2.5 text-red-500" />
          </button>
          <button
            onClick={() => editor?.chain().focus().deleteTable().run()}
            className={`${btnBase} text-red-500 hover:bg-red-50 hover:text-red-600`}
            title="Delete table"
          >
            <Trash2 size={16} />
          </button>
        </div>
        </div>

        {onSourceModeChange && (
          <div className="ml-auto flex items-center bg-[#f3f3ef] border border-[#cad4e9] p-0.5 rounded-md shrink-0">
            <button
              type="button"
              aria-pressed={!sourceMode}
              onClick={() => switchMode(false)}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                !sourceMode
                  ? "bg-[#2055e8] text-white"
                  : "text-[#586274] hover:text-[#121b34]"
              }`}
            >
              Visual
            </button>
            <button
              type="button"
              aria-pressed={sourceMode}
              onClick={() => switchMode(true)}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                sourceMode
                  ? "bg-[#2055e8] text-white"
                  : "text-[#586274] hover:text-[#121b34]"
              }`}
            >
              HTML
            </button>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="w-full max-w-[900px] mx-auto px-2 sm:px-6 lg:px-10 py-8 no-scrollbar">
        <textarea
          aria-label="Post title"
          placeholder="Add a spectacular title…"
          value={title}
          onChange={(event) =>
            onTitleChange(event.target.value.replace(/\n/g, " "))
          }
          rows={2}
          maxLength={180}
          className="publishing-title"
        />

        {sourceMode ? (
          <textarea
            className="publishing-source"
            aria-label="Article HTML"
            value={content}
            onChange={(e) => onChange?.(e.target.value)}
          />
        ) : (
          <div className="transition-all duration-300">
            <EditorContent editor={editor} className="w-full" />
          </div>
        )}
      </div>

      {pastedImagePrompt && (
        <div
          role="dialog"
          aria-label="Pasted image URL options"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-wrap items-center gap-3 bg-[#121b34] text-white px-4 py-3 border-2 border-[#2055e8] shadow-[4px_6px_0_#f45c2a] max-w-[92vw]"
        >
          <img
            src={pastedImagePrompt.url}
            alt=""
            className="w-8 h-8 object-cover border border-white/20 shrink-0 bg-white"
          />
          <div className="text-xs mr-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#ffa373] block">
              Image link pasted
            </span>
            <span className="text-[#e2e8ff]">
              Display it as an image or keep it as a link?
            </span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={convertPastedLinkToImage}
              className="px-3.5 py-1.5 bg-[#2055e8] hover:bg-[#f45c2a] text-white text-xs font-semibold rounded-full transition-colors cursor-pointer"
            >
              Convert to image
            </button>
            <button
              type="button"
              onClick={() => setPastedImagePrompt(null)}
              className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-full transition-colors cursor-pointer"
            >
              Keep as link
            </button>
          </div>
        </div>
      )}

      {/* Link Dialog */}
      <Transition show={isLinkModalOpen} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-50"
          onClose={() => setIsLinkModalOpen(false)}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm transition-opacity" />
          </Transition.Child>

          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                enterTo="opacity-100 translate-y-0 sm:scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              >
                <Dialog.Panel className="relative transform overflow-hidden rounded-xl bg-white text-left shadow-2xl transition-all sm:my-8 w-full max-w-md border border-gray-100">
                  <div className="bg-white px-6 pb-6 pt-6 sm:p-6 sm:pb-4">
                    <Dialog.Title
                      as="h3"
                      className="text-lg font-semibold leading-6 text-[#37352f] mb-4"
                    >
                      Add a link
                    </Dialog.Title>
                    <div className="mt-2">
                      <input
                        type="url"
                        className="w-full border border-gray-300 rounded px-4 py-2 text-[#37352f] focus:outline-none focus:ring-2 focus:ring-[#2383e2] focus:border-transparent transition-shadow"
                        placeholder="https://example.com"
                        value={linkUrl}
                        onChange={(e) => setLinkUrl(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") applyLink();
                        }}
                        autoFocus
                      />
                    </div>
                  </div>
                  <div className="bg-[#f7f6f3] px-6 py-4 flex flex-row-reverse gap-2">
                    <button
                      type="button"
                      className="inline-flex w-full justify-center rounded bg-[#2383e2] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#1a66b2] sm:w-auto transition-colors cursor-pointer"
                      onClick={applyLink}
                    >
                      Save Link
                    </button>
                    {linkSelectionActive && (
                      <button
                        type="button"
                        className="inline-flex w-full justify-center rounded bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 shadow-sm hover:bg-red-100 sm:w-auto mr-auto transition-colors cursor-pointer"
                        onClick={unlink}
                      >
                        Remove
                      </button>
                    )}
                    <button
                      type="button"
                      className="mt-3 inline-flex w-full justify-center rounded bg-white px-4 py-2 text-sm font-semibold text-[#37352f] shadow-sm border border-gray-200 hover:bg-gray-50 sm:mt-0 sm:w-auto transition-colors cursor-pointer"
                      onClick={() => setIsLinkModalOpen(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
};

export default Tiptap;
