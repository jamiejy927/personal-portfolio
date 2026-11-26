import window from '../assets/photos/window.jpg';
import orangeChairs from '../assets/photos/orange-chairs.jpg';
import stairs from '../assets/photos/stairs.jpg';
import yellowWindow from '../assets/photos/yellow-window.jpg';
import whiteBuilding from '../assets/photos/white-building.jpg';
import valleyWindow from '../assets/photos/valley-window.jpg';
import loneChair from '../assets/photos/lone-chair.jpg';
import cafeTerrace from '../assets/photos/cafe-terrace.jpg';
import catMeadow from '../assets/photos/cat-meadow.jpg';
import garden from '../assets/photos/garden.jpg';

export interface Photo {
  src: string;
  title: string;
  meta: string;
  alt: string;
}

export const HERO_PHOTO: Photo = {
  src: window,
  title: 'Window seat',
  meta: '35mm film',
  alt: 'A dark room with a bright window looking onto spring trees, papers and cups on the sill',
};

export const PRINTS: Photo[] = [
  {
    src: orangeChairs,
    title: 'Four chairs',
    meta: 'Digital',
    alt: 'Four orange shell chairs around a small table on a brick patio in dappled shade',
  },
  {
    src: yellowWindow,
    title: 'Patio, morning',
    meta: '35mm film',
    alt: 'Looking out a yellow-framed window at an empty restaurant patio with mint-green tables',
  },
  {
    src: stairs,
    title: 'Afternoon stairs',
    meta: 'Digital',
    alt: 'Concrete stairs and an open door in an old residential alley, lit by late sun',
  },
  {
    src: cafeTerrace,
    title: 'Terrace',
    meta: '35mm film',
    alt: 'Wicker cafe chairs and small round tables on a sunlit terrace against a pale wall',
  },
  {
    src: whiteBuilding,
    title: 'White building',
    meta: 'Digital',
    alt: 'A white apartment block with open stairwells behind a field of tall grass',
  },
  {
    src: loneChair,
    title: 'A chair in the park',
    meta: '35mm film',
    alt: 'A single chair left in the grass under the trees of a shaded park',
  },
  {
    src: valleyWindow,
    title: 'Valley view',
    meta: '35mm film',
    alt: 'An empty table facing large windows over a snowy rock valley',
  },
  {
    src: catMeadow,
    title: 'Meadow',
    meta: '35mm film',
    alt: 'A small cat sitting far away in a wide green meadow by a line of trees',
  },
  {
    src: garden,
    title: 'Garden',
    meta: '35mm film',
    alt: 'A sunlit garden with flowering shrubs under a large tree',
  },
];
