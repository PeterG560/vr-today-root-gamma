// js/apply-menu-patch.js
(function(){
  const ids = ["menu-1","menu-2","menu-3","menu-4","menu-5"];
  const titles = (window.MENU_TITLES || []).slice(0, ids.length);
  ids.forEach((id, i) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = titles[i] != null ? titles[i] : "";
  });
})();
