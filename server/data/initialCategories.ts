export interface CategorySeed {
  key:
    | 'wide-leg-jeans'
    | 'bootcut-jeans'
    | 'straight-fit-jeans'
    | 'slim-fit-jeans'
    | 'baggy-jeans';
  label: string;
  description: string;
  bannerImage: string;
  cardImage: string;
  displayOrder: number;
}

export const INITIAL_CATEGORIES: CategorySeed[] = [
  {
    key: 'wide-leg-jeans',
    label: 'Wide Leg Jeans',
    description:
      "Full-length men's wide-leg denim tailored with clean room from hip to hem for modern streetwear drape and comfort.",
    bannerImage: '/images/jeans/wide-leg.jpg',
    cardImage: '/images/jeans/wide-leg.jpg',
    displayOrder: 1,
  },
  {
    key: 'bootcut-jeans',
    label: 'Bootcut Jeans',
    description:
      "Men's bootcut jeans balanced through the thigh with a clean lower-leg flare designed to sit effortlessly over boots and sneakers.",
    bannerImage: '/images/jeans/bootcut.jpg',
    cardImage: '/images/jeans/bootcut.jpg',
    displayOrder: 2,
  },
  {
    key: 'straight-fit-jeans',
    label: 'Straight Fit Jeans',
    description:
      "Classic men's straight-cut cotton denim with consistent waist-to-ankle leg width and durable everyday construction.",
    bannerImage: '/images/jeans/straight-fit.jpg',
    cardImage: '/images/jeans/straight-fit.jpg',
    displayOrder: 3,
  },
  {
    key: 'slim-fit-jeans',
    label: 'Slim Fit Jeans',
    description:
      "Tailored men's slim fit jeans with smart contoured leg shaping and stretch recovery from waist to footwear.",
    bannerImage: '/images/jeans/slim-fit.jpg',
    cardImage: '/images/jeans/slim-fit.jpg',
    displayOrder: 4,
  },
  {
    key: 'baggy-jeans',
    label: 'Baggy Jeans',
    description:
      "Men's baggy denim built with generous leg volume, enzyme washes, and crisp street proportions from belt loop to cuff.",
    bannerImage: '/images/jeans/baggy.jpg',
    cardImage: '/images/jeans/baggy.jpg',
    displayOrder: 5,
  },
];
