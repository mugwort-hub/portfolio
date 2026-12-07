(function () {
  "use strict";

  var hint = document.querySelector(".hint-txt");
  var radios = document.querySelectorAll(".bk-radio");
  if (!hint || !radios.length) return;

  var names = {
    bk1: "01 · The Quiet Brain",
    bk2: "02 · The Quiet Ledger",
    bk3: "03 · The Quiet Atlas",
    bk4: "04 · The Quiet Mind",
    bk5: "05 · The Quiet Hours",
    bk6: "06 · 새날 d01 달력",
    bk7: "07 · 신 젤리 브랜딩"
  };

  function update() {
    var checked = document.querySelector(".bk-radio:checked");
    if (!checked || !names[checked.id]) return;
    hint.textContent =
      "책등을 누르면 표지와 숫자 패널이 열립니다. 지금 뽑힌 책: " + names[checked.id] + ".";
  }

  radios.forEach(function (r) {
    r.addEventListener("change", update);
  });
  update();
})();
