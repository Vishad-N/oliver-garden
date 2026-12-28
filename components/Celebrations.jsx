export default function Celebrations() {
  return (
    <section className="sec olive" id="celebrate">
      <div className="lights" aria-hidden="true" />
      <div className="wrap party">
        <div className="party-copy reveal">
          <p className="kicker">Celebrations</p>
          <h2>{"Room to "}<em>actually celebrate.</em></h2>
          <p className="party-lead">
            Skip cramped halls and crowded clubs. Whether it’s a family get-together or a squad countdown, everything stays under one roof.
          </p>
          <ul className="party-tiles">
            <li>
              <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M6 22L18 12l12 10M9 20v20h18V20M30 24l7-6 7 6M32 23v17h10V23M15 40V30h6v10" />
              </svg>
              <h3>Family get-togethers</h3>
              <p>Garden, villas and pool under one roof.</p>
            </li>
            <li>
              <svg className="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40l10-26 16 16ZM28 8v6M36 12l-5 5M40 22h-6M13 30l9 9" /></svg>
              <h3>Parties and countdowns</h3>
              <p>Garden, pool and hall in one booking.</p>
            </li>
            <li>
              <svg className="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6l6 12 12 6-12 6-6 12-6-12-12-6 12-6ZM39 6v8M35 10h8" /></svg>
              <h3>Intimate celebrations</h3>
              <p>Special occasions with the people who matter.</p>
            </li>
            <li>
              <svg className="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 38l12-22 8 14 5-8 11 16ZM34 8h6v6h-6Z" /></svg>
              <h3>Group retreats and off-sites</h3>
              <p>A short drive out, a long way from the desk.</p>
            </li>
          </ul>
          <div className="party-foot">
            <a className="xbtn" href="tel:+919294833000">
              <svg className="arr-2" aria-hidden="true"><use href="#i-go" /></svg>
              <span className="text">Plan your celebration</span>
              <span className="circle" aria-hidden="true" />
              <svg className="arr-1" aria-hidden="true"><use href="#i-go" /></svg>
            </a>
            <p><b>16,000 sq. ft.</b>{" garden, a swimming pool and a hall"}</p>
          </div>
        </div>
        <figure className="frame party-screen reveal">
          <iframe src="https://www.instagram.com/reel/DhNOOccqbyv/embed/" title="Instagram reel: villa and pool at Olive Garden & Resort" loading="lazy" scrolling="no" allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
        </figure>
      </div>
    </section>
  );
}
