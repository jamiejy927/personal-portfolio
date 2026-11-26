import DotLens from './DotLens';
import type { Photo } from '../content/photos';

export default function PhotoStage({ photo }: { photo: Photo }) {
  return (
    <div className="stage" role="img" aria-label={photo.alt}>
      <img src={photo.src} alt="" className="stage__img" decoding="async" />
      <DotLens src={photo.src} />
    </div>
  );
}
