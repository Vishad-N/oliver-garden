/* Instagram posts, newest first. Titles are the opening line of each caption. */
const posts = [
  ['reel/DhSvOtuNiNj', 'Dec 23', 'Still haven’t locked in your 31st December party spot?'],
  ['p/DhQKW9LNgi1', 'Dec 22', 'Your weekend deserves more than four walls and a screen.'],
  ['p/DhP66IcMmfK', 'Dec 22', 'Imagine your first 2027 morning starting with birdsong, not noise.'],
  ['p/DhPmEHMhrPk', 'Dec 22', 'Check out of 2026. Check into calm.'],
  ['reel/DhNOOccqbyv', 'Dec 21', 'This is what waking up far from city traffic looks like.'],
  ['reel/DhNN1yytDmR', 'Dec 21', 'Ever wondered what a true escape from the daily rush looks like?'],
  ['reel/DhNNcwbBqUM', 'Dec 21', 'Trading city noise for lush green lawns and peaceful villa stays?'],
  ['p/DhKzoksB6Ix', 'Dec 20', 'When the lights glow warm and the world goes quiet.'],
  ['p/DhKzRsIhpFu', 'Dec 20', 'Wake up to endless green fields and golden evening lights.'],
];
export default function Posts() {
  return (
    <ul className="rail-track" id="posts">
      {posts.map(([path, date, text], i) => {
        const kind = path.startsWith('reel') ? 'Reel' : 'Post';
        return (
          <li className="rail-card" key={path}>
            <a className="rail-tilt" href={`https://www.instagram.com/olivegardenandresort/${path}/`} target="_blank" rel="noopener" draggable={false}>
              <span className="rail-pic">
                <img src={`/assets/post-${i + 1}.jpg`} alt="" loading="lazy" width="720" height="900" draggable={false} />
                {kind === 'Reel' ? <span className="reel-tag">Reel</span> : null}
              </span>
              <span className="rail-title">{text}</span>
              <span className="rail-meta"><span>{date}</span><span>View on Instagram</span></span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
