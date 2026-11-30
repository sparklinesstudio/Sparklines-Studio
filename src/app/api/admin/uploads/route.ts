import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { authorize } from "@/lib/blog/api";

export const runtime = "nodejs";

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];
const VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];

export async function POST(request: Request) {
  const denied = await authorize(request, true);
  if (denied) return denied;
  if (
    !process.env.CLOUDINARY_API_SECRET ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_CLOUD_NAME
  ) {
    return NextResponse.json({ error: "Media uploads are not configured." }, { status: 503 });
  }
  if (Number(request.headers.get("content-length")) > 26 * 1024 * 1024) {
    return NextResponse.json({ error: "Choose an image under 4 MB or a video under 25 MB." }, { status: 413 });
  }
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File) || !file.size) {
      return NextResponse.json({ error: "Select a valid image or video file." }, { status: 400 });
    }
    const isImage = IMAGE_TYPES.includes(file.type);
    const isVideo = VIDEO_TYPES.includes(file.type);
    if (!isImage && !isVideo) {
      return NextResponse.json(
        { error: "Choose a JPG, PNG, WebP, AVIF, GIF image or MP4, WebM, MOV video." },
        { status: 400 },
      );
    }
    if (isImage && file.size > 4 * 1024 * 1024) {
      return NextResponse.json({ error: "Choose an image under 4 MB." }, { status: 400 });
    }
    if (isVideo && file.size > 25 * 1024 * 1024) {
      return NextResponse.json({ error: "Choose a video under 25 MB." }, { status: 400 });
    }

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });

    const bytes = Buffer.from(await file.arrayBuffer());
    const uploaded = await new Promise<{ secure_url: string; public_id: string }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        isVideo
          ? {
              folder: "sparklines/blog",
              resource_type: "video",
              allowed_formats: ["mp4", "webm", "mov"],
            }
          : {
              folder: "sparklines/blog",
              resource_type: "image",
              allowed_formats: ["jpg", "jpeg", "png", "webp", "avif", "gif"],
            },
        (error, result) => {
          if (error || !result) reject(error || new Error("Upload failed"));
          else resolve(result);
        },
      );
      stream.end(bytes);
    });

    return NextResponse.json({
      url: uploaded.secure_url,
      publicId: uploaded.public_id,
      mediaType: isVideo ? "video" : "image",
    });
  } catch {
    return NextResponse.json({ error: "Media upload failed. Please try again." }, { status: 502 });
  }
}
