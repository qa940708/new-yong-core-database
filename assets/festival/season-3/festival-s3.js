(() => {
  'use strict';
  const init = () => {
    const data = document.getElementById('s3-data');
    const dialog = document.getElementById('s3-media-dialog');
    if (!data || !dialog || typeof dialog.showModal !== 'function') return;
    const items = JSON.parse(data.textContent);
    const video = document.getElementById('s3-detail-video');
    const trailer = document.getElementById('s3-trailer');
    const close = document.getElementById('s3-close-dialog');
    const error = document.getElementById('s3-dialog-error');
    const source = '/assets/festival/season-3/phantom-festival-s3.mp4';
    let active = null, trigger = null;
    const playSegment = () => {
      if (!active || !dialog.open || video.readyState < 1) return;
      video.currentTime = active.start;
      video.play().catch(() => {});
    };
    video.addEventListener('loadedmetadata', playSegment);
    video.addEventListener('timeupdate', () => {
      if (active && video.currentTime >= active.end) video.pause();
    });
    video.addEventListener('error', () => { error.hidden = false; });
    video.addEventListener('play', () => { trailer.pause(); });
    trailer.addEventListener('play', () => { video.pause(); });
    document.querySelectorAll('[data-watch]').forEach(link => {
      link.addEventListener('click', event => {
        const item = items.find(row => row.id === link.dataset.watch);
        if (!item) return;
        event.preventDefault();
        active = item; trigger = link; error.hidden = true;
        trailer.pause(); video.pause();
        document.getElementById('s3-dialog-title').textContent = item.name;
        document.getElementById('s3-dialog-fallback').href = `${source}#t=${item.start},${item.end}`;
        video.poster = `/assets/festival/season-3/${item.id}.webp`;
        video.setAttribute('aria-label', item.name + '實裝片段');
        dialog.showModal(); close.focus();
        if (!video.getAttribute('src')) { video.src = source; video.load(); }
        else playSegment();
      });
    });
    document.getElementById('s3-replay').addEventListener('click', playSegment);
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
      }
    });
    dialog.addEventListener('close', () => {
      video.pause(); active = null;
      if (trigger) trigger.focus();
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
