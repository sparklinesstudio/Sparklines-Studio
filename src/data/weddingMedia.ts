import imported from "./importedWeddingMedia.json";
import { cachedMediaUrl } from "@/lib/mediaDelivery";

export type WeddingMediaGroup = "films" | "pre-wedding" | "haldi";
export interface WeddingMediaAsset {
  index: number;
  type: "image" | "video";
  src: string;
  width: number;
  height: number;
  bytes: number;
  sourceBytes: number;
  sourceSha256: string;
  poster?: string;
  duration?: number;
  alt: string;
}
export interface WeddingMediaPost {
  code: string;
  group: WeddingMediaGroup;
  sourceUrl: string;
  creator: string;
  assets: WeddingMediaAsset[];
  complete: boolean;
}

export const weddingMedia: WeddingMediaPost[] = (imported as WeddingMediaPost[]).map(post => ({ ...post, assets: post.assets.map(asset => ({ ...asset, src: cachedMediaUrl(asset.src), ...(asset.poster ? { poster: cachedMediaUrl(asset.poster) } : {}) })) }));
export const weddingFilms = weddingMedia.filter(post => post.group === "films");
export const weddingAlbums = weddingMedia.filter(post => post.group !== "films").sort((a, b) => (a.group === "haldi" ? 1 : 0) - (b.group === "haldi" ? 1 : 0));
export const weddingPhotos = weddingAlbums.flatMap(post => post.assets.filter(asset => asset.type === "image").map(asset => ({ ...asset, code: post.code, group: post.group, sourceUrl: post.sourceUrl })));
export const weddingVideos = weddingMedia.flatMap(post => post.assets.filter(asset => asset.type === "video").map(asset => ({ ...asset, code: post.code, group: post.group, sourceUrl: post.sourceUrl })));
export type WeddingGalleryAsset = WeddingMediaAsset & { sourceUrl: string; group: WeddingMediaGroup };

// Alternate films and photographs without hiding any collection behind tabs.
export const weddingGalleryAssets: WeddingGalleryAsset[] = weddingPhotos.flatMap((photo, index) => [photo, ...(index % 6 === 2 && weddingVideos[Math.floor(index / 6)] ? [weddingVideos[Math.floor(index / 6)]] : [])]);

export function weddingPhoto(group?: WeddingMediaGroup, index = 0) {
  const photos = group ? weddingPhotos.filter(photo => photo.group === group) : weddingPhotos;
  return photos[index % photos.length] ?? weddingPhotos[0];
}

export function weddingHeroPhoto(slug?: string) {
  const choices: Record<string, number> = { mehndi: 10, sangeet: 26, engagement: 20, "pre-wedding": 28, "wedding-day": 2, reception: 40, destination: 23, candid: 13, cinematic: 33, bridal: 4 };
  if (slug?.startsWith("haldi")) return weddingPhoto("haldi", 0);
  const choice = Object.entries(choices).find(([prefix]) => slug?.startsWith(prefix));
  return weddingPhoto("pre-wedding", choice?.[1] ?? 0);
}
