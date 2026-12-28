import { art } from '../lib/art';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="ridge" data-art="ridge" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art.ridge() }} />
      <div className="bg compass" data-art="compass" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art.compass() }} />
      <div className="wrap">
        <img className="foot-logo" src="/assets/logo.png" alt="Olive Garden & Resort" width="900" height="516" loading="lazy" />
        <p className="tag">{"Unwind. Relax. "}<em>Reconnect.</em></p>
        <nav aria-label="Footer">
          <a href="#arrival">Arrival</a>
          <a href="#villas">Villas</a>
          <a href="#celebrate">Celebrations</a>
          <a href="#location">Location</a>
          <a href="#moments">Moments</a>
          <a href="#faq">FAQ</a>
          <a href="#book">Contact</a>
          {' '}
          <a href="https://www.instagram.com/olivegardenandresort/" target="_blank" rel="noopener">Instagram</a>
        </nav>
        <p className="about-foot">
          Private villa resort with a swimming pool and 16,000 sq. ft. garden on the Indore–Ujjain Road, near Gram Panod. Weekend getaways, family staycations, parties and celebrations near Indore and Ujjain.
        </p>
        <p className="legal">{"© "}<span id="yr">2026</span>{" Olive Garden & Resort · Photography and words from @olivegardenandresort"}</p>
      </div>
    </footer>
  );
}
