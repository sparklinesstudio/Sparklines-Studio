import { WeddingGalleryPage } from "@/components/weddings/WeddingEditorial";
import { weddingGallery } from "@/data/weddings";
import { weddingMetadata } from "@/lib/weddingMetadata";

export const metadata = weddingMetadata("Wedding Photography & Video Gallery", "Explore wedding films, pre-wedding photographs, couple portraits and haldi celebrations by Sparklines Studio. All wedding photos and videos in one gallery.", weddingGallery);
export default WeddingGalleryPage;
