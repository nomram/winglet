// Caesar (+3 on letters) decoder. Pages and notes are stored shifted and decoded in the browser.
(function () {
  var K = 3;
  function dec(s) { return s.replace(/[A-Za-z]/g, function (c) { var b = c < 'a' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b - K + 26) % 26 + b); }); }
  function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u + ' ' + r.status); return r.text(); }).then(dec); }
  window.WL = { dec: dec, get: get };
  var s = document.currentScript, u = s && s.getAttribute('data-app');
  if (u) get(u).then(function (h) { document.open(); document.write(h); document.close(); })
    .catch(function (e) { document.body.textContent = 'Could not load: ' + e.message; });
})();
