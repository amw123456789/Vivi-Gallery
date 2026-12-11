# Vivienne’s Art Gallery

A responsive static art website. No dependencies, accounts, server code, or build step required. The three original image files are preserved without modification.

## Open locally
Extract the ZIP, then open `index.html` in your browser. Both pages work offline. Click a gallery piece to enlarge it; use the arrow buttons, keyboard arrow keys, or a horizontal swipe to navigate. Escape closes the viewer. If JavaScript is disabled, artwork links still open the original files.

## Publish
If you use GitHub Pages, replace the contents of the existing publishing folder with the contents of this folder (`index.html` must be at the publishing root). Commit the files and let Pages redeploy. Do not remove any unrelated repository configuration files. If you use another static hosting service, upload the same contents.

## Add an artwork
1. Place the new image in `images/`.
2. Open `gallery.html` in a text editor and copy one entire `<article class="art-card"> ... </article>` section.
3. Give the copied article a unique ID such as `artwork-4`. Update both image paths, alt text, aria-label, title, short description and number. Update or remove the image width/height attributes if needed.
4. Save. The artwork counter and viewer automatically include the new card. Optionally update the homepage preview links in `index.html`.

Artwork labels are descriptive placeholders, not verified artist-supplied titles. Edit them freely. Artwork is not modified or cropped in the gallery; the decorative homepage feature uses a cropped preview. No upload or admin backend is included: changes are made to the source files.
