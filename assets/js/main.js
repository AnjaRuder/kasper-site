(function () {
  "use strict";

  var TYPE_NAMES = { video: "Video", podcast: "Podcast", artikel: "Artikel", some: "Sociale medier" };
  var list = document.getElementById("works");
  var items = window.PORTFOLIO || [];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function media(item) {
    var box = el("div", "work__media");
    var src = item.billede || (item.youtube ? "https://i.ytimg.com/vi/" + item.youtube + "/hqdefault.jpg" : "");
    if (src) {
      var img = el("img");
      img.src = src;
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = function () {
        box.removeChild(img);
        box.classList.add("work__media--tile", "tile--" + (item.typer[0] || "video"));
        box.appendChild(el("span", "work__platform", item.youtube ? "YouTube" : (item.platform || item.sted)));
      };
      box.appendChild(img);
    } else {
      box.classList.add("work__media--tile", "tile--" + (item.typer[0] || "video"));
      box.appendChild(el("span", "work__platform", item.platform || item.sted));
    }
    return box;
  }

  items.forEach(function (item) {
    var li = el("li", "work");
    li.dataset.types = item.typer.join(" ");

    li.appendChild(media(item));

    var body = el("div", "work__body");
    var meta = el("p", "work__meta");
    meta.appendChild(el("span", "work__where", item.sted));
    item.typer.forEach(function (t) {
      meta.appendChild(el("span", "tag tag--" + t, TYPE_NAMES[t] || t));
    });
    body.appendChild(meta);
    body.appendChild(el("h3", "work__title", item.titel));
    body.appendChild(el("p", "work__text", item.tekst));

    if (item.link) {
      var a = el("a", "work__link", item.knap || "Se projektet");
      a.href = item.link;
      a.target = "_blank";
      a.rel = "noopener";
      // Tæller klik på projektet i GoatCounter
      a.setAttribute("data-goatcounter-click", "projekt: " + item.titel);
      body.appendChild(a);
    }
    li.appendChild(body);
    list.appendChild(li);
  });

  // Filtre
  var buttons = document.querySelectorAll(".filter");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.dataset.filter;
      buttons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      list.querySelectorAll(".work").forEach(function (w) {
        w.hidden = !(f === "alle" || w.dataset.types.split(" ").indexOf(f) > -1);
      });
    });
  });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
