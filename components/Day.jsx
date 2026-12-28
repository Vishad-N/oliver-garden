import { art } from '../lib/art';

export default function Day() {
  return (
    <section className="sec dark" id="day">
      <div className="ridge" data-art="ridge" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art.ridge() }} />
      <div className="bg" data-art="orchard" dangerouslySetInnerHTML={{ __html: art.orchard() }} />
      <div className="wrap show">
        <div className="show-copy reveal">
          <p className="kicker">Your stay</p>
          <h2>{"A day at the resort, "}<em>unhurried.</em></h2>
          <p className="lead2">What a weekend getaway near Indore can feel like when there is nowhere else to be.</p>
          <ol className="picks">
            <li>
              <button className="pick" type="button" aria-pressed="true">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M8 34h32M14 34a10 10 0 0 1 20 0M24 12v6M10 20l4 4M38 20l-4 4M14 40h20" />
                </svg>
                <span><strong>Morning: Wake to birdsong</strong><small>Start the day with green fields outside the window instead of traffic.</small></span>
              </button>
            </li>
            <li>
              <button className="pick" type="button" aria-pressed="false">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M24 15a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM24 5v5M24 38v5M5 24h5M38 24h5M11 11l3 3M34 34l3 3M11 37l3-3M34 14l3-3" />
                </svg>
                <span><strong>Afternoon: Lawns and pool</strong><small>Spread out across the garden, or cool off in the swimming pool.</small></span>
              </button>
            </li>
            <li>
              <button className="pick" type="button" aria-pressed="false">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M5 33h38M13 33a11 11 0 0 1 22 0M24 14v4M9 40h30M41 24l-5 3M7 24l5 3" />
                </svg>
                <span><strong>Evening: Golden hour</strong><small>Golden light on the lawns, and time to talk without checking a phone.</small></span>
              </button>
            </li>
            <li>
              <button className="pick" type="button" aria-pressed="false">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M31 7a17 17 0 1 0 10 27A15 15 0 0 1 31 7ZM37 12v6M34 15h6" /></svg>
                <span><strong>Night: Warm lights, quiet sky</strong><small>Villa lights glow, the pool is lit and the world goes quiet.</small></span>
              </button>
            </li>
          </ol>
        </div>
        <div className="deck reveal" data-deck>
          <div className="pile" role="group" aria-label="Card deck. Drag a card away or use the arrow keys.">
            <button className="card" type="button" aria-label="Wake to birdsong. Open details" data-more="Start the day with green fields outside the window instead of traffic." data-facts="Time:Morning|Where:Villa|Booking:By phone">
              {' '}
              <span className="art">
                <span className="sky" style={{ background: "linear-gradient(#8fb7b4,#f6d9a6 70%)" }} />
                <span className="lay" style={{ '--d': "4" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <circle cx="62" cy="96" r="30" fill="#fff0c2" opacity=".35" />
                    <circle cx="62" cy="96" r="18" fill="#fff6d8" />
                    <path fill="none" stroke="#3c5a50" strokeWidth="1.4" d="M108 70l6 4 6-4M128 58l5 3 5-3M142 76l4 3 4-3" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "9" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#9fb08a" d="M0 122Q60 104 120 116T208 108V200H0Z" />
                    <path fill="#83996b" d="M0 130L6 119L12 130ZM13 130L19 115L25 130ZM26 130L32 111L38 130ZM39 130L45 119L51 130ZM52 130L58 115L64 130ZM65 130L71 111L77 130ZM78 130L84 119L90 130ZM91 130L97 115L103 130ZM104 130L110 111L116 130ZM117 130L123 119L129 130ZM130 130L136 115L142 130ZM143 130L149 111L155 130ZM156 130L162 119L168 130ZM169 130L175 115L181 130ZM182 130L188 111L194 130ZM195 130L201 119L207 130ZM0 128h208v72H0Z" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "15" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#5b7a4a" d="M0 138Q104 126 208 138V200H0Z" />
                    <path fill="#f3ead2" d="M108 143v-24h30v24ZM138 143v-30h40v30Z" />
                    <path fill="#9a5b3c" d="M104 120l19-15 19 15ZM133 114l25-19 25 19Z" />
                    <path fill="#41665a" d="M114 127h6v10h-6ZM125 127h6v10h-6ZM145 121h9v16h-9ZM160 121h9v16h-9Z" />
                    <path fill="#2f5238" transform="translate(34 150) scale(0.9) translate(-28 -184)" d="M24 184Q20 166 27 148H30Q24 166 28 184ZM28 148Q15 140 6 148Q16 143 28 151ZM28 148Q41 138 51 146Q39 142 28 151ZM28 148Q23 134 12 132Q24 136 29 149ZM28 148Q35 134 45 132Q33 138 29 149Z" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "24" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#2c4f34" d="M0 158Q104 144 208 158V200H0Z" />
                    <path fill="#d8d2b4" d="M96 200l14-12h26l-10 12ZM116 182l12-10h22l-8 10ZM135 167l10-8h17l-6 8Z" />
                    <path fill="#16321f" transform="translate(188 176) scale(0.75) translate(-28 -184)" d="M24 184Q20 166 27 148H30Q24 166 28 184ZM28 148Q15 140 6 148Q16 143 28 151ZM28 148Q41 138 51 146Q39 142 28 151ZM28 148Q23 134 12 132Q24 136 29 149ZM28 148Q35 134 45 132Q33 138 29 149Z" />
                  </svg>
                </span>
              </span>
              {' '}
              <em className="chip">Morning</em>
              {' '}
              <span className="cap">
                <b>Wake to birdsong</b>
                <i>From your villa</i>
                <span className="row"><span>01 of 04</span><span>Tap for details</span></span>
              </span>
              {' '}
            </button>
            {' '}
            <button className="card" type="button" aria-label="Lawns and pool. Open details" data-more="Spread out across the garden, or cool off in the swimming pool." data-facts="Time:Afternoon|Where:Garden and pool|Booking:By phone">
              {' '}
              <span className="art">
                <span className="sky" style={{ background: "linear-gradient(#6fb4d6,#dff0e4 72%)" }} />
                <span className="lay" style={{ '--d': "4" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <circle cx="146" cy="72" r="28" fill="#fff" opacity=".28" />
                    <circle cx="146" cy="72" r="15" fill="#fff6cf" />
                    <path fill="#fff" opacity=".85" d="M30 78h44q-4-12-16-9-5-10-15-4-10 1-13 13ZM86 56h30q-3-8-11-6-4-7-11-2-6 1-8 8Z" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "9" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#88ad72" d="M0 118Q70 104 130 116T208 110V200H0Z" />
                    <path fill="#628a55" d="M-2 128L4 118L10 128ZM10 128L16 114L22 128ZM22 128L28 110L34 128ZM34 128L40 118L46 128ZM46 128L52 114L58 128ZM58 128L64 110L70 128ZM70 128L76 118L82 128ZM82 128L88 114L94 128ZM94 128L100 110L106 128ZM106 128L112 118L118 128ZM118 128L124 114L130 128ZM130 128L136 110L142 128ZM142 128L148 118L154 128ZM154 128L160 114L166 128ZM166 128L172 110L178 128ZM178 128L184 118L190 128ZM190 128L196 114L202 128ZM202 128L208 110L214 128ZM0 126h208v74H0Z" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "15" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#7ca83f" d="M0 136H208V200H0Z" />
                    <path fill="#fbf6e6" d="M46 142v-24h30v24ZM76 142v-30h40v30Z" />
                    <path fill="#a8603e" d="M42 119l19-15 19 15ZM71 113l25-19 25 19Z" />
                    <path fill="#3f7f93" d="M52 126h6v10h-6ZM63 126h6v10h-6ZM83 120h9v16h-9ZM98 120h9v16h-9Z" />
                    <path fill="#2f5a32" transform="translate(160 150) scale(1.15) translate(-28 -184)" d="M24 184Q20 166 27 148H30Q24 166 28 184ZM28 148Q15 140 6 148Q16 143 28 151ZM28 148Q41 138 51 146Q39 142 28 151ZM28 148Q23 134 12 132Q24 136 29 149ZM28 148Q35 134 45 132Q33 138 29 149Z" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "24" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#5f8a30" d="M0 154H208V200H0Z" />
                    <path fill="#efe8cf" d="M34 160h146l14 26H20Z" />
                    <path fill="#35a7c4" d="M39 163h136l11 20H28Z" />
                    <path fill="#d5f4fa" d="M50 168h40v1.6H50ZM112 173h52v1.6h-52ZM70 179h30v1.6H70Z" />
                    <path fill="#1d4224" transform="translate(14 190) scale(0.9) translate(-28 -184)" d="M24 184Q20 166 27 148H30Q24 166 28 184ZM28 148Q15 140 6 148Q16 143 28 151ZM28 148Q41 138 51 146Q39 142 28 151ZM28 148Q23 134 12 132Q24 136 29 149ZM28 148Q35 134 45 132Q33 138 29 149Z" />
                  </svg>
                </span>
              </span>
              {' '}
              <em className="chip">Afternoon</em>
              {' '}
              <span className="cap">
                <b>Lawns and pool</b>
                <i>Garden and swimming pool</i>
                <span className="row"><span>02 of 04</span><span>Tap for details</span></span>
              </span>
              {' '}
            </button>
            {' '}
            <button className="card" type="button" aria-label="Golden hour. Open details" data-more="Golden light on the lawns, and time to talk without checking a phone." data-facts="Time:Evening|Where:Lawns|Booking:By phone">
              {' '}
              <span className="art">
                <span className="sky" style={{ background: "linear-gradient(#4a4670,#d9785a 45%,#f6c27a 72%)" }} />
                <span className="lay" style={{ '--d': "4" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <circle cx="112" cy="112" r="42" fill="#ffd089" opacity=".3" />
                    <circle cx="112" cy="112" r="28" fill="#ffe0a0" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "9" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#8c5a54" d="M0 124Q50 108 100 122T208 112V200H0Z" />
                    <path fill="#5d4a40" d="M0 132L6 121L12 132ZM13 132L19 117L25 132ZM26 132L32 113L38 132ZM39 132L45 121L51 132ZM52 132L58 117L64 132ZM65 132L71 113L77 132ZM78 132L84 121L90 132ZM91 132L97 117L103 132ZM104 132L110 113L116 132ZM117 132L123 121L129 132ZM130 132L136 117L142 132ZM143 132L149 113L155 132ZM156 132L162 121L168 132ZM169 132L175 117L181 132ZM182 132L188 113L194 132ZM195 132L201 121L207 132ZM0 130h208v70H0Z" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "15" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#34432b" d="M0 140Q104 128 208 140V200H0Z" />
                    <path fill="#2a3524" d="M30 145v-24h30v24ZM60 145v-30h40v30Z" />
                    <path fill="#1b2418" d="M26 122l19-15 19 15ZM55 116l25-19 25 19Z" />
                    <path fill="#ffc56e" d="M36 129h6v10h-6ZM47 129h6v10h-6ZM67 123h9v16h-9ZM82 123h9v16h-9Z" />
                    <path fill="#1c2a1a" transform="translate(170 148) scale(1.2) translate(-28 -184)" d="M24 184Q20 166 27 148H30Q24 166 28 184ZM28 148Q15 140 6 148Q16 143 28 151ZM28 148Q41 138 51 146Q39 142 28 151ZM28 148Q23 134 12 132Q24 136 29 149ZM28 148Q35 134 45 132Q33 138 29 149Z" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "24" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#17261a" d="M0 162Q60 148 120 160T208 156V200H0Z" />
                    <path fill="#0d180f" transform="translate(196 180) scale(0.9) translate(-28 -184)" d="M24 184Q20 166 27 148H30Q24 166 28 184ZM28 148Q15 140 6 148Q16 143 28 151ZM28 148Q41 138 51 146Q39 142 28 151ZM28 148Q23 134 12 132Q24 136 29 149ZM28 148Q35 134 45 132Q33 138 29 149Z" />
                    <path fill="#0d180f" transform="translate(10 186) scale(0.7) translate(-28 -184)" d="M24 184Q20 166 27 148H30Q24 166 28 184ZM28 148Q15 140 6 148Q16 143 28 151ZM28 148Q41 138 51 146Q39 142 28 151ZM28 148Q23 134 12 132Q24 136 29 149ZM28 148Q35 134 45 132Q33 138 29 149Z" />
                  </svg>
                </span>
              </span>
              {' '}
              <em className="chip">Evening</em>
              {' '}
              <span className="cap">
                <b>Golden hour</b>
                <i>Out on the lawns</i>
                <span className="row"><span>03 of 04</span><span>Tap for details</span></span>
              </span>
              {' '}
            </button>
            {' '}
            <button className="card" type="button" aria-label="Warm lights, quiet sky. Open details" data-more="Villa lights glow, the pool is lit and the world goes quiet." data-facts="Time:Night|Where:Villa and pool|Booking:By phone">
              {' '}
              <span className="art">
                <span className="sky" style={{ background: "linear-gradient(#05101a,#173a3a 75%)" }} />
                <span className="lay" style={{ '--d': "4" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#f5f2e8" d="M150 56a18 18 0 1 0 17 26 15 15 0 0 1-17-26Z" />
                    <path fill="#f5f2e8" d="M30 62h2v2h-2ZM54 44h2v2h-2ZM78 76h2v2h-2ZM96 50h2.6v2.6H96ZM118 70h2v2h-2ZM182 46h2v2h-2ZM42 96h2v2h-2ZM190 94h2v2h-2Z" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "9" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#14332e" d="M0 122Q60 106 120 118T208 110V200H0Z" />
                    <path fill="#0f2823" d="M0 132L6 120L12 132ZM13 132L19 116L25 132ZM26 132L32 112L38 132ZM39 132L45 120L51 132ZM52 132L58 116L64 132ZM65 132L71 112L77 132ZM78 132L84 120L90 132ZM91 132L97 116L103 132ZM104 132L110 112L116 132ZM117 132L123 120L129 132ZM130 132L136 116L142 132ZM143 132L149 112L155 132ZM156 132L162 120L168 132ZM169 132L175 116L181 132ZM182 132L188 112L194 132ZM195 132L201 120L207 132ZM0 130h208v70H0Z" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "15" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#0e2419" d="M0 140H208V200H0Z" />
                    <circle cx="142" cy="128" r="46" fill="#ffc56e" opacity=".13" />
                    <path fill="#1d3226" d="M108 144v-24h30v24ZM138 144v-30h40v30Z" />
                    <path fill="#0a1710" d="M104 121l19-15 19 15ZM133 115l25-19 25 19Z" />
                    <path fill="#ffd27d" d="M114 128h6v10h-6ZM125 128h6v10h-6ZM145 122h9v16h-9ZM160 122h9v16h-9Z" />
                    <path fill="#07140d" transform="translate(40 152) scale(1.05) translate(-28 -184)" d="M24 184Q20 166 27 148H30Q24 166 28 184ZM28 148Q15 140 6 148Q16 143 28 151ZM28 148Q41 138 51 146Q39 142 28 151ZM28 148Q23 134 12 132Q24 136 29 149ZM28 148Q35 134 45 132Q33 138 29 149Z" />
                  </svg>
                </span>
                <span className="lay" style={{ '--d': "24" }}>
                  <svg viewBox="0 0 208 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <path fill="#0a1b12" d="M0 156H208V200H0Z" />
                    <path fill="#2c4236" d="M34 160h146l14 26H20Z" />
                    <path fill="#1c6f7a" d="M39 163h136l11 20H28Z" />
                    <path fill="#ffd27d" d="M50 168h40v1.6H50ZM112 173h52v1.6h-52ZM70 179h30v1.6H70Z" />
                    <path fill="#040c08" transform="translate(196 190) scale(0.8) translate(-28 -184)" d="M24 184Q20 166 27 148H30Q24 166 28 184ZM28 148Q15 140 6 148Q16 143 28 151ZM28 148Q41 138 51 146Q39 142 28 151ZM28 148Q23 134 12 132Q24 136 29 149ZM28 148Q35 134 45 132Q33 138 29 149Z" />
                  </svg>
                </span>
              </span>
              {' '}
              <em className="chip">Night</em>
              {' '}
              <span className="cap">
                <b>Warm lights, quiet sky</b>
                <i>Villa and poolside</i>
                <span className="row"><span>04 of 04</span><span>Tap for details</span></span>
              </span>
              {' '}
            </button>
          </div>
          <div className="deck-nav">
            <button className="deck-prev" type="button" aria-label="Previous card"><svg aria-hidden="true"><use href="#i-arrow" /></svg></button>
            <p className="deck-count" aria-live="polite" />
            <button className="deck-next" type="button" aria-label="Next card"><svg aria-hidden="true"><use href="#i-arrow" /></svg></button>
          </div>
        </div>
      </div>
    </section>
  );
}
