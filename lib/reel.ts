// Life at Hexa reel on /careers: slide order, media and captions. The ids are also
// the keys for live like counts (app/api/reel-likes).
export const REEL_SLIDE_IDS = ['walk-in', 'office', 'team-outside', 'celebrate', 'team-photo', 'cake'] as const;

export type ReelSlide = {
  id: (typeof REEL_SLIDE_IDS)[number];
  kind: 'video' | 'photo';
  src: string;
  poster?: string;
  label: string;
  caption: string;
  tag: string;
};

// Clips and photos from the Kathmandu delivery centre (public/careers/reel-*).
// Videos are muted, 540x960, converted from iPhone HDR.
export const reelSlides: ReelSlide[] = [
  {
    id: 'walk-in',
    kind: 'video',
    src: '/careers/reel-walk-in.mp4',
    poster: '/careers/reel-walk-in-poster.jpg',
    label: 'Walking into the Hexa delivery centre in Kathmandu',
    caption: 'Doors open. Step inside our Kathmandu delivery centre.',
    tag: '#LifeAtHexa #Kathmandu',
  },
  {
    id: 'office',
    kind: 'photo',
    src: '/careers/reel-office.jpg',
    label: 'Team members at work in the Hexa delivery centre',
    caption: 'A working day: laptops open, client work in progress.',
    tag: '#DayInTheLife',
  },
  {
    id: 'team-outside',
    kind: 'video',
    src: '/careers/team-reel.mp4',
    poster: '/careers/team-reel-poster.jpg',
    label: 'The Hexa team gathered outside the delivery centre',
    caption: 'The people you would work with.',
    tag: '#TeamHexa',
  },
  {
    id: 'celebrate',
    kind: 'video',
    src: '/careers/reel-celebrate.mp4',
    poster: '/careers/reel-celebrate-poster.jpg',
    label: 'A team celebration with a sparkler candle',
    caption: 'Small wins get a sparkler and a round of applause.',
    tag: '#Celebrate',
  },
  {
    id: 'team-photo',
    kind: 'photo',
    src: '/careers/reel-team.jpg',
    label: 'Team Hexa together under the Hexa logo',
    caption: 'Team Hexa, together at the delivery centre.',
    tag: '#TeamHexa',
  },
  {
    id: 'cake',
    kind: 'video',
    src: '/careers/reel-cake.mp4',
    poster: '/careers/reel-cake-poster.jpg',
    label: 'Cake and a sparkler for a colleague',
    caption: 'Cake, sparklers and the whole team watching.',
    tag: '#LifeAtHexa',
  },
];
