import type { Template } from './catalog';

export function TemplateArt({ id }: { id: Template['id'] }) {
  return (
    <div className={`template-art art-${id}`} aria-hidden="true">
      <span className="art-star star-one">✦</span><span className="art-star star-two">✧</span><span className="art-star star-three">✦</span>
      {id === 'galaxy' && <div className="planet"><span className="planet-ring" /></div>}
      {id === 'birthday' && <div className="cake"><span className="candle" /><span className="cake-top" /><span className="cake-base" /></div>}
      {id === 'love' && <div className="envelope"><span className="letter">♥</span><span className="envelope-front" /></div>}
    </div>
  );
}
