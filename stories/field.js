(() => {
  const album = document.querySelector('.album');
  const frames = album.querySelector('.frames');
  const photos = [...frames.querySelectorAll('img')];
  const controls = album.querySelector('.photo-controls');
  const thumbs = album.querySelector('.previews');
  let index = 0;

  function show(next) {
    index = (next + photos.length) % photos.length;
    photos.forEach((photo, i) => {
      photo.hidden = i !== index;
      if (i === index) thumbs.children[i].setAttribute('aria-current', 'true');
      else thumbs.children[i].removeAttribute('aria-current');
    });
    album.querySelector('figcaption span').textContent = photos[index].alt;
    album.querySelector('figcaption b').textContent = (index + 1) + ' / ' + photos.length;
  }

  photos.forEach((photo, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', (i + 1) + '번째 사진 보기, ' + photo.alt);
    const preview = photo.cloneNode();
    preview.alt = '';
    button.append(preview);
    button.addEventListener('click', () => show(i));
    thumbs.append(button);
  });
  controls.firstElementChild.addEventListener('click', () => show(index - 1));
  controls.lastElementChild.addEventListener('click', () => show(index + 1));
  controls.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1));
    if (thumbs.contains(event.target)) thumbs.children[index].focus();
  });
  let start;
  frames.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    start = event;
    frames.setPointerCapture(event.pointerId);
  });
  frames.addEventListener('pointercancel', () => { start = null; });
  frames.addEventListener('pointerup', event => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy))) show(index + (dx < 0 ? 1 : -1));
  });
  show(0);
  frames.classList.add('ready');
  controls.hidden = false;

  const dialog = document.getElementById('field-player');
  if (!dialog.showModal) return;
  const screen = dialog.querySelector('.screen');
  document.querySelectorAll('.field-movies a').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const shorts = link.pathname.startsWith('/shorts/');
      const id = shorts ? link.pathname.split('/').pop() : new URL(link.href).searchParams.get('v');
      const frame = document.createElement('iframe');
      frame.title = link.querySelector('span').textContent;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
      dialog.classList.toggle('vertical', shorts);
      dialog.querySelector('h3').textContent = frame.title;
      dialog.querySelector('a').href = link.href;
      dialog.showModal();
      screen.replaceChildren(frame);
    });
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => screen.replaceChildren());
  new MutationObserver(() => {
    if (dialog.closest('[data-panel]').hidden && dialog.open) dialog.close();
  }).observe(dialog.closest('[data-panel]'), {attributes:true, attributeFilter:['hidden']});
})();
