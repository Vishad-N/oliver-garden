import { art } from '../lib/art';

export default function Grounds() {
  return (
    <section className="sec" id="grounds">
      <div className="bg" data-art="plot" dangerouslySetInnerHTML={{ __html: art.plot() }} />
      <div className="wrap show">
        <div className="show-copy reveal">
          <p className="kicker">The grounds</p>
          <h2>{"A stay beyond "}<em>the ordinary.</em></h2>
          <p className="lead2">Surrounded by green fields on every side, with a 16,000 sq. ft. garden and lush outdoor zones to spread out in.</p>
          <ol className="picks">
            <li>
              <button className="pick" type="button" aria-pressed="true">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 8h36v32H6zM6 24h36M18 8v32M30 24v16" /></svg>
                <span><strong>From above</strong><small>Villas and lawns among farm fields</small></span>
              </button>
            </li>
            <li>
              <button className="pick" type="button" aria-pressed="false">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M5 37V14M5 30h38v7M43 30v-6a5 5 0 0 0-5-5H22v11M13.5 27a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                </svg>
                <span><strong>Luxury stays</strong><small>Private villas with warm interiors</small></span>
              </button>
            </li>
            <li>
              <button className="pick" type="button" aria-pressed="false">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M24 43V19M24 29c-8 0-13-4-14-12 8 0 13 4 14 12Zm0-6c8 0 13-4 14-12-8 0-13 4-14 12Zm0-6c-4-3-5-8 0-13 5 5 4 10 0 13Z" />
                </svg>
                <span><strong>Lush surroundings</strong><small>Lawns, hedges, palms and open sky</small></span>
              </button>
            </li>
            <li>
              <button className="pick" type="button" aria-pressed="false">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M17 31V10a4.5 4.5 0 0 1 9 0M31 31V10a4.5 4.5 0 0 1 9 0M17 17h14M17 24h14M5 36c3 0 3 3 6.5 3s3-3 6-3 3 3 6.500 3 3-3 6-3 3 3 6.500 3 3-3 6.500-3" />
                </svg>
                <span><strong>Swimming pool</strong><small>A pool with a hall alongside</small></span>
              </button>
            </li>
          </ol>
        </div>
        <div className="deck reveal" data-deck>
          <div className="pile" role="group" aria-label="Card deck. Drag a card away or use the arrow keys.">
            <button className="card" type="button" aria-label="From above. Open details" data-more="The resort sits among farm fields near Gram Panod, with villas and lawns laid out along a tree-lined drive." data-facts="Garden:16,000 sq. ft.|Villas:Three|Road:Indore–Ujjain">
              {' '}
              <span className="art">
                <img src="/assets/aerial.jpg" width="1122" height="460" loading="lazy" draggable={false} alt="Aerial view of the resort: villas and lawns surrounded by farm fields" />
              </span>
              {' '}
              <span className="cap"><b>From above</b><i>Green fields on every side</i></span>
              {' '}
            </button>
            {' '}
            <button className="card" type="button" aria-label="Luxury stays. Open details" data-more="Warm, stylish interiors and large windows that keep the garden in view." data-facts="Villas:Three|Stay:Overnight|Booking:By phone">
              {' '}
              <span className="art">
                <img src="/assets/room-lounge.jpg" width="720" height="936" loading="lazy" draggable={false} alt="Villa living room with sofas and tall curtained windows" />
              </span>
              {' '}
              <span className="cap"><b>Luxury stays</b><i>Private villas with warm interiors</i></span>
              {' '}
            </button>
            {' '}
            <button className="card" type="button" aria-label="Lush surroundings. Open details" data-more="A 16,000 sq. ft. garden and lush outdoor zones to spread out in." data-facts="Garden:16,000 sq. ft.|Lawns:Open|Good for:Celebrations">
              {' '}
              <span className="art">
                <img src="/assets/villa-lawn.jpg" width="1080" height="475" loading="lazy" draggable={false} alt="Stepping stones across the lawn beside a villa" />
              </span>
              {' '}
              <span className="cap"><b>Lush surroundings</b><i>Lawns, hedges, palms and open sky</i></span>
              {' '}
            </button>
            {' '}
            <button className="card" type="button" aria-label="Swimming pool. Open details" data-more="Cool off in the swimming pool, with the hall alongside for gatherings." data-facts="Pool:One|Hall:Alongside|Good for:Pool parties">
              {' '}
              <span className="art">
                <img src="/assets/villa-pool.jpg" width="1080" height="437" loading="lazy" draggable={false} alt="Flat-roofed villa with stone steps and a swimming pool" />
              </span>
              {' '}
              <span className="cap"><b>Swimming pool</b><i>With a hall alongside</i></span>
              {' '}
            </button>
          </div>
          <div className="deck-nav">
            <button className="deck-prev" type="button" aria-label="Previous card"><svg aria-hidden="true"><use href="#i-arrow" /></svg></button>
            <p className="deck-count" aria-live="polite" />
            <button className="deck-next" type="button" aria-label="Next card"><svg aria-hidden="true"><use href="#i-arrow" /></svg></button>
          </div>
        </div>
      </div>
    </section>
  );
}
