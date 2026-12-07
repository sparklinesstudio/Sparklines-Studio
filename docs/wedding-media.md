# Wedding media

The owner supplied 18 Instagram post URLs and confirmed that their team produced the work. All were imported to the configured Cloudinary account using `scripts/import-wedding-media.mjs`.

- 84 photographs, 13 video files, and their video posters.
- All six photo carousels are imported, including the short film within the second haldi carousel.
- The largest publicly available image/video candidate was selected by pixel dimensions. Source files were uploaded without resizing, recompression, format conversion, or eager transformations. The website uses the resulting untransformed secure URLs; `next/image` optimisation is disabled for this collection.
- The manifest in `src/data/importedWeddingMedia.json` records source posts, publishing accounts, dimensions, byte counts and source SHA-256 checksums. All 97 primary uploads have the same byte count as their source files.
- The 12 supplied standalone films are 720 × 1280; the additional haldi film is 716 × 906. These are the files Instagram supplies. Camera masters or higher-resolution exports can replace them later without changing the gallery components.
- Photo frames use `object-fit: contain`; decorative hero and collage crops affect presentation only. Full-frame viewing retains the source image and aspect ratio.

The importer is resumable, does not overwrite existing Cloudinary files and reads credentials only from the existing server environment. It only accepts media returned through Instagram's public, logged-out response and stops on unavailable posts. No credentials or temporary Instagram download URLs are stored in the public manifest.
