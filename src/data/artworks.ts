export type Artwork = {
  slug: string;
  title: string;
  year: string;
  medium?: string;
  dimensions?: string;
  description?: string;
  imageSrc: string;
};

// Placeholder data. Replace with real artworks and WebP paths in public/artworks.
export const artworks: Artwork[] = [
  {
    slug: 'untitled-dawn',
    title: 'Untitled Dawn',
    year: '2024',
    medium: 'Digital',
    dimensions: '2000 × 2500 px',
    description: 'Soft gradients and layered shapes inspired by early morning light.',
    imageSrc: '/artworks/placeholder-1.webp',
  },
  {
    slug: 'silent-harbor',
    title: 'Silent Harbor',
    year: '2023',
    medium: 'Oil on canvas',
    dimensions: '80 × 60 cm',
    description: 'A quiet shoreline scene with muted reflections and distant lights.',
    imageSrc: '/artworks/placeholder-2.webp',
  },
  {
    slug: 'fractured-city',
    title: 'Fractured City',
    year: '2022',
    medium: 'Mixed media',
    dimensions: '100 × 80 cm',
    description: 'Abstract cityscape composed of fragmented planes and sharp contrasts.',
    imageSrc: '/artworks/placeholder-3.webp',
  },
];

