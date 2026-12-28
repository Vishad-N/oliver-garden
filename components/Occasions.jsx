import { art } from '../lib/art';

export default function Occasions() {
  return (
    <section className="sec" id="occasions">
      <div className="bg" data-art="pavers" dangerouslySetInnerHTML={{ __html: art.pavers() }} />
      <div className="wrap">
        <header className="head reveal">
          <p className="kicker">Events and stays</p>
          <h2>{"One venue, "}<em>many occasions.</em></h2>
          <p>Book the garden, villas and pool for a family function, a party or a quiet retreat near Indore.</p>
        </header>
        <ul className="cards">
          <li className="reveal">
            <svg className="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 20h32v20H8zM16 20v-6a8 8 0 0 1 16 0v6M8 28h32" /></svg>
            <h3>Weekend getaway</h3>
            <p>A short drive from Indore or Ujjain for a weekend of open sky and quiet.</p>
            <a className="link" href="#book" aria-label="Enquire about weekend getaway">Enquire<svg><use href="#i-arrow" /></svg></a>
          </li>
          <li className="reveal">
            <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M16 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM34 22a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM5 40c0-8 5-13 11-13s11 5 11 13M29 30c8-2 14 3 14 10" />
            </svg>
            <h3>Family get-together</h3>
            <p>Villas, lawns and a pool in one place, so every generation has room.</p>
            <a className="link" href="#book" aria-label="Enquire about family get-together">Enquire<svg><use href="#i-arrow" /></svg></a>
          </li>
          <li className="reveal">
            <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M10 42l10-28 14 14ZM28 14c2-4 6-5 9-3M32 22c4-2 8-1 10 2M24 8v-3M38 34l4 2" />
            </svg>
            <h3>Private party lawn</h3>
            <p>A private lawn with room for your whole crew, available for New Year parties too.</p>
            <a className="link" href="#book" aria-label="Enquire about private party lawn">Enquire<svg><use href="#i-arrow" /></svg></a>
          </li>
          <li className="reveal">
            <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M15 30V11a4 4 0 0 1 8 0M29 30V11a4 4 0 0 1 8 0M15 18h14M5 37c4 0 4 3 9.500 3s5-3 9.500-3 4 3 9.500 3 5.500-3 9.500-3" />
            </svg>
            <h3>Pool party</h3>
            <p>The swimming pool and hall together, for a day that moves in and out of the water.</p>
            <a className="link" href="#book" aria-label="Enquire about pool party">Enquire<svg><use href="#i-arrow" /></svg></a>
          </li>
          <li className="reveal">
            <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M24 41S7 31 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 13-17 23-17 23Z" />
            </svg>
            <h3>Intimate celebrations</h3>
            <p>Special occasions with your closest people, away from crowded banquet halls.</p>
            <a className="link" href="#book" aria-label="Enquire about intimate celebrations">Enquire<svg><use href="#i-arrow" /></svg></a>
          </li>
          <li className="reveal">
            <svg className="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 16h36v24H6zM18 16v-6h12v6M6 27h36M21 27v4h6v-4" /></svg>
            <h3>Corporate off-site</h3>
            <p>Group retreats and year-end mixers, a short drive from the desk.</p>
            <a className="link" href="#book" aria-label="Enquire about corporate off-site">Enquire<svg><use href="#i-arrow" /></svg></a>
          </li>
        </ul>
      </div>
    </section>
  );
}
