const files = import.meta.glob<string>('../assets/hideout/hideout-*.jpg', { eager: true, import: 'default' });
const urls = Object.keys(files)
  .sort()
  .map((key) => files[key]);

export interface BookPage {
  src: string;
  part: 'left' | 'right' | 'full';
}

export interface Spread {
  left: BookPage | null;
  right: BookPage | null;
  label: string;
}

const [cover, ...spreadImages] = urls;

export const HIDEOUT = {
  title: 'HIDEOUT',
  description: 'A photo book of quiet interiors — chairs, tables and the light that settles on them.',
  spreads: [
    { left: null, right: { src: cover, part: 'full' }, label: 'Cover' },
    ...spreadImages.map(
      (src, i): Spread => ({
        left: { src, part: 'left' },
        right: { src, part: 'right' },
        label: `Spread ${String(i + 1).padStart(2, '0')} / ${String(spreadImages.length).padStart(2, '0')}`,
      }),
    ),
  ] as Spread[],
};
