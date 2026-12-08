(function () {
  "use strict";

  var tickets = Array.prototype.slice.call(document.querySelectorAll(".ticket"));
  if (!tickets.length) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var OPEN_MS = 480;
  var CLOSE_MS = 420;

  function spreadOf(ticket) {
    return ticket.querySelector(".spread");
  }

  function openTicket(ticket) {
    var spread = spreadOf(ticket);
    if (!spread) return;

    ticket.open = true;

    if (reduce) {
      spread.style.height = "auto";
      return;
    }

    // measure with the content rendered, then collapse and grow
    spread.style.height = "auto";
    var target = spread.getBoundingClientRect().height;
    spread.style.height = "0px";
    // force layout so the browser keeps 0 as the transition start
    void spread.offsetHeight;

    spread.style.transition = "height " + OPEN_MS + "ms cubic-bezier(.22,.61,.36,1)";
    requestAnimationFrame(function () {
      spread.style.height = target + "px";
    });

    var done = function (e) {
      if (e && e.target !== spread) return;
      spread.removeEventListener("transitionend", done);
      spread.style.transition = "";
      spread.style.height = "auto";
    };
    spread.addEventListener("transitionend", done);
    window.setTimeout(done, OPEN_MS + 120);
  }

  function closeTicket(ticket) {
    var spread = spreadOf(ticket);
    if (!spread) return;

    if (reduce) {
      ticket.open = false;
      spread.style.height = "";
      return;
    }

    var start = spread.getBoundingClientRect().height;
    spread.style.height = start + "px";
    void spread.offsetHeight;
    spread.style.transition = "height " + CLOSE_MS + "ms cubic-bezier(.4,0,.6,1)";
    requestAnimationFrame(function () {
      spread.style.height = "0px";
    });

    var done = function (e) {
      if (e && e.target !== spread) return;
      spread.removeEventListener("transitionend", done);
      ticket.open = false;
      spread.style.transition = "";
      spread.style.height = "";
    };
    spread.addEventListener("transitionend", done);
    window.setTimeout(done, CLOSE_MS + 120);
  }

  tickets.forEach(function (ticket) {
    var summary = ticket.querySelector("summary");
    if (!summary) return;

    summary.addEventListener("click", function (event) {
      event.preventDefault();
      if (ticket.open) {
        closeTicket(ticket);
      } else {
        openTicket(ticket);
      }
    });
  });

  // smooth in-page anchors (same behaviour as the other concepts)
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", id);
    });
  });

  // reveal entries as they scroll in
  var entries = Array.prototype.slice.call(document.querySelectorAll(".entry"));
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (items) {
        items.forEach(function (item) {
          if (!item.isIntersecting) return;
          item.target.classList.add("in");
          io.unobserve(item.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
    );
    entries.forEach(function (e) {
      io.observe(e);
    });
  }
})();
