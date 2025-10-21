// Consolidated main JS for site: basket and player logic

// Basket API (localStorage)
const Basket = {
  key: 'basket',
  get() {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  },
  add(item) {
    const items = this.get();
    if (!items.includes(item)) {
      items.push(item);
      localStorage.setItem(this.key, JSON.stringify(items));
      return true;
    }
    return false;
  },
  count() {
    return this.get().length;
  }
};

function addToBasket(game) {
  if (Basket.add(game)) {
    alert(game + ' added to basket!');
  } else {
    alert(game + ' is already in your basket!');
  }
  updateBasketCount();
}

function updateBasketCount() {
  const badge = document.getElementById('basket-count');
  if (!badge) return;
  const c = Basket.count();
  badge.textContent = c;
  badge.style.display = c > 0 ? 'inline-block' : 'none';
}

// YouTube player helper (optional — only runs if YT available)
let player;
function onYouTubeIframeAPIReady() {
  if (typeof YT === 'undefined') return;
  player = new YT.Player('player', {
    videoId: 'oG6tb9Cmmx4',
    playerVars: { autoplay: 1, controls: 0, start: 0 },
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange
    }
  });
}
function onPlayerReady(event) { event.target.playVideo(); }
function onPlayerStateChange(event) {
  if (event.data === YT.PlayerState.PLAYING) {
    setInterval(() => {
      if (!player || typeof player.getCurrentTime !== 'function') return;
      const time = player.getCurrentTime();
      if (time >= 100) player.seekTo(0);
    }, 1000);
  }
}

// Auto-run on DOM ready
document.addEventListener('DOMContentLoaded', updateBasketCount);
window.addEventListener('storage', updateBasketCount);
