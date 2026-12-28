import { art } from '../lib/art';

export default function Arrival() {
  return (
    <section className="sec arrival" id="arrival">
      <div className="bg" data-art="plot" dangerouslySetInnerHTML={{ __html: art.plot() }} />
      <div className="wrap arrive">
        <figure className="reel reveal">
          <iframe src="https://www.instagram.com/reel/DhNN1yytDmR/embed/" title="Instagram reel: arriving at Olive Garden & Resort" loading="lazy" scrolling="no" allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
        </figure>
        <div className="copy reveal">
          <p className="kicker">Arrival</p>
          <h2>{"Through the gates, "}<em>the noise stays behind.</em></h2>
          <p>Drive down the hedge-lined pathway into sprawling green lawns, palm-lined views and private modern villas.</p>
          <ol className="stops">
            <li>
              <div className="stop">
                <img src="/assets/stop-1.jpg" width="360" height="270" loading="lazy" alt="" />
                <span><strong>From above</strong><small>Green fields on every side</small></span>
              </div>
            </li>
            <li>
              <div className="stop">
                <img src="/assets/stop-2.jpg" width="360" height="270" loading="lazy" alt="" />
                <span><strong>The gates</strong><small>Wrought iron, then a hedge-lined drive</small></span>
              </div>
            </li>
            <li>
              <div className="stop">
                <img src="/assets/stop-3.jpg" width="360" height="270" loading="lazy" alt="" />
                <span><strong>The lawns</strong><small>Stone path between young palms</small></span>
              </div>
            </li>
            <li>
              <div className="stop">
                <img src="/assets/stop-4.jpg" width="360" height="270" loading="lazy" alt="" />
                <span><strong>The villas</strong><small>Gabled roofs beside the garden</small></span>
              </div>
            </li>
            <li>
              <div className="stop">
                <img src="/assets/stop-5.jpg" width="360" height="270" loading="lazy" alt="" />
                <span><strong>Inside</strong><small>Lounge, kitchen and bedrooms</small></span>
              </div>
            </li>
            <li>
              <div className="stop">
                <img src="/assets/stop-6.jpg" width="360" height="270" loading="lazy" alt="" />
                <span><strong>After dark</strong><small>Villas lit across the lawn</small></span>
              </div>
            </li>
          </ol>
          <a className="link" href="https://www.instagram.com/olivegardenandresort/reel/DhNN1yytDmR/" target="_blank" rel="noopener">
            Watch the arrival reel
            <svg><use href="#i-arrow" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
