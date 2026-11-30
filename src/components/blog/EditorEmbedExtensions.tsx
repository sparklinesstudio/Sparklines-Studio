"use client";

import type { NodeViewProps } from "@tiptap/react";
import { uploadBlogImage, uploadBlogMedia } from "./RichTextEditor";
import React, { useState } from "react";
import { Node, mergeAttributes } from "@tiptap/core";
import { ReactNodeViewRenderer, NodeViewWrapper } from "@tiptap/react";
import {
  Video as Youtube,
  ExternalLink,
  Globe,
  Images,
  Trash2,
  Loader2,
  AlertCircle,
  Upload,
  Sparkles,
  Image as ImageIcon,
  Film,
} from "lucide-react";

// ==========================================
// 1. IMAGE SIZE LIMITER UTILITY (< 200KB)
// ==========================================
export const MAX_IMAGE_SIZE_BYTES = 200 * 1024; // 204,800 bytes

export function validateImageSize(
  file: File,
  maxBytes = MAX_IMAGE_SIZE_BYTES,
): { valid: boolean; error?: string } {
  if (file.size > maxBytes) {
    const sizeInKb = Math.round(file.size / 1024);
    return {
      valid: false,
      error: `Image is too large (${sizeInKb} KB). Maximum allowed image size is 200 KB to ensure lightning fast page load speeds.`,
    };
  }
  return { valid: true };
}

// ==========================================
// URL DETECTION HELPERS
// ==========================================
export function getYouTubeEmbedUrl(url: string): string | null {
  if (!url) return null;
  const regExp =
    /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube-nocookie.com/embed/${match[2]}`;
  }
  return null;
}

export function getVimeoEmbedUrl(url: string): string | null {
  if (!url) return null;
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (match && match[1]) {
    return `https://player.vimeo.com/video/${match[1]}`;
  }
  return null;
}

export function isLikelyImageUrl(url: string): boolean {
  if (!url) return false;
  return (
    /\.(jpe?g|png|webp|avif|gif|svg|bmp)(\?.*)?(#.*)?$/i.test(url) ||
    /\/image\/upload\//i.test(url) ||
    /^https?:\/\/images\.unsplash\.com\//i.test(url)
  );
}

export function isLikelyVideoUrl(url: string): boolean {
  if (!url) return false;
  return (
    /\.(mp4|webm|mov|m4v|ogv)(\?.*)?(#.*)?$/i.test(url) ||
    /\/video\/upload\//i.test(url)
  );
}

function probeImageLoad(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }
    const img = new window.Image();
    const timer = window.setTimeout(() => {
      img.src = "";
      resolve(false);
    }, 3500);
    img.onload = () => {
      window.clearTimeout(timer);
      resolve(true);
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      resolve(false);
    };
    img.src = url;
  });
}

// ==========================================
// 2. YOUTUBE EMBED NODE & COMPONENT
// ==========================================
const YouTubeEmbedComponent = ({
  node,
  updateAttributes,
  deleteNode,
}: NodeViewProps) => {
  const [isEditing, setIsEditing] = useState(!node.attrs.src);
  const [inputUrl, setInputUrl] = useState(node.attrs.src || "");
  const embedUrl = getYouTubeEmbedUrl(node.attrs.src);

  const handleApply = () => {
    const cleanEmbed = getYouTubeEmbedUrl(inputUrl);
    if (!cleanEmbed) {
      alert("Please enter a valid YouTube video URL");
      return;
    }
    updateAttributes({ src: inputUrl });
    setIsEditing(false);
  };

  return (
    <NodeViewWrapper className="my-8 not-prose">
      {isEditing || !embedUrl ? (
        <div className="p-5 bg-[#f3f3ef] border border-[#d9dbd5] border-t-3 border-t-[#2055e8] max-w-xl mx-auto space-y-3">
          <div className="flex items-center gap-2 text-[#121b34] font-semibold text-sm">
            <Youtube className="w-5 h-5 text-[#f45c2a]" />
            <span className="font-mono text-[11px] uppercase tracking-widest">
              Embed YouTube Video
            </span>
          </div>
          <div className="flex gap-2">
            <input
              type="url"
              placeholder="https://www.youtube.com/watch?v=..."
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleApply();
              }}
              className="flex-1 px-3 py-2 text-xs border border-[#d9dbd5] bg-white text-[#121b34] focus:outline-none focus:border-[#2055e8]"
            />
            <button
              type="button"
              onClick={handleApply}
              className="px-4 py-2 bg-[#2055e8] hover:bg-[#f45c2a] text-white text-xs font-semibold rounded-full transition-colors cursor-pointer"
            >
              Embed
            </button>
            <button
              type="button"
              onClick={deleteNode}
              className="p-2 text-[#586274] hover:text-[#f45c2a] cursor-pointer"
              title="Remove"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ) : (
        <div className="relative group max-w-3xl mx-auto overflow-hidden border-2 border-[#121b34] shadow-[4px_6px_0_#2055e8] aspect-video bg-[#191c19]">
          <iframe
            src={embedUrl}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full border-0"
          />
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 bg-[#121b34]/90 p-1.5">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="px-2.5 py-1 bg-white text-[#121b34] text-xs font-medium hover:bg-[#edf2ff] cursor-pointer"
            >
              Change URL
            </button>
            <button
              type="button"
              onClick={deleteNode}
              className="p-1 bg-[#f45c2a] text-white hover:bg-[#d84819] cursor-pointer"
              title="Delete video"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      )}
    </NodeViewWrapper>
  );
};

export const YouTubeEmbedNode = Node.create({
  name: "youtubeEmbed",
  group: "block",
  atom: true,
  draggable: true,

  addAttributes() {
    return {
      src: { default: "" },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="youtube-embed"]',
        getAttrs: (dom) => ({
          src: (dom as HTMLElement).getAttribute("data-src") || "",
        }),
      },
      {
        tag: 'iframe[src*="youtube"]',
        getAttrs: (dom) => ({
          src: (dom as HTMLIFrameElement).getAttribute("src") || "",
        }),
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const embedUrl = getYouTubeEmbedUrl(HTMLAttributes.src);
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "youtube-embed",
        "data-src": HTMLAttributes.src,
        class:
          "relative aspect-video max-w-3xl mx-auto my-10 overflow-hidden border-2 border-[#121b34] shadow-[4px_6px_0_#2055e8] bg-[#191c19]",
      }),
      [
        "iframe",
        {
          src: embedUrl || HTMLAttributes.src,
          class: "w-full h-full border-0",
          allow:
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
          allowfullscreen: "true",
        },
      ],
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(YouTubeEmbedComponent);
  },
});

// ==========================================
// 3. WEBSITE CARD (OG PREVIEW) NODE & COMPONENT
// ==========================================
const WebsiteCardComponent = ({
  node,
  updateAttributes,
  deleteNode,
}: NodeViewProps) => {
  const [isEditing, setIsEditing] = useState(!node.attrs.url);
  const [inputUrl, setInputUrl] = useState(node.attrs.url || "");
  const [loading, setLoading] = useState(false);

  const fetchOg = async (urlToFetch: string) => {
    if (!urlToFetch) return;
    try {
      setLoading(true);
      const res = await fetch(
        `/api/admin/og-preview?url=${encodeURIComponent(urlToFetch)}`,
      );
      const og = await res.json();
      if (!res.ok) throw new Error(og.error);
      updateAttributes({
        url: og.url || urlToFetch,
        title: og.title || urlToFetch,
        description: og.description || "",
        image: og.image || null,
        siteName: og.siteName || new URL(urlToFetch).hostname,
        favicon: og.favicon || null,
      });
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      updateAttributes({ url: urlToFetch, title: urlToFetch });
      setIsEditing(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <NodeViewWrapper className="my-8 not-prose">
      {isEditing ? (
        <div className="p-5 bg-[#f3f3ef] border border-[#d9dbd5] border-t-3 border-t-[#2055e8] max-w-xl mx-auto space-y-3">
          <div className="flex items-center gap-2 text-[#121b34] font-semibold text-sm">
            <Globe className="w-5 h-5 text-[#2055e8]" />
            <span className="font-mono text-[11px] uppercase tracking-widest">
              Embed Website Bookmark Card
            </span>
          </div>
          <div className="flex gap-2">
            <input
              type="url"
              placeholder="https://example.com/article"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void fetchOg(inputUrl);
              }}
              className="flex-1 px-3 py-2 text-xs border border-[#d9dbd5] bg-white text-[#121b34] focus:outline-none focus:border-[#2055e8]"
            />
            <button
              type="button"
              onClick={() => void fetchOg(inputUrl)}
              disabled={loading || !inputUrl}
              className="px-4 py-2 bg-[#2055e8] hover:bg-[#f45c2a] text-white text-xs font-semibold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                "Fetch Preview"
              )}
            </button>
            <button
              type="button"
              onClick={deleteNode}
              className="p-2 text-[#586274] hover:text-[#f45c2a] cursor-pointer"
              title="Remove"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ) : (
        <div className="relative group max-w-2xl mx-auto">
          <a
            href={node.attrs.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col sm:flex-row items-stretch border border-[#d9dbd5] hover:border-[#2055e8] bg-[#fafbff] shadow-[3px_5px_0_#121b34] hover:shadow-[4px_6px_0_#2055e8] transition-all group/card block"
          >
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Globe className="w-3.5 h-3.5 text-[#f45c2a] shrink-0" />
                  <span className="font-mono text-[10px] font-bold text-[#2055e8] uppercase tracking-widest truncate">
                    {node.attrs.siteName || "Reference"}
                  </span>
                </div>
                <h4 className="text-base font-bold text-[#121b34] group-hover/card:text-[#2055e8] transition-colors line-clamp-2 mb-1.5">
                  {node.attrs.title}
                </h4>
                {node.attrs.description && (
                  <p className="text-xs text-[#586274] line-clamp-2 leading-relaxed mb-3">
                    {node.attrs.description}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#f45c2a] font-semibold mt-auto pt-2">
                <span className="truncate max-w-[280px]">{node.attrs.url}</span>
                <ExternalLink size={12} className="shrink-0" />
              </div>
            </div>

            {node.attrs.image && (
              <div className="sm:w-52 h-40 sm:h-auto shrink-0 bg-[#edf2ff] overflow-hidden border-t sm:border-t-0 sm:border-l border-[#d9dbd5]">
                <img
                  src={node.attrs.image}
                  alt={node.attrs.title}
                  className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                />
              </div>
            )}
          </a>

          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white/95 p-1 border border-[#d9dbd5] shadow-xs">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="px-2 py-1 text-[11px] font-medium text-[#121b34] hover:bg-[#edf2ff] cursor-pointer"
            >
              Edit URL
            </button>
            <button
              type="button"
              onClick={deleteNode}
              className="p-1 text-[#f45c2a] hover:bg-[#fff0e7] cursor-pointer"
              title="Delete card"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      )}
    </NodeViewWrapper>
  );
};

export const WebsiteCardNode = Node.create({
  name: "websiteCard",
  group: "block",
  atom: true,
  draggable: true,

  addAttributes() {
    return {
      url: { default: "" },
      title: { default: "" },
      description: { default: "" },
      image: { default: null },
      siteName: { default: "" },
      favicon: { default: null },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="website-card"]',
        getAttrs: (dom) => {
          const el = dom as HTMLElement;
          return {
            url: el.getAttribute("data-url") || "",
            title: el.getAttribute("data-title") || "",
            description: el.getAttribute("data-desc") || "",
            image: el.getAttribute("data-image") || null,
            siteName: el.getAttribute("data-sitename") || "",
            favicon: el.getAttribute("data-favicon") || null,
          };
        },
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const { url, title, description, image, siteName, favicon } =
      HTMLAttributes;
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "website-card",
        "data-url": url,
        "data-title": title,
        "data-desc": description,
        "data-image": image || "",
        "data-sitename": siteName,
        "data-favicon": favicon || "",
        class: "website-card-wrapper my-10 not-prose max-w-2xl mx-auto",
      }),
      [
        "a",
        {
          href: url,
          target: "_blank",
          rel: "noopener noreferrer",
          class:
            "flex flex-col sm:flex-row items-stretch border border-[#d9dbd5] hover:border-[#2055e8] bg-[#fafbff] shadow-[3px_5px_0_#121b34] hover:shadow-[4px_6px_0_#2055e8] transition-all block !no-underline",
        },
        [
          "div",
          { class: "p-5 flex-1 flex flex-col justify-between" },
          [
            "div",
            {},
            [
              "div",
              { class: "flex items-center gap-2 mb-2" },
              [
                "span",
                {
                  class:
                    "font-mono text-[10px] font-bold text-[#2055e8] uppercase tracking-widest",
                },
                `✳ ${siteName || "Reference"}`,
              ],
            ],
            [
              "h4",
              { class: "text-base font-bold text-[#121b34] mb-1.5 mt-0" },
              title || url,
            ],
            description
              ? ["p", { class: "text-xs text-[#586274] mb-3 mt-0 leading-relaxed" }, description]
              : "",
          ],
          ["span", { class: "text-xs text-[#f45c2a] font-semibold truncate" }, url],
        ],
        image
          ? [
              "div",
              {
                class:
                  "sm:w-52 h-40 sm:h-auto shrink-0 bg-[#edf2ff] overflow-hidden border-t sm:border-t-0 sm:border-l border-[#d9dbd5]",
              },
              [
                "img",
                { src: image, alt: title, class: "w-full h-full object-cover m-0" },
              ],
            ]
          : "",
      ],
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(WebsiteCardComponent);
  },
});

// ==========================================
// 4. IMAGE GALLERY NODE & COMPONENT
// ==========================================
const ImageGalleryComponent = ({
  node,
  updateAttributes,
  deleteNode,
}: NodeViewProps) => {
  const images: { src: string; caption?: string }[] = node.attrs.images || [];
  const columns: number = node.attrs.columns || 2;
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddImages = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setError(null);

    for (const file of files) {
      const check = validateImageSize(file);
      if (!check.valid) {
        setError(check.error || "One or more files exceed the 200KB limit.");
        return;
      }
    }

    setUploading(true);
    const newUploaded: { src: string; caption: string }[] = [];

    for (const file of files) {
      try {
        const url = await uploadBlogImage(file);
        newUploaded.push({ src: url, caption: "" });
      } catch (err) {
        console.error("Gallery image upload failed:", err);
      }
    }

    setUploading(false);
    updateAttributes({ images: [...images, ...newUploaded] });
  };

  const handleRemoveImage = (index: number) => {
    const updated = images.filter((_, idx) => idx !== index);
    updateAttributes({ images: updated });
  };

  const handleCaptionChange = (index: number, newCap: string) => {
    const updated = images.map((img, idx) =>
      idx === index ? { ...img, caption: newCap } : img,
    );
    updateAttributes({ images: updated });
  };

  return (
    <NodeViewWrapper className="my-8 not-prose">
      <div className="p-5 bg-[#f3f3ef] border border-[#d9dbd5]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#d9dbd5]">
          <div className="flex items-center gap-2">
            <Images className="w-5 h-5 text-[#2055e8]" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#121b34]">
              Image Gallery ({images.length} photos)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs text-[#586274] font-medium">
              Layout:
            </label>
            <select
              value={columns}
              onChange={(e) =>
                updateAttributes({ columns: parseInt(e.target.value, 10) })
              }
              className="px-2 py-1 text-xs border border-[#d9dbd5] bg-white font-medium text-[#121b34] outline-none cursor-pointer"
            >
              <option value={2}>2 Columns</option>
              <option value={3}>3 Columns</option>
              <option value={4}>4 Columns</option>
            </select>

            <label className="px-3.5 py-1.5 bg-[#2055e8] hover:bg-[#f45c2a] text-white text-xs font-semibold rounded-full cursor-pointer transition-colors flex items-center gap-1.5">
              {uploading ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                "+ Add Images"
              )}
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleAddImages}
                className="hidden"
                disabled={uploading}
              />
            </label>

            <button
              type="button"
              onClick={deleteNode}
              className="p-1 text-[#586274] hover:text-[#f45c2a] cursor-pointer"
              title="Delete entire gallery"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 mb-4 bg-[#fff0e7] border border-[#f45c2a]/40 text-xs text-[#b83b1c] flex items-start gap-2">
            <AlertCircle size={14} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {images.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-[#cad4e9] bg-white text-[#586274] text-xs">
            No images in gallery yet. Click{" "}
            <span className="font-semibold text-[#2055e8]">+ Add Images</span>{" "}
            above (each under 200 KB).
          </div>
        ) : (
          <div
            className={`grid gap-4 ${
              columns === 4
                ? "grid-cols-2 sm:grid-cols-4"
                : columns === 3
                  ? "grid-cols-1 sm:grid-cols-3"
                  : "grid-cols-1 sm:grid-cols-2"
            }`}
          >
            {images.map((img, idx) => (
              <div
                key={img.src + idx}
                className="relative group/item bg-white overflow-hidden border border-[#d9dbd5] p-2 shadow-xs"
              >
                <div className="aspect-[4/3] bg-[#edf2ff] overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.caption || `Gallery photo ${idx + 1}`}
                    className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-300"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Optional caption..."
                  value={img.caption || ""}
                  onChange={(e) => handleCaptionChange(idx, e.target.value)}
                  className="w-full px-2 py-1.5 text-xs text-[#586274] border-t border-[#efefef] focus:outline-none focus:bg-[#fafbff]"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(idx)}
                  className="absolute top-3 right-3 p-1 bg-[#121b34]/80 hover:bg-[#f45c2a] text-white opacity-0 group-hover/item:opacity-100 transition-all cursor-pointer"
                  title="Remove image"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </NodeViewWrapper>
  );
};

export const ImageGalleryNode = Node.create({
  name: "imageGallery",
  group: "block",
  atom: true,
  draggable: true,

  addAttributes() {
    return {
      images: { default: [] },
      columns: { default: 2 },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="image-gallery"]',
        getAttrs: (dom) => {
          const el = dom as HTMLElement;
          const jsonStr = el.getAttribute("data-images") || "[]";
          let images = [];
          try {
            images = JSON.parse(jsonStr);
          } catch {
            images = [];
          }
          return {
            images,
            columns: parseInt(el.getAttribute("data-columns") || "2", 10),
          };
        },
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const images = HTMLAttributes.images || [];
    const columns = HTMLAttributes.columns || 2;
    const gridColsClass =
      columns === 4
        ? "grid-cols-2 md:grid-cols-4"
        : columns === 3
          ? "grid-cols-1 md:grid-cols-3"
          : "grid-cols-1 md:grid-cols-2";

    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "image-gallery",
        "data-images": JSON.stringify(images),
        "data-columns": String(columns),
        class: "my-10 not-prose",
      }),
      [
        "div",
        { class: `grid ${gridColsClass} gap-5` },
        ...images.map((img: { src: string; caption: string }) => [
          "figure",
          {
            class:
              "overflow-hidden border border-[#d9dbd5] bg-white p-2 shadow-[0_8px_23px_rgba(23,33,59,0.06)] m-0",
          },
          [
            "img",
            {
              src: img.src,
              alt: img.caption || "",
              class: "w-full aspect-[4/3] object-cover block m-0",
            },
          ],
          img.caption
            ? [
                "figcaption",
                { class: "pt-2 pb-1 text-center text-xs text-[#586274]" },
                img.caption,
              ]
            : "",
        ]),
      ],
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ImageGalleryComponent);
  },
});

// ==========================================
// 5. UNIVERSAL MEDIA & URL SHOWCASE WIDGET
//    (URL / Image / Video)
// ==========================================
type MediaKind = "image" | "video" | "youtube" | "vimeo" | "webpage";

const MediaEmbedComponent = ({
  node,
  updateAttributes,
  deleteNode,
}: NodeViewProps) => {
  const [isEditing, setIsEditing] = useState(!node.attrs.url);
  const [inputUrl, setInputUrl] = useState(node.attrs.url || "");
  const [modeOverride, setModeOverride] = useState<"auto" | MediaKind>("auto");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const currentKind = (node.attrs.kind || "webpage") as MediaKind;
  const currentUrl = (node.attrs.url || "") as string;

  const applyUrl = async (rawUrl: string) => {
    const trimmed = rawUrl.trim();
    if (!trimmed) {
      setError("Enter a URL or upload an image or video.");
      return;
    }
    const normalized =
      /^https?:\/\//i.test(trimmed) || trimmed.startsWith("/")
        ? trimmed
        : `https://${trimmed}`;

    setError("");
    setLoading(true);

    try {
      const yt = getYouTubeEmbedUrl(normalized);
      const vimeo = getVimeoEmbedUrl(normalized);

      let resolvedKind: MediaKind;
      if (modeOverride !== "auto") {
        resolvedKind = modeOverride;
      } else if (yt) {
        resolvedKind = "youtube";
      } else if (vimeo) {
        resolvedKind = "vimeo";
      } else if (isLikelyVideoUrl(normalized)) {
        resolvedKind = "video";
      } else if (isLikelyImageUrl(normalized)) {
        resolvedKind = "image";
      } else if (await probeImageLoad(normalized)) {
        resolvedKind = "image";
      } else {
        resolvedKind = "webpage";
      }

      if (resolvedKind === "webpage") {
        let hostname = "Website";
        try {
          hostname = new URL(normalized).hostname;
        } catch {}
        try {
          const res = await fetch(
            `/api/admin/og-preview?url=${encodeURIComponent(normalized)}`,
          );
          const og = await res.json();
          if (res.ok) {
            updateAttributes({
              url: og.url || normalized,
              kind: "webpage",
              title: og.title || hostname,
              description: og.description || "",
              image: og.image || "",
              siteName: og.siteName || hostname,
            });
            setIsEditing(false);
            return;
          }
        } catch {
          // Fall back to basic webpage card
        }
        updateAttributes({
          url: normalized,
          kind: "webpage",
          title: hostname,
          description: "",
          image: "",
          siteName: hostname,
        });
      } else {
        updateAttributes({
          url: normalized,
          kind: resolvedKind,
          title: node.attrs.title || "",
          description: "",
          image: "",
          siteName: "",
        });
      }
      setIsEditing(false);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    setLoading(true);
    try {
      const uploaded = await uploadBlogMedia(file);
      updateAttributes({
        url: uploaded.url,
        kind: uploaded.mediaType,
        title: file.name.replace(/\.[^.]+$/, ""),
        description: "",
        image: "",
        siteName: "",
      });
      setInputUrl(uploaded.url);
      setIsEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  const ytEmbed = currentKind === "youtube" ? getYouTubeEmbedUrl(currentUrl) : null;
  const vimeoEmbed = currentKind === "vimeo" ? getVimeoEmbedUrl(currentUrl) : null;

  return (
    <NodeViewWrapper className="my-10 not-prose">
      {isEditing || !currentUrl ? (
        <div className="p-6 bg-[#f3f3ef] border border-[#d9dbd5] border-t-4 border-t-[#2055e8] max-w-2xl mx-auto space-y-4 shadow-[3px_5px_0_#121b34]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#121b34]">
              <Sparkles className="w-4 h-4 text-[#f45c2a]" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest">
                Showcase URL, Image or Video
              </span>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={modeOverride}
                onChange={(e) => setModeOverride(e.target.value as "auto" | MediaKind)}
                className="px-2.5 py-1 text-xs border border-[#d9dbd5] bg-white text-[#121b34] cursor-pointer"
                title="Content detection mode"
              >
                <option value="auto">Auto-detect URL</option>
                <option value="image">Force Image</option>
                <option value="video">Force Video</option>
                <option value="webpage">Force Link Card</option>
              </select>
              <button
                type="button"
                onClick={deleteNode}
                className="p-1.5 text-[#586274] hover:text-[#f45c2a] cursor-pointer"
                title="Remove widget"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              placeholder="Paste image, video (YouTube/Vimeo/MP4), or webpage URL..."
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void applyUrl(inputUrl);
              }}
              className="flex-1 px-3 py-2 text-xs border border-[#d9dbd5] bg-white text-[#121b34] focus:outline-none focus:border-[#2055e8]"
            />
            <button
              type="button"
              onClick={() => void applyUrl(inputUrl)}
              disabled={loading || !inputUrl.trim()}
              className="px-5 py-2 bg-[#2055e8] hover:bg-[#f45c2a] text-white text-xs font-semibold rounded-full transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1.5"
            >
              {loading ? <Loader2 size={13} className="animate-spin" /> : "Show Content"}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#d9dbd5]">
            <span className="text-[11px] text-[#586274] flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <ImageIcon size={12} className="text-[#2055e8]" /> Images
              </span>
              <span className="inline-flex items-center gap-1">
                <Film size={12} className="text-[#f45c2a]" /> Videos
              </span>
              <span className="inline-flex items-center gap-1">
                <Globe size={12} className="text-[#121b34]" /> Webpages
              </span>
            </span>

            <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white border border-[#121b34] hover:bg-[#edf2ff] text-[#121b34] text-xs font-semibold cursor-pointer transition-colors">
              <Upload size={13} />
              <span>{loading ? "Uploading…" : "Upload Image / Video"}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif,image/gif,video/mp4,video/webm,video/quicktime"
                onChange={handleFileUpload}
                disabled={loading}
                className="hidden"
              />
            </label>
          </div>

          {error && (
            <p className="text-xs text-[#b83b1c] bg-[#fff0e7] border border-[#f45c2a]/30 px-3 py-2">
              {error}
            </p>
          )}
        </div>
      ) : (
        <div className="relative group max-w-3xl mx-auto">
          {currentKind === "image" && (
            <figure className="bg-white border border-[#d9dbd5] p-3 shadow-[0_12px_30px_rgba(23,33,59,0.08)] m-0">
              <img
                src={currentUrl}
                alt={node.attrs.caption || node.attrs.title || "Embedded image"}
                className="w-full max-h-[540px] object-contain bg-[#fafbff] m-0"
              />
              <input
                type="text"
                placeholder="Write a caption (optional)..."
                value={node.attrs.caption || ""}
                onChange={(e) => updateAttributes({ caption: e.target.value })}
                onKeyDownCapture={(e) => e.stopPropagation()}
                className="w-full mt-2 px-2 py-1 text-xs text-center text-[#586274] bg-transparent border-0 focus:outline-none focus:bg-[#f3f3ef]"
              />
            </figure>
          )}

          {(currentKind === "youtube" || currentKind === "vimeo") && (
            <div className="border-2 border-[#121b34] shadow-[4px_6px_0_#2055e8] bg-[#191c19] overflow-hidden">
              <div className="aspect-video w-full">
                <iframe
                  src={ytEmbed || vimeoEmbed || currentUrl}
                  title={node.attrs.caption || node.attrs.title || "Embedded video"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <input
                type="text"
                placeholder="Video caption (optional)..."
                value={node.attrs.caption || ""}
                onChange={(e) => updateAttributes({ caption: e.target.value })}
                onKeyDownCapture={(e) => e.stopPropagation()}
                className="w-full px-3 py-2 text-xs text-center text-[#d2ddff] bg-[#121b34] border-0 focus:outline-none"
              />
            </div>
          )}

          {currentKind === "video" && (
            <div className="border-2 border-[#121b34] shadow-[4px_6px_0_#f45c2a] bg-[#191c19] overflow-hidden">
              <video
                src={currentUrl}
                controls
                playsInline
                preload="metadata"
                className="w-full aspect-video block bg-black"
              />
              <input
                type="text"
                placeholder="Video caption (optional)..."
                value={node.attrs.caption || ""}
                onChange={(e) => updateAttributes({ caption: e.target.value })}
                onKeyDownCapture={(e) => e.stopPropagation()}
                className="w-full px-3 py-2 text-xs text-center text-[#f3f3ef] bg-[#191c19] border-t border-[#2a2d29] focus:outline-none"
              />
            </div>
          )}

          {currentKind === "webpage" && (
            <a
              href={currentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col sm:flex-row items-stretch border border-[#d9dbd5] hover:border-[#2055e8] bg-[#fafbff] shadow-[3px_5px_0_#121b34] hover:shadow-[4px_6px_0_#2055e8] transition-all block !no-underline"
            >
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] font-bold text-[#2055e8] uppercase tracking-widest block mb-2">
                    ✳ {node.attrs.siteName || "Featured Link"}
                  </span>
                  <h4 className="text-base font-bold text-[#121b34] mb-1.5 mt-0">
                    {node.attrs.title || currentUrl}
                  </h4>
                  {node.attrs.description && (
                    <p className="text-xs text-[#586274] line-clamp-2 leading-relaxed mb-3 mt-0">
                      {node.attrs.description}
                    </p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#f45c2a] font-semibold">
                  <span className="truncate max-w-[300px]">{currentUrl}</span>
                  <ExternalLink size={12} />
                </span>
              </div>
              {node.attrs.image && (
                <div className="sm:w-56 h-40 sm:h-auto shrink-0 bg-[#edf2ff] overflow-hidden border-t sm:border-t-0 sm:border-l border-[#d9dbd5]">
                  <img
                    src={node.attrs.image}
                    alt={node.attrs.title || ""}
                    className="w-full h-full object-cover m-0"
                  />
                </div>
              )}
            </a>
          )}

          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white/95 p-1 border border-[#d9dbd5] shadow-xs">
            <button
              type="button"
              onClick={() => {
                setInputUrl(currentUrl);
                setIsEditing(true);
              }}
              className="px-2 py-1 text-[11px] font-medium text-[#121b34] hover:bg-[#edf2ff] cursor-pointer"
            >
              Change
            </button>
            <button
              type="button"
              onClick={deleteNode}
              className="p-1 text-[#f45c2a] hover:bg-[#fff0e7] cursor-pointer"
              title="Remove"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      )}
    </NodeViewWrapper>
  );
};

export const MediaEmbedNode = Node.create({
  name: "mediaEmbed",
  group: "block",
  atom: true,
  draggable: true,

  addAttributes() {
    return {
      url: { default: "" },
      kind: { default: "webpage" },
      title: { default: "" },
      description: { default: "" },
      image: { default: "" },
      siteName: { default: "" },
      caption: { default: "" },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="media-embed"]',
        getAttrs: (dom) => {
          const el = dom as HTMLElement;
          return {
            url: el.getAttribute("data-url") || "",
            kind: el.getAttribute("data-kind") || "webpage",
            title: el.getAttribute("data-title") || "",
            description: el.getAttribute("data-desc") || "",
            image: el.getAttribute("data-image") || "",
            siteName: el.getAttribute("data-sitename") || "",
            caption: el.getAttribute("data-caption") || "",
          };
        },
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const { url, kind, title, description, image, siteName, caption } =
      HTMLAttributes;

    const wrapperAttrs = mergeAttributes(HTMLAttributes, {
      "data-type": "media-embed",
      "data-url": url || "",
      "data-kind": kind || "webpage",
      "data-title": title || "",
      "data-desc": description || "",
      "data-image": image || "",
      "data-sitename": siteName || "",
      "data-caption": caption || "",
      class: "my-10 not-prose max-w-3xl mx-auto",
    });

    if (kind === "image") {
      return [
        "div",
        wrapperAttrs,
        [
          "figure",
          {
            class:
              "bg-white border border-[#d9dbd5] p-3 shadow-[0_12px_30px_rgba(23,33,59,0.08)] m-0",
          },
          [
            "img",
            {
              src: url,
              alt: caption || title || "Embedded image",
              class: "w-full max-h-[600px] object-contain bg-[#fafbff] m-0 block",
            },
          ],
          caption
            ? [
                "figcaption",
                { class: "pt-2.5 pb-1 text-center text-xs text-[#586274]" },
                caption,
              ]
            : "",
        ],
      ];
    }

    if (kind === "youtube" || kind === "vimeo") {
      const embedUrl =
        kind === "youtube"
          ? getYouTubeEmbedUrl(url) || url
          : getVimeoEmbedUrl(url) || url;
      return [
        "div",
        wrapperAttrs,
        [
          "div",
          {
            class:
              "border-2 border-[#121b34] shadow-[4px_6px_0_#2055e8] bg-[#191c19] overflow-hidden",
          },
          [
            "div",
            { class: "aspect-video w-full" },
            [
              "iframe",
              {
                src: embedUrl,
                title: caption || title || "Embedded video",
                allow:
                  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                allowfullscreen: "true",
                class: "w-full h-full border-0",
              },
            ],
          ],
          caption
            ? [
                "p",
                {
                  class:
                    "px-3 py-2 text-xs text-center text-[#d2ddff] bg-[#121b34] m-0",
                },
                caption,
              ]
            : "",
        ],
      ];
    }

    if (kind === "video") {
      return [
        "div",
        wrapperAttrs,
        [
          "div",
          {
            class:
              "border-2 border-[#121b34] shadow-[4px_6px_0_#f45c2a] bg-[#191c19] overflow-hidden",
          },
          [
            "video",
            {
              src: url,
              controls: "true",
              playsinline: "true",
              preload: "metadata",
              class: "w-full aspect-video block bg-black",
            },
          ],
          caption
            ? [
                "p",
                {
                  class:
                    "px-3 py-2 text-xs text-center text-[#f3f3ef] bg-[#191c19] border-t border-[#2a2d29] m-0",
                },
                caption,
              ]
            : "",
        ],
      ];
    }

    return [
      "div",
      wrapperAttrs,
      [
        "a",
        {
          href: url,
          target: "_blank",
          rel: "noopener noreferrer",
          class:
            "flex flex-col sm:flex-row items-stretch border border-[#d9dbd5] hover:border-[#2055e8] bg-[#fafbff] shadow-[3px_5px_0_#121b34] hover:shadow-[4px_6px_0_#2055e8] transition-all block !no-underline",
        },
        [
          "div",
          { class: "p-5 flex-1 flex flex-col justify-between" },
          [
            "div",
            {},
            [
              "span",
              {
                class:
                  "font-mono text-[10px] font-bold text-[#2055e8] uppercase tracking-widest block mb-2",
              },
              `✳ ${siteName || "Featured Link"}`,
            ],
            [
              "h4",
              { class: "text-base font-bold text-[#121b34] mb-1.5 mt-0" },
              title || url,
            ],
            description
              ? [
                  "p",
                  { class: "text-xs text-[#586274] mb-3 mt-0 leading-relaxed" },
                  description,
                ]
              : "",
          ],
          ["span", { class: "text-xs text-[#f45c2a] font-semibold truncate" }, url],
        ],
        image
          ? [
              "div",
              {
                class:
                  "sm:w-56 h-40 sm:h-auto shrink-0 bg-[#edf2ff] overflow-hidden border-t sm:border-t-0 sm:border-l border-[#d9dbd5]",
              },
              [
                "img",
                { src: image, alt: title || url, class: "w-full h-full object-cover m-0" },
              ],
            ]
          : "",
      ],
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(MediaEmbedComponent);
  },
});
