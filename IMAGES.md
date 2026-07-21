# 📸 Image Replacement Guide

All photos live in `client/public/images/`. To swap one, **replace the file at the same path
with the same filename** (any web format works — `.jpg`, `.png`, `.webp`; keep the name/extension
or update the `src` in the component). Recommended: export at **~2× the display size**, compress
to keep each file under ~400 KB, and match the aspect ratio so nothing gets cropped awkwardly.

> Tip: `.webp` gives the best quality-to-size ratio. Photos of your **actual products and
> workshop** will look far more premium than any stock imagery.

## Hero & editorial

| Slot | File | Aspect / size | Subject | Notes |
|------|------|---------------|---------|-------|
| Hero background | `editorial/hero-macro.png` | Landscape, ≥1920×1280 | Macro shot of gold embroidery / needle & thread | Sits behind text; a darker image reads best |
| Services 01 — Custom Embroidery | `editorial/zari-detail.png` | Portrait **4:5**, ≥1000×1250 | Close-up of rich zari / thread work | — |
| Services 02 — Laser Cutting | `editorial/laser-geometric.png` | Landscape, ≥1400×1000 | Laser-cut geometric / appliqué fabric | Shown inside the dark panel |
| Services 03 — Bulk Orders | `editorial/linen-stack.png` | Landscape **16:10**, ≥1600×1000 | Stacked / folded linen ready for export | — |
| Atelier portrait | `editorial/atelier-artisan.png` | Portrait **3:4**, ≥900×1200 | Artisan at work | Auto-converted to elegant B&W via CSS |
| Machine — Tajima | `editorial/tajima-macro.png` | Landscape **4:3**, ≥1200×900 | Tajima embroidery machine / needles | — |
| Machine — Vizzac | `editorial/vizzac-macro.png` | Landscape **4:3**, ≥1200×900 | Vizzac laser cutter | — |

## Gallery (Archive section)

These display **grayscale by default and reveal colour on hover**, so choose images that read
well both ways.

| File | Aspect | Caption in site |
|------|--------|-----------------|
| `gallery/placemat.png` | 3:4 | Table Linen — Embroidered Placemat |
| `gallery/kurta.png` | 1:1 | Apparel — Kurta Chikankari |
| `gallery/saree-border.png` | 4:5 | Bridal — Saree Zari Border |
| `gallery/wedding-gift.png` | 16:9 | Gifting — Monogram Handkerchief |
| `gallery/quilt.png` | 3:4 | Export — Quilt Collection |
| `gallery/laser-applique.png` | 1:1 | Appliqué — Laser Geometric |

_(Unused spares also in the folder: `gallery/cushion-export.png`, `gallery/tablecloth.png` —
add them by editing `ARCHIVE_ITEMS` in `client/src/components/ArchiveSection.tsx`.)_

## Brand

| Slot | File | Notes |
|------|------|-------|
| Logo / favicon | `client/public/favicon.png` | Shown in the navbar and browser tab |

---

### To add/remove/reword gallery items or captions
Edit the `ARCHIVE_ITEMS` array in `client/src/components/ArchiveSection.tsx`.

### To change service copy or images
Edit `client/src/components/ServicesSection.tsx` (image `src`s and text are near the top / inline).
