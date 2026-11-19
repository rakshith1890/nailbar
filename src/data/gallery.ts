export interface GalleryItem {
  id: string
  src: string
  alt: string
  category: string
}

// Placeholder editorial-style images (swap for real salon/work photography later).
export const galleryItems: GalleryItem[] = [
  { id: 'g1', src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80', alt: 'Soft pink manicure close-up', category: 'Manicure' },
  { id: 'g2', src: 'https://images.unsplash.com/photo-1600721391776-b5cd0e0048f9?w=800&q=80&sat=-10', alt: 'Nail art hand-painted design', category: 'Nail Art' },
  { id: 'g3', src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&q=80', alt: 'Hands resting during manicure', category: 'Manicure' },
  { id: 'g4', src: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=800&q=80', alt: 'Pedicure soak station', category: 'Pedicure' },
  { id: 'g5', src: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=800&q=80', alt: 'Nail bar interior seating', category: 'Studio' },
  { id: 'g6', src: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800&q=80', alt: 'Glossy red gel manicure', category: 'Manicure' },
  { id: 'g7', src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80&crop=right', alt: 'French tip manicure detail', category: 'Add-ons' },
  { id: 'g8', src: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=800&q=80', alt: 'Nail polish color wall', category: 'Studio' },
]
