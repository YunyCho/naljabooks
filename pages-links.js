(() => {
  const signup = 'https://indigo-interfaces-638225.framer.app/#cta';
  const siteRoot = new URL('./', document.baseURI);
  const localPages = new Set(['nalja', 'question', '공지사항/contest']);

  // Keep navigation inside the Pages project even when Framer handles links client-side.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.href);
    if (url.origin !== siteRoot.origin || !url.pathname.startsWith(siteRoot.pathname)) return;
    const path = decodeURIComponent(url.pathname.slice(siteRoot.pathname.length)).replace(/\/$/, '');
    if (!localPages.has(path)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    location.assign(new URL(path + '/' + url.search + url.hash, siteRoot));
  }, true);

  function connectSignup() {
    for (const form of document.querySelectorAll('#cta form')) {
      if (form.parentElement.querySelector('.nk-actions, .published-signup')) continue;
      const link = document.createElement('a');
      link.className = 'published-signup';
      link.href = signup;
      link.textContent = '출시 알림 신청하기';
      form.after(link);
    }
  }
  connectSignup();
  // The published UI replaces responsive variants when the viewport changes.
  new MutationObserver(connectSignup).observe(document.getElementById('main'), { childList: true, subtree: true });
})();

