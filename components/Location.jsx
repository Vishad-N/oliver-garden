import { art } from '../lib/art';

export default function Location() {
  return (
    <section className="sec dark" id="location">
      <div className="ridge" data-art="ridge" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art.ridge() }} />
      <div className="bg fields" data-art="fields" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art.fields() }} />
      <div className="wrap split">
        <div className="copy reveal">
          <p className="kicker">Location</p>
          <h2>{"Near Indore, "}<em>far from the noise.</em></h2>
          <p>
            Find us on the Indore–Ujjain Road near Gram Panod, Madhya Pradesh, close to Nayata Biloda Road. A hedge-lined pathway leads from the gates to the villas.
          </p>
          <p>Call before you set out to confirm your dates and directions.</p>
          <a className="link" href="https://www.google.com/maps/search/?api=1&query=Olive+Garden+and+Resort+Gram+Panod+Indore+Ujjain+Road" target="_blank" rel="noopener">
            Search on Google Maps
            <svg><use href="#i-arrow" /></svg>
          </a>
        </div>
        <figure className="route reveal">
          <svg viewBox="0 0 480 420" role="img" aria-label="Schematic: Olive Garden and Resort near Gram Panod, on the road between Indore and Ujjain">
            <path className="road" d="M80 360C110 270 230 280 240 205S330 110 400 60" />
            <path className="lane" d="M80 360C110 270 230 280 240 205S330 110 400 60" />
            <circle cx="80" cy="360" r="9" />
            <circle cx="400" cy="60" r="9" />
            <circle className="halo" cx="240" cy="205" r="30" />
            <circle className="here" cx="240" cy="205" r="11" />
            <text x="80" y="398" textAnchor="middle">Indore</text>
            <text x="400" y="36" textAnchor="middle">Ujjain</text>
            <text className="name" x="286" y="212">Olive Garden</text>
            <text className="small" x="286" y="236">near Gram Panod</text>
          </svg>
          <figcaption>Schematic, not to scale</figcaption>
        </figure>
      </div>
    </section>
  );
}
