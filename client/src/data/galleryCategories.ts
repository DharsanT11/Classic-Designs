export interface GalleryCategory {
  id: string;
  slug: string;
  title: string;
  image: string;
  aspectRatio: string; // Tailoring the masonry feel
}

/** Slugify a category title into a stable DOM-id-safe key, e.g. "Pot Holder" -> "pot-holder". */
export const slugify = (title: string): string =>
  title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** DOM id for a gallery card, used for scroll-to-category navigation from other sections. */
export const galleryItemId = (slug: string): string => `gallery-item-${slug}`;

/** Custom window event other sections dispatch to ask the Gallery to expand,
 * scroll to, and highlight a specific category. detail: { slug: string | null } */
export const GALLERY_FOCUS_EVENT = 'gallery:focus-category';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  { id: '01', slug: 'all-types-apron', title: 'All Types Apron', image: '/images/gallery/apron.jpg', aspectRatio: 'aspect-[3/4]' },
  { id: '02', slug: 'napkin', title: 'Napkin', image: '/images/gallery/napkin.jpg', aspectRatio: 'aspect-square' },
  { id: '03', slug: 'runner', title: 'Runner', image: '/images/gallery/runner.jpg', aspectRatio: 'aspect-[4/5]' },
  { id: '04', slug: 'table-cloth', title: 'Table Cloth', image: '/images/gallery/table-cloth.jpg', aspectRatio: 'aspect-[3/4]' },
  { id: '05', slug: 'kitchen-towel', title: 'Kitchen Towel', image: '/images/gallery/kitchen-towel.webp', aspectRatio: 'aspect-square' },
  { id: '06', slug: 'pot-holder', title: 'Pot Holder', image: '/images/gallery/pot-holder.jpg', aspectRatio: 'aspect-[4/5]' },
  { id: '07', slug: 'glove', title: 'Glove', image: '/images/gallery/glove.jpg', aspectRatio: 'aspect-[3/4]' },
  { id: '08', slug: 'kits-items', title: 'Kits Items', image: '/images/gallery/kits-items.jpg', aspectRatio: 'aspect-square' },
  { id: '09', slug: 'towel', title: 'Towel', image: '/images/gallery/towel.jpg', aspectRatio: 'aspect-[4/5]' },
  { id: '10', slug: 'hood', title: 'Hood', image: '/images/gallery/hood.jpg', aspectRatio: 'aspect-[3/4]' },
  { id: '11', slug: 'bib', title: 'Bib', image: '/images/gallery/bib.jpg', aspectRatio: 'aspect-square' },
  { id: '12', slug: 'baby-glove', title: 'Baby Glove', image: '/images/gallery/baby-glove.jpg', aspectRatio: 'aspect-[4/5]' },
  { id: '13', slug: 'all-types-scallop', title: 'All Types Scallop', image: '/images/gallery/scallop.webp', aspectRatio: 'aspect-[3/4]' },
  { id: '14', slug: 'mat', title: 'Mat', image: '/images/gallery/mat.jpg', aspectRatio: 'aspect-square' },
  { id: '15', slug: 'quilt', title: 'Quilt', image: '/images/gallery/quilt.jpg', aspectRatio: 'aspect-[4/5]' },
];
