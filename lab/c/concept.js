(function () {
  "use strict";

  var entries = Array.prototype.slice.call(document.querySelectorAll(".entry"));
  if (!entries.length) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  var io = new IntersectionObserver(
    function (items) {
      items.forEach(function (item) {
        if (!item.isIntersecting) return;
        item.target.classList.add("in");
        io.unobserve(item.target);
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
  );

  entries.forEach(function (e) {
    io.observe(e);
  });
})();
