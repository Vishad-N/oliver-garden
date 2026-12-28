import { art } from '../lib/art';

export default function Book() {
  return (
    <section className="sec dark" id="book">
      <div className="ridge" data-art="ridge" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art.ridge() }} />
      <div className="bg" data-art="plot" dangerouslySetInnerHTML={{ __html: art.plot() }} />
      <div className="wrap split book">
        <div className="copy reveal">
          <p className="kicker">Book your stay</p>
          <h2>{"Let’s plan "}<em>something.</em></h2>
          <p>Call us with your dates and group size, or write and we’ll take it from there.</p>
          <a className="big-mail" href="mailto:olivegardenandresort@gmail.com">olivegardenandresort@<wbr />gmail.com</a>
          <address><strong>{"Olive Garden & Resort"}</strong><br />{" Indore–Ujjain Road, near Gram Panod, Madhya Pradesh "}</address>
          <a className="link" href="https://www.google.com/maps/search/?api=1&query=Olive+Garden+and+Resort+Gram+Panod+Indore+Ujjain+Road" target="_blank" rel="noopener">
            Search on Google Maps
            <svg><use href="#i-arrow" /></svg>
          </a>
        </div>
        <ul className="contacts reveal">
          <li><span>Bookings line</span><a href="tel:+919294833000">+91 92948 33000</a></li>
          <li><span>Piyush Khandelwal</span><a href="tel:+919303940506">93039 40506</a><a href="tel:+919827779800">98277 79800</a></li>
          <li><span>Vikram Singh Parihar</span><a href="tel:+919259014189">92590 14189</a></li>
          <li><span>Indraraj Singh Parihar</span><a href="tel:+917042380739">70423 80739</a></li>
        </ul>
      </div>
    </section>
  );
}
