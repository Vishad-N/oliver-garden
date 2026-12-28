export default function Hero() {
  return (
    <section className="hero dark" id="top">
      <div className="scene" aria-hidden="true">
        <img className="layer" src="/assets/layer-1-sky.webp?v=5" srcSet="/assets/layer-1-sky-1920.webp?v=5 1920w, /assets/layer-1-sky.webp?v=5 3840w" sizes="(max-width:940px) 1200px, 115vw" alt="" width="3840" height="1992" data-move="4" data-scroll="0.42" />
        <img className="layer" src="/assets/layer-2-far.webp?v=5" srcSet="/assets/layer-2-far-1920.webp?v=5 1920w, /assets/layer-2-far.webp?v=5 3840w" sizes="(max-width:940px) 1200px, 115vw" alt="" width="3840" height="1992" data-move="10" data-scroll="0.32" />
        <img className="layer" src="/assets/layer-3-villa.webp?v=5" srcSet="/assets/layer-3-villa-1920.webp?v=5 1920w, /assets/layer-3-villa.webp?v=5 3840w" sizes="(max-width:940px) 1200px, 115vw" alt="" width="3840" height="1992" data-move="18" data-scroll="0.22" fetchPriority="high" />
        <div className="layer mist" data-move="24" data-scroll=".18" />
        <img className="layer" src="/assets/layer-4-olive.webp?v=5" srcSet="/assets/layer-4-olive-1920.webp?v=5 1920w, /assets/layer-4-olive.webp?v=5 3840w" sizes="(max-width:940px) 1200px, 115vw" alt="" width="3840" height="1992" data-move="32" data-scroll="0.12" />
        <img className="layer" src="/assets/layer-5-front.webp?v=5" srcSet="/assets/layer-5-front-1920.webp?v=5 1920w, /assets/layer-5-front.webp?v=5 3840w" sizes="(max-width:940px) 1200px, 115vw" alt="" width="3840" height="1992" data-move="52" data-scroll="0" />
        <div className="layer glow" data-move="40" data-scroll=".08"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
      </div>
      <div className="veil" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <a className="pill" href="#newyear" data-nye><i />31 December dates: call to book<svg><use href="#i-arrow" /></svg></a>
          <h1><span className="over">{"Villa resort with pool near Indore & Ujjain"}</span>{" Your private "}<em>getaway.</em></h1>
          <p className="lead">
            Villas, open lawns and a swimming pool on the Indore–Ujjain Road, near Gram Panod. A short drive from the city, with room to actually slow down.
          </p>
          <div className="actions">
            <a className="xbtn" href="tel:+919294833000">
              <svg className="arr-2" aria-hidden="true"><use href="#i-go" /></svg>
              <span className="text">+91 92948 33000</span>
              <span className="circle" aria-hidden="true" />
              <svg className="arr-1" aria-hidden="true"><use href="#i-go" /></svg>
            </a>
            {' '}
            <a className="btn btn-line" href="#villas">See the villas</a>
          </div>
          <dl className="facts">
            <div><dt>Garden, sq. ft.</dt><dd>16,000</dd></div>
            <div><dt>Private villas</dt><dd>Three</dd></div>
            <div><dt>Pool with hall</dt><dd>One</dd></div>
          </dl>
        </div>
      </div>
      <p className="art-note">Illustrative artwork</p>
    </section>
  );
}
