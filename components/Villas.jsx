import { art } from '../lib/art';

export default function Villas() {
  return (
    <section className="sec dark" id="villas">
      <div className="ridge" data-art="ridge" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art.ridge() }} />
      <div className="bg" data-art="pavers" dangerouslySetInnerHTML={{ __html: art.pavers() }} />
      <div className="wrap">
        <div className="villas">
          <header className="vhead reveal">
            <p className="kicker">The villas</p>
            <h2>{"Three villas, "}<em>one quiet address.</em></h2>
            <p className="vlead">Warm, stylish interiors and large windows that keep the garden in view.</p>
            <a className="xbtn" href="tel:+919294833000">
              <svg className="arr-2" aria-hidden="true"><use href="#i-go" /></svg>
              <span className="text">Book a villa</span>
              <span className="circle" aria-hidden="true" />
              <svg className="arr-1" aria-hidden="true"><use href="#i-go" /></svg>
            </a>
          </header>
          <article className="villa reveal">
            <div className="ph">
              <img src="/assets/villa-night.jpg" alt="Gabled villa lit warmly at night, with lit steps up from the lawn" width="1122" height="440" loading="lazy" />
            </div>
            <div className="meta"><h3>Evenings on the lawn</h3><p>When the lights glow warm and the world goes quiet.</p></div>
          </article>
          <article className="villa reveal">
            <div className="ph">
              <img src="/assets/villa-pool.jpg" alt="Modern flat-roofed villa with stone steps and a private pool" width="1080" height="437" loading="lazy" />
            </div>
            <div className="meta"><h3>By the pool</h3><p>A private cottage, open skies and water at the doorstep.</p></div>
          </article>
          <article className="villa reveal">
            <div className="ph">
              <img src="/assets/villa-lawn.jpg" alt="Villa with tall windows beside a stepping-stone path across the lawn" width="1080" height="475" loading="lazy" />
            </div>
            <div className="meta"><h3>Garden at the window</h3><p>A cosy stay where nature is right outside your window.</p></div>
          </article>
        </div>
      </div>
    </section>
  );
}
