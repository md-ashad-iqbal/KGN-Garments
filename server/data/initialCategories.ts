export interface CategorySeed {
  key:
    | 'wide-leg-jeans'
    | 'bootcut-jeans'
    | 'straight-fit-jeans'
    | 'slim-fit-jeans'
    | 'baggy-jeans'
    | 'skinny-fit-jeans';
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
    bannerImage: '/images/jeans/pexels-11095445.jpg',
    cardImage: '/images/jeans/pexels-29191559.jpg',
    displayOrder: 1,
  },
  {
    key: 'bootcut-jeans',
    label: 'Bootcut Jeans',
    description:
      "Men's bootcut jeans balanced through the thigh with a clean lower-leg flare designed to sit effortlessly over boots and sneakers.",
    bannerImage: '/images/jeans/pexels-8991023.jpg',
    cardImage: '/images/jeans/pexels-8991023.jpg',
    displayOrder: 2,
  },
  {
    key: 'straight-fit-jeans',
    label: 'Straight Fit Jeans',
    description:
      "Classic men's straight-cut cotton denim with consistent waist-to-ankle leg width and durable everyday construction.",
    bannerImage: '/images/jeans/pexels-16069736.jpg',
    cardImage: '/images/jeans/pexels-5163797.jpg',
    displayOrder: 3,
  },
  {
    key: 'slim-fit-jeans',
    label: 'Slim Fit Jeans',
    description:
      "Tailored men's slim fit jeans with smart contoured leg shaping and stretch recovery from waist to footwear.",
    bannerImage: '/images/jeans/pexels-33651016.jpg',
    cardImage: '/images/jeans/pexels-4749709.jpg',
    displayOrder: 4,
  },
  {
    key: 'baggy-jeans',
    label: 'Baggy Jeans',
    description:
      "Men's baggy denim built with generous leg volume, enzyme washes, and crisp street proportions from belt loop to cuff.",
    bannerImage: '/images/jeans/pexels-30510958.jpg',
    cardImage: '/images/jeans/pexels-12293398.jpg',
    displayOrder: 5,
  },
  {
    key: 'skinny-fit-jeans',
    label: 'Skinny Fit Jeans',
    description:
      "Close-tailored men's skinny fit jeans in stretch-weave cotton denim with a sharp ankle profile for daily street wear.",
    bannerImage: '/images/jeans/pexels-7755262.jpg',
    cardImage: '/images/jeans/pexels-3551487.jpg',
    displayOrder: 6,
  },
];
