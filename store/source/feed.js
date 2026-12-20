// Shared mock-feed builders. Placeholder gradients stand in for thumbnails, so no third-party imagery is used.
function videos(count, offset = 0) {
  return Array.from({ length: count }, (_, i) =>
    `<div class="video"><div class="thumb g${((i + offset) % 6) + 1}"></div><div class="line"></div><div class="line short"></div></div>`).join('');
}
function shortsShelf() {
  const cards = Array.from({ length: 5 }, (_, i) => `<div class="short g${((i + 2) % 6) + 1}"></div>`).join('');
  return `<div class="shelf"><div class="shelf-title">&#9654; Shorts</div><div class="shorts">${cards}</div></div>`;
}
function browser(url, body) {
  return `<div class="window"><div class="chrome"><span class="dot" style="background:#fb7185"></span><span class="dot" style="background:#fbbf24"></span><span class="dot" style="background:#34d399"></span><div class="url">${url}</div></div>
    <div class="site"><div class="topbar"><div class="burger"></div><div class="search"></div><div class="avatar"></div></div>${body}</div></div>`;
}
