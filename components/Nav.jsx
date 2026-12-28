export default function Nav() {
  return (
    <header className="nav" id="nav">
      <a className="nav-logo" href="#top" aria-label="Olive Garden & Resort, back to top">
        <img src="/assets/mark.png" alt="" width="500" height="234" />
      </a>
      <nav aria-label="Main" id="menu">
        <a href="#arrival">Arrival</a>
        {' '}
        <a href="#villas">Villas</a>
        {' '}
        <a href="#celebrate">Celebrations</a>
        {' '}
        <a href="#location">Location</a>
        {' '}
        <a href="#moments">Moments</a>
        {' '}
        <a href="#book">Contact</a>
      </nav>
      <a className="xbtn xbtn-sm" href="#book">
        <svg className="arr-2" aria-hidden="true"><use href="#i-go" /></svg>
        <span className="text">Book your stay</span>
        <span className="circle" aria-hidden="true" />
        <svg className="arr-1" aria-hidden="true"><use href="#i-go" /></svg>
      </a>
      {' '}
      <button className="burger" aria-controls="menu" aria-expanded="false" aria-label="Menu"><span /><span /></button>
    </header>
  );
}
