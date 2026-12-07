(function () {
  "use strict";

  var drawers = Array.prototype.slice.call(
    document.querySelectorAll(".cabinet details.drawer")
  );
  if (!drawers.length) return;

  drawers.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      drawers.forEach(function (other) {
        if (other !== d && other.open) other.open = false;
      });
    });
  });
})();
