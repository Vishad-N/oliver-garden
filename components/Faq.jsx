import { art } from '../lib/art';

export default function Faq() {
  return (
    <section className="sec paper" id="faq">
      <div className="bg" data-art="plot" dangerouslySetInnerHTML={{ __html: art.plot() }} />
      <div className="wrap faq-grid">
        <header className="reveal">
          <p className="kicker">Good to know</p>
          <h2>{"Questions, "}<em>answered.</em></h2>
          <p>Anything else? Call the bookings line and ask.</p>
        </header>
        <div className="faq reveal">
          <details open>
            <summary><h3>{"Where is Olive Garden & Resort?"}</h3></summary>
            <p>On the Indore–Ujjain Road, near Gram Panod, Madhya Pradesh. Call us for directions to the gate.</p>
          </details>
          <details>
            <summary><h3>What does the resort include?</h3></summary>
            <p>Three villas, a 16,000 sq. ft. garden, a swimming pool with a hall, and lush outdoor zones.</p>
          </details>
          <details>
            <summary><h3>Can I book it for a party or family function?</h3></summary>
            <p>Yes. The resort hosts family get-togethers, private parties, celebrations, group retreats and corporate off-sites.</p>
          </details>
          <details><summary><h3>Is there a swimming pool?</h3></summary><p>Yes, there is a swimming pool with a hall alongside.</p></details>
          <details>
            <summary><h3>Can we stay overnight?</h3></summary>
            <p>Yes. Villa stays are available for overnight visits, weekend getaways and family staycations.</p>
          </details>
          <details>
            <summary><h3>How do I check prices and availability?</h3></summary>
            <p>Call +91 92948 33000 or email olivegardenandresort@gmail.com with your dates and group size.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
