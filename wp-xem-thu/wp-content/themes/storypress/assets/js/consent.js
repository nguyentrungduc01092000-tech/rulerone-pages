// Cookie banner: the reader's choice is stored in localStorage,
// never sent to the server. This static preview loads no statistics.
(function () {
  var KEY = "cookie-consent";
  var banner = document.getElementById("cookie-banner");
  var acceptBtn = document.getElementById("cookie-accept");
  var declineBtn = document.getElementById("cookie-decline");
  function setChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* localStorage blocked */ }
    if (banner) banner.hidden = true;
  }
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
  if (stored === "accepted" || stored === "declined") {
    if (banner) banner.hidden = true;
  } else if (banner) {
    banner.hidden = false;
  }
  if (acceptBtn) acceptBtn.addEventListener("click", function () { setChoice("accepted"); });
  if (declineBtn) declineBtn.addEventListener("click", function () { setChoice("declined"); });
  var settingsLink = document.getElementById("cookie-settings");
  if (settingsLink) settingsLink.addEventListener("click", function (e) {
    e.preventDefault();
    try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ }
    if (banner) banner.hidden = false;
  });
})();
