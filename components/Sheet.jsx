export default function Sheet() {
  return (
    <dialog className="sheet" id="sheet" aria-labelledby="sheet-title">
      <div className="sheet-box">
        <div className="sheet-art art" />
        <button className="sheet-close" type="button" aria-label="Close details">×</button>
        <h3 id="sheet-title" />
        <p />
        <dl />
        <a className="btn btn-dark" href="tel:+919294833000">Call to book</a>
      </div>
    </dialog>
  );
}
