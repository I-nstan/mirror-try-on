// Mirror Try-On: adds a Try on button on shopping pages.
(function () {
  if (document.getElementById('mirror-try-on-btn')) return;
  const btn = document.createElement('button');
  btn.id = 'mirror-try-on-btn';
  btn.textContent = 'Mirror: try it on';
  btn.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;padding:12px 16px;border-radius:12px;border:2px solid #33182a;background:#f8bbd0;font:700 14px system-ui;cursor:pointer';
  btn.onclick = () => {
    const title = document.querySelector('h1')?.innerText || document.title;
    const img = document.querySelector('meta[property="og:image"]')?.content || document.querySelector('img')?.src || '';
    const url = 'https://i-nstan.github.io/mirror-try-on/?item=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(img);
    window.open(url, '_blank');
  };
  document.body.appendChild(btn);
})();
