export default function NewYear() {
  return (
    <section className="nye" id="newyear" data-nye>
      <img src="/assets/villa-sunset.jpg" alt="White villa on a wide lawn at sunset" width="1080" height="390" loading="lazy" />
      <div className="wrap nye-card reveal">
        <p className="kicker">New Year 2027</p>
        <h2>{"Wake up to 2027 "}<em>in peace.</em></h2>
        <p>
          Green lawns, warm lights and all the space to just be. Ring in the New Year with family, as a couple, or in a quiet catch-up with close friends.
        </p>
        <a className="xbtn xbtn-forest" href="tel:+919303940506">
          <svg className="arr-2" aria-hidden="true"><use href="#i-go" /></svg>
          <span className="text">Call about 31 December</span>
          <span className="circle" aria-hidden="true" />
          <svg className="arr-1" aria-hidden="true"><use href="#i-go" /></svg>
        </a>
      </div>
    </section>
  );
}
