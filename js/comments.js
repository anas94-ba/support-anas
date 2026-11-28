/* Comments: add new ones at the END of this list. First 3 show normally,
   the 4th shows blurred, and the button reveals everything. */
(function () {
  var COMMENTS = [
    {
      name: "Jon",
      amount: 100,
      campaign: "c1",
      text: "Stay strong, Anas. I hope this helps you get a better laptop so you can keep learning and building your future. You are not alone."
    }
  ];
  var EN = {
    c1: "Buy a laptop",
    c2: "Buy a phone",
    c3: "Food, drink and clothing for the family",
    c4: "Hosting and internet subscription renewal"
  };
  var SHOW = 3;
  var root = document.getElementById("comments");
  if (!root) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var list = document.createElement("div");
  list.className = "cm-list";
  COMMENTS.forEach(function (c, k) {
    var el = document.createElement("article");
    el.className = "cm panel";
    el.dataset.idx = k;
    el.innerHTML =
      '<div class="cm-av" aria-hidden="true">' + esc(c.name.charAt(0).toUpperCase()) + '</div>' +
      '<div class="cm-body">' +
      '<p class="cm-head"><strong>' + esc(c.name) + '</strong> <span class="muted" data-i18n="cm.don">donated</span> ' +
      '<strong dir="ltr">$' + c.amount.toLocaleString("en-US") + '</strong> <span class="muted" data-i18n="cm.to">to</span> ' +
      '<em data-i18n="' + c.campaign + '">' + EN[c.campaign] + '</em></p>' +
      '<p class="cm-text" dir="auto">' + esc(c.text) + '</p>' +
      '</div>';
    list.appendChild(el);
  });
  root.appendChild(list);

  var n = COMMENTS.length;
  if (n <= SHOW) return;

  var items = Array.prototype.slice.call(list.children);
  var more = document.createElement("button");
  more.type = "button"; more.className = "btn ghost cm-btn";
  more.innerHTML = '<span data-i18n="cm.all">Show all comments</span> <span dir="ltr">(' + n + ')</span>';
  var less = document.createElement("button");
  less.type = "button"; less.className = "btn ghost cm-btn"; less.hidden = true;
  less.innerHTML = '<span data-i18n="cm.less">Show fewer comments</span>';
  var wrap = document.createElement("p");
  wrap.className = "cm-more";
  wrap.appendChild(more); wrap.appendChild(less);
  root.appendChild(wrap);

  function collapse(on) {
    items.forEach(function (el, k) {
      el.hidden = on && k > SHOW;
      el.classList.toggle("blur", on && k === SHOW);
      if (on && k === SHOW) el.setAttribute("aria-hidden", "true"); else el.removeAttribute("aria-hidden");
    });
    more.hidden = !on; less.hidden = on;
  }
  more.onclick = function () { collapse(false); };
  less.onclick = function () { collapse(true); less.blur(); root.scrollIntoView({ behavior: "smooth", block: "start" }); };
  collapse(true);
})();