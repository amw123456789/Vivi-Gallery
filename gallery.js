'use strict';
const cards = [...document.querySelectorAll('.art-link')];
const dialog = document.querySelector('#lightbox');
const count = document.querySelector('#art-count');
count.textContent = `${cards.length} ${cards.length === 1 ? 'artwork' : 'artworks'}`;
const viewerImage = document.querySelector('#viewer-image');
const viewerTitle = document.querySelector('#viewer-title');
const viewerDescription = document.querySelector('#viewer-description');
const viewerCount = document.querySelector('#viewer-count');
const originalLink = document.querySelector('#original-link');
let index = 0;
let opener = null;
function showArtwork(next) {
  if (!cards.length) return;
  index = (next + cards.length) % cards.length;
  const card = cards[index];
  const image = card.querySelector('img');
  viewerImage.src = card.href;
  viewerImage.alt = image.alt;
  viewerTitle.textContent = card.querySelector('h2').textContent;
  viewerDescription.textContent = card.querySelector('p').textContent;
  viewerCount.textContent = `${index + 1} / ${cards.length}`;
  originalLink.href = card.href;
}
if (typeof dialog.showModal === 'function' && cards.length) {
  cards.forEach((card, i) => card.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = card;
    showArtwork(i);
    dialog.showModal();
    document.body.classList.add('viewer-open');
    document.querySelector('#close-viewer').focus();
  }));
  document.querySelector('#prev-art').addEventListener('click', () => showArtwork(index - 1));
  document.querySelector('#next-art').addEventListener('click', () => showArtwork(index + 1));
  document.querySelector('#close-viewer').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('viewer-open');
    if (opener) opener.focus({preventScroll:true});
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showArtwork(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  let start = null;
  viewerImage.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? {x:event.touches[0].clientX,y:event.touches[0].clientY} : null;
  }, {passive:true});
  viewerImage.addEventListener('touchcancel', () => { start = null; });
  viewerImage.addEventListener('touchend', event => {
    if (!start || !event.changedTouches.length || event.touches.length) { start = null; return; }
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) showArtwork(index + (dx < 0 ? 1 : -1));
    start = null;
  }, {passive:true});
}
