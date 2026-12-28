import { art } from '../lib/art';
import Posts from './Posts';

export default function Moments() {
  return (
    <section className="sec" id="moments">
      <div className="bg" data-art="pavers" dangerouslySetInnerHTML={{ __html: art.pavers() }} />
      <div className="wrap">
        <header className="head row reveal">
          <div><p className="kicker">From Instagram</p><h2>{"Moments from "}<em>the garden.</em></h2></div>
          <a className="xbtn xbtn-forest" href="https://www.instagram.com/olivegardenandresort/" target="_blank" rel="noopener">
            <svg className="arr-2" aria-hidden="true"><use href="#i-go" /></svg>
            <span className="text">Follow @olivegardenandresort</span>
            <span className="circle" aria-hidden="true" />
            <svg className="arr-1" aria-hidden="true"><use href="#i-go" /></svg>
          </a>
        </header>
      </div>
      <div className="rail reveal">
        <div className="rail-scroll" tabIndex={0} role="region" aria-label="Instagram posts. Drag, swipe or use the arrow keys."><Posts /></div>
        <div className="deck-nav">
          <button className="rail-prev" type="button" aria-label="Previous post"><svg aria-hidden="true"><use href="#i-arrow" /></svg></button>
          <p className="deck-count" aria-live="polite" />
          <button className="rail-next" type="button" aria-label="Next post"><svg aria-hidden="true"><use href="#i-arrow" /></svg></button>
        </div>
      </div>
    </section>
  );
}
