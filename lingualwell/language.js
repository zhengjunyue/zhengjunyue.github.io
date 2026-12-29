// The site is fully navigable in either language without JavaScript.
// Remember an explicit choice and carry section links across translations.
(() => {
  const language = document.documentElement.lang;
  const url = new URL(location.href);
  const choice = url.searchParams.get("lang");
  const key = "lingualwell.language";
  const explicit = choice === "en" || choice === "nl";
  let preferred;
  try {
    if (explicit) localStorage.setItem(key, choice);
    preferred = localStorage.getItem(key);
  } catch { /* Storage is optional. */ }

  function destination(lang) {
    const link = document.querySelector('link[rel="alternate"][hreflang="' + lang + '"]');
    const target = new URL(link.href);
    target.search = location.search;
    target.hash = location.hash;
    return target;
  }

  // Direct Dutch URLs take priority over remembered preferences.
  const target = explicit ? choice : language === "en" && preferred === "nl" ? "nl" : language;
  if (target !== language) {
    location.replace(destination(target));
    return;
  }
  if (explicit) {
    url.searchParams.delete("lang");
    history.replaceState(history.state, "", url);
  }

  function updateSwitch() {
    for (const link of document.querySelectorAll(".languages a")) {
      const to = destination(link.hreflang);
      to.searchParams.set("lang", link.hreflang);
      link.href = to.href;
    }
  }
  document.addEventListener("DOMContentLoaded", updateSwitch);
  addEventListener("hashchange", updateSwitch);
  addEventListener("pageshow", updateSwitch);
})();
