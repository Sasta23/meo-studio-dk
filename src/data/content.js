// ============================================================
// MEO STUDIO — Site Content & Data
// ============================================================
// Edit this file to update all site content.
// ============================================================

// --- Brand / Meta -------------------------------------------
export const brand = {
  name: 'Meo Studio',
  tagline: 'Premium videoproduktion for brands, virksomheder og sociale medier',
  location: 'Odense, Danmark',
};

// --- Contact ------------------------------------------------
export const contact = {
  name: 'Sander Stage-Steffensen',
  company: 'Meo Studio',
  phone: '+45 20 93 60 09',
  email: 'meostudiodk@gmail.com',
  location: 'Odense, Danmark',

  social: [
    {
      label: 'Instagram',
      icon: 'instagram',
      url: 'https://www.instagram.com/meostudiodk/',
    },
    {
      label: 'TikTok',
      icon: 'tiktok',
      url: 'https://www.tiktok.com/@mheo722',
    },
  ],
};

// --- Navigation links ----------------------------------------
export const navLinks = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Kontakt', href: '#contact' },
];

// --- Portfolio categories -----------------------------------
export const categories = [
  { id: 'all', label: 'Alle' },
  { id: 'social', label: 'Sociale Medier' },
  { id: 'cinematic', label: 'Cinematic' },
  { id: 'realestate', label: 'Fast Ejendom' },
  { id: 'product', label: 'Produkt' },
];

// --- Category accent colours --------------------------------
export const categoryColors = {
  social: '#7eb8f7',
  cinematic: '#c9a96e',
  realestate: '#8fc98f',
  product: '#c78fc7',
};

// --- Videos -------------------------------------------------
export const videos = [
  {
    id: 'video-001',
    title: '20.000 visninger på TikTok',
    category: 'social',
    thumbnail: 'https://img.youtube.com/vi/YW4rChWoXsM/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/YW4rChWoXsM',
    duration: '0:45',
    description: 'SoMe video med dokumenteret resultat på TikTok',
    aspect: 'wide',
  },
  
  {
  id: 'video-009',
  title: 'Marathon event promo',
  category: 'social',
  thumbnail: 'https://img.youtube.com/vi/UIEc_BWL9VI/hqdefault.jpg',
  videoUrl: 'https://www.youtube.com/embed/UIEc_BWL9VI',
  duration: '0:27',
  description: 'Event promo Short-form content produceret til sociale medier',
  aspect: 'tall',
},
{
  id: 'video-010',
  title: 'Restaurant promo video',
  category: 'cinematic',
  thumbnail: 'https://img.youtube.com/vi/C2NVaI54aeY/maxresdefault.jpg',
  videoUrl: 'https://www.youtube.com/embed/C2NVaI54aeY',
  duration: '0:22',
  description: 'Restaurant formidlet igennem storytelling og engagement',
  aspect: 'tall',
},
  {
  id: 'video-004',
  title: 'Tilbuds Video til Hafla Burger',
  category: 'social',

  thumbnail:
    'https://img.youtube.com/vi/-SAf_R-18T8/maxresdefault.jpg',

  videoUrl:
    'https://www.youtube.com/embed/-SAf_R-18T8',

  duration: '0:22',

  description:
    'Short-form tilbuds video til sociale medier',

  aspect: 'tall',
},
{
  id: 'video-008',
  title: 'Gourmet Værkstedet Leveringsvideo',
  category: 'cinematic',
  thumbnail: 'https://img.youtube.com/vi/CZEsZGQYir8/hqdefault.jpg',
  videoUrl: 'https://www.youtube.com/embed/CZEsZGQYir8',
  duration: '0:48',
  description: 'Cinematic produktvideo med fokus på storytelling og engagement',
  aspect: 'tall',
},
{
  id: 'video-005',
  title: 'Tilbuds Video til Hafla Burger #2',
  category: 'social',

  thumbnail:
    'https://img.youtube.com/vi/JwWqsACoR3Y/maxresdefault.jpg',

  videoUrl:
    'https://www.youtube.com/embed/JwWqsACoR3Y',

  duration: '0:18',

  description:
    'Hafla 50 kroners tilbud med B-Roll',

  aspect: 'tall',
},

  {
    id: 'video-002',
    title: 'Salg af sodavand',
    category: 'social',
    thumbnail: 'https://img.youtube.com/vi/T0FWJCoR-I8/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/T0FWJCoR-I8',
    duration: '0:30',
    description: 'Produkt og branding video til sociale medier',
    aspect: 'square',
  },

  {
    id: 'video-006',
    title: 'Åbningsvideo til Hafla Burger',
    category: 'cinematic',

    thumbnail:
      'https://img.youtube.com/vi/AZa2D7WKPwE/maxresdefault.jpg',

    videoUrl:
      'https://www.youtube.com/embed/AZa2D7WKPwE',

    duration: '0:55',

    description:
      'Short-form content produceret til Hafla Burger og sociale medier',

    aspect: 'tall',
  },

  {
    id: 'video-007',
    title: 'Cinematic Promotional Video',
    category: 'realestate',

    thumbnail:
      'https://img.youtube.com/vi/LNKg_bSh8cg/maxresdefault.jpg',

    videoUrl:
      'https://www.youtube.com/embed/LNKg_bSh8cg',

    duration: '1:11',

    description:
      'Cinematic promotional video med fokus på engagement og køreskolen',

    aspect: 'tall',
  },

  {
    id: 'video-003',
    title: 'Fanta Exotic',
    category: 'product',
    thumbnail: 'https://img.youtube.com/vi/OmaRWpwGUuk/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/OmaRWpwGUuk',
    duration: '0:17',
    description: 'Cinematic produktvideo til Fanta Exotic',
    aspect: 'square',
  },
];