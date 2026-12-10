// Generated poster art: deterministic gradient + title typography (no external images)
function wrap(text, max = 11) {
  const words = text.split(" ");
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur + " " + w).trim();
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

function Poster({ movie }) {
  const hue = (movie.id * 47 + 250) % 360;
  const hue2 = (hue + 55) % 360;
  const lines = wrap(movie.title.toUpperCase());
  const gid = `g${movie.id}`;
  const start = 215 - (lines.length - 1) * 17;

  return (
    <svg className="poster" viewBox="0 0 300 450" role="img" aria-label={`${movie.title} poster`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${hue} 70% 38%)`} />
          <stop offset="1" stopColor={`hsl(${hue2} 65% 12%)`} />
        </linearGradient>
        <radialGradient id={`${gid}r`} cx="0.75" cy="0.2" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="450" fill={`url(#${gid})`} />
      <rect width="300" height="450" fill={`url(#${gid}r)`} />
      <circle cx="240" cy="90" r="70" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="2" />
      <circle cx="240" cy="90" r="100" fill="none" stroke="#fff" strokeOpacity="0.08" strokeWidth="2" />
      <path d="M0 360 Q80 320 150 350 T300 330 V450 H0Z" fill="#000" fillOpacity="0.28" />
      <text x="26" y="52" fill="#fff" fillOpacity="0.75" fontSize="14" letterSpacing="4" fontWeight="700">{movie.category.toUpperCase()}</text>
      {lines.map((l, i) => (
        <text key={i} x="26" y={start + i * 38} fill="#fff" fontSize={lines.some((x) => x.length > 9) ? 32 : 38} fontWeight="800" fontFamily="Arial Black, Arial, sans-serif">{l}</text>
      ))}
      <text x="26" y="418" fill="#fff" fillOpacity="0.8" fontSize="16" letterSpacing="3">{movie.year}</text>
    </svg>
  );
}

export default Poster;
