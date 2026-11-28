/* Campaigns: edit the numbers here. "raised" = total donated so far. */
(function () {
  var CAMPAIGNS = [
    { key: "c1", goal: 3000, raised: 100, monthly: false },
    { key: "c2", goal: 2000, raised: 0,   monthly: false },
    { key: "c3", goal: 1500, raised: 0,   monthly: true  },
    { key: "c4", goal: 120,  raised: 0,   monthly: true  }
  ];
  var EN = {
    c1: "Buy a laptop",
    c2: "Buy a phone",
    c3: "Food, drink and clothing for the family",
    c4: "Hosting and internet subscription renewal"
  };
  var WA = "https://wa.me/970594098620?text=";
  var root = document.getElementById("campaigns");
  if (!root) return;
  function money(n) { return "$" + n.toLocaleString("en-US"); }
  CAMPAIGNS.forEach(function (c) {
    var pct = Math.min(100, Math.round((c.raised / c.goal) * 1000) / 10);
    var art = document.createElement("article");
    art.className = "camp panel";
    art.innerHTML =
      '<h3 data-i18n="' + c.key + '">' + EN[c.key] + '</h3>' +
      (c.monthly ? '<p class="tag" data-i18n="c.monthly">Monthly need</p>' : '<p class="tag" data-i18n="c.once">One-time goal</p>') +
      '<div class="bar-track" role="progressbar" aria-valuemin="0" aria-valuemax="' + c.goal + '" aria-valuenow="' + c.raised + '"><span style="width:' + pct + '%"></span></div>' +
      '<p class="nums"><strong dir="ltr">' + money(c.raised) + '</strong> <span class="muted" data-i18n="c.of">raised of</span> <strong dir="ltr">' + money(c.goal) + '</strong>' +
      (c.monthly ? ' <span class="muted" data-i18n="c.mo">/ month</span>' : '') + '</p>' +
      '<a class="btn primary" target="_blank" rel="noopener" data-camp="' + c.key + '" data-i18n="c.btn">Donate to this campaign</a>';
    art.querySelector("a").href = WA + encodeURIComponent("Hello Anas, I would like to donate to the campaign: " + EN[c.key]);
    root.appendChild(art);
  });
})();