import { art } from '../lib/art';

export default function About() {
  return (
    <section className="sec about" id="about">
      <div className="bg" data-art="pavers" dangerouslySetInnerHTML={{ __html: art.pavers() }} />
      <div className="wrap about-grid">
        <div className="about-copy reveal">
          <p className="kicker">The resort</p>
          <h2>{"A villa resort on the "}<em>Indore–Ujjain Road.</em></h2>
          <p className="big">
            A private getaway near Gram Panod, Madhya Pradesh, where green fields surround the villas and the city feels a long way off.
          </p>
          <p className="more">
            Come for a weekend getaway near Indore or Ujjain, a family staycation or an overnight stay with friends. It is a short drive, with a farmstay feel once you arrive.
          </p>
          <ul className="feats">
            <li>
              <svg className="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 24 24 9l18 15M11 21v19h26V21M20 40V29h8v11" /></svg>
              <div><h3>Three villas</h3><p>Private stays with warm interiors</p></div>
            </li>
            <li>
              <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M15 30V11a4 4 0 0 1 8 0M29 30V11a4 4 0 0 1 8 0M15 18h14M5 37c4 0 4 3 9.5 3s5-3 9.5-3 4 3 9.5 3 5.500-3 9.500-3" />
              </svg>
              <div><h3>Swimming pool</h3><p>With a hall alongside</p></div>
            </li>
            <li>
              <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M24 42V22M24 30C14 30 8 23 8 14c10 0 16 6 16 16ZM24 24c0-9 6-16 16-16 0 10-6 16-16 16Z" />
              </svg>
              <div><h3>16,000 sq. ft.</h3><p>Garden and lush outdoor zones</p></div>
            </li>
            <li>
              <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M10 42l10-28 14 14ZM28 14c2-4 6-5 9-3M32 22c4-2 8-1 10 2M24 8V5M38 34l4 2" />
              </svg>
              <div><h3>Celebrations</h3><p>Parties and family get-togethers</p></div>
            </li>
          </ul>
          <div className="about-cta">
            <a className="xbtn xbtn-forest" href="#villas">
              <svg className="arr-2" aria-hidden="true"><use href="#i-go" /></svg>
              <span className="text">Explore the villas</span>
              <span className="circle" aria-hidden="true" />
              <svg className="arr-1" aria-hidden="true"><use href="#i-go" /></svg>
            </a>
            {' '}
            <a className="link" href="#location">How to get here<svg><use href="#i-arrow" /></svg></a>
          </div>
        </div>
        <div className="about-media reveal">
          <figure>
            <img src="/assets/villa-sunset.jpg" width="1080" height="390" loading="lazy" alt="A villa and its lawn at sunset, Olive Garden and Resort" />
            <figcaption>Evening light on the lawn</figcaption>
          </figure>
          <figure>
            <img src="/assets/villa-lawn.jpg" width="1080" height="475" loading="lazy" alt="Stepping stones across the garden beside a villa" />
            <figcaption>The garden path</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
