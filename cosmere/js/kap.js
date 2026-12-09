/* Cosmere – Kapiteltexte: Registry (COS.kap / COS.abs) und Darstellung der Blöcke.
   Datenformat: plan/cosmere/DATENFORMAT.md. Kapitel-id = Unterpunkt-id in nav.js (z. B. "erschaffung"). */
window.COS = window.COS || {K:{}};
COS.kap = function(set, o){ (COS.K[set] = COS.K[set] || {})[o.id] = o; };
COS.abs = function(set, id, arr){ var k = (COS.K[set] || {})[id]; if(k) k.abschnitte = k.abschnitte.concat(arr); };

(function(){
  var AK = {A1:["1","1 Aktion"], A2:["2","2 Aktionen"], A3:["3","3 Aktionen"], FREI:["F","Freie Aktion"], REAKT:["R","Reaktion"], PASSIV:["∞","Immer aktiv"], SPEZ:["S","Sonderaktivierung"], OPP:["O","Opportunity"], KOMP:["K","Complication"]};
  function ak(k){ var a = AK[k]; return a ? '<span class="ak ' + k + '" title="' + a[1] + '">' + a[0] + "</span>" : ""; }
  function inl(s){
    return esc(s).replace(/\{ERA([12])\}/g, '<span class="era e$1">Ära $1</span>').replace(/\{(A1|A2|A3|FREI|REAKT|PASSIV|SPEZ|OPP|KOMP)\}/g, function(m, k){ return ak(k); })
      .replace(/\{W:(\w+)\} ?([^\s,·<]*)/g, '<span class="nw"><img class="wg" src="img/wogen/$1.webp" alt="">$2</span>').replace(/\{O:(\w+)\} ?([^\s,·<]*)/g, '<span class="nw"><img class="wg og" src="img/orden/$1-glyphe.webp" alt="">$2</span>').replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
  }
  function bl(arr){ arr = arr || [];
    if(arr[0] && arr[0].t === "figur" && arr[0].lage === "f" && !arr[0].x){ var j = -1; arr.forEach(function(b, i){ if(j < 0 && b && b.t === "leute" && !b.h && b.x.every(function(o){ return !o.img; })) j = i; });
      if(j > 0){ arr = arr.slice(); arr[0] = Object.assign({}, arr[0], {x:arr[j].x}); arr.splice(j, 1); } }
    return arr.map(blk).join(""); }
  /* Bilder eines Abschnitts werden in den Text eingewoben: neben langen Absätzen (abwechselnd rechts/links), breite als Banner */
  function figH(o, cls){ return '<figure class="kib ' + cls + (o.tr ? " tr" : "") + '"><img loading="lazy" src="' + o.src + '" width="' + o.w + '" height="' + o.h + '" alt="" onclick="zoom(\'' + o.gross + '\')"></figure>'; }
  function mitBildern(arr, L){
    arr = arr || []; if(!L || !L.length || arr.some(function(x){ return x && (x.t === "unmade" || x.t === "pantheon" || x.t === "metallkunst" || x.t === "sprengselreigen" || x.t === "sprengselseite"); })) return bl(arr);
    var out = arr.map(blk), slots = [], vor = {}, seite = 0;
    arr.forEach(function(b, i){ if(typeof b === "string" && b.length > 220 && i + 1 < arr.length + 1) slots.push(i); });
    var rest = [];
    var breit = L.filter(function(o){ return o.r > 1.7; }), norm = L.filter(function(o){ return o.r <= 1.7; });
    norm.forEach(function(o, k){
      var sl = slots.length ? slots[Math.min(slots.length - 1, Math.floor((k + .5) * slots.length / norm.length))] : -1;
      if(sl < 0 || vor[sl]) { rest.push(o); return; }
      vor[sl] = o.r < .9 ? "p" : o.r > 1.25 ? "q" : "s"; vor[sl] = [vor[sl] + " " + (seite++ % 2 ? "l" : "r"), o];
    });
    breit.forEach(function(o){ rest.push(o); });
    var res = out.map(function(h, i){ return vor[i] ? figH(vor[i][1], vor[i][0]) + h : h; });
    if(rest.length){
      var ban = rest.map(function(o){ return figH(o, "m"); }).join(""), pos = 0;
      for(var i = 0; i < arr.length; i++){ if(typeof arr[i] === "string" || arr[i].t === "ul") { pos = i + 1; break; } }
      res.splice(pos, 0, '<div class="kibm">' + ban + "</div>");
    }
    return res.join("");
  }
  window.kapMix = mitBildern;
  function blk(b){
    if(typeof b === "string") return "<p>" + inl(b) + "</p>";
    switch(b.t){
      case "h": return "<h3>" + inl(b.x) + "</h3>";
      case "h4": return "<h4>" + inl(b.x) + "</h4>";
      case "ul": return "<ul>" + b.x.map(function(x){ return "<li>" + inl(x) + "</li>"; }).join("") + "</ul>";
      case "ol": return "<ol>" + b.x.map(function(x){ return "<li>" + inl(x) + "</li>"; }).join("") + "</ol>";
      case "dl": return '<dl class="kdl">' + b.x.map(function(x){ return "<dt>" + inl(x[0]) + "</dt><dd>" + inl(x[1]) + "</dd>"; }).join("") + "</dl>";
      case "box": return '<aside class="kbox">' + (b.h ? "<h4>" + inl(b.h) + "</h4>" : "") + bl(b.b) + "</aside>";
      case "brief": return '<div class="kbr' + (b.art ? " " + b.art : "") + '">' + (b.k ? '<div class="kbrk">' + inl(b.k) + "</div>" : "") + (b.n ? "<h4>" + inl(b.n) + "</h4>" : "") + (b.u ? '<div class="kbru">' + inl(b.u) + "</div>" : "") + '<div class="kbrt">' + inl(b.x).replace(/\n\n/g, '<span class="vlp"></span>').replace(/\n/g, "<br>") + "</div>" + (b.sig ? '<div class="kbrs">' + inl(b.sig) + "</div>" : "") + "</div>";
      case "vl": return '<blockquote class="kvl">' + inl(b.x).replace(/\n\n/g, '<span class="vlp"></span>').replace(/\n/g, "<br>") + "</blockquote>";
      case "zitat": return '<blockquote class="kzit' + (b.art ? " " + b.art : "") + '">' + inl(b.x).replace(/\n\n/g, "<br><br>") + (b.wer ? "<cite>" + inl(b.wer) + "</cite>" : "") + "</blockquote>";
      case "tbl": return '<div class="ktbl' + (b.w ? " w" + (b.w == 2 ? " eq" : "") : "") + '">' + (b.h ? "<h4>" + inl(b.h) + "</h4>" : "") + "<table><thead><tr>" + b.head.map(function(x){ return "<th>" + inl(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        b.rows.map(function(r){ return "<tr>" + r.map(function(c){ return "<td>" + inl(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      case "talent": return '<div class="ktal"' + (b.id ? ' id="tal-' + b.id + '"' : "") + '><div class="kth">' + (b.ico ? '<img class="tico" src="img/' + b.ico + '.webp" alt="">' : "") + '<b>' + inl(b.n) + "</b>" + (b.akt ? ak(b.akt) : "") + (b.vor ? '<span class="vor">' + inl(b.vor) + "</span>" : "") + "</div>" + (b.fl ? '<p class="fl">' + inl(b.fl) + "</p>" : "") + bl(b.b) + "</div>";
      case "karte": return '<div class="ktal kkarte" id="kar-' + String(b.n).toLowerCase().replace(/[^a-z0-9]+/g, "-") + '"><div class="kth"><b>' + inl(b.n) + "</b>" + (b.k ? '<span class="vor">' + inl(b.k) + "</span>" : "") + "</div>" + bl(b.b) + "</div>";
      case "roshar": return '<div class="rs"><div class="rsh" onclick="rsBlitz()"><div class="rsb" style="background-image:url(img/' + b.bild + '.webp)"></div><div class="rsw"></div><div class="rsl"></div>' +
          b.monde.map(function(m, i){ return '<span class="rsm m' + i + '" style="--c:' + m[1] + '"><i></i><em>' + esc(m[0]) + "</em></span>"; }).join("") +
          '<div class="rst"><em>' + esc(b.en) + '</em><h1>Eine Welt aus Stürmen und Krieg</h1></div><img class="rse" src="img/' + b.einband + '.webp" alt="" onclick="event.stopPropagation();zoom(this.src)"></div>' +
          '<div class="rsx">' + b.text.map(function(t){ return "<p>" + inl(t) + "</p>"; }).join("") + '</div><div class="rsq">— ' + esc(b.zit.replace(/^— ?/, "")) + "</div>" +
          '<div class="rsp">' + b.tafeln.map(function(t, i){ return '<div class="rsa' + (i ? "" : " on") + '" tabindex="0" onmouseenter="rsOn(this)" onclick="rsOn(this)" onfocus="rsOn(this)" style="background-image:url(img/' + t.img + '.webp)"><span class="rsn">' + inl(t.n) + '</span><div class="rsc"><b>' + inl(t.n) + "</b><p>" + inl(t.b) + "</p></div></div>"; }).join("") + "</div>" +
          '<div class="rsg">' + b.biome.map(function(x){ return '<figure onclick="zoom(\'img/' + x + '.webp\')"><img loading="lazy" src="img/' + x + '.webp" alt=""></figure>'; }).join("") + "</div></div>";
      case "herolde": return '<div class="hrd"><div class="hrs"><div class="hrf"><img src="" alt=""></div><div class="hri"><em>Herold</em><h3></h3><b></b><div class="hrt"></div></div></div><div class="hrl">' +
          b.x.map(function(o, i){ return '<button type="button" class="' + (i ? "" : "on") + '" onmouseenter="hrSel(this)" onclick="hrSel(this)" onfocus="hrSel(this)" data-n="' + esc(o.n) + '" data-hl="' + esc(o.hl) + '" data-tg="' + esc(o.tg.join("|")) + '" data-img="' + o.img + '"><img loading="lazy" src="img/' + o.img + '.webp" alt=""><span>' + esc(o.n) + "</span></button>"; }).join("") + "</div></div>";
      case "zeitstrahl": return zeitstrahl(b);
      case "bestiarium": return bestiarium(b);
      case "buehne": return buehne(b);
      case "sternkarte": return sternkarte(b);
      case "reise": return reise(b);
      case "unmade": return unmadeKreis(b);
      case "pantheon": return pantheon(b);
      case "metallkunst": return metallkunst(b);
      case "dossier": return dossier(b);
      case "orden": return '<div class="kord">' + b.x.map(function(o){ return '<a class="ko' + (o.np ? " np" : "") + '" style="--c:' + o.c + '" onclick="kapZu(\'' + o.id + '\')"><span class="kob" style="background-image:url(img/orden/' + o.id + '-bild.webp)"></span><span class="koz" style="background-image:url(img/orden/' + o.id + '-zeichen.webp)"></span>' + (o.np ? "" : '<span class="kos" style="background-image:url(img/orden/' + o.id + '-spren.webp)"></span>') + (o.np ? '<span class="konp">' + esc(o.np) + "</span>" : "") + '<span class="kot"><b>' + esc(o.n) + "</b><span>" + esc(o.sp) + "</span><small>" + o.su.split(" · ").map(function(x){ return '<span class="nw">' + inl(x) + "</span>"; }).join(" · ") + "</small><i>" + inl(o.mo) + "</i></span></a>"; }).join("") + "</div>";
      case "wogen": if(b.verborgen) return ""; return '<div class="kwog">' + b.x.map(function(o){ return '<a class="kw" onclick="kapZu(\'' + o.id + '\')"><span class="kwb" style="background-image:url(img/wogen/' + o.id + '-bild.webp)"></span><img class="kwg" src="img/wogen/' + o.id + '.webp" alt=""><span class="kwt"><b>' + esc(o.n) + "</b><small>" + esc(o.att) + "</small><i>" + inl(o.kurz) + "</i><span>" + inl(o.or) + "</span></span></a>"; }).join("") + "</div>";
      case "dinge": return '<div class="kdg' + (b.art ? " " + b.art : "") + '" style="--sp:' + (b.sp || 3) + '">' + b.x.map(function(o){
          return '<div class="kd' + (o.lage === "l" ? " l" : "") + '"' + (o.hl && o.n ? ' id="st-' + String(o.n).toLowerCase().replace(/[^a-z0-9äöüß]+/g, "-") + '"' : "") + '>' + (o.bild ? '<div class="kdb"><img src="img/gegenstaende/' + o.bild + '.webp" alt="" loading="lazy"></div>' : (b.art === "waffen" ? '<div class="kdb leer"></div>' : "")) +
            '<div class="kdk"><div class="kdh"><b>' + inl(o.n) + "</b>" + (o.hl ? '<span class="kdhl">' + inl(o.hl) + "</span>" : "") + "</div>" + (o.k ? '<div class="kdu">' + inl(o.k) + "</div>" : "") +
            (o.w ? '<dl class="kdw">' + o.w.map(function(r){ return "<dt>" + inl(r[0]) + "</dt><dd>" + inl(r[1]) + "</dd>"; }).join("") + "</dl>" : "") +
            (o.tg ? '<div class="kltg">' + o.tg.map(function(t){ return "<span>" + inl(t) + "</span>"; }).join("") + "</div>" : "") +
            (o.b == null ? "" : typeof o.b === "string" ? "<p>" + inl(o.b) + "</p>" : bl(o.b)) + "</div></div>"; }).join("") + "</div>";
      case "glos": return '<div class="kgl" style="--sp:' + (b.sp || 2) + '">' + b.x.map(function(r){ return '<div class="kgi' + (r[2] ? " mitb" : "") + '">' + (r[2] ? '<i class="kgb"><img src="img/' + r[2] + '.webp" alt="" loading="lazy"></i>' : "") + "<b>" + inl(r[0]) + "</b><p>" + inl(r[1]) + "</p></div>"; }).join("") + "</div>";
      case "sprengselreigen": return sprengselReigen(b);
      case "sprengselseite": return sprengselSeite(b);
      case "kacheln": return '<div class="kkg' + (b.art ? " " + b.art : "") + '" style="--sp:' + (b.sp || b.x.length) + '">' + b.x.map(function(o){ return '<div class="kki">' + (o.img ? '<img src="img/' + o.img + '.webp" alt="">' : "") + (o.n != null ? '<span class="kkn">' + inl(String(o.n)) + "</span>" : "") + (o.k ? '<span class="kkk">' + inl(o.k) + "</span>" : "") + (o.b ? "<p>" + inl(o.b) + "</p>" : "") + "</div>"; }).join("") + "</div>";
      case "steckbrief": return '<div class="ksb' + (b.img ? "" : " ohne") + '">' + (b.img ? '<div class="ksbi" style="background-image:url(img/' + b.img + '.webp);background-position:' + (b.pos || "50% 40%") + '"></div>' : "") + '<div class="ksbt">' + (b.k ? '<div class="ksbk">' + inl(b.k) + "</div>" : "") + (b.auf ? '<p class="ksba">' + inl(b.auf) + "</p>" : "") + (b.f ? '<div class="ksbf">' + b.f.map(function(x){ return "<div><small>" + inl(x[0]) + "</small><span>" + inl(x[1]) + "</span></div>"; }).join("") + "</div>" : "") + "</div></div>";
      case "figur":
        var fq = b.lage || "s";
        return '<div class="fgh ' + fq + (b.kl ? " kl" : "") + (b.img ? "" : " ohne") + '">' + (b.img ? '<div class="fghi"><img src="img/' + b.img + '.webp" alt=""></div>' : "") + '<div class="fght">' + (b.k ? '<div class="fghk">' + inl(b.k) + "</div>" : "") + (b.auf ? '<p class="fgha">' + inl(b.auf) + "</p>" : "") +
          (b.f ? '<dl class="fghf">' + b.f.map(function(x){ return "<div><dt>" + inl(x[0]) + "</dt><dd>" + inl(x[1]) + "</dd></div>"; }).join("") + "</dl>" : "") +
          (b.x ? '<div class="fghx">' + b.x.map(function(o){ return "<div><h5>" + inl(o.n) + "</h5><p>" + inl(o.b) + "</p></div>"; }).join("") + "</div>" : "") +
          (b.v ? '<div class="fghv"><span>Verbunden mit</span>' + b.v.map(function(x){ return '<a onclick="location.hash=\'' + x[0] + '\'">' + inl(x[1]) + "</a>"; }).join("") + "</div>" : "") + "</div></div>";
      case "laufbahn": return '<ol class="fgz">' + b.x.map(function(o){ return "<li>" + (o.img ? '<img class="fgzi" src="img/' + o.img + '.webp" alt="" loading="lazy">' : "") + "<b>" + inl(o.n) + "</b>" + bl(Array.isArray(o.b) ? o.b : [o.b]) + "</li>"; }).join("") + "</ol>";
      case "leute": if(b.sp || b.q || b.art || b.x.some(function(o){ return o.hl || o.tg || o.m || o.w || Array.isArray(o.b); })) return blk(Object.assign({}, b, {t:"leutek"}));
        return (b.h ? '<h4 class="fgph">' + inl(b.h) + "</h4>" : "") + (b.auf ? '<p class="fgpa">' + inl(b.auf) + "</p>" : "") + '<div class="fgp">' + b.x.map(function(o){ return '<div class="fgpp' + (o.img ? " mi" : "") + '">' + (o.img ? '<img src="img/' + o.img + '.webp" alt="" loading="lazy">' : "") + "<div><b>" + inl(o.n) + "</b>" + (o.r ? "<em>" + inl(o.r) + "</em>" : "") + "<p>" + inl(o.b) + "</p></div></div>"; }).join("") + "</div>";
      case "patron":
        var stf = function(S){ if(!S) return ""; var drei = S.x[0].length > 2; return '<div class="fgks' + (drei ? " p" : "") + '">' + (S.h ? "<i>" + inl(S.h) + "</i>" : "") + '<div class="fgkr">' + S.x.map(function(r){ return '<div><small>Tier ' + r[0] + "</small>" + (drei ? '<span class="fgkk">' + r[1].split(", ").map(function(k){ return "<u>" + k + "</u>"; }).join("") + "</span><b>" + inl(r[2]) + "</b>" : "<b>" + inl(r[1]) + "</b>") + "</div>"; }).join("") + "</div></div>"; };
        return '<section class="fgk"><header><span>Als Patron</span>' + (b.risiko ? '<em>' + inl(b.risiko) + "</em>" : "") + "</header>" + (b.auf ? '<p class="fgka">' + inl(b.auf) + "</p>" : "") + '<div class="fgkg"><div class="fgkz"><h5>Ziele</h5>' + b.ziele.map(function(z){ return "<p><b>" + inl(z[0]) + "</b>" + inl(z[1]) + "</p>"; }).join("") + '</div><div class="fgkv"><h5>Vorteil</h5>' + b.vorteile.map(function(v){ return '<div class="fgkvi">' + (b.vorteile.length > 1 ? "<b>" + inl(v.n) + "</b>" : "") + bl(Array.isArray(v.b) ? v.b : [v.b]) + stf(v.stufen) + (v.liste ? '<ul>' + v.liste.map(function(x){ return "<li>" + inl(x) + "</li>"; }).join("") + "</ul>" : "") + "</div>"; }).join("") + "</div></div>" +
          (b.mentor ? '<footer><span>Mentor für</span>' + b.mentor.map(function(m){ return "<b>" + inl(m) + "</b>"; }).join("") + "</footer>" : "") + "</section>";
      case "lm": return '<aside class="lgm">' + (b.e ? '<img class="lgmi" src="img/mb/legacy-' + b.e + '.webp" alt="">' : "") + '<div class="lgmk"><span>PC-Vermächtnis</span><b>' + inl(b.n) + "</b></div>" + bl(b.b) + "</aside>";
      case "zs": return '<aside class="lgz"><div class="lgzk"><span>Zeitsprung-Verbindung</span>' + (b.n ? "<b>" + inl(b.n) + "</b>" : "") + "</div>" + bl(b.b) + "</aside>";
      case "ablauf": return '<div class="lga' + (b.eh ? " eins" : "") + '" style="background-image:url(img/' + b.bg + '.webp)">' + (b.eh ? [0] : [1, 2]).map(function(e){ return '<div class="lgas e' + e + '"><div class="lgae">' + (b.eh || (e === 1 ? "Ära 1 · 1024 NR" : "Ära 2 · 345 NK")) + "</div>" + b.x.filter(function(o){ return b.eh || o.era === e; }).map(function(o){
          return '<a class="lgac" onclick="location.hash=\'' + b.r + o.i + '\'"><small>Kapitel ' + o.k + " · Stufe " + o.s + "</small><b>" + inl(o.n) + "</b><p>" + inl(o.b) + "</p></a>"; }).join("") + "</div>"; }).join("") + "</div>";
      case "erbe": return '<div class="lge">' + b.x.map(function(o){ return '<div class="lgec" id="erbe-' + o.e + '"><div class="lgeh"><img src="img/mb/legacy-' + o.e + '.webp" alt=""><div><b>' + inl(o.n) + "</b>" + (o.v ? "<small>" + inl(o.v) + "</small>" : "") + "</div></div><p>" + inl(o.b) + "</p>" +
          '<h5>Fragen an den Charakter</h5><ul>' + o.f.map(function(x){ return "<li>" + inl(x) + "</li>"; }).join("") + "</ul>" +
          (o.x ? "<h5>Zusätzliche Expertise</h5><p>" + inl(o.x) + "</p>" : "") +
          (o.l ? "<h5>Startbelohnung</h5>" + (o.lh ? "<p>" + inl(o.lh) + "</p>" : "") + o.l.map(function(r){ return '<p class="lgel"><b>' + inl(r[0]) + ".</b> " + inl(r[1]) + "</p>"; }).join("") : "") + "</div>"; }).join("") + "</div>";
      case "unt": return '<div class="lgu' + (b.gespr ? " g" : "") + '"><div class="lguh"><span>' + (b.gespr ? "Gespräch" : "Unternehmung") + "</span><b>" + inl(b.n) + "</b>" + (b.ziel ? "<em>" + inl(b.ziel) + "</em>" : "") + "</div>" + (b.b ? '<div class="lgub">' + bl(b.b) + "</div>" : "") +
          (b.x ? '<div class="lgux">' + b.x.map(function(o){ return '<div><b>' + inl(o[0]) + "</b><p>" + inl(o[1]) + "</p></div>"; }).join("") + "</div>" : "") +
          (b.oc ? '<div class="lguo"><p>' + ak("OPP") + "<span>" + inl(b.oc[0]) + "</span></p><p>" + ak("KOMP") + "<span>" + inl(b.oc[1]) + "</span></p></div>" : "") +
          (b.e || b.m ? '<div class="lgue">' + (b.e ? '<div class="e"><h5>Erfolg</h5><p>' + inl(b.e) + "</p></div>" : "") + (b.m ? '<div class="m"><h5>Misserfolg</h5><p>' + inl(b.m) + "</p></div>" : "") + "</div>" : "") + "</div>";
      case "ock": return '<div class="lgk">' + (b.n ? "<h5>" + inl(b.n) + "</h5>" : "") + "<p>" + ak("OPP") + "<span>" + inl(b.x[0]) + "</span></p><p>" + ak("KOMP") + "<span>" + inl(b.x[1]) + "</span></p></div>";
      case "plan": return '<figure class="lgkarte"><img src="img/' + b.src + '.webp" alt="" onclick="zoom(this.src)" loading="lazy"></figure>';
      case "modgrid": return '<div class="fgmg">' + b.x.map(function(o){ o.t = "modul"; o.klein = 1; return blk(o); }).join("") + "</div>";
      case "modul": var mx = function(a){ var c = /\(([^)]*)\)$/.exec(a[0]), n = c ? a[0].slice(0, c.index).trim() : a[0]; return '<div class="gwx">' + ak(a[1]) + "<p><b>" + inl(n) + ".</b>" + (c ? ' <span class="gwc">' + inl(c[1]) + "</span>" : "") + " " + inl(a[2]).replace(/\n/g, "<br>") + "</p></div>"; };
        return '<div class="fgmo' + (b.klein ? " k" : "") + '"' + (b.c ? ' style="--mc:' + b.c + '"' : "") + (b.id ? ' id="mo-' + b.id + '"' : "") + '><div class="fgmol">' + (b.m ? '<i style="background-image:url(img/start/metall-' + b.m + '.webp)"></i>' : "") + '<div class="fgmok"><b>' + inl(b.n) + "</b>" + (b.k || b.tag ? "<small>" + inl(b.k || "") + (b.tag ? '<span class="fgmt">' + inl(b.tag) + "</span>" : "") + "</small>" : "") + "</div>" + (b.b ? "<p>" + inl(b.b) + "</p>" : "") +
          (b.emp ? '<div class="fgme"><em>Passt zu</em>' + b.emp.split(", ").map(function(x){ return "<span>" + inl(x) + "</span>"; }).join("") + "</div>" : "") + '</div><div class="fgmor gwr">' +
          (b.r ? '<ul class="fgmr">' + b.r.map(function(x){ return "<li>" + inl(x) + "</li>"; }).join("") + "</ul>" : "") +
          (b.merk ? "<h5>Merkmale</h5>" + b.merk.map(function(f){ return '<p class="gwm">' + (b.klein && f[0] === b.n ? "" : "<b>" + inl(f[0]) + ".</b> ") + inl(f[1]).replace(/\n/g, "<br>") + "</p>"; }).join("") : "") +
          (b.akt ? "<h5>Aktionen</h5>" + b.akt.map(mx).join("") : "") +
          (b.oc ? '<h5>Opportunities und Complications</h5><div class="gwx">' + ak("OPP") + "<p><b>Opportunity.</b> " + inl(b.oc[0]) + '</p></div><div class="gwx">' + ak("KOMP") + "<p><b>Complication.</b> " + inl(b.oc[1]) + "</p></div>" : "") + "</div></div>";
      case "haken": return (b.h ? '<h4 class="fgph">' + inl(b.h) + "</h4>" : "") + '<div class="fgag">' + b.x.map(function(o, i){ return '<div class="fgak"><span>' + (i + 1) + "</span><b>" + inl(o[0]) + "</b><p>" + inl(o[1]) + "</p></div>"; }).join("") + "</div>";
      case "w6":
        var pip = function(n){ var P = {1:[[50,50]],2:[[28,28],[72,72]],3:[[26,26],[50,50],[74,74]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[26,26],[74,26],[50,50],[26,74],[74,74]],6:[[28,24],[72,24],[28,50],[72,50],[28,76],[72,76]]}; return '<svg viewBox="0 0 100 100"><rect x="5" y="5" width="90" height="90" rx="18"/>' + P[n].map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="9"/>'; }).join("") + "</svg>"; };
        return '<div class="fgw6">' + (b.h ? '<div class="fgw6h">' + inl(b.h) + "</div>" : "") + '<div class="fgw6g">' + b.x.map(function(t, i){ return '<div class="fgw6c">' + pip(i + 1) + "<p>" + inl(t) + "</p></div>"; }).join("") + "</div></div>";
      case "bildreihe": return '<div class="fgbr">' + b.x.map(function(o){ var src = typeof o === "string" ? o : o.src; return '<img' + (o.f ? ' class="f"' : "") + ' src="img/' + src + '.webp" alt="" loading="lazy" onclick="zoom(this.src)" onload="this.style.flexGrow=this.naturalWidth/this.naturalHeight">'; }).join("") + "</div>";
      case "aufstellung": return '<div class="kauf">' + b.x.map(function(o){ return '<figure><img src="img/' + o.src + '.webp" alt="" loading="lazy"><figcaption>' + inl(o.n) + "</figcaption></figure>"; }).join("") + "</div>";
      case "regkarte": return '<div class="rk"><div class="rkseg' + (b.x.length > 1 ? "" : " aus") + '">' + b.x.map(function(tb, i){ return '<button class="' + (i ? "" : "on") + '" onclick="rkTab(this,' + i + ')">' + inl(tb.n) + "</button>"; }).join("") + "</div>" + b.x.map(function(tb, i){
          return '<div class="rkp' + (i ? "" : " on") + (tb.hoch ? " hoch" : "") + (tb.unten ? " unten" : "") + '"><div class="rkm"><img src="img/' + tb.map + '.webp" alt="">' + tb.pins.map(function(o){
            return '<a class="rkpin' + (o.ort ? " ort" : "") + (o.l ? " li" : "") + (o.y > .55 ? " ob" : "") + '" data-id="' + o.id + '" style="left:' + (o.x * 100) + "%;top:" + (o.y * 100) + '%" onclick="' + (o.go ? "location.hash=\'" + o.go + "\'" : "kapZu(\'" + o.id + "\')") + '"><i style="background-image:url(img/' + o.ico + '.webp)"></i><b>' + inl(o.n) + '</b><span class="rkpop"><span class="rkpi" style="background-image:url(img/' + o.img + '.webp)"></span><span class="rkpt"><em>' + inl(o.n) + "</em><span>" + inl(o.auf) + '</span><small>' + (o.go ? "Zum Schauplatz →" : "Zur Region →") + '</small></span></span></a>'; }).join("") + '</div><div class="rkl">' + tb.liste.map(function(g){
            return "<h4>" + inl(g.h) + "</h4>" + g.x.map(function(o){ return '<a class="rkli" onclick="' + (o.go ? "location.hash=\'" + o.go + "\'" : "kapZu(\'" + o.id + "\')") + '" onmouseenter="rkHi(this,1)" onmouseleave="rkHi(this,0)" data-id="' + o.id + '"><i style="background-image:url(img/' + o.img + '.webp)"></i><span><b>' + inl(o.n) + "</b><small>" + inl(o.k) + "</small></span></a>"; }).join(""); }).join("") + "</div></div>"; }).join("") + "</div>";
      case "metalle": return '<div class="kwm">' + b.x.map(function(g){ return '<div class="kwmg"><div class="kwml"><b>' + inl(g.h) + "</b>" + (g.k ? "<span>" + inl(g.k) + "</span>" : "") + "</div>" + g.m.map(function(o){
          return '<div class="kwmc"><div class="kwmb" style="background-image:url(img/start/metall-' + o.img + '.webp)">' + (o.era ? '<span class="era e' + o.era + '">Ära ' + o.era + "</span>" : "") + '</div><div class="kwmt"><b>' + inl(o.n) + "</b>" + (o.k ? "<em>" + inl(o.k) + "</em>" : "") + (o.tg ? '<div class="kwmtg">' + o.tg.map(function(x){ return "<span>" + inl(x) + "</span>"; }).join("") + "</div>" : "") + "<p>" + inl(o.b) + "</p></div></div>"; }).join("") + "</div>"; }).join("") + "</div>";
      case "glyk": return '<div class="kgk" style="--sp:' + (b.sp || 5) + '">' + b.x.map(function(o){ return '<div class="kgc">' + (o.bg ? '<span class="kgcb" style="background-image:url(img/' + o.bg + '.webp)"></span>' : "") + '<img class="kgcg" src="img/' + o.gl + '.webp" alt=""><b>' + inl(o.n) + "</b>" + (o.sub ? "<em>" + inl(o.sub) + "</em>" : "") + "<p>" + inl(o.b) + "</p>" + (o.tg ? '<div class="kgct">' + o.tg.map(function(t){ return "<span>" + inl(t) + "</span>"; }).join("") + "</div>" : "") + "</div>"; }).join("") + "</div>";
      case "bild": return '<figure class="kfig ' + (b.r || "r") + '"><img src="img/' + b.src + '.webp" alt="">' + (b.x ? "<figcaption>" + inl(b.x) + "</figcaption>" : "") + "</figure>";
      case "ereignis": return '<div class="kev' + (b.neg ? " neg" : "") + '"><div class="kevk"><span class="kevt">' + (b.neg ? "Negatives Ereignis" : "Positives Ereignis") + '</span><b>' + inl(b.n) + '</b><div class="kevs">' + b.s.map(function(x){ return '<span class="kevf">' + x + "</span>"; }).join("") + '</div><i>' + inl(b.x) + "</i></div>" + (b.b ? '<div class="kevb">' + bl(b.b) + "</div>" : "") + "</div>";
      case "skala": return '<div class="kska">' + (b.h ? "<h4>" + inl(b.h) + "</h4>" : "") + b.x.map(function(r, i){ return '<div class="kskr" style="--st:' + (r[3] != null ? r[3] : i) + '"><span class="ksk1">' + inl(r[0]) + '</span><b>' + inl(r[1]) + "</b><span>" + inl(r[2]) + "</span></div>"; }).join("") + "</div>";
      case "netz": return '<div class="knetz" style="background-image:linear-gradient(180deg,rgba(14,22,44,.55),rgba(14,22,44,.18) 30%,rgba(14,22,44,.30)),url(img/' + b.bg + '.webp)">' + (b.h ? "<h4><span>" + inl(b.h) + "</span></h4>" : "") + '<div class="knz">' + b.x.map(function(sp, i){
          return '<div class="knc"><div class="kn0"><em>Spur ' + (i + 1) + "</em><b>" + inl(sp[0][0]) + "</b><p>" + inl(sp[0][1]) + "</p></div>" + sp[1].map(function(c){ return '<div class="kn1"><b>' + inl(c[0]) + "</b><p>" + inl(c[1]).replace(/\(↔ ([^)]+)\)/g, '<span class="knx">↔ $1</span>') + "</p></div>"; }).join("") + "</div>"; }).join("") + "</div></div>";
      case "stat": return '<div class="kstat" id="st-' + String(b.n).toLowerCase().replace(/[^a-z0-9äöüß]+/g, "-") + '"><div class="ksh"><b>' + inl(b.n) + "</b><span>" + inl(b.tier ? "Tier " + b.tier + " " : "") + inl(b.rolle || "") + (b.typ ? " – " + inl(b.typ) : "") + "</span></div>" + (b.img ? '<img class="ksimg" loading="lazy" alt="" src="img/' + b.img + '.webp">' : "") +
          '<div class="ksat">' + [["Physical", "str", "phy", "spd"], ["Cognitive", "int", "cog", "wil"], ["Spiritual", "awa", "spi", "pre"]].map(function(g){
            var A = ["str","spd","int","wil","awa","pre"], nm = {str:"STR",spd:"SPD",int:"INT",wil:"WIL",awa:"AWA",pre:"PRE"};
            return '<div class="ksg"><i>' + g[0] + "</i><span><em>" + nm[g[1]] + "</em><b>" + b.att[g[1]] + "</b></span><span class=\"ksd\"><em>DEF</em><b>" + b.def[g[2]] + "</b></span><span><em>" + nm[g[3]] + "</em><b>" + b.att[g[3]] + "</b></span></div>"; }).join("") + "</div>" +
          '<div class="ksl">' + [["Health", b.hp], ["Focus", b.focus], ["Investiture", b.inv], ["Deflect", b.deflect], ["Movement", b.move], ["Senses", b.senses]].filter(function(r){ return r[1] != null && r[1] !== ""; }).map(function(r){ return "<p><b>" + r[0] + ":</b> " + inl(String(r[1])) + "</p>"; }).join("") +
          (b.skills || []).map(function(x){ return "<p>" + inl(x) + "</p>"; }).join("") + (b.lang ? "<p><b>Languages:</b> " + inl(b.lang) + "</p>" : "") + "</div>" +
          (b.features && b.features.length ? '<h5>Features</h5>' + b.features.map(function(f){ return "<p><b>" + inl(f[0]) + ".</b> " + inl(f[1]) + "</p>"; }).join("") : "") +
          (b.actions && b.actions.length ? '<h5>Actions</h5>' + b.actions.map(function(a){ return "<p>" + (a[1] ? inl("{" + a[1] + "}") + " " : "") + "<b>" + inl(a[0]) + ".</b> " + inl(a[2]).replace(/\n/g, "<br>") + "</p>"; }).join("") : "") +
          (b.b ? bl(b.b) : "") + "</div>";
      case "gegner":
        var GR = {Minion:"minion", Rival:"rival", Boss:"boss"}, AN = {str:"STR",spd:"SPD",int:"INT",wil:"WIL",awa:"AWA",pre:"PRE"};
        return '<div class="gw ' + (GR[b.rolle] || "") + '"' + (b.id ? ' id="gg-' + b.id + '"' : "") + '><div class="gwk"><span class="gwt" title="Tier"><i>Tier</i>' + b.tier + '</span><div><b>' + inl(b.n) + '</b><span><em>' + b.rolle + "</em> · " + inl(b.typ) + "</span></div></div>" +
          '<div class="gwb"><div class="gwl"><div class="gwa">' + [["Körperlich","str","phy","spd"],["Kognitiv","int","cog","wil"],["Spirituell","awa","spi","pre"]].map(function(g){
            return '<div><i>' + g[0] + '</i><span><em>' + AN[g[1]] + "</em><b>" + b.att[g[1]] + '</b></span><span class="d"><em>DEF</em><b>' + b.def[g[2]] + "</b></span><span><em>" + AN[g[3]] + "</em><b>" + b.att[g[3]] + "</b></span></div>"; }).join("") + "</div>" +
          '<div class="gwv"><span class="hp"><em>Gesundheit</em><b>' + inl(String(b.hp).replace(/ \(.*/, "")) + "</b><small>" + inl((String(b.hp).match(/\((.*)\)/) || ["",""])[1]) + '</small></span><span><em>Fokus</em><b>' + b.focus + '</b></span><span class="inv"><em>Investiture</em><b>' + (b.inv || 0) + "</b></span></div>" +
          '<dl class="gwd">' + [["Deflect", b.deflect], ["Bewegung", b.move], ["Sinne", b.senses], ["Immun", b.immun], ["Körperlich", b.fk && b.fk.k], ["Kognitiv", b.fk && b.fk.g], ["Spirituell", b.fk && b.fk.s], ["Surges", b.fk && b.fk.w], ["Metallkünste", b.fk && b.fk.m], ["Sprachen", b.lang]].filter(function(r){ return r[1]; }).map(function(r){ return "<dt>" + r[0] + "</dt><dd>" + inl(r[1]) + "</dd>"; }).join("") + "</dl>" + (b.img ? '<img class="gwi" loading="lazy" alt="" src="img/' + b.img + '.webp">' : "") + "</div>" +
          '<div class="gwr">' + (b.merk && b.merk.length ? "<h5>Merkmale</h5>" + b.merk.map(function(f){ return '<p class="gwm"><b>' + inl(f[0]) + ".</b> " + inl(f[1]) + "</p>"; }).join("") : "") +
          (b.akt && b.akt.length ? "<h5>Aktionen</h5>" + b.akt.map(function(a){ var c = /\(([^)]*)\)$/.exec(a[0]), n = c ? a[0].slice(0, c.index).trim() : a[0];
            return '<div class="gwx">' + ak(a[1]) + "<p><b>" + inl(n) + ".</b>" + (c ? ' <span class="gwc">' + inl(c[1]) + "</span>" : "") + " " + inl(a[2]).replace(/\n/g, "<br>") + "</p></div>"; }).join("") : "") +
          (b.oc ? '<h5>Opportunities und Complications</h5><div class="gwx">' + ak("OPP") + "<p><b>Opportunity.</b> " + inl(b.oc[0]) + '</p></div><div class="gwx">' + ak("KOMP") + "<p><b>Complication.</b> " + inl(b.oc[1]) + "</p></div>" : "") + "</div></div></div>";
      case "reiche": return '<div class="kreiche">' + b.x.map(function(o){ return '<div class="krei r-' + o.r + '"><div class="kreih"><b>' + inl(o.n) + "</b><small>" + inl(o.en || "") + "</small></div>" +
          '<div class="kreia">' + o.att.map(function(a){ return "<span>" + inl(a) + "</span>"; }).join("") + "</div>" + '<div class="kreis">' + o.sk.map(function(a){ return "<span>" + inl(a) + "</span>"; }).join("") + "</div>" +
          '<dl>' + o.w.map(function(r){ return "<dt>" + inl(r[0]) + "</dt><dd>" + inl(r[1]) + "</dd>"; }).join("") + "</dl></div>"; }).join("") + "</div>";
      case "att": return '<div class="katt r-' + b.r + '">' + (b.img ? '<img class="kati" src="img/' + b.img + '.webp" alt="" loading="lazy">' : "") + '<div class="kath"><span class="katk">' + esc(b.kurz) + '</span><b>' + inl(b.n) + "</b><small>" + inl(b.k) + "</small></div>" + bl(b.b) +
          (b.fx ? '<div class="katfx"><h5>Betroffene Werte</h5>' + b.fx.map(function(x){ return "<span>" + inl(x) + "</span>"; }).join("") + "</div>" : "") + "</div>";
      case "pool": return '<div class="kpool">' + b.x.map(function(o){ return '<div class="kpo r-' + o.r + '"><div class="kpoh"><small>' + inl(o.k) + "</small><b>" + inl(o.n) + '</b></div><div class="kpof">' + inl(o.f) + "</div>" + bl(o.b) + "</div>"; }).join("") + "</div>";
      case "skill": return '<div class="kskl r-' + b.r + '" id="skl-' + b.n.toLowerCase().replace(/\s+/g, "-") + '"><div class="ksklh"><b>' + inl(b.n) + '</b><span class="ksa">' + inl(b.a) + "</span></div>" + bl(b.b) +
          (b.gv ? '<div class="kgv"><h5>Vorteil verschaffen, indem du …</h5><ul>' + b.gv.map(function(x){ return "<li>" + inl(x) + "</li>"; }).join("") + "</ul></div>" : "") + "</div>";
      case "bsp": return '<div class="kbsp">' + b.x.map(function(o){ return '<div class="kbs r-' + o.r + '"><div class="kbsh"><span class="ksa">' + inl(o.s) + '</span><span class="kdc">SG ' + o.dc + "</span></div><p class=\"kbsa\">" + inl(o.a) + '</p><div class="kbsg"><div class="e"><h5>Erfolg</h5><p>' + inl(o.e) + '</p></div><div class="m"><h5>Misserfolg</h5><p>' + inl(o.m) + '</p></div><div class="o"><h5>' + ak("OPP") + ' Opportunity</h5><p>' + inl(o.o) + '</p></div><div class="k"><h5>' + ak("KOMP") + " Complication</h5><p>" + inl(o.k) + "</p></div></div></div>"; }).join("") + "</div>";
      case "raster": return '<div class="kras' + (b.art ? " " + b.art : "") + '" style="--sp:' + (b.sp || 2) + '">' + bl(b.x) + "</div>";
      case "tore": return '<div class="ktore" style="--sp:' + b.x.length + '">' + b.x.map(function(o){ return '<a class="kto" onclick="kapZu(\'' + o.id + '\')"><span class="ktob" style="background-image:url(img/' + o.img + '.webp);background-position:' + (o.pos || "50% 30%") + '"></span><span class="ktot"><small>' + inl(o.k) + "</small><b>" + inl(o.n) + "</b>" + (o.era ? inl(o.era) : "") + "<i>" + inl(o.b) + "</i></span></a>"; }).join("") + "</div>";
      case "reihe": return '<div class="kreihe">' + b.x.map(function(o){ if(o.g) return '<span class="krg">' + inl(o.g) + "</span>"; return '<a class="krf" onclick="kapEl(\'kul-' + o.id + '\')"><span class="krb"><img src="img/' + o.img + '.webp" alt="" loading="lazy"></span><b>' + inl(o.n) + "</b></a>"; }).join("") + "</div>";
      case "kultur": return '<div class="kkul' + (b.img ? "" : " ohne") + '" id="kul-' + b.id + '">' + (b.img ? '<div class="kkf"><img src="img/' + b.img + '.webp" alt="" loading="lazy"></div>' : "") +
          '<div class="kkm"><div class="kkh"><b>' + inl(b.n) + "</b>" + (b.era ? inl(b.era) : "") + (b.k ? "<small>" + inl(b.k) + "</small>" : "") + "</div>" + bl(b.b) + "</div>" +
          '<aside class="kka">' + (b.namen ? '<h5>Namen</h5><div class="kkn2">' + b.namen.split(", ").map(function(n){ return "<span>" + esc(n) + "</span>"; }).join("") + "</div>" : "") + (b.clan ? '<h5>Koloss-Clans</h5><div class="kkn2">' + b.clan.split(", ").map(function(n){ return "<span>" + esc(n) + "</span>"; }).join("") + "</div>" : "") + '<h5>Expertise</h5>' + bl(b.exp) + "</aside></div>";
      case "pfad": return '<div class="kpfad"><div class="kpfb" style="background-image:url(img/' + b.bg + '.webp)">' + (b.fig ? '<img src="img/' + b.fig + '.webp" alt="">' : "") + '</div><div class="kpft"><span class="kpfk">' + inl(b.k || "Heroischer Pfad") + "</span>" + bl(b.b) + (b.sk ? '<div class="kpfs"><em>Startskill</em><b>' + inl(b.sk) + "</b></div>" : "") + "</div>" +
          (b.spez ? '<div class="kpfsp">' + b.spez.map(function(o){ return '<a onclick="kapEl(\'sp-' + o.id + '\')"><b>' + inl(o.n) + (o.era ? ' {ERA' + o.era + "}" : "").replace(/\{ERA(\d)\}/, '<span class="era e$1">Ära $1</span>') + "</b><span>" + inl(o.b) + "</span></a>"; }).join("") + "</div>" : "") + "</div>";
      case "spezkopf": return '<div class="kspez" id="sp-' + b.id + '"><b>' + inl(b.n) + '</b><span>' + inl(b.k || "Spezialisierung") + "</span></div>";
      case "ttree": var C = b.cols || 3, R = b.x.reduce(function(m, o){ return Math.max(m, o.r); }, 0) + 1, P = {}; b.x.forEach(function(o){ P[o.id] = o; });
        return '<div class="ktree c' + C + '" style="--rows:' + R + ';--rh:' + (b.rh || 128) + 'px;--cols:' + C + '">' + (b.n ? "<h4>" + inl(b.n) + "</h4>" : "") + '<div class="ktf"><svg viewBox="0 0 ' + C + " " + R + '" preserveAspectRatio="none">' +
          b.x.map(function(o){ return (o.von || []).map(function(v){ var a = P[v]; return '<path d="M' + (a.c + .5) + " " + (a.r + .5) + " C" + (a.c + .5) + " " + (a.r + 1) + " " + (o.c + .5) + " " + (o.r) + " " + (o.c + .5) + " " + (o.r + .5) + '"' + (o.oder ? ' class="oder"' : "") + "/>"; }).join(""); }).join("") + "</svg>" +
          b.x.map(function(o){ return '<a class="ktn' + (o.key ? " key" : "") + '" style="left:' + ((o.c + .5) / C * 100) + "%;top:calc(" + o.r + ' * var(--rh))" onclick="kapEl(\'tal-' + o.id + '\')"><span class="ktnh">' + ak(o.akt) + "<b>" + inl(o.n) + "</b></span>" + (o.vor ? '<span class="vor">' + inl(o.vor) + "</span>" : "") + "<span>" + inl(o.b) + "</span></a>"; }).join("") + "</div></div>";
      case "statg": return '<div class="kstatg">' + bl(b.x) + "</div>";
      case "leutek": return '<div class="klg' + (b.q ? " q" : "") + (b.art ? " " + b.art : "") + '" style="--sp:' + (b.sp || 3) + '">' + b.x.map(function(o){
          return '<div class="klt' + (o.m ? " m" : "") + '"><div class="klb"><img src="img/' + o.img + '.webp" alt="" loading="lazy"></div><div class="klk"><div class="kdh"><b>' + inl(o.n) + "</b>" + (o.hl ? '<span class="kdhl">' + inl(o.hl) + "</span>" : "") + "</div>" + (o.k ? '<div class="kdu">' + inl(o.k) + "</div>" : "") +
            (o.w ? '<dl class="kdw">' + o.w.map(function(r){ return "<dt>" + inl(r[0]) + "</dt><dd>" + inl(r[1]) + "</dd>"; }).join("") + "</dl>" : "") +
            (o.tg ? '<div class="kltg">' + o.tg.map(function(t){ return "<span>" + inl(t) + "</span>"; }).join("") + "</div>" : "") +
            (o.b == null ? "" : typeof o.b === "string" ? "<p>" + inl(o.b) + "</p>" : bl(o.b)) + "</div></div>"; }).join("") + "</div>";
      case "band": return '<div class="kband"' + (b.h ? ' style="--bh:' + b.h + 'px"' : "") + '>' + b.x.map(function(i){ return '<img src="img/' + i + '.webp" alt="" loading="lazy">'; }).join("") + "</div>";
      case "fluss":
        var fk=function(k){ if(!k) return "<div></div>"; return '<div class="kfk'+(k.ende?" ende":"")+(k.start?" start":"")+'">'+(k.start?'<em>Start</em>':"")+(k.ende?'<em>Ende</em>':"")+'<b>'+inl(k.n)+'</b><p>'+inl(k.b)+'</p>'+(k.x?'<ul>'+k.x.map(function(y){return "<li>"+inl(y)+"</li>";}).join("")+'</ul>':"")+'</div>'; };
        return '<div class="kfluss" style="background-image:linear-gradient(180deg,rgba(14,22,44,.55),rgba(14,22,44,.18) 30%,rgba(14,22,44,.30)),url(img/'+b.bg+'.webp)">'+(b.h?'<h4><span>'+inl(b.h)+'</span></h4>':"")+b.z.map(function(r){
          if(r.m) return '<div class="kfr kfm">'+fk(r.m)+'</div>';
          if(r.l||r.r) return '<div class="kfr">'+fk(r.l)+fk(r.r)+(r.quer?'<span class="kfq"><i>'+r.quer+'</i></span>':"")+'</div>';
          return '<div class="kfv"><svg viewBox="0 0 100 10" preserveAspectRatio="none">'+(r.e?'<path class="e" d="'+r.e+'"/>':"")+(r.f?'<path class="f" d="'+r.f+'"/>':"")+'</svg>'+
            (r.pf||[]).map(function(x){return '<span class="kfp '+x[1]+'" style="left:'+x[0]+'%"></span>';}).join("")+
            (r.lab||[]).map(function(x){return '<span class="kfl '+x[2]+'" style="left:'+x[0]+'%">'+x[1]+'</span>';}).join("")+'</div>';
        }).join("")+'</div>';
      case "mrad": window.__MR = b; var qa = ["Physisch","Mental","Zeitlich","Verstärkung"];
        return '<div class="kmb a" id="kmb"><button class="kmbv" onclick="mradVoll()" aria-label="Vollbild"><svg viewBox="0 0 24 24"><path class="o" d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path class="z" d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg><em>Vollbild</em></button><div class="kmbt"><span class="on" onclick="mradArt(\'a\')">Allomantie</span><span onclick="mradArt(\'f\')">Feruchemie</span></div><div class="kmbr" onmouseleave="mradL()"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="27.5"/><g class="xa"><line x1="12" y1="12" x2="88" y2="88"/><line x1="88" y1="12" x2="12" y2="88"/></g><g class="xf"><line x1="50" y1="2" x2="50" y2="98"/><line x1="2" y1="50" x2="98" y2="50"/></g></svg>' +
          qa.map(function(q, i){ return '<span class="kmbq q' + i + '" data-a="' + q + '" data-f="' + ["Physisch","Kognitiv","Hybrid","Spirituell"][i] + '">' + q + "</span>"; }).join("") +
          b.m.map(function(m){ return '<a class="kmbc" data-id="' + m.id + '" style="--c:' + m.c + '" onmouseenter="mradH(\'' + m.id + '\')" onclick="kapZu(\'' + m.id + '\')"><i style="background-image:url(img/start/metall-' + m.img + '.webp)"></i><b>' + esc(m.n) + "</b></a>"; }).join("") +
          '<div class="kmbm"><div class="kmbi"></div></div></div></div>';
      case "metallrad": return '<div class="kmr">' + b.x.map(function(w){ var r = w.art === "a";
        var svg = '<svg viewBox="0 0 100 100" class="kmrl"><circle cx="50" cy="50" r="40" /><circle cx="50" cy="50" r="26" />' + (r ? '<line x1="14" y1="14" x2="86" y2="86"/><line x1="86" y1="14" x2="14" y2="86"/>' : '<line x1="50" y1="4" x2="50" y2="96"/><line x1="4" y1="50" x2="96" y2="50"/>') + "</svg>";
        return '<div class="kmrw ' + w.art + '"><h4>' + inl(w.n) + "</h4><div class=\"kmrc\">" + svg + w.q.map(function(q, i){ return '<span class="kmq q' + i + '">' + esc(q) + "</span>"; }).join("") +
          w.m.map(function(m){ var a = (m.a - 90) * Math.PI / 180, x = 50 + m.r * Math.cos(a), y = 50 + m.r * Math.sin(a);
            return '<a class="kmm' + (m.r ? "" : " gott") + '" style="left:' + x.toFixed(2) + "%;top:" + y.toFixed(2) + '%" onclick="kapZu(\'' + m.id + '\')"><i style="background-image:url(img/start/metall-' + m.img + '.webp)"></i><b>' + esc(m.n) + "</b><em>" + inl(m.w) + "</em></a>"; }).join("") + "</div>" + (w.leg ? '<div class="kmleg">' + inl(w.leg) + "</div>" : "") + "</div>"; }).join("") + "</div>";
      case "igrid": window.__IGD = window.__IGD || {}; b.S = {cat:"", rng:"", tr:"", srt:"", view:b.art === "a" ? "l" : "k", q:""}; __IGD[b.id] = b;
        return '<div class="ig ' + b.art + '" id="ig-' + b.id + '"><div class="igbar" id="igbar-' + b.id + '">' + igBar(b) + '</div><div class="igb" id="igb-' + b.id + '">' + igBody(b) + "</div></div>";
      case "kits": return '<div class="kkit">' + b.x.map(function(k){ return '<div class="kki2"><div class="kkh"><b>' + inl(k.n) + '</b>' + (k.de ? "<em>" + inl(k.de) + "</em>" : "") + '</div><dl>' +
          [["Waffen", k.w], ["Rüstung", k.r], ["Ausrüstung", k.a]].map(function(r){ return "<dt>" + r[0] + "</dt><dd>" + inl(r[1]) + "</dd>"; }).join("") +
          '</dl><div class="kkc">' + (k.c ? '<span><i>Ära 1</i><b>' + inl(k.c[0]) + ' bx</b></span><span><i>Ära 2</i><b>' + inl(k.c[1]) + ' bx</b></span>' : '<span class="kein">Kein Startgeld</span>') + "</div>" +
          (k.h ? '<div class="kkb"><b>' + inl(k.h[0]) + "</b><p>" + inl(k.h[1]) + "</p></div>" : "") + "</div>"; }).join("") + "</div>";
      case "muenzen": return '<div class="kmz' + (b.img ? " mi" : "") + '">' + (b.img ? '<div class="kmzi"><img src="img/' + b.img + '.webp" alt=""></div>' : "") + b.x.map(function(m){ return '<div class="kmzc"><div class="kmzw"><b>' + inl(m.w) + "</b><small>bx</small></div><h4>" + inl(m.n) + "</h4><p>" + inl(m.t) + '</p><div class="kmzs">' + (m.s || []).map(function(x){ return "<span>" + inl(x) + "</span>"; }).join("") + "</div></div>"; }).join("") + "</div>";
      case "mtab": return '<div class="kmt"><div class="kmth"><span></span><span>Metall</span><span>Allomantie</span><span>Feruchemie</span></div>' + b.x.map(function(m){
          return '<a class="kmtr" onclick="kapZu(\'' + m.id + '\')"><i style="background-image:url(img/start/metall-' + m.img + '.webp)"></i><span class="kmtn"><b>' + esc(m.n) + "</b><small>" + esc(m.en) + "</small></span>" +
            [m.a, m.f].map(function(x){ return '<span class="kmtx"><span>' + inl(x[0]) + '</span><small><span class="nm">' + esc(x[1]) + "</span> · " + inl(x[2]) + "</small></span>"; }).join("") + "</a>"; }).join("") + "</div>";
      case "stacheln": return '<div class="kst">' + (b.h ? '<div class="ksth"><h3>' + inl(b.h) + "</h3>" + (b.x ? "<p>" + inl(b.x) + "</p>" : "") + "</div>" : "") +
        b.reihen.map(function(r){ return '<div class="kstr"><div class="kstt"><b>' + esc(r.t) + "</b><span>" + inl(r.u) + '</span></div><div class="kstg">' + r.x.map(function(m){ var T = (window.MTHEMA || {})[m[0]] || {c:"200,200,200"};
          return '<a class="kstk" style="--sc:' + T.c + '"' + (b.ziel ? ' onclick="go(\'' + b.ziel + '\')"' : "") + '><span class="kstm"><svg class="ksts" viewBox="0 0 40 300" aria-hidden="true"><defs><linearGradient id="kg-' + m[0] + '" x1="0" x2="1"><stop offset="0" stop-color="rgba(255,255,255,.9)"/><stop offset=".45" stop-color="rgb(' + T.c + ')"/><stop offset="1" stop-color="rgba(0,0,0,.6)"/></linearGradient></defs><path d="M8 0h24l-3 14h-4l-2 10l-3 276l-3-276l-2-10h-4z" fill="url(#kg-' + m[0] + ')"/></svg><i style="background-image:url(img/start/metall-' + m[1] + '.webp)"></i></span><b>' + esc(m[2]) + "</b><em>" + inl(m[3]) + "</em>" + (m[4] ? "<small>" + inl(m[4]) + "</small>" : "") + "</a>"; }).join("") + "</div></div>"; }).join("") +
        (b.regeln ? '<div class="kstx">' + b.regeln.map(function(r){ return "<div><b>" + inl(r[0]) + "</b><span>" + inl(r[1]) + "</span></div>"; }).join("") + "</div>" : "") + "</div>";
      case "kueb": return kueb(b);
      case "mkopf": return '<div class="kmk"><i style="background-image:url(img/' + (b.ico || "start/metall-" + b.img) + '.webp)"></i><div class="kmkt">' + [["a",(b.k || [])[0] || "Allomantie",b.a],["f",(b.k || [])[1] || "Feruchemie",b.f]].map(function(x){ return '<div class="kmka ' + x[0] + '"><em>' + x[1] + "</em><b>" + inl(x[2][0]) + "</b><small>" + inl(x[2][1]) + "</small></div>"; }).join("") + "</div>" + (b.paar ? '<a class="kmkp" onclick="kapZu(\'' + b.paar[0] + '\')"><em>Paarmetall</em><i style="background-image:url(img/start/metall-' + b.paar[2] + '.webp)"></i><b>' + esc(b.paar[1]) + "</b></a>" : "") + "</div>";
      case "mart": return '<div class="kmart ' + b.art + '"><div class="kmah"><span>' + (b.art === "a" ? "Allomantie" : "Feruchemie") + "</span>" + (b.p ? pgl(window.__kapBuch || "mb-handbook", b.p) : "") + "</div>" + bl(b.b) + "</div>";
      case "mkraft": return '<div class="kmkr"><div class="kmkh"><b>' + inl(b.n) + "</b>" + ak(b.akt) + '<span class="dau">' + inl(b.d) + "</span></div>" + bl(b.b) + "</div>";
      case "mtal": return '<div class="kmtl">' + (b.h ? "<h4>" + inl(b.h) + "</h4>" : "") + b.x.map(function(o){ return '<div class="kmti' + (o.von ? " sub" : "") + '"' + (o.von > 1 ? ' style="margin-left:' + (22 * o.von) + 'px"' : "") + '><div class="kmtih"><b>' + inl(o.n) + "</b>" + ak(o.akt) + (o.vor ? '<span class="vor">' + inl(o.vor) + "</span>" : "") + "</div>" + (typeof o.b === "string" ? "<p>" + inl(o.b) + "</p>" : bl(o.b)) + "</div>"; }).join("") + "</div>";
      case "spalten": return '<div class="ksp">' + b.x.map(function(c){ return "<div>" + bl(c) + "</div>"; }).join("") + "</div>";
      case "baum": return '<div class="kbaum"><h4>' + inl(b.n) + "</h4>" + b.x.map(function(r){ return '<div class="kbn">' + ak(r[0]) + "<b>" + inl(r[1]) + "</b>" + (r[2] ? '<span class="vor">' + inl(r[2]) + "</span>" : "") + (r[3] ? "<span>" + inl(r[3]) + "</span>" : "") + "</div>"; }).join("") + "</div>";
    }
    return "";
  }

  /* Filterbare Gegenstands-Ansicht (Waffen, Rüstungen, Ausrüstung): Karten oder Tabelle */
  function igBase(t){ return String(t).replace(/ ?\[.*$/, "").replace(/^Unique.*/, ""); }
  function igFilter(b){ var S = b.S, q = (S.q || "").toLowerCase();
    var r = b.items.filter(function(o){
      if(S.cat && o.cat !== S.cat) return false;
      if(b.art === "a" && !S.cat && !q && o.nur) return false;
      if(S.rng === "n" && !(o.rng === "n" && !o.fw)) return false;
      if(S.rng === "f" && !(o.rng === "f" && !o.fw)) return false;
      if(S.rng === "g" && !o.fw) return false;
      if(S.tr && (o.tr || []).concat(o.ex || []).map(igBase).indexOf(S.tr) < 0) return false;
      if(q && (o.n + " " + (o.en || "") + " " + (o.b || "")).toLowerCase().indexOf(q) < 0) return false;
      return true; });
    var k = S.srt; if(k) r = r.slice().sort(function(a, c){ return k === "n" ? a.n.localeCompare(c.n, "de") : k === "p" ? (a.pn - c.pn) : k === "g" ? (a.wn - c.wn) : 0; });
    return r; }
  function igChip(b, k, v, lab){ return '<span class="' + (b.S[k] === v ? "on" : "") + '" onclick="igSet(\'' + b.id + "','" + k + "','" + v + '\')">' + lab + "</span>"; }
  function igBar(b){ var h = "", S = b.S;
    if(b.cats) h += '<div class="igr1">' + igChip(b, "cat", "", "Alle") + b.cats.map(function(c){ return igChip(b, "cat", c[0], inl(c[1])); }).join("") + "</div>";
    if(b.art === "w") h += '<div class="igr1 s">' + igChip(b, "rng", "", "Nah und Fern") + igChip(b, "rng", "n", "Nahkampf") + igChip(b, "rng", "f", "Fernkampf") + igChip(b, "rng", "g", "Feuerwaffen") + "</div>";
    var ctl = "";
    if(b.art !== "a"){
      var tr = {}; b.items.forEach(function(o){ (o.tr || []).concat(o.ex || []).forEach(function(t){ var x = igBase(t); if(x) tr[x] = 1; }); });
      ctl += '<label>Eigenschaft <select onchange="igSet(\'' + b.id + "','tr',this.value)\"><option value=\"\">alle</option>" + Object.keys(tr).sort().map(function(x){ return '<option' + (S.tr === x ? " selected" : "") + ">" + x + "</option>"; }).join("") + "</select></label>" +
        '<label>Sortierung <select onchange="igSet(\'' + b.id + "','srt',this.value)\">" + [["", "wie im Buch"], ["n", "Name"], ["p", "Preis"], ["g", "Gewicht"]].map(function(x){ return '<option value="' + x[0] + '"' + (S.srt === x[0] ? " selected" : "") + ">" + x[1] + "</option>"; }).join("") + "</select></label>" +
        '<span class="igv">' + igChip(b, "view", "k", "Karten") + igChip(b, "view", "t", "Tabelle") + "</span>";
    } else ctl += '<input type="search" placeholder="Suchen …" value="' + esc(S.q) + '" oninput="igQ(\'' + b.id + "',this.value)\">";
    return h + '<div class="igr2">' + ctl + "</div>"; }
  function igTr(b, o){ return (o.tr || []).map(function(t){ var k = igBase(t); return '<span class="igt' + (b.S.tr === k ? " on" : "") + '"' + (k ? ' onclick="igSet(\'' + b.id + "','tr','" + k + '\')" title="Nur Einträge mit dieser Eigenschaft"' : "") + ">" + inl(t) + "</span>"; }).join(""); }
  function igEx(b, o){ return (o.ex || []).map(function(t){ var k = igBase(t); return '<span class="ige' + (b.S.tr === k ? " on" : "") + '"' + (k ? ' onclick="igSet(\'' + b.id + "','tr','" + k + '\')" style="cursor:pointer" title="Nur Einträge mit dieser Eigenschaft"' : "") + ">" + inl(t) + "</span>"; }).join(""); }
  function igBody(b){ var L = igFilter(b), S = b.S, w = b.art === "w", a = b.art === "a";
    if(!L.length) return '<div class="igleer">Nichts gefunden.</div>';
    if(a) return '<div class="igz">' + L.map(function(o){ return '<div class="igzr' + (o.nur ? " nur" : "") + '"><div class="igzn"><b>' + inl(o.n) + "</b>" + (o.en ? "<em>" + inl(o.en) + "</em>" : "") + '</div><div class="igzt">' + (o.b ? inl(o.b) : (o.nur ? "nur zur Ausschmückung, keine eigenen Regeln" : "")) + '</div><div class="igzw">' + inl(o.w) + '</div><div class="igzp">' + inl(o.p) + "</div></div>"; }).join("") + "</div>";
    if(S.view === "t"){
      var hd = w ? ["Name", "Skill", "Schaden", "Reichweite", "Eigenschaften", "Mit Expertise", "Gewicht", "Preis"] : ["Name", "Deflect", "Eigenschaften", "Mit Expertise", "Gewicht", "Preis"];
      return '<div class="ktbl igt2 w"><table><thead><tr>' + hd.map(function(x){ return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>" + L.map(function(o){
        var c = w ? [o.sk, o.m ? o.m[0] + " " + o.m[1] : "—", o.rt, igTr(b, o) || "—", igEx(b, o) || "—", o.w, o.p] : [o.m[0], igTr(b, o) || "—", igEx(b, o) || "—", o.w, o.p];
        return "<tr><td><b>" + inl(o.n) + "</b>" + (o.era ? " " + inl("{ERA" + o.era + "}") : "") + "</td>" + c.map(function(x){ return "<td>" + (typeof x === "string" && x.indexOf("<span") === 0 ? x : inl(x)) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>"; }
    return '<div class="igg">' + L.map(function(o){
      return '<div class="igc' + (o.img ? (o.wide ? " wd" : "") : " ni") + '">' + (o.img ? '<div class="igi"><img src="img/gal/mb-handbook/full/' + o.img + '.webp" alt="" loading="lazy"></div>' : "") +
        '<div class="igk"><div class="igh"><b>' + inl(o.n) + "</b>" + (o.en ? "<em>" + inl(o.en) + "</em>" : "") + (o.era ? inl(" {ERA" + o.era + "}") : "") + (o.nur ? '<span class="ignur">nur als Belohnung</span>' : "") + "</div>" +
        '<div class="igm">' + (w ? '<span class="igd"><b>' + inl(o.m ? o.m[0] : "—") + "</b><small>" + esc(o.m ? o.m[1] || "" : "") + "</small></span><span class=\"igrg\">" + inl(o.rt) + "</span>" + (o.sk ? '<span class="igsk">' + inl(o.sk) + "</span>" : "") : '<span class="igd def"><small>Deflect</small><b>' + inl(o.m[0]) + "</b></span>") + "</div>" +
        '<div class="igtr">' + (igTr(b, o) || '<span class="igk0">keine Eigenschaften</span>') + "</div>" +
        (o.ex && o.ex.length ? '<div class="igtr x"><i>mit Expertise</i>' + igEx(b, o) + "</div>" : "") +
        (o.b ? '<p class="igp">' + inl(o.b) + "</p>" : "") +
        '<div class="igf"><span>' + inl(o.w) + "</span><b>" + inl(o.p) + "</b></div></div></div>"; }).join("") + "</div>"; }
  window.igSet = function(id, k, v){ var b = __IGD[id]; b.S[k] = (k !== "view" && b.S[k] === v) ? "" : v; document.getElementById("igbar-" + id).innerHTML = igBar(b); document.getElementById("igb-" + id).innerHTML = igBody(b); };
  window.igQ = function(id, v){ var b = __IGD[id]; b.S.q = v; document.getElementById("igb-" + id).innerHTML = igBody(b); };
  window.kapBl = bl; window.kapInl = inl;
  /* Darstellung eines Kapitels: Seitenleiste (Abschnitte) + alle Abschnitte flach untereinander */
  window.kapHtml = function(K, buch, akt){
    window.__kapBuch = buch; window.__kapK = K;
    var V = K.abschnitte.filter(function(a){ return a.voll; });
    var A = K.abschnitte.filter(function(a){ return !a.voll; });
    var gef = A.filter(function(x){ return x.id === akt; })[0], land = !gef, act = gef || A[0];
    if(!land) V = [];
    var vorn = V.map(function(a){ return '<section class="kab kvoll" id="kab-' + a.id + '">' + bl(a.b) + "</section>"; }).join("");
    var side = '<nav class="skap" id="skap"><button class="fold" title="Einklappen" onclick="kapFold()">‹</button>' +
      A.map(function(a){ return '<a data-id="' + a.id + '" class="' + (act && a.id === act.id ? "on" : "") + '" onclick="kapZu(\'' + a.id + '\')">' + (a.ico ? '<img class="sico" src="img/' + a.ico + '.webp" alt="">' : "") + esc(a.t.replace(/ ?\{ERA\d\}/g, "")) + "</a>"; }).join("") + "</nav>";
    var eins = A.length < 2;
    var zeig = A.length > 1 ? [act] : A;
    var benutzt = JSON.stringify(K) + JSON.stringify([window.MTHEMA, window.HTHEMA]);
    var ps = K.abschnitte.map(function(x){ return x.p; }).filter(function(p){ return p; });
    var extra = function(a){ if(!a.p || !window.abschnittBilder) return ""; var n = ps.filter(function(p){ return p > a.p; }).sort(function(x, y){ return x - y; })[0];
      return abschnittBilder(buch, a.p, n ? n - 1 : a.p + 2, benutzt); };
    var txt = zeig.map(function(a){
      if (eins) return '<section class="kab" id="kab-' + a.id + '">' + mitBildern(a.b, extra(a)) + "</section>";
      return '<section class="kab" id="kab-' + a.id + '"><h2>' + (a.ico ? '<img class="hico" src="img/' + a.ico + '.webp" alt="">' : "") + inl(a.t) + (a.p ? pgl(buch, a.p) : "") + "</h2>" + mitBildern(a.b, extra(a)) + "</section>";
    }).join("");
    if (land && V.length && A.length > 1){
      if (vorn.indexOf('class="kueb"') < 0) return vorn;
      var MAPS = [window.MTHEMA, window.OTHEMA, window.WTHEMA, window.GTHEMA, (window.HTHEMA || {})[location.hash.slice(1).split("/")[0]]].filter(Boolean);
      var ZI = {}; V.forEach(function(v){ (v.b || []).forEach(function(b){ (b.gruppen || []).forEach(function(g){ g.x.forEach(function(t){ if(t.ziel) ZI[t.ziel] = 1;
        if(t.kul) K.abschnitte.forEach(function(a){ if(JSON.stringify(a.b).indexOf('"id":"' + t.kul + '"') >= 0) ZI[a.id] = 1; }); }); }); }); });
      var R = A.filter(function(a){ return !ZI[a.id] && !MAPS.some(function(m){ return m[a.id]; }); });
      return vorn + (R.length ? '<div class="kregl"><h3>Regeln und Hintergrund</h3><div>' + R.map(function(a){ return '<a onclick="kapZu(\'' + a.id + '\')">' + inl(a.t) + "</a>"; }).join("") + "</div></div>" : "");
    }
    if (eins) return vorn + '<div class="kap ohne"><div class="ktext">' + txt + "</div></div>";
    return vorn + '<div class="kap' + (window.__kapZu ? " zu" : "") + '">' + side + '<div class="ktext">' + txt + "</div></div>";
  };
  function mrPos(){ var r = document.getElementById("kmb"); if(!r) return; var art = r.classList.contains("f") ? "f" : "a";
    __MR.m.forEach(function(m){ var p = m[art], e = r.querySelector('.kmbc[data-id="' + m.id + '"]'); if(!p){ e.style.left = "50%"; e.style.top = "50%"; return; } var a = (p[0] - 90) * Math.PI / 180; e.style.left = (50 + p[1] * Math.cos(a)).toFixed(2) + "%"; e.style.top = (50 + p[1] * Math.sin(a)).toFixed(2) + "%"; });
    [].forEach.call(r.querySelectorAll(".kmbq"), function(q){ q.textContent = q.dataset[art]; });
    if(document.documentElement.classList.contains("mob")){ r.classList.add("mob");
      __MR.m.forEach(function(m){ var p = m[art], e = r.querySelector('.kmbc[data-id="' + m.id + '"]'); e.style.left = e.style.top = "";
        if(!p){ e.style.order = 900; return; } var w = ((p[0] % 360) + 360) % 360, q = Math.floor(((w + (art === "f" ? 45 : 90)) % 360) / 90);
        e.style.order = q * 100 + 1 + Math.round(((w + (art === "f" ? 45 : 90)) % 90)); });
      [].forEach.call(r.querySelectorAll(".kmbq"), function(q, i){ q.style.order = i * 100; }); } }
  document.addEventListener("click", function(e){ var c = e.target.closest && e.target.closest(".kmb.mob .kmbc"); if(!c || window.__mrTap === c.dataset.id) return; window.__mrTap = c.dataset.id; e.preventDefault(); e.stopPropagation(); mradH(c.dataset.id); }, true);
  window.mradArt = function(art){ var r = document.getElementById("kmb"); r.classList.remove("a", "f"); r.classList.add(art); [].forEach.call(r.querySelectorAll(".kmbt span"), function(s, i){ s.classList.toggle("on", (i ? "f" : "a") === art); }); mrPos(); mradL(); };
  window.mradH = function(id){ var bt = document.body, MT = (window.MTHEMA || {})[id]; if(bt.classList.contains("ov") && MT){ bt.style.setProperty("--mta", "url(" + MT.a + ")"); bt.style.setProperty("--mcr", MT.c); } var r = document.getElementById("kmb"), m = __MR.m.filter(function(x){ return x.id === id; })[0], f = r.classList.contains("f");
    r.classList.add("hov"); [].forEach.call(r.querySelectorAll(".kmbc"), function(e){ e.classList.toggle("on", e.dataset.id === id); e.classList.toggle("pair", e.dataset.id === m.paar); });
    var A = '<div class="kmbk">Allomantie · ' + esc(m.ma) + "</div><p>" + inl(m.wa) + "</p>", F = '<div class="kmbk f">Feruchemie · ' + esc(m.mf) + "</div><p>" + inl(m.wf) + "</p>";
    var i = r.querySelector(".kmbi"); i.style.setProperty("--c", m.c);
    i.innerHTML = "<h3>" + esc(m.n) + '</h3><div class="kmbs">' + esc(m.en) + (m.paar ? " · Paar: " + esc(__MR.m.filter(function(x){ return x.id === m.paar; })[0].n) : " · Gottmetall") + "</div>" + (f ? F + A : A + F); };
  window.mradVoll = function(an){ var r = document.getElementById("kmb"); if(!r) return; var on = an == null ? !r.classList.contains("voll") : an;
    r.classList.toggle("voll", on); document.body.classList.toggle("mrvoll", on);
    try{ if(on && r.requestFullscreen && !document.fullscreenElement) r.requestFullscreen().catch(function(){}); if(!on && document.fullscreenElement) document.exitFullscreen(); }catch(e){} };
  document.addEventListener("fullscreenchange", function(){ var r = document.getElementById("kmb"); if(!document.fullscreenElement && r && r.classList.contains("voll")) mradVoll(false); });
  document.addEventListener("keydown", function(e){ var r = document.getElementById("kmb"); if(e.key === "Escape" && r && r.classList.contains("voll")){ e.stopImmediatePropagation(); e.preventDefault(); mradVoll(false); } }, true);
  window.addEventListener("hashchange", function(){ if(document.body.classList.contains("mrvoll")) mradVoll(false); });
  window.mradL = function(){ var r = document.getElementById("kmb"); if(!r) return; r.classList.remove("hov"); [].forEach.call(r.querySelectorAll(".kmbc"), function(e){ e.classList.remove("on", "pair"); }); r.querySelector(".kmbi").innerHTML = ""; };
  window.mradInit = function(){ if(document.getElementById("kmb")){ mrPos(); mradL(); } };
  window.rkTab = function(btn, i){ var r = btn.closest(".rk"); [].forEach.call(r.querySelectorAll(".rkseg button"), function(x, j){ x.classList.toggle("on", j === i); }); [].forEach.call(r.querySelectorAll(".rkp"), function(x, j){ x.classList.toggle("on", j === i); }); };
  window.rkHi = function(el, an){ var p = el.closest(".rkp").querySelector('.rkpin[data-id="' + el.dataset.id + '"]'); if(p) p.classList.toggle("hv", !!an); };
  window.kapZu = function(id){ var K = window.__kapK; if(!K || !K.abschnitte.some(function(a){ return a.id === id; })) return; var p = location.hash.slice(1).split("/"); p = p.slice(0, p[1] === "a" ? 4 : 3); location.hash = p.join("/") + "/" + id; };
  window.kapEl = function(id){ var e = document.getElementById(id);
    if(!e && window.__kapK){ var k = id.replace(/^(tal|sp)-/, ""), t = window.__kapK.abschnitte.filter(function(a){ return JSON.stringify(a.b).indexOf('"id":"' + k + '"') >= 0; })[0]; if(t){ window.__kapEl = id; kapZu(t.id); return; } }
    if(e){ scrollTo({top:e.getBoundingClientRect().top + scrollY - 120, behavior:"smooth"}); e.classList.remove("blink"); void e.offsetWidth; e.classList.add("blink"); } };
  /* Große Übersicht (Metalle, Orden, Wogen, Metallgeborene): Fensterkacheln ohne Seitenleiste */
  function finde(K, t, art){ var r = null; (K.abschnitte || []).forEach(function(a){ (a.b || []).forEach(function(b){ if(b && b.t === t && (!art || b.art === art) && !r) r = b; }); }); return r; }
  function kueb(b){
    var K = window.__kapK || {abschnitte:[]}, L = [], ohneEra = function(t){ return String(t || "").replace(/ ?\{ERA\d\}/g, ""); };
    if(b.art === "metalle") K.abschnitte.forEach(function(a){ var T = (window.MTHEMA || {})[a.id], m = (a.b || [])[0]; if(!T || !m || m.t !== "mkopf" || (b.nur && b.nur.indexOf(a.id) < 0)) return;
      L.push({id:a.id, n:ohneEra(a.t), en:T.en, img:T.a, ico:m.ico || "start/metall-" + m.img, rund:1, c:T.c, c2:T.c2, l:[[m.k ? m.k[0] : "Allomantie", m.a[0]], [m.k ? m.k[1] : "Feruchemie", m.f[0]]]}); });
    if(b.art === "orden") b.x.forEach(function(o){ var T = (window.OTHEMA || {})[o.id] || {c:"226,197,138"};
      L.push({id:o.id, n:T.de || o.n, en:"", img:"orden/" + o.id + "-bild", ico:"orden/" + o.id + "-glyphe", c:T.c, c2:T.c, np:o.np, l:[["Sprengsel", o.sp], ["Wogen", o.su]], mo:o.mo}); });
    if(b.art === "wogen"){ var w = finde(K, "wogen"); (w ? w.x : []).forEach(function(o){ var W = (window.WTHEMA || {})[o.id] || {o:[]}, O = window.OTHEMA || {};
      L.push({id:o.id, n:o.n, en:W.sub, img:"wogen/" + o.id + "-bild", frei:W.frei, ico:"wogen/" + o.id, c:(O[W.o[0]] || {c:"226,197,138"}).c, c2:(O[W.o[1]] || {c:"226,197,138"}).c, l:[["Attribut", o.att], ["Orden", o.or]], mo:o.kurz}); }); }
    if(b.art === "pfade"){ var HS = ((window.HTHEMA || {})[location.hash.slice(1).split("/")[0]]) || {};
      K.abschnitte.forEach(function(a){ var T = HS[a.id]; if(!T) return; var D = pfadDaten(a);
        L.push({id:a.id, n:a.t, en:"", img:T.img || (D.p && D.p.bg), fig:!T.img && D.p ? D.p.fig : null, c:T.c, c2:T.c, l:[["Startskill", D.sk], ["Spezialisierungen", D.sp.join(" · ")]]}); }); }
    if(b.art === "geborene") K.abschnitte.forEach(function(a){ var T = (window.GTHEMA || {})[a.id]; if(!T) return; var p = null; (a.b || []).forEach(function(x){ if(x && x.t === "pfad") p = x; });
      if(p) L.push({id:a.id, n:ohneEra(a.t), en:T.en, img:p.bg, fig:p.fig, c:T.c, c2:T.c2, l:[["Startskill", p.sk]]}); });
    if(b.art === "tiere"){
      var G = {}, ord = [], nr = 0, slug = function(n){ return String(n).toLowerCase().replace(/[^a-z0-9äöüß]+/g, "-"); };
      var add = function(g, t){ if(!G[g]){ G[g] = []; ord.push(g); } G[g].push(t); };
      var fuss = function(v){ return String(v || "").replace(/(\d+)\s*ft\./g, "$1 Fuß").replace(/\bfly\b/g, "Flug").replace(/\bswim\b/g, "Schwimmen").replace(/\s*\(.*$/, ""); };
      var de = function(s){ return String(s || "").replace(/Small Animal/g, "Kleines Tier").replace(/Medium Animal/g, "Mittelgroßes Tier").replace(/Large Animal/g, "Großes Tier").replace(/Special Companion/g, "Besonderer Gefährte").replace(/\baus dem\b/g, "aus"); };
      var walk = function(bs, sec){ (bs || []).forEach(function(x){ if(!x || typeof x !== "object") return;
        if(x.t === "gegner"){ nr++; add(x.tier ? "Tier " + x.tier : "Besondere Gefährten", {n:x.n, el:"gg-" + x.id, sec:sec, nr:nr, img:x.img, kopf:[x.tier ? "Tier " + x.tier : "", x.k || {Minion:"Scherge", Rival:"Rivale", Boss:"Boss"}[x.rolle], x.typ].filter(Boolean).join(" · "),
          w:[["Gesundheit", String(x.hp || "").split(" ")[0]], ["Bewegung", String(x.move || "").replace(/\s*\(.*$/, "")], ["Verteidigung", x.def ? [x.def.phy, x.def.cog, x.def.spi].join(" · ") : ""]]}); }
        if(x.t === "stat"){ nr++; add(x.tier ? "Tier " + x.tier : "Besondere Gefährten", {n:x.n, sec:sec, nr:nr, img:x.img, kopf:[x.tier ? "Tier " + x.tier : "", x.rolle, x.typ].filter(Boolean).join(" · "),
          w:[["Health", String(x.hp || "").split(" ")[0]], ["Bewegung", fuss(x.move)], ["Defense", x.def ? [x.def.phy, x.def.cog, x.def.spi].join(" · ") : ""]]}); }
        if(x.t === "dinge") x.x.forEach(function(o){ if(!o.hl || !/^(Tier \d|aus )/.test(o.hl)) return; var txt = JSON.stringify(o.b || ""), m = /^Tier (\d)/.exec(o.hl);
          var hp = (/\*\*Health\*\* (\d+)/.exec(txt) || [])[1], mv = (/\*\*Bewegung\*\* ([^·*"]+)/.exec(txt) || [])[1], df = txt.match(/Def (\d+)/g);
          nr++; add(m ? "Tier " + m[1] : "Abwandlungen", {n:o.n, sec:sec, nr:nr, img:(b.bilder || {})[o.n], kopf:o.hl, w:m ? [["Health", hp], ["Bewegung", fuss(mv)], ["Defense", df ? df.map(function(d){ return d.slice(4); }).join(" · ") : ""]] : []}); });
        ["x", "b"].forEach(function(f){ if(Array.isArray(x[f]) && x.t !== "dinge") walk(x[f], sec); }); }); };
      K.abschnitte.forEach(function(a){ if(!a.voll) walk(a.b, a.id); });
      return '<div class="kueb" data-stil="feldbuch"><div class="kuh"><div class="kuht">' + inl(b.h) + "</div></div>" + ord.map(function(g){
        return '<div class="kugr"><h3>' + esc(g) + '</h3><div class="kftg">' + G[g].map(function(t){
          return '<a class="kft' + (t.img ? "" : " ohne") + '" onclick="window.__kapEl=\'' + (t.el || "st-" + slug(t.n)) + "';kapZu('" + t.sec + "')" + '"><span class="kftb">' + (t.img ? '<img src="img/' + t.img + '.webp" alt="">' : "<i>" + esc(String(t.n).charAt(0)) + "</i>") + '</span><span class="kftt"><em>Nr. ' + (t.nr < 10 ? "0" : "") + t.nr + "</em><b>" + esc(t.n) + "</b><small>" + esc(de(t.kopf)) + "</small>" +
            (t.w.length ? '<span class="kftw">' + t.w.filter(function(w){ return w[1]; }).map(function(w){ return "<span><i>" + esc(w[0]) + "</i>" + esc(String(w[1]).trim()) + "</span>"; }).join("") + "</span>" : "") + "</span></a>"; }).join("") + "</div></div>"; }).join("") + "</div>";
    }
    if(b.gruppen){
      var kach = function(t, g){ var ziel = t.ziel, el = t.el || "", fr = g && g.frei;
        if(t.kul){ K.abschnitte.forEach(function(a){ if(JSON.stringify(a.b).indexOf('"id":"' + t.kul + '"') >= 0) ziel = a.id; }); el = "kul-" + t.kul; }
        if(t.kar) el = "kar-" + t.kar;
        return '<a class="kut' + (t.img ? "" : " leer") + '" style="--tc:' + (t.c || "226,197,138") + ";--tc2:" + (t.c || "226,197,138") + '" onclick="window.__kapEl=\'' + el + "';kapZu('" + ziel + "')" + '">' +
          (t.img ? (fr ? '<span class="kuf fig"><img src="img/' + t.img + '.webp" alt=""></span>' : '<span class="kuf" style="background-image:url(img/' + t.img + '.webp)"></span>') : '<span class="kuf leer"><i>' + esc(String(t.n).charAt(0)) + "</i></span>") +
          '<span class="kutx"><b>' + esc(t.n) + "</b><small>" + inl(t.k || "") + "</small></span></a>"; };
      return '<div class="kueb" data-c="' + (b.c || "226,197,138") + '" data-bg="' + (b.bg || "") + '"><div class="kuh"><div class="kuht">' + inl(b.h) + "</div>" + (b.x ? "<p>" + inl(b.x) + "</p>" : "") + "</div>" +
        b.gruppen.map(function(g){ return '<div class="kugr">' + (g.h ? "<h3>" + inl(g.h) + "</h3>" : "") + '<div class="kug ' + (g.art || "") + '">' + g.x.map(function(t){ return kach(t, g); }).join("") + "</div></div>"; }).join("") + "</div>";
    }
    return '<div class="kueb" data-c="' + (b.c || "226,197,138") + '" data-bg="' + (b.bg || "") + '">' + (b.h ? '<div class="kuh"><div class="kuht">' + inl(b.h) + "</div>" + (b.x && typeof b.x === "string" ? "<p>" + inl(b.x) + "</p>" : "") + "</div>" : "") +
      (L.length ? '<div class="kug ' + b.art + (L.length === 1 ? " einzeln" : "") + '">' + L.map(function(t){
        return '<a class="kut' + (t.np ? " np" : "") + '" style="--tc:' + t.c + ";--tc2:" + t.c2 + '" onclick="kapZu(\'' + t.id + '\')">' +
          '<span class="kuf' + (t.frei ? " frei" : "") + '" style="background-image:url(' + (/^img\//.test(t.img) ? t.img : "img/" + t.img + ".webp") + ')">' + (t.fig ? '<img src="img/' + t.fig + '.webp" alt="">' : "") + (t.np ? '<i class="kunp">nicht spielbar</i>' : "") + "</span>" +
          (t.ico ? '<span class="kum' + (t.rund ? " rund" : "") + '"><img src="img/' + t.ico + '.webp" alt=""></span>' : "") +
          '<span class="kutx"><b>' + esc(t.n) + "</b><small>" + inl(t.en || "") + "</small>" + (t.mo ? "<i>" + inl(t.mo) + "</i>" : "") +
          t.l.map(function(l){ return l[1] ? "<span><em>" + esc(l[0]) + "</em>" + inl(l[1]) + "</span>" : ""; }).join("") + "</span></a>"; }).join("") + "</div>" : "") + "</div>";
  }
  /* Detailseiten mit eigenem Stil: schlanke Seitenleiste nur mit den Geschwistern und dem Weg zurück zur Übersicht */
  window.seiteSchlank = function(map){
    var sk = document.getElementById("skap"); if(!sk || sk.classList.contains("skmin")) return;
    sk.classList.add("skmin");
    [].forEach.call(sk.querySelectorAll("a[data-id]"), function(a){ if(!map[a.dataset.id]) a.remove(); });
    var z = document.createElement("a"); z.className = "skz"; z.textContent = "Übersicht";
    z.onclick = function(){ var p = location.hash.slice(1).split("/"); location.hash = p.slice(0, 3).join("/"); };
    sk.insertBefore(z, sk.querySelector("a"));
  };
  window.uebersichtThema = function(){
    var u = document.querySelector(".kvoll .kueb"); if(!u) return;
    if(u.dataset.stil === "feldbuch"){ document.body.classList.add("fb"); return; }
    var b = document.body; b.classList.add("th", "ov"); b.style.setProperty("--mcr", u.dataset.c);
    if(u.dataset.bg) b.style.setProperty("--mta", "url(img/" + u.dataset.bg + ".webp)");
  };
  /* Metall-Detailseiten: ganze Seite im Stil des Metalls (Buntglas, Metallplatte, Farben) */
  window.metallThema = function(){
    var k = document.querySelector(".kab .kmk"), s = k && k.closest(".kab"), id = s && s.id.replace("kab-", ""), T = window.MTHEMA && MTHEMA[id];
    if(!T) return;
    var b = document.body, A = (window.__kapK.abschnitte.filter(function(x){ return x.id === id; })[0] || {});
    b.classList.add("th", "mt"); b.style.setProperty("--mcr", T.c); b.style.setProperty("--mcr2", T.c2);
    b.style.setProperty("--mta", "url(" + T.a + ")"); b.style.setProperty("--mtf", "url(" + T.f + ")");
    var sym = k.querySelector("i").style.backgroundImage;
    var h = document.createElement("div"); h.className = "mvh";
    var nm = String(A.t || "").replace(/ ?\{ERA\d\}/g, ""), era = (String(A.t || "").match(/\{ERA\d\}/) || [""])[0];
    h.innerHTML = '<i style=\'background-image:' + sym.replace(/'/g, '"') + '\'></i><div><b' + (nm.length > 7 ? ' class="lang"' : "") + ">" + inl(nm) + "</b><small>" + esc(T.en) + (era ? " " + inl(era) : "") + "</small></div>";
    k.appendChild(h); k.querySelector("i").style.backgroundImage = "";
    seiteSchlank(window.MTHEMA);
  };
  /* Ordensseiten (Stormlight): ganze Seite im Stil des Ordens */
  window.ordenThema = function(){
    var T = window.OTHEMA, K = window.__kapK; if(!T || !K) return;
    var s = document.querySelector(".ktext > .kab"), id = s && s.id.replace("kab-", ""), O = T[id]; if(!O) return;
    var d = null; K.abschnitte.forEach(function(a){ (a.b || []).forEach(function(b){ if(b && (b.t === "orden" || (b.t === "kueb" && b.art === "orden"))) b.x.forEach(function(o){ if(o.id === id) d = o; }); }); });
    if(!d) return;
    var b = document.body; b.classList.add("th", "ot");
    b.style.setProperty("--mcr", O.c); b.style.setProperty("--mta", "url(img/orden/" + id + "-bild.webp)");
    var h2 = s.querySelector("h2"), pg = h2 && h2.querySelector(".pg-link, .pg");
    var k = document.createElement("div"); k.className = "okopf";
    k.innerHTML = '<i class="okb" style="background-image:url(img/orden/' + id + '-bild.webp)"></i>' +
      '<div class="okt"><img class="okg" src="img/orden/' + id + '-glyphe.webp" alt=""><b' + ((O.de || d.n).length > 12 ? ' class="lang"' : "") + '>' + esc(O.de || d.n) + "</b>" +
      '<p class="okm">' + inl(d.mo) + "</p>" +
      '<div class="okk"><div class="okc' + (SPSCH[id] ? " sch" : "") + '"' + (SPSCH[id] ? ' onclick="go(\'sl/welt/roshar/spren\')" title="Sprengsel"' : "") + '><img src="img/orden/' + id + '-spren.webp" alt="" onerror="this.remove()">' + (SPSCH[id] ? '<img class="oks" src="img/sprengsel/' + SPSCH[id] + '.webp" alt="">' : "") + '<em>Sprengsel</em><b>' + esc(d.sp) + '</b></div><div class="okc w"><em>Wogen</em><b>' + inl(d.su) + "</b></div></div></div>" +
      (O.banner ? '<img class="okf" src="img/start/' + O.banner + '.webp" alt="">' : "");
    if(pg){ var p = document.createElement("div"); p.className = "okp"; p.appendChild(pg); k.appendChild(p); }
    if(h2) h2.after(k); else s.prepend(k);
    seiteSchlank(T);
  };
  /* Surge-Seiten (Stormlight): Glyphe, Bild und die beiden Orden in ihren Farben */
  window.wogenThema = function(){
    var W = window.WTHEMA, T = window.OTHEMA, K = window.__kapK; if(!W || !T || !K) return;
    var s = document.querySelector(".ktext > .kab"), id = s && s.id.replace("kab-", ""), w = W[id]; if(!w) return;
    var A = K.abschnitte.filter(function(a){ return a.id === id; })[0]; if(!A) return;
    var att = ""; (A.b || []).forEach(function(b){ var m = b && b.t === "talent" && /Attribut: (\w+)/.exec(b.vor || ""); if(m && !att) att = m[1]; });
    var o1 = T[w.o[0]], o2 = T[w.o[1]], b = document.body; b.classList.add("th", "wt");
    b.style.setProperty("--mcr", o1.c); b.style.setProperty("--mcr2", o2.c); b.style.setProperty("--mta", "url(img/wogen/" + id + "-bild.webp)");
    var on = function(oid, O){ var n = O.de || oid; return '<a class="wkc" style="--oc:' + O.c + '" onclick="go(\'sl/charaktere/radianten/' + oid + '\')"><img src="img/orden/' + oid + '-glyphe.webp" alt=""><em>Orden</em><b>' + esc(n) + "</b><small>" + esc(O.de) + "</small></a>"; };
    var h2 = s.querySelector("h2"), pg = h2 && h2.querySelector(".pg");
    var k = document.createElement("div"); k.className = "wkopf";
    k.innerHTML = '<div class="wkb' + (w.frei ? " frei" : "") + '" style="background-image:url(img/wogen/' + id + '-bild.webp)"></div>' +
      '<div class="wkt"><img class="wkg" src="img/wogen/' + id + '.webp" alt=""><b>' + esc(A.t) + "</b><small>" + esc(w.sub) + "</small>" +
      '<div class="wkk">' + on(w.o[0], o1) + on(w.o[1], o2) + (att ? '<div class="wkc a"><em>Attribut</em><b>' + esc(att) + "</b></div>" : "") + "</div></div>";
    if(pg){ var p = document.createElement("div"); p.className = "okp"; p.appendChild(pg); k.appendChild(p); }
    if(h2) h2.after(k); else s.prepend(k);
    seiteSchlank(W);
  };
  /* Metallgeborenen-Pfade (Mistborn): Pfadkasten als großer Kopfbereich, Seite in den Farben des Pfads */
  /* Heroische Pfade (beide Systeme): wie die Metallgeborenen, bei Stormlight wird der Pfadkasten aus Bild und Text gebaut */
  function pfadDaten(A){ var sk = "", sp = [], p = null;
    (A.b || []).forEach(function(b){ if(b && b.t === "pfad" && !p) p = b;
      if(typeof b === "string"){ var m = /\*\*Startskill: ([^.*]+)\.\*\*/.exec(b); if(m && !sk) sk = m[1]; }
      if(b && b.t === "dl" && !sp.length) sp = b.x.map(function(r){ return String(r[0]).replace(/\.$/, ""); }); });
    if(p){ sk = p.sk || sk; sp = (p.spez || []).map(function(s){ return s.n; }); }
    return {p:p, sk:sk, sp:sp}; }
  window.heldenThema = function(){
    var H = window.HTHEMA, K = window.__kapK; if(!H || !K || K.id !== "pfade") return;
    var sys = location.hash.slice(1).split("/")[0], M = H[sys] || {};
    var s = document.querySelector(".ktext > .kab"), id = s && s.id.replace("kab-", ""), T = M[id]; if(!T) return;
    var A = K.abschnitte.filter(function(a){ return a.id === id; })[0] || {}, D = pfadDaten(A);
    var P = s.querySelector(".kpfad");
    if(!P){
      P = document.createElement("div"); P.className = "kpfad";
      var lead = s.querySelector(":scope > p");
      P.innerHTML = '<div class="kpfb" style="background-image:url(img/' + T.img + '.webp)"></div><div class="kpft"><span class="kpfk">Heroischer Pfad</span></div>';
      var ft = P.querySelector(".kpft"); if(lead) ft.appendChild(lead);
      if(D.sk) ft.insertAdjacentHTML("beforeend", '<div class="kpfs"><em>Startskill</em><b>' + esc(D.sk) + "</b></div>");
      if(D.sp.length) ft.insertAdjacentHTML("beforeend", '<div class="hspz"><em>Spezialisierungen</em>' + D.sp.map(esc).join(" · ") + "</div>");
      var h = s.querySelector("h2"); if(h) h.after(P); else s.prepend(P);
    }
    kastenKopf(s, P, A, {c:T.c, c2:T.c, en:""}, T.bg ? "url(img/" + T.bg + ".webp)" : null);
    seiteSchlank(M);
  };
  function kastenKopf(s, P, A, T, bgUrl){
    var bg = bgUrl || (P.querySelector(".kpfb").style.backgroundImage || "");
    var b = document.body; b.classList.add("th", "gt"); if(T.nebel) b.classList.add("gnebel");
    b.style.setProperty("--mcr", T.c); b.style.setProperty("--mcr2", T.c2); b.style.setProperty("--mta", bg);
    var nm = String(A.t || "").replace(/ ?\{ERA\d\}/g, ""), era = (String(A.t || "").match(/\{ERA\d\}/) || [""])[0];
    var t = document.createElement("div"); t.className = "gti"; t.innerHTML = "<b>" + inl(nm) + "</b><small>" + esc(T.en) + (era ? " " + inl(era) : "") + "</small>";
    var k = P.querySelector(".kpfk"); k.after(t);
    s.insertBefore(P, s.querySelector("h2") ? s.querySelector("h2").nextSibling : s.firstChild);
    var h2 = s.querySelector("h2"), pg = h2 && h2.querySelector(".pg");
    if(pg){ var p = document.createElement("div"); p.className = "okp"; p.appendChild(pg); P.appendChild(p); }
  }
  window.geboreneThema = function(){
    var G = window.GTHEMA, K = window.__kapK; if(!G || !K) return;
    var s = document.querySelector(".ktext > .kab"), id = s && s.id.replace("kab-", ""), T = G[id]; if(!T) return;
    var P = s.querySelector(".kpfad"); if(!P) return;
    var A = K.abschnitte.filter(function(a){ return a.id === id; })[0] || {};
    kastenKopf(s, P, A, T);
    seiteSchlank(G);
  };
  /* Shadesmar (Stormlight): ganzer Bereich im Stil des Perlenmeers */
  window.shadesmarThema = function(){
    var K = window.__kapK, S = window.SHTHEMA; if(!K || !S || K.id !== "shadesmar" || location.hash.indexOf("#sl/") !== 0) return;
    var b = document.body; b.classList.add("th", "sh");
    b.style.setProperty("--mcr", "238,184,110"); b.style.setProperty("--mcr2", "170,180,235"); b.style.setProperty("--mta", "url(img/gal/sl-world-guide/full/s172-ganzseitig-01.webp)");
    if(!document.querySelector(".sh-licht")){ var l = document.createElement("div"); l.className = "sh-licht"; for(var i = 0; i < 22; i++){ var f = document.createElement("i"); f.style.left = (Math.random() * 100).toFixed(1) + "%"; f.style.animationDelay = (-Math.random() * 40).toFixed(1) + "s"; f.style.animationDuration = (28 + Math.random() * 30).toFixed(1) + "s"; f.style.setProperty("--s", (0.5 + Math.random()).toFixed(2)); l.appendChild(f); } document.getElementById("app").appendChild(l); }
    var s = document.querySelector(".ktext > .kab"), id = s && s.id.replace("kab-", ""), T = S[id]; if(!T) return;
    var A = K.abschnitte.filter(function(a){ return a.id === id; })[0] || {};
    var h2 = s.querySelector("h2"), pg = h2 && h2.querySelector(".pg");
    var k = document.createElement("div"); k.className = "shkopf";
    k.innerHTML = '<div class="shb' + (T.frei ? " frei" : "") + '" style="background-image:url(img/' + T.img + '.webp)"></div><div class="sht"><em>Schadesmar</em><b>' + inl(A.t) + "</b><small>" + esc(T.en) + "</small></div>";
    if(pg){ var p = document.createElement("div"); p.className = "okp"; p.appendChild(pg); k.appendChild(p); }
    if(h2) h2.after(k); else s.prepend(k);
    [].forEach.call(s.querySelectorAll(".kfig img"), function(im){ if(im.getAttribute("src").indexOf(T.img + ".webp") >= 0) im.closest(".kfig").remove(); });
    seiteSchlank(S);
  };
  window.hrSel = function(e){ var d = e.closest(".hrd"); if(!d) return;
    [].forEach.call(d.querySelectorAll(".hrl button"), function(x){ x.classList.toggle("on", x === e); });
    var st = d.querySelector(".hrs"); st.classList.remove("wechsel"); void st.offsetWidth; st.classList.add("wechsel");
    d.querySelector(".hrf img").src = "img/" + e.dataset.img + ".webp"; d.querySelector(".hri h3").textContent = e.dataset.n; d.querySelector(".hri b").textContent = e.dataset.hl;
    d.querySelector(".hrt").innerHTML = e.dataset.tg.split("|").map(function(t){ return "<span>" + esc(t) + "</span>"; }).join("");
    document.body.style.setProperty("--mta", "url(img/" + e.dataset.img + ".webp)"); };
  window.heroldeThema = function(){
    var d = document.querySelector(".hrd"); if(!d || !/^#sl\//.test(location.hash)) return;
    var b = document.body; b.classList.add("th", "hd"); b.style.setProperty("--mcr", "226,197,138"); b.style.setProperty("--mcr2", "150,190,255");
    hrSel(d.querySelector(".hrl button"));
  };
  /* Geschichte: Übersicht als leuchtender Zeitstrahl, Daten kommen aus den Abschnitten selbst */
  function zsDaten(a){ if(!window.__zsUsed || window.__zsK !== window.__kapK || window.__zsN !== location.hash){ window.__zsUsed = {}; window.__zsMemo = {}; window.__zsK = window.__kapK; window.__zsN = location.hash; }
    if(window.__zsMemo[a.id]) return window.__zsMemo[a.id];
    var img = "", txt = "", ms = [], kand = [];
    (function such(arr){ if(!Array.isArray(arr)) return; arr.forEach(function(x){ if(!x || typeof x !== "object") return;
      if(x.t === "bild" && x.src) kand.push(x.src); if(x.t === "figur" && x.img) kand.push(x.img); if(x.t === "band" && x.x) x.x.forEach(function(s){ kand.push(s); });
      if(x.b) such(x.b); if(Array.isArray(x.x)) x.x.forEach(function(o){ if(o && o.img) kand.push(o.img); }); }); })(a.b);
    img = bestesQuer(kand);
    if((!img || !(function(m){ return m && m[0] / m[1] >= 1.2; })(masse(img))) && a.p && window.abschnittBilder){
      var gb = abschnittBilder(window.__kapBuch, a.p, a.p + 3, "").filter(function(o){ return o.r >= 1.2 && o.w * o.h > 250000; }).map(function(o){ return o.gross.replace(/^img\//, "").replace(/\.webp$/, ""); });
      var andere = JSON.stringify((window.__kapK.abschnitte || []).filter(function(x){ return x !== a; }));
      if(gb.length){ var U0 = window.__zsUsed || {}; var DUP = window.COS_BILDDUP || {}, GA = {}; Object.keys(DUP).forEach(function(n){ if(andere.indexOf(n.split("/").pop()) >= 0 || U0[n]) GA[DUP[n]] = 1; });
        gb = gb.filter(function(s){ var n = s.split("/").pop(), g = DUP[n]; return !U0[s] && andere.indexOf(n) < 0 && !(g && GA[g]); }); if(gb.length) img = bestesQuer(gb); } }
    if(window.__zsUsed && img){ window.__zsUsed[img] = 1; var D0 = window.COS_BILDDUP || {}, g0 = D0[img.split("/").pop()] || D0[img]; if(g0) Object.keys(D0).forEach(function(n){ if(D0[n] === g0) window.__zsUsed[n] = 1; }); }
    (a.b || []).forEach(function(x){
      if(x && x.t === "figur" && x.auf && !txt) txt = x.auf;
      if(typeof x === "string" && x.length > 70 && !txt) txt = x;
      if(x && x.t === "h4") ms.push(x.x);
    });
    if(!img && a.p && window.abschnittBilder){ var fb = abschnittBilder(window.__kapBuch, a.p, a.p + 2, ""); if(fb[0]) img = fb[0].gross.replace(/^img\//, "").replace(/\.webp$/, ""); }
    var era = (a.t.match(/\{ERA(\d)\}/) || [])[1];
    var satz = txt.replace(/^\*\*[^*]+\*\*\s*/, "").replace(/\*\*/g, "").match(/^.*?[.!?](?=\s|$)/);
    return (window.__zsMemo[a.id] = {id:a.id, t:a.t.replace(/ ?\{ERA\d\}/g, ""), img:img, txt:satz ? satz[0] : txt, ms:ms, era:era, p:a.p});
  }
  /* aus mehreren Bildern eines Abschnitts das beste Querformat wählen (sonst das erste) */
  function masse(s){ var M = window.COS_MASSE || {}; if(M[s]) return M[s]; var g = s.match(/^gal\/([^/]+)\/full\/(.+)$/); if(g){ var L = (window.COS_BILDER || {})[g[1]] || []; for(var i = 0; i < L.length; i++) if(L[i][0] === g[2]) return [L[i][1], L[i][2]]; } return null; }
  function bestesQuer(K){ var U = window.__zsUsed || {}; var K2 = K.filter(function(s){ return !U[s]; }); if(K2.length) K = K2; if(!K.length) return ""; var best = "", bw = 0; K.forEach(function(s){ var m = masse(s); if(m && m[0] / m[1] >= 1.2 && m[0] * m[1] > bw){ bw = m[0] * m[1]; best = s; } }); return best || K[0]; }
  var ROEM = ["I","II","III","IV","V","VI","VII","VIII","IX","X"];
  function zeitstrahl(b){
    var K = window.__kapK, L = K.abschnitte.filter(function(a){ return !a.voll; }).map(function(a){ return zsDaten(a); });
    var I = L[0], R = L.slice(1);
    var h = '<div class="zs"><div class="zsk" onclick="kapZu(\'' + I.id + '\')">' + (I.img ? '<div class="zskb" style="background-image:url(img/' + I.img + '.webp)"></div>' : "") +
      '<div class="zskt"><em>' + esc(b.en) + '</em><h1>' + esc(b.h) + '</h1><p>' + inl(I.txt) + '</p><span class="zsw">' + esc(I.t) + ' ›</span></div></div><div class="zsl"><i class="zsg"></i>';
    h += R.map(function(d, i){
      return '<div class="zss ' + (i % 2 ? "r" : "l") + '"><span class="zsn">' + ROEM[i] + '</span><a class="zsc" onclick="kapZu(\'' + d.id + '\')">' +
        (d.img ? '<span class="zsb" style="background-image:url(img/' + d.img + '.webp)"></span>' : "") +
        '<span class="zst">' + (d.era ? '<span class="era e' + d.era + '">Ära ' + d.era + "</span>" : "") + "<b>" + inl(d.t) + "</b><span class=\"zsx\">" + inl(d.txt) + "</span>" +
        (d.ms.length ? '<span class="zsm">' + d.ms.map(function(m){ return "<i>" + inl(m) + "</i>"; }).join("") + "</span>" : "") + "</span></a></div>";
    }).join("");
    return h + "</div></div>";
  }
  window.geschichteThema = function(){
    var K = window.__kapK; if(!K || !/^(geschichte|kosmologie|schauplaetze\d?|organisationen)$/.test(K.id) || !/^#(sl|mb)\//.test(location.hash)) return;
    var KO = K.id === "kosmologie", SP = /^schauplaetze/.test(K.id), OG = K.id === "organisationen";
    var b = document.body, mb = location.hash.indexOf("#mb/") === 0;
    b.classList.add("th", "gs"); if(KO) b.classList.add("ks"); if(SP) b.classList.add("rs2"); if(OG){ b.classList.add("dosb"); b.style.setProperty("--mcr", "214,170,100"); b.style.setProperty("--mcr2", "200,60,50"); } b.style.setProperty("--mcr", mb ? "214,120,82" : "226,197,138"); b.style.setProperty("--mcr2", mb ? "190,190,200" : "150,190,255");
    var D = K.abschnitte.filter(function(a){ return !a.voll; }).map(function(a){ return zsDaten(a); });
    if(document.querySelector(".ds")){ b.style.setProperty("--mta", "url(img/" + D[0].img + ".webp)"); return; }
    if(document.querySelector(".rf")){ b.style.setProperty("--mta", "url(img/" + D[0].img + ".webp)"); var io3 = new IntersectionObserver(function(E){ E.forEach(function(e){ if(e.isIntersecting) e.target.classList.add("da"); }); }, {rootMargin:"0px 0px -10% 0px"}); [].forEach.call(document.querySelectorAll(".rfp"), function(p){ io3.observe(p); }); return; }
    var sk = document.querySelector(".skk");
    if(sk){ b.style.setProperty("--mta", "url(img/" + D[0].img + ".webp)"); skSel(0); return; }
    var z = document.querySelector(".zs");
    if(z){ b.style.setProperty("--mta", "url(img/" + D[0].img + ".webp)");
      var io = new IntersectionObserver(function(E){ E.forEach(function(e){ if(e.isIntersecting) e.target.classList.add("da"); }); }, {rootMargin:"0px 0px -12% 0px"});
      [].forEach.call(z.querySelectorAll(".zss"), function(s){ io.observe(s); });
      var g = z.querySelector(".zsg"), l = z.querySelector(".zsl");
      window.onscroll = function(){ var r = l.getBoundingClientRect(), v = Math.min(1, Math.max(0, (innerHeight * .7 - r.top) / r.height)); g.style.height = (v * 100).toFixed(1) + "%"; };
      window.onscroll(); return; }
    var ph = document.querySelector(".phk");
    if(ph){ b.classList.add("ph"); b.style.setProperty("--mcr", "226,197,138"); b.style.setProperty("--mcr2", "226,197,138"); b.style.setProperty("--mta", "url(img/welt/kos-h-jezrien.webp)");
      var ph2 = ph.closest(".kab").querySelector("h2"); if(ph2){ var pg1 = ph2.querySelector(".pg"); if(pg1){ var o1 = document.createElement("div"); o1.className = "okp"; o1.appendChild(pg1); ph.prepend(o1); } ph2.remove(); }
      window.__phI = -1; var M1 = {}; D.forEach(function(x){ M1[x.id] = 1; }); seiteSchlank(M1); return; }
    var um = document.querySelector(".umk");
    if(um){ b.classList.add("um"); b.style.setProperty("--mcr", "214,60,52"); b.style.setProperty("--mcr2", "226,197,138"); b.style.setProperty("--mta", "url(img/welt/kos-u-5.webp)");
      var sh = um.closest(".kab").querySelector("h2"); if(sh){ var pg0 = sh.querySelector(".pg"); if(pg0){ var o0 = document.createElement("div"); o0.className = "okp"; o0.appendChild(pg0); um.appendChild(o0); } sh.remove(); }
      umSel(-1); var M0 = {}; D.forEach(function(x){ M0[x.id] = 1; }); seiteSchlank(M0); return; }
    var s = document.querySelector(".ktext > .kab"), id = s && s.id.replace("kab-", ""), i = 0, d = D.filter(function(x, j){ if(x.id === id){ i = j; return 1; } })[0]; if(!d) return;
    var sec0 = (window.__kapK && window.__kapK.abschnitte || []).filter(function(x){ return x.id === id; })[0] || {}; if(sec0.ohneKopfbild) d = Object.assign({}, d, {img:""});
    if(d.img) b.style.setProperty("--mta", "url(img/" + d.img + ".webp)");
    var h2 = s.querySelector("h2"), pg = h2 && h2.querySelector(".pg"), k = document.createElement("div"); k.className = "gskopf";
    k.innerHTML = (d.img ? '<div class="gskb" style="background-image:url(img/' + d.img + '.webp)"></div>' : "") + '<div class="gskt"><em>' + (KO ? "Kosmologie" : SP ? "Schauplatz" : OG ? "Akte " + ("0" + (i + 1)).slice(-2) : i ? "Epoche " + ROEM[i - 1] : "Geschichte") + (d.era ? ' · <span class="era e' + d.era + '">Ära ' + d.era + "</span>" : "") + "</em><b>" + inl(d.t) + "</b></div>";
    if(pg){ var p = document.createElement("div"); p.className = "okp"; p.appendChild(pg); k.appendChild(p); }
    if(h2) h2.replaceWith(k); else s.prepend(k);
    if(d.img) [].forEach.call(s.querySelectorAll(".kfig img, .fghi img"), function(im){ if(im.getAttribute("src").indexOf(d.img + ".webp") < 0) return; var f = im.closest(".fghi"); if(f){ f.closest(".fgh").classList.add("ohne"); f.remove(); } else im.closest(".kfig").remove(); });
    s.classList.add("gszl");
    var hs = [].slice.call(s.querySelectorAll(".gszl > h4"));
    var io2 = new IntersectionObserver(function(E){ E.forEach(function(e){ if(e.isIntersecting) e.target.classList.add("da"); }); }, {rootMargin:"0px 0px -25% 0px"});
    hs.forEach(function(x){ io2.observe(x); });
    var M = {}; D.forEach(function(x){ M[x.id] = 1; }); seiteSchlank(M);
  };
  /* Gegner: Bestiarium als filterbare Kartenwand, Daten aus den Werteblöcken */
  function bestiarium(b){
    var K = window.__kapK, G = [], regeln = [], ROL = {Minion:"Scherge", Rival:"Rivale", Boss:"Boss"};
    K.abschnitte.forEach(function(a){ if(a.voll) return;
      var img = a.ico || "", gg = [];
      (function such(arr){ if(!Array.isArray(arr)) return; arr.forEach(function(x){ if(!x || typeof x !== "object") return;
        if(x.t === "bild" && !img) img = x.src; if(x.t === "figur" && x.img && !img) img = x.img;
        if(x.t === "gegner") gg.push(x); if(x.b && x.t !== "gegner") such(x.b); if(Array.isArray(x.x)) such(x.x); }); })(a.b);
      if(a.ico && img === a.ico){ (a.b || []).forEach(function(x){ if(x && x.t === "figur" && x.img) img = x.img; if(x && x.t === "bild" && img === a.ico) img = x.src; }); }
      if(!gg.length){ regeln.push(a); return; }
      gg.forEach(function(x){ G.push({n:x.n, id:x.id, sec:a.id, img:x.img || img, tier:x.tier, rolle:x.rolle, typ:x.typ, hp:String(x.hp || "").replace(/ \(.*$/, ""), def:x.def || {}, era:(a.t.match(/\{ERA(\d)\}/) || [])[1]}); });
    });
    G.sort(function(x, y){ return x.tier - y.tier || String(x.n).localeCompare(y.n, "de"); });
    var h = '<div class="bxt"><div class="bxtk"><div><em>' + esc(b.en) + '</em><h1>' + esc(b.h) + '</h1><span class="bxtz">' + G.length + ' Werteblöcke</span></div>' +
      '<div class="bxtr">' + regeln.map(function(a){ return '<a onclick="kapZu(\'' + a.id + '\')">' + inl(a.t) + "</a>"; }).join("") + "</div></div>" +
      '<div class="bxtf"><input type="search" placeholder="Gegner suchen …" oninput="bstFilter()"><span class="bxtc" data-k="tier">' + [1,2,3,4].map(function(t){ return '<button type="button" data-v="' + t + '" onclick="bstChip(this)">Tier ' + t + "</button>"; }).join("") +
      '</span><span class="bxtc" data-k="rolle">' + ["Minion","Rival","Boss"].map(function(r){ return '<button type="button" class="r-' + r.toLowerCase() + '" data-v="' + r + '" onclick="bstChip(this)">' + ROL[r] + "</button>"; }).join("") + "</span></div>";
    [1,2,3,4].forEach(function(t){ var L = G.filter(function(x){ return x.tier === t; }); if(!L.length) return;
      h += '<div class="bxtg" data-tier="' + t + '"><h3><span>' + t + "</span>Tier " + t + '</h3><div class="bxtw">' + L.map(function(x){
        return '<a class="bxk r-' + String(x.rolle).toLowerCase() + '" data-tier="' + x.tier + '" data-rolle="' + x.rolle + '" data-n="' + esc(String(x.n).toLowerCase() + " " + String(x.typ).toLowerCase()) + '" onclick="window.__kapEl=\'gg-' + x.id + "';kapZu('" + x.sec + "')" + '">' +
          '<span class="bxkb">' + (x.img ? '<img loading="lazy" src="img/' + x.img + '.webp" alt="">' : '<i>' + esc(String(x.n).charAt(0)) + "</i>") + '<span class="bxkt">' + x.tier + "</span>" + (x.era ? '<span class="era e' + x.era + '">Ära ' + x.era + "</span>" : "") + "</span>" +
          '<span class="bxkx"><em>' + ROL[x.rolle] + "</em><b>" + inl(x.n) + "</b><small>" + inl(x.typ) + '</small><span class="bxkw"><span><i>LP</i>' + esc(x.hp) + "</span><span><i>Kör</i>" + (x.def.phy || "–") + "</span><span><i>Kog</i>" + (x.def.cog || "–") + "</span><span><i>Spi</i>" + (x.def.spi || "–") + "</span></span></span></a>";
      }).join("") + "</div></div>"; });
    return h + "</div>";
  }
  window.bstChip = function(e){ var on = !e.classList.contains("on"); [].forEach.call(e.parentNode.children, function(c){ c.classList.remove("on"); }); if(on) e.classList.add("on"); bstFilter(); };
  window.bstFilter = function(){
    var r = document.querySelector(".bxt"); if(!r) return;
    var q = r.querySelector("input").value.trim().toLowerCase(), F = {};
    [].forEach.call(r.querySelectorAll(".bxtc"), function(c){ var o = c.querySelector(".on"); if(o) F[c.dataset.k] = o.dataset.v; });
    [].forEach.call(r.querySelectorAll(".bxk"), function(k){ var ok = (!F.tier || k.dataset.tier === F.tier) && (!F.rolle || k.dataset.rolle === F.rolle) && (!q || k.dataset.n.indexOf(q) >= 0); k.classList.toggle("weg", !ok); });
    [].forEach.call(r.querySelectorAll(".bxtg"), function(g){ g.classList.toggle("weg", !g.querySelector(".bxk:not(.weg)")); });
  };
  window.bestiariumThema = function(){
    var r = document.querySelector(".bxt"); if(!r) return;
    var b = document.body, mb = location.hash.indexOf("#mb/") === 0; b.classList.add("th", "bs");
    b.style.setProperty("--mcr", mb ? "214,120,82" : "226,197,138"); b.style.setProperty("--mcr2", "200,70,60");
    var i = r.querySelector(".bxk img"); if(i) b.style.setProperty("--mta", "url(" + i.getAttribute("src") + ")");
  };
  /* Figuren: große Porträt-Bühne mit Leiste, Daten aus den Abschnitten (leute / figur) */
  function fgDaten(a){
    var d = null, era = (a.t.match(/\{ERA\d\}/g) || []).map(function(e){ return e.replace(/\D/g, ""); });
    (a.b || []).some(function(x){
      if(x && x.t === "leute" && x.x && x.x[0] && x.x[0].img){ var o = x.x[0]; d = {img:o.img, n:o.n, k:o.hl || "", tg:o.tg || [], txt:[].concat(o.b || [])[0] || ""}; return true; }
      if(x && x.t === "figur" && x.img){ d = {img:x.img, n:a.t.replace(/ ?\{ERA\d\}/g, ""), k:x.k || "", tg:(x.f || []).map(function(f){ return f[1]; }).filter(function(t){ return t.length < 34; }).slice(0, 3), txt:x.auf || ""}; return true; }
    });
    if(!d) return null;
    var s = String(d.txt).replace(/\*\*/g, "").match(/^.*?[.!?](?=\s|$)(.*?[.!?](?=\s|$))?/);
    d.txt = s ? s[0] : d.txt; d.kurz = d.n.length > 13 && a.t.replace(/ ?\{ERA\d\}/g, "").length < d.n.length ? a.t.replace(/ ?\{ERA\d\}/g, "") : d.n; d.id = a.id; d.ico = a.ico || ""; d.era = era; return d;
  }
  function buehne(b){
    var K = window.__kapK, L = [], R = [];
    K.abschnitte.forEach(function(a){ if(a.voll) return; var d = fgDaten(a); if(d) L.push(d); else R.push(a); });
    window.__fgL = L;
    return '<div class="fzb"><div class="fzk"><div><em>' + esc(b.en) + '</em><h1>' + esc(b.h) + '</h1></div><div class="bxtr">' + R.map(function(a){ return '<a onclick="kapZu(\'' + a.id + '\')">' + inl(a.t.replace(/ ?\{ERA\d\}/g, "")) + "</a>"; }).join("") + '</div></div>' +
      '<div class="fzs"><div class="fzsb"><img src="" alt=""></div><div class="fzsi"><em></em><h2></h2><b></b><p></p><div class="fzst"></div><a class="fzsz">Zur Figur ›</a></div></div>' +
      '<div class="fzl">' + L.map(function(d, i){ return '<button type="button" class="' + (i ? "" : "on") + '" data-i="' + i + '" onmouseenter="fgSel(' + i + ')" onfocus="fgSel(' + i + ')" onclick="kapZu(\'' + d.id + '\')"><img loading="lazy" src="img/' + (d.ico || d.img) + '.webp" alt=""><span>' + inl(d.kurz) + "</span></button>"; }).join("") + "</div></div>";
  }
  window.fgSel = function(i){
    var d = (window.__fgL || [])[i], r = document.querySelector(".fzb"); if(!d || !r) return;
    [].forEach.call(r.querySelectorAll(".fzl button"), function(x){ x.classList.toggle("on", +x.dataset.i === i); });
    var s = r.querySelector(".fzs"); s.classList.remove("wechsel"); void s.offsetWidth; s.classList.add("wechsel");
    s.querySelector(".fzsb img").src = "img/" + d.img + ".webp";
    s.querySelector(".fzsi em").innerHTML = d.era.length ? d.era.map(function(e){ return '<span class="era e' + e + '">Ära ' + e + "</span>"; }).join(" ") : "Verbündete";
    s.querySelector("h2").innerHTML = inl(d.n); s.querySelector(".fzsi b").innerHTML = inl(d.k); s.querySelector(".fzsi p").innerHTML = inl(d.txt);
    s.querySelector(".fzst").innerHTML = d.tg.map(function(t){ return "<span>" + inl(t) + "</span>"; }).join("");
    s.querySelector(".fzsz").onclick = function(){ kapZu(d.id); };
    document.body.style.setProperty("--mta", "url(img/" + d.img + ".webp)");
  };
  window.buehneThema = function(){
    var r = document.querySelector(".fzb"); if(!r) return;
    var b = document.body, mb = location.hash.indexOf("#mb/") === 0; b.classList.add("th", "fz");
    b.style.setProperty("--mcr", mb ? "214,120,82" : "226,197,138"); b.style.setProperty("--mcr2", mb ? "190,190,200" : "150,190,255");
    fgSel(0);
  };
  /* Kosmologie: Sternenkarte – Adonalsium in der Mitte, die Abschnitte kreisen als Himmelskörper */
  function sternkarte(b){
    var K = window.__kapK, L = K.abschnitte.filter(function(a){ return !a.voll; }).map(function(a){ return zsDaten(a); }), Z = L[0], R = L.slice(1);
    window.__skL = L;
    var innen = R.slice(0, 3), aussen = R.slice(3);
    function ring(arr, cls){ return '<div class="skr ' + cls + '">' + arr.map(function(d, i){ var a = Math.round(360 * i / arr.length + (cls === "o" ? 30 : 0));
      return '<div class="skp" style="--a:' + a + 'deg"><a class="skpk" data-i="' + L.indexOf(d) + '" onmouseenter="skSel(' + L.indexOf(d) + ')" onclick="kapZu(\'' + d.id + '\')"><span class="skpb"' + (d.img ? ' style="background-image:url(img/' + d.img + '.webp)"' : "") + '></span><span class="skpn">' + inl(d.t) + "</span></a></div>"; }).join("") + "</div>"; }
    return '<div class="skk"><div class="skm"><div class="skst"></div>' + ring(innen, "i") + ring(aussen, "o") +
      '<a class="sko" data-i="0" onmouseenter="skSel(0)" onclick="kapZu(\'' + Z.id + '\')"><span>' + inl(Z.t) + "</span></a></div>" +
      '<div class="ski"><em>' + esc(b.en) + '</em><h1>' + esc(b.h) + '</h1><div class="skc"><div class="skcb"></div><b></b><p></p><a class="skcz">Lesen ›</a></div></div></div>';
  }
  window.skSel = function(i){
    var d = (window.__skL || [])[i], r = document.querySelector(".skk"); if(!d || !r) return;
    [].forEach.call(r.querySelectorAll("[data-i]"), function(x){ x.classList.toggle("on", +x.dataset.i === i); });
    var c = r.querySelector(".skc"); c.classList.remove("wechsel"); void c.offsetWidth; c.classList.add("wechsel");
    c.querySelector(".skcb").style.backgroundImage = d.img ? "url(img/" + d.img + ".webp)" : "none";
    c.querySelector("b").innerHTML = (d.era ? '<span class="era e' + d.era + '">Ära ' + d.era + "</span> " : "") + inl(d.t); c.querySelector("p").innerHTML = inl(d.txt);
    bildFit(c);
    c.querySelector(".skcz").onclick = function(){ kapZu(d.id); };
  };
  /* Schauplätze: Reiseführer mit Panorama-Postkarten */
  function reise(b){
    var K = window.__kapK, L = K.abschnitte.filter(function(a){ return !a.voll; }).map(function(a){ return zsDaten(a); }), I = L[0], R = L.slice(1);
    var h = '<div class="rf"><div class="rfk" onclick="kapZu(\'' + I.id + '\')"' + (I.img ? ' style="background-image:url(img/' + I.img + '.webp)"' : "") + '><div class="rfkt"><em>' + esc(b.en) + '</em><h1>' + esc(b.h) + '</h1><p>' + inl(I.txt) + '</p><span>' + inl(I.t) + ' ›</span></div></div><div class="rfl">';
    h += R.map(function(d, i){ return '<a class="rfp' + (i % 2 ? " r" : "") + '" onclick="kapZu(\'' + d.id + '\')"><span class="rfb"' + (d.img ? ' style="background-image:url(img/' + d.img + '.webp)"' : "") + '></span>' +
      '<span class="rft"><span class="rfs"><i>' + (d.era ? "Ära " + d.era : ("0" + (i + 1)).slice(-2)) + '</i></span><b>' + inl(d.t) + '</b><span class="rfx">' + inl(d.txt) + '</span>' + (d.ms.length ? '<span class="rfm">' + d.ms.slice(0, 6).map(function(m){ return "<i>" + inl(m) + "</i>"; }).join("") + "</span>" : "") + '<span class="rfw">Reiseziel ansehen ›</span></span></a>'; }).join("");
    return h + "</div></div>";
  }
  /* Metallkünste: drei Künste als Siegel, Tafel der sechzehn Metalle als Rad, Kapitel der gewählten Kunst, Gottmetalle */
  var MKID = {iron:"eisen", steel:"stahl", tin:"zinn", pewter:"weissblech", zinc:"zink", brass:"messing", copper:"kupfer", bronze:"bronze", cadmium:"cadmium", bendalloy:"bendalloy", gold:"gold", electrum:"elektrum", chromium:"chrom", nicrosil:"nicrosil", aluminum:"aluminium", duralumin:"duralumin", atium:"atium"};
  var MKART = {allo:{c:"143,184,222", g:"Allomantie"}, ferro:{c:"214,158,98", g:"Ferrochemie"}, haem:{c:"200,58,52", g:"Hämalurgie"}};
  function metallkunst(b){
    window.__mk = b; var C = 300, RA = 244, RI = 158, L = [];
    b.reihen.forEach(function(r, gi){ r.forEach(function(id, j){ var aus = j < 2, R = aus ? RA : RI, w = (-90 + gi * 90 + (j % 2 ? 67.5 : 22.5)) * Math.PI / 180, lr = aus ? R + 52 : R - 56;
      L.push({id:id, g:gi, x:C + R * Math.cos(w), y:C + R * Math.sin(w), lx:C + lr * Math.cos(w), ly:C + lr * Math.sin(w), ca:aus ? Math.cos(w) : 0, aus:aus}); }); });
    var trenn = ""; for(var g = 0; g < 4; g++){ var t = (-90 + g * 90) * Math.PI / 180; trenn += '<line x1="' + (C + 78 * Math.cos(t)).toFixed(1) + '" y1="' + (C + 78 * Math.sin(t)).toFixed(1) + '" x2="' + (C + 292 * Math.cos(t)).toFixed(1) + '" y2="' + (C + 292 * Math.sin(t)).toFixed(1) + '"/>'; }
    var paar = ""; for(var p = 0; p < 16; p += 2){ var A0 = L[p], A1 = L[p + 1], R0 = A0.aus ? RA : RI; paar += '<path class="mkp" data-p="' + p + '" d="M' + A0.x.toFixed(1) + " " + A0.y.toFixed(1) + " A" + R0 + " " + R0 + " 0 0 1 " + A1.x.toFixed(1) + " " + A1.y.toFixed(1) + '"/>'; }
    var nebel = ""; for(var n = 0; n < 14; n++) nebel += '<i style="top:' + (Math.random() * 90).toFixed(1) + "%;animation-delay:" + (-Math.random() * 40).toFixed(1) + "s;animation-duration:" + (28 + Math.random() * 24).toFixed(1) + "s;opacity:" + (.25 + Math.random() * .35).toFixed(2) + '"></i>';
    return '<div class="mkw" data-art="allo">' +
      '<div class="mkin">' + b.intro.map(function(t){ return "<p>" + inl(t) + "</p>"; }).join("") + "</div>" +
      '<div class="mka">' + b.kuenste.map(function(k, i){ var s = String(k.text[0] || "").split(/(?<=\.)\s/)[0];
        return '<a class="mks' + (i ? "" : " on") + '" data-a="' + k.id + '" style="--ac:' + MKART[k.id].c + '" onclick="mkArt(\'' + k.id + '\',1)"><span class="mksb" style="background-image:url(img/' + k.img + '.webp)"></span><span class="mkst"><em>Metallkunst</em><b>' + inl(k.n) + "</b><small>" + inl(s) + "</small></span></a>"; }).join("") + "</div>" +
      '<div class="mkt"><div class="mknebel">' + nebel + '</div><div class="mkr">' + [0, 1, 2, 3].map(function(g){ return '<span class="mkql q' + g + '" data-g="' + g + '"></span>'; }).join("") +
        '<svg viewBox="0 0 600 600" class="mkrs"><circle class="mkr1" cx="300" cy="300" r="296"/><circle class="mkra" cx="300" cy="300" r="' + RA + '"/><circle class="mkri" cx="300" cy="300" r="' + RI + '"/><circle class="mkr4" cx="300" cy="300" r="78"/>' + trenn + paar +
        '<text class="mkrl" x="300" y="' + (300 - RA + 4) + '">EXTERN</text><text class="mkrl" x="300" y="' + (300 - RI + 4) + '">INTERN</text></svg>' +
        L.map(function(o, i){ var M = b.metalle[o.id]; return '<a class="mkm' + (o.aus ? "" : " in") + '" data-i="' + i + '" data-id="' + o.id + '" style="left:' + (o.x / 6).toFixed(2) + "%;top:" + (o.y / 6).toFixed(2) + '%" onmouseenter="mkSel(\'' + o.id + '\')" onclick="mkSel(\'' + o.id + '\',1)"><span style="background-image:url(img/start/metall-' + o.id + '.webp)"></span>' + (M.era ? "<sup>Ära " + M.era + "</sup>" : "") + "</a>"; }).join("") +
        L.map(function(o, i){ return '<b class="mkml' + (o.ca < -.3 ? " li" : o.ca > .3 ? " re" : "") + '" data-i="' + i + '" style="left:' + (o.lx / 6).toFixed(2) + "%;top:" + (o.ly / 6).toFixed(2) + '%">' + inl(b.metalle[o.id].n) + "</b>"; }).join("") +
        '<div class="mkz"><span class="mkzb"></span></div></div>' +
      '<div class="mki"><div class="mkig"></div><div class="mkih"><em></em><h2></h2><a class="mkil">Zur Metallseite →</a></div><div class="mkiz"></div></div></div>' +
      '<div class="mkk"></div>' +
      '<div class="mkg"><div class="mkgh"><em>Jenseits der Tafel</em><h3>Gottmetalle</h3><p>' + inl(b.gott.text) + '</p></div><div class="mkgl">' + b.gott.x.map(function(o){ var id = /^Atium/.test(o.n) ? "atium" : ""; 
          return '<div class="mkgc' + (id ? " bild" : "") + '">' + (id ? '<span class="mkgb" style="background-image:url(img/start/metall-atium.webp)"></span>' : '<span class="mkgb leer g' + (/^Lerasium/.test(o.n) ? "l" : /^Malatium/.test(o.n) ? "m" : "h") + '"></span>') + '<div class="mkgt"><small>' + inl(o.hl || "") + "</small><b>" + inl(o.n) + "</b><p>" + inl(o.b) + "</p>" + (id ? '<p class="mkgh2"><i>Hämalurgie</i> ' + inl(b.gott.haem) + "</p>" : "") + "</div></div>"; }).join("") + "</div></div></div>";
  }
  window.mkMob = function(){ var r = document.querySelector(".mkw"); if(!r || !document.documentElement.classList.contains("mob") || r.classList.contains("mob")) return; r.classList.add("mob");
    [].forEach.call(r.querySelectorAll(".mkml"), function(l){ var m = r.querySelector('.mkm[data-i="' + l.dataset.i + '"]'); var g = Math.floor(+l.dataset.i / 4); m.style.order = g * 10 + 1 + (+l.dataset.i % 4); m.appendChild(l); });
    [].forEach.call(r.querySelectorAll(".mkql"), function(q){ q.style.order = +q.dataset.g * 10; }); };
  window.mkArt = function(a, klick){
    var r = document.querySelector(".mkw"), b = window.__mk; if(!r) return; r.dataset.art = a; r.style.setProperty("--ac", MKART[a].c);
    [].forEach.call(r.querySelectorAll(".mks"), function(s){ s.classList.toggle("on", s.dataset.a === a); });
    var G = {}; b.reihen.forEach(function(rr, gi){ var M = b.metalle[rr[0]][a] || b.metalle[rr[0]].allo; G[gi] = M.gruppe; });
    [].forEach.call(r.querySelectorAll(".mkql"), function(t){ t.textContent = G[t.dataset.g]; });
    [].forEach.call(r.querySelectorAll(".mkm"), function(m){ var M = b.metalle[m.dataset.id]; m.title = (M[a] && M[a].k) || ""; });
    var k = b.kuenste.filter(function(x){ return x.id === a; })[0], kk = r.querySelector(".mkk");
    kk.innerHTML = '<div class="mkkh" style="background-image:url(img/' + k.img + '.webp)"><div><em>Metallkunst</em><h3>' + inl(k.n) + "</h3></div></div>" +
      '<div class="mkkt">' + k.text.map(function(t){ return "<p>" + inl(t) + "</p>"; }).join("") + (k.nach || []).map(function(t){ return '<p class="mkkn">' + inl(t) + "</p>"; }).join("") + "</div>" +
      (k.karten ? '<div class="mkkk">' + k.karten.map(function(c){ return '<div class="mkkc"><b>' + inl(c.n) + "</b>" + [].concat(c.b).map(function(t){ return "<p>" + inl(t) + "</p>"; }).join("") + "</div>"; }).join("") + "</div>" : "") +
      (k.box ? '<div class="mkkb"><b>' + inl(k.box.h) + "</b>" + [].concat(k.box.b).map(function(t){ return "<p>" + inl(t) + "</p>"; }).join("") + "</div>" : "");
    kk.classList.remove("wechsel"); void kk.offsetWidth; kk.classList.add("wechsel");
    mkSel(window.__mkId || "steel");
    if(klick){ var y = r.querySelector(".mkt").getBoundingClientRect().top; if(y < 60 || y > innerHeight * .5) scrollBy({top:y - 120, behavior:"smooth"}); }
  };
  window.mkSel = function(id, fest){
    var r = document.querySelector(".mkw"), b = window.__mk; if(!r) return; window.__mkId = id; var M = b.metalle[id], a = r.dataset.art, T = (window.MTHEMA || {})[MKID[id]] || {};
    [].forEach.call(r.querySelectorAll(".mkm"), function(m){ m.classList.toggle("on", m.dataset.id === id); });
    var i0 = r.querySelector('.mkm[data-id="' + id + '"]').dataset.i; [].forEach.call(r.querySelectorAll(".mkml"), function(m){ m.classList.toggle("on", m.dataset.i === i0); });
    var i = +r.querySelector('.mkm[data-id="' + id + '"]').dataset.i, p = i - i % 2;
    [].forEach.call(r.querySelectorAll(".mkp"), function(l){ l.classList.toggle("on", +l.dataset.p === p); });
    r.style.setProperty("--mm", T.c || "200,200,210");
    var z = r.querySelector(".mkz"); z.querySelector(".mkzb").style.backgroundImage = "url(img/start/metall-" + id + ".webp)";
    var I = r.querySelector(".mki"); I.classList.remove("wechsel"); void I.offsetWidth; I.classList.add("wechsel");
    I.querySelector(".mkig").style.backgroundImage = "url(" + (a === "ferro" ? T.f : T.a) + ")";
    I.querySelector("em").innerHTML = (M.allo.tg || []).map(inl).join(" · ") + (M.era ? ' · <span class="era e' + M.era + '">Ära ' + M.era + "</span>" : "");
    I.querySelector("h2").innerHTML = inl(M.n);
    I.querySelector(".mkil").onclick = function(){ go("mb/charaktere/metallkuenste/" + MKID[id]); };
    I.querySelector(".mkiz").innerHTML = ["allo", "ferro", "haem"].map(function(k){ var x = M[k]; if(!x) return "";
      return '<div class="mkiz1' + (k === a ? " on" : "") + '" style="--ac:' + MKART[k].c + '" onclick="mkArt(\'' + k + '\')"><i>' + MKART[k].g + (x.gruppe ? " · " + inl(x.gruppe) : "") + "</i>" + (x.k ? "<b>" + inl(x.k) + "</b>" : "") + "<p>" + inl(x.b) + "</p></div>"; }).join("");
  };
  window.mkThema = function(){ var mk = document.querySelector(".mkw"), b = document.body;
    var sz = document.querySelector(".spz"); if(sz){ b.classList.add("th", "spzb"); b.style.setProperty("--mcr", "140,170,230"); b.style.setProperty("--mcr2", "190,160,240"); b.style.setProperty("--mta", "url(img/gal/sl-world-guide/full/s181-shadesmar-shadesmar-01.webp)"); var h2s = sz.closest(".kab") && sz.closest(".kab").querySelector("h2"); if(h2s){ var pgs = h2s.querySelector(".pg"); if(pgs){ var os = document.createElement("div"); os.className = "okp"; os.appendChild(pgs); sz.prepend(os); } h2s.remove(); } }
    if(mk){ b.classList.add("th", "mkp"); b.style.setProperty("--mcr", "143,184,222"); b.style.setProperty("--mcr2", "226,197,138"); b.style.setProperty("--mta", "url(img/gal/mb-world-guide/full/s012-pursuer-01.webp)");
      var mh = mk.closest(".kab") && mk.closest(".kab").querySelector("h2"); if(mh){ var pg2 = mh.querySelector(".pg"); if(pg2){ var o2 = document.createElement("div"); o2.className = "okp"; o2.appendChild(pg2); mk.prepend(o2); } mh.remove(); }
      window.__mkId = "steel"; mkMob(); mkArt("allo"); }
  };
  var SPSCH = {dustbringers:"asche", skybreakers:"gross", windrunners:"ehren", elsecallers:"tinten", lightweavers:"kryptiker", willshapers:"licht", truthwatchers:"dunst", stonewards:"gipfel"};
  /* Sprengsel-Seite (Roschar): dunkles Gesamtlayout mit Kopf, Sprungleiste, Strahlenden-Raster, niederen Sprengseln mit Filter, Einzigartigen, Leer- und verdorbenen Sprengseln */
  var SPF = {Wut:"214,58,52", Erwartung:"222,70,70", "Schönheit":"230,190,90", "Erschöpfung":"150,110,70", Angst:"150,90,200", Ruhm:"235,190,70", Freuden:"90,150,230", Schmerz:"240,140,60", Scham:"235,150,170", Schock:"240,225,140", "Kälte":"170,215,240", Decay:"190,175,140", Flammen:"245,140,50", Lebens:"130,220,90", "Glücks":"235,235,245", Regen:"80,160,240", Verwesungs:"200,60,60", Sternen:"220,225,255", Wind:"120,210,235"};
  function spFarbe(n){ for(var k in SPF) if(n.indexOf(k) === 0) return SPF[k]; return "160,170,200"; }
  function sprengselSeite(b){
    window.__srL = b.strahlend.x; var O = window.OTHEMA || {}, P = function(a){ return [].concat(a || []).map(function(t){ return "<p>" + inl(t) + "</p>"; }).join(""); };
    var kap = function(id, em, h, inner){ return '<section class="spz-k" id="spz-' + id + '"><header class="spz-h"><em>' + em + "</em><h3>" + h + "</h3></header>" + inner + "</section>"; };
    var arten = [["strahlend", "Strahlenden-Sprengsel", "sprengsel/ehren"], ["nieder", "Niedere Sprengsel", "sprengsel/leben"], ["einzig", "Einzigartige Sprengsel", "sprengsel/sturmvater"], ["leer", "Leersprengsel", "sprengsel/leer-kristall"], ["verderbt", "Verdorbene Sprengsel", ""]];
    var lesser = [];
    b.nieder.emo.x.forEach(function(r){ lesser.push({n:r[0], t:r[1], img:r[2], k:r[3], g:"emo"}); });
    b.nieder.natur.x.forEach(function(r){ lesser.push({n:r[0], t:r[1], img:r[2], k:r[3], g:"natur"}); });
    lesser.sort(function(a, c){ return ((c.img ? 2 : 0) + (c.k ? 1 : 0)) - ((a.img ? 2 : 0) + (a.k ? 1 : 0)); });
    var h = '<div class="spz">';
    /* Kopf */
    h += '<div class="spz-kopf"><div class="spz-kt">' + P(b.intro) + '<div class="spz-mm">' + P(b.merkmale) + '</div></div><div class="spz-kb"><span class="spz-glow"></span><img src="img/sprengsel/wind.webp" alt=""></div></div>';
    /* Sprungleiste */
    h += '<nav class="spz-nav"><p>' + inl(b.arten) + '</p><div>' + arten.map(function(a){ return '<a onclick="document.getElementById(\'spz-' + a[0] + '\').scrollIntoView({behavior:\'smooth\',block:\'start\'})">' + (a[2] ? '<img src="img/' + a[2] + '.webp" alt="">' : '<i class="spz-ni ' + a[0] + '"></i>') + "<span>" + a[1] + "</span></a>"; }).join("") + "</div></nav>";
    /* Strahlenden-Sprengsel */
    h += kap("strahlend", "Gebunden an die Orden", "Strahlenden-Sprengsel", '<div class="spz-tx">' + P(b.strahlend.txt) + '</div><div class="srk spz-r"><div class="srg">' +
      b.strahlend.x.map(function(o, i){ var T = O[o.orden] || {};
        return '<a class="src' + (o.maske ? " maske" : "") + '" data-i="' + i + '" style="order:' + (i * 2) + ";--oc:" + (T.c || "120,150,200") + '" onclick="srSel(' + i + ')"><span class="srh"></span><span class="srbild"><img class="srf" src="img/' + (o.simg || o.img) + '.webp" alt=""></span>' +
          '<span class="srov"><span class="srm"><img src="img/' + o.img + '.webp" alt=""></span><small>' + inl(String(o.schadesmar || o.koerper).replace(/^In Schadesmar\s*/, "").replace(/^./, function(c){ return c.toUpperCase(); })) + "</small></span>" +
          '<span class="srn"><img src="img/orden/' + o.orden + '-glyphe.webp" alt=""><b>' + inl(o.n) + "</b><small>" + esc(T.de || "") + "</small></span></a>"; }).join("") +
      '<a class="src srbs" style="order:' + (b.strahlend.x.length * 2) + '" onclick="document.getElementById(\'spz-einzig\').scrollIntoView({behavior:\'smooth\'})"><span class="srbsi"><img src="img/orden/bondsmiths-glyphe.webp" alt=""></span><span class="srn"><b>Bindeschmiede</b><small>Sturmvater · Zwilling · Nachtschauerin</small></span></a>' +
      '<div class="srd" hidden><button class="srx" type="button" title="Schließen" onclick="srSel(-1)">×</button><div class="srdf"><img alt=""></div><div class="srdt"><em>Strahlenden-Sprengsel</em><h3></h3><a class="srdo"></a><div class="srdz"><div class="srdk"><span class="srdm"><img alt=""></span><i>Im Körperreich</i><p></p></div><div class="srds"><i>In Schadesmar</i><p></p></div></div></div></div></div></div>');
    /* Niedere Sprengsel */
    h += kap("nieder", "Gefühle und Naturerscheinungen", "Niedere Sprengsel", '<div class="spz-tx">' + P(b.nieder.txt) + '</div><div class="spz-filter"><a class="on" data-f="alle" onclick="spFilter(this)">Alle</a><a data-f="emo" onclick="spFilter(this)">Emotionssprengsel</a><a data-f="natur" onclick="spFilter(this)">Natursprengsel</a></div>' +
      '<div class="spz-lg">' +
      lesser.map(function(r){ var c = spFarbe(r.n); return '<div class="spz-l ' + r.g + (r.img || r.k ? " mitb" : "") + (r.img && r.k ? " zwei" : "") + '" style="--sc:' + c + '">' + (r.img || r.k ? '<span class="spz-lb">' + (r.img ? '<img class="sch" src="img/' + r.img + '.webp" alt="">' : "") + (r.k ? '<img class="kr" src="img/' + r.k + '.webp" alt="">' : "") + (r.img && r.k ? '<i class="spz-rl"><span>Schadesmar</span><span>Körperreich</span></i>' : '<i class="spz-rl"><span>' + (r.img ? "Schadesmar" : "Körperreich") + "</span></i>") + "</span>" : '<i class="spz-dot"></i>') + '<div class="spz-lt"><em>' + (r.g === "emo" ? "Emotion" : "Natur") + "</em><b>" + inl(r.n) + "</b><p>" + inl(r.t) + "</p></div></div>"; }).join("") + "</div>" +
      '<div class="spz-gt"><p><b>Emotionssprengsel</b> ' + inl(b.nieder.emo.txt) + '</p><p><b>Natursprengsel</b> ' + inl(b.nieder.natur.txt) + "</p></div>");
    /* Einzigartige */
    h += kap("einzig", "Nur einmal auf Roschar", "Einzigartige Sprengsel", '<div class="spz-tx">' + P(b.einzig.txt) + '</div><div class="spz-ez">' + b.einzig.x.map(function(o, i){ var cl = /Sturmvater/.test(o.n) ? "sv" : /Nachtschauerin/.test(o.n) ? "ns" : "zw";
        return '<div class="spz-e ' + cl + '">' + (o.img ? '<span class="spz-eb" style="background-image:url(img/' + o.img + '.webp)"></span>' : '<span class="spz-eb"></span>') + (cl === "sv" ? '<i class="spz-blitz"></i>' : "") + '<div class="spz-et"><em>Bindeschmied-Sprengsel</em><b>' + inl(o.n) + "</b><p>" + inl(o.b) + "</p></div></div>"; }).join("") + '</div><p class="spz-nach">' + inl(b.einzig.nach) + "</p>");
    /* Leersprengsel */
    h += kap("leer", "Aus Odiums Investitur", "Leersprengsel", '<div class="spz-lb2"><div class="spz-lbt">' + P(b.leer.txt) + '</div><div class="spz-lbi"><img src="img/' + b.leer.img + '.webp" alt=""></div>' + (b.leer.kristall ? '<img class="spz-kri" src="img/' + b.leer.kristall + '.webp" alt="">' : "") + '</div><div class="spz-vg">' + b.leer.x.map(function(r){ return '<div class="spz-v"><b>' + inl(r[0]) + "</b><p>" + inl(r[1]) + "</p></div>"; }).join("") + "</div>");
    /* Verderbte */
    h += '<section class="spz-k spz-vd" id="spz-verderbt"><header class="spz-h"><em>Sja-anats Werk</em><h3>' + inl(b.verderbt.h) + "</h3></header>" + P(b.verderbt.b) + "</section>";
    return h + "</div>";
  }
  window.spFilter = function(a){ var r = a.closest(".spz-k"); [].forEach.call(r.querySelectorAll(".spz-filter a"), function(x){ x.classList.toggle("on", x === a); }); r.querySelector(".spz-lg").dataset.f = a.dataset.f; };
  /* Strahlenden-Sprengsel: Reigen der Schadesmar-Gestalten, Tafel mit beiden Erscheinungsformen */
  function sprengselReigen(b){
    window.__srL = b.x; var O = window.OTHEMA || {};
    return '<div class="srk"><div class="srg">' + b.x.map(function(o, i){ var T = O[o.orden] || {};
        return '<a class="src' + (o.simg ? "" : " ohne") + '" data-i="' + i + '" style="order:' + (i * 2) + ";--oc:" + (T.c || "120,150,200") + '" onclick="srSel(' + i + ')"><span class="srh"></span><img class="srf" src="img/' + (o.simg || o.img) + '.webp" alt="" loading="lazy">' +
          (o.simg ? '<span class="srm"><img src="img/' + o.img + '.webp" alt=""></span>' : "") +
          '<span class="srn"><img src="img/orden/' + o.orden + '-glyphe.webp" alt=""><b>' + inl(o.n) + "</b><small>" + esc(T.de || "") + "</small></span></a>"; }).join("") +
      '<div class="srd" hidden><button class="srx" type="button" title="Schließen" onclick="srSel(-1)">×</button><div class="srdf"><img alt=""></div><div class="srdt"><em>Strahlenden-Sprengsel</em><h3></h3><a class="srdo"></a><div class="srdz"><div class="srdk"><span class="srdm"><img alt=""></span><i>Im Körperreich</i><p></p></div><div class="srds"><i>In Schadesmar</i><p></p></div></div></div></div></div></div>';
  }
  window.srSel = function(i){
    var r = document.querySelector(".srk"); if(!r) return; var d = r.querySelector(".srd"), C = r.querySelectorAll(".src");
    if(i < 0 || window.__srI === i){ window.__srI = -1; d.hidden = true; [].forEach.call(C, function(m){ m.classList.remove("on"); }); return; }
    window.__srI = i; var o = window.__srL[i], T = (window.OTHEMA || {})[o.orden] || {};
    [].forEach.call(C, function(m){ m.classList.toggle("on", +m.dataset.i === i); });
    var n = getComputedStyle(r.querySelector(".srg")).gridTemplateColumns.split(" ").length, ende = Math.min(C.length - 1, Math.floor(i / n) * n + n - 1);
    d.style.order = ende * 2 + 1; d.style.setProperty("--oc", T.c || "120,150,200"); d.style.setProperty("--pf", ((i % n) + .5) / n * 100 + "%");
    d.hidden = false; d.style.animation = "none"; void d.offsetWidth; d.style.animation = "";
    d.querySelector(".srdf img").src = "img/" + (o.simg || o.img) + ".webp"; d.classList.toggle("maske", !!o.maske);
    d.querySelector("h3").innerHTML = inl(o.n);
    var od = d.querySelector(".srdo"); od.innerHTML = '<img src="img/orden/' + o.orden + '-glyphe.webp" alt="">' + esc(T.de || "") + " →"; od.onclick = function(){ go("sl/charaktere/radianten/" + o.orden); };
    d.querySelector(".srdm img").src = "img/" + o.img + ".webp";
    d.querySelector(".srdk p").innerHTML = inl(o.koerper.replace(/^Im Körperreich\s*/, "").replace(/^./, function(c){ return c.toUpperCase(); }));
    d.querySelector(".srds").style.display = o.schadesmar ? "" : "none";
    d.querySelector(".srds p").innerHTML = inl(o.schadesmar.replace(/^In Schadesmar\s*/, "").replace(/^./, function(c){ return c.toUpperCase(); }));
    var y = d.getBoundingClientRect(); if(y.bottom > innerHeight) scrollBy({top: Math.min(y.top - 140, y.bottom - innerHeight + 30), behavior:"smooth"});
  };
  /* Herolde: Raster aus zehn Karten, die Tafel klappt unter der Reihe des gewählten Herolds auf */
  function pantheon(b){
    window.__phL = b.x; var O = window.OTHEMA || {};
    return '<div class="phk"><div class="pha">' + (b.auf || []).map(function(t){ return "<p>" + inl(t) + "</p>"; }).join("") + '</div><div class="hsr">' +
      b.x.map(function(o, i){ var T = O[o.orden] || {};
        return '<a class="hst" data-i="' + i + '" style="--oc:' + (T.c || "226,197,138") + '" onclick="phSel(' + i + ')"><span class="hsn"><span class="hsl"></span><img class="hsb" src="img/herolde/statue-' + (i < 9 ? "0" : "") + (i + 1) + '.webp" alt=""><img class="hsg" src="img/orden/' + o.orden + '-glyphe.webp" alt=""></span><b>' + inl(o.n) + "</b><i>" + inl(o.titel) + "</i></a>"; }).join("") +
      '</div><div class="pkd" hidden><button class="pkx" type="button" title="Schließen" onclick="phSel(-1)">×</button><img class="phb" alt="" onclick="zoom(this.src)"><div class="phi"><em></em><h2></h2><b class="phti"></b><div class="phw"></div><div class="phx"></div></div></div></div>';
  }
  window.phSel = function(i){
    var r = document.querySelector(".phk"); if(!r) return; var d = r.querySelector(".pkd"), C = r.querySelectorAll(".hst");
    if(i < 0 || window.__phI === i){ window.__phI = -1; d.hidden = true; r.classList.remove("hat"); [].forEach.call(C, function(m){ m.classList.remove("on"); }); return; }
    window.__phI = i; var o = window.__phL[i], T = (window.OTHEMA || {})[o.orden] || {};
    r.classList.add("hat"); [].forEach.call(C, function(m){ m.classList.toggle("on", +m.dataset.i === i); });
    d.style.setProperty("--oc", T.c || "226,197,138"); var nS = getComputedStyle(r.querySelector(".hsr")).gridTemplateColumns.split(" ").length || C.length; d.style.setProperty("--pf", ((i % nS) + .5) / nS * 100 + "%");
    d.querySelector(".phb").src = "img/" + o.img + ".webp";
    d.hidden = false; d.style.animation = "none"; void d.offsetWidth; d.style.animation = "";
    d.querySelector("em").textContent = "Herold";
    d.querySelector("h2").innerHTML = inl(o.n);
    d.querySelector(".phti").innerHTML = inl(o.titel);
    d.querySelector(".phw").innerHTML =
      '<a class="phw1" onclick="go(\'sl/charaktere/radianten/' + o.orden + '\')"><i>Orden</i><span><img src="img/orden/' + o.orden + '-glyphe.webp" alt="">' + esc(T.de || o.orden) + "</span></a>" +
      '<div class="phw1"><i>Essenz</i><span>' + inl(o.ess) + "</span></div>" +
      '<div class="phw1"><i>Eigenschaften</i><span>' + o.tg.map(inl).join(" · ") + "</span></div>";
    d.querySelector(".phx").innerHTML = [].concat(o.b || []).map(function(t){ return "<p>" + inl(t) + "</p>"; }).join("");
    var y = d.getBoundingClientRect(); if(y.bottom > innerHeight) scrollBy({top: Math.min(y.top - 140, y.bottom - innerHeight + 30), behavior:"smooth"});
  };
  /* Die Ungemachten: neun Reliefs im Kreis, verbunden durch Odiums neunzackigen Stern */
  function unmadeKreis(b){
    var L = b.x.map(function(o){ var n = parseInt(((o.tg || []).join(" ").match(/(\d)\. Relief/) || [])[1] || 0, 10); return Object.assign({nr:n}, o); }).sort(function(x, y){ return x.nr - y.nr; });
    window.__umL = L; window.__umA = b.auf || []; window.__umLock = -1;
    var R = 250, C = 310, P = L.map(function(o, i){ var a = (-90 + i * 40) * Math.PI / 180; return [C + R * Math.cos(a), C + R * Math.sin(a)]; });
    var lin = ""; P.forEach(function(p, i){ var q = P[(i + 4) % 9]; lin += '<line data-a="' + i + '" data-b="' + ((i + 4) % 9) + '" x1="' + p[0].toFixed(1) + '" y1="' + p[1].toFixed(1) + '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '"/>'; });
    var glut = ""; for(var g = 0; g < 18; g++) glut += '<i style="left:' + (20 + Math.random() * 60).toFixed(1) + "%;animation-delay:" + (-Math.random() * 9).toFixed(1) + "s;animation-duration:" + (6 + Math.random() * 6).toFixed(1) + 's"></i>';
    return '<div class="umk"><div class="umc" onmouseleave="umSel(window.__umLock)"><div class="umglut">' + glut + '</div><svg class="ums" viewBox="0 0 620 620"><circle class="umr1" cx="310" cy="310" r="296"/><circle class="umr2" cx="310" cy="310" r="250"/><circle class="umr3" cx="310" cy="310" r="190"/>' + lin + "</svg>" +
      '<a class="umz" onclick="window.__umLock=-1;umSel(-1)" onmouseenter="umSel(-1)"><span>Odium</span><b>Die Neun<br>Schatten</b></a>' +
      L.map(function(o, i){ return '<a class="umm" data-i="' + i + '" style="left:' + (P[i][0] / 6.2).toFixed(2) + "%;top:" + (P[i][1] / 6.2).toFixed(2) + '%" onmouseenter="umSel(' + i + ')" onclick="window.__umLock=' + i + ';umSel(' + i + ')"><img src="img/' + o.img + '.webp" alt=""><span>' + inl(o.n) + "</span></a>"; }).join("") +
      '</div><div class="umi"><em></em><h2></h2><b></b><div class="umt"></div><div class="umx"></div></div>' + (b.cap ? '<p class="umcap">' + inl(b.cap) + "</p>" : "") + "</div>";
  }
  window.umSel = function(i){
    var r = document.querySelector(".umk"); if(!r) return; var o = i >= 0 ? window.__umL[i] : null;
    r.classList.toggle("wahl", !!o);
    [].forEach.call(r.querySelectorAll(".umm"), function(m){ m.classList.toggle("on", +m.dataset.i === i); });
    [].forEach.call(r.querySelectorAll(".ums line"), function(l){ l.classList.toggle("on", +l.dataset.a === i || +l.dataset.b === i); });
    var p = r.querySelector(".umi"); p.classList.remove("wechsel"); void p.offsetWidth; p.classList.add("wechsel");
    p.querySelector("em").textContent = o ? (o.nr ? o.nr + ". Relief" : "Ungemachte") : "Splinter von Odium";
    p.querySelector("h2").innerHTML = o ? inl(o.n) : "Die Ungemachten";
    p.querySelector("b").innerHTML = o ? inl(o.hl || "") : "Geister der Leere · Die Neun Schatten";
    p.querySelector(".umt").innerHTML = o ? (o.tg || []).filter(function(t){ return !/Relief/.test(t); }).map(function(t){ return "<span>" + inl(t) + "</span>"; }).join("") : "";
    p.querySelector(".umx").innerHTML = (o ? [].concat(o.b || []) : window.__umA).map(function(t){ return "<p>" + inl(t) + "</p>"; }).join("");
  };
  /* Organisationen: Ermittlungswand mit roten Fäden und Aktenmappen */
  var DOSA = {odium:"Odium|Verschmolzen|Bringer der Leere", diagramm:"Diagramm|Diagram|Taravangian", ghostbloods:"Geisterblüter|Ghostblood", himmelsbrecher:"Himmelsbrecher|Skybreaker", soehne:"Söhne der Ehre|Sons of Honor", weltensaenger:"Weltensänger|Worldsinger"};
  var DOSP = [[16,28,-5],[50,20,3],[84,30,-3],[22,74,4],[56,80,-4],[86,70,5],[50,50,0]];
  function dossier(b){
    var K = window.__kapK, A = K.abschnitte.filter(function(a){ return !a.voll; }), L = A.map(function(a){ return zsDaten(a); });
    var E = []; A.forEach(function(a, i){ var t = JSON.stringify(a.b); A.forEach(function(c, j){ if(j <= i) return; var ri = new RegExp(DOSA[c.id] || c.t), rj = new RegExp(DOSA[a.id] || a.t), tj = JSON.stringify(c.b); if(ri.test(t) || rj.test(tj)) E.push([i, j]); }); });
    window.__dosE = E;
    var svg = '<svg class="dsf" viewBox="0 0 100 100" preserveAspectRatio="none">' + E.map(function(e){ var p = DOSP[e[0]] || DOSP[6], q = DOSP[e[1]] || DOSP[6], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2 + 7;
      return '<path data-a="' + e[0] + '" data-b="' + e[1] + '" d="M' + p[0] + " " + (p[1] - 9) + " Q" + mx + " " + my + " " + q[0] + " " + (q[1] - 9) + '"/>'; }).join("") + "</svg>";
    var h = '<div class="ds"><div class="dsk"><em>' + esc(b.en) + '</em><h1>' + esc(b.h) + '</h1><span>Akten Roschars · ' + L.length + ' Gruppierungen</span></div><div class="dsw">' + svg +
      L.map(function(d, i){ var p = DOSP[i] || DOSP[6]; return '<a class="dsp" data-i="' + i + '" style="left:' + p[0] + "%;top:" + p[1] + "%;--r:" + p[2] + 'deg" onmouseenter="dosSel(' + i + ')" onmouseleave="dosSel(-1)" onclick="kapZu(\'' + d.id + '\')"><i class="dsn"></i><span class="dspb"' + (d.img ? ' style="background-image:url(img/' + d.img + '.webp)"' : "") + '></span><b>' + inl(d.t) + "</b></a>"; }).join("") + "</div>";
    h += '<div class="dsm">' + L.map(function(d, i){ return '<a class="dsa" data-i="' + i + '" onmouseenter="dosSel(' + i + ')" onmouseleave="dosSel(-1)" onclick="kapZu(\'' + d.id + '\')"><span class="dsr">Akte ' + ("0" + (i + 1)).slice(-2) + '</span><span class="dst">Vertraulich</span>' +
      (d.img ? '<span class="dsab" style="background-image:url(img/' + d.img + '.webp)"></span>' : "") + "<b>" + inl(d.t) + '</b><span class="dsx">' + inl(d.txt) + "</span>" + (d.ms.length ? '<span class="dsl">' + d.ms.slice(0, 6).map(function(m){ return "<i>" + inl(m) + "</i>"; }).join("") + "</span>" : "") + "</a>"; }).join("") + "</div></div>";
    return h;
  }
  window.dosSel = function(i){
    var r = document.querySelector(".ds"); if(!r) return; r.classList.toggle("wahl", i >= 0);
    var nb = {}; (window.__dosE || []).forEach(function(e){ if(e[0] === i) nb[e[1]] = 1; if(e[1] === i) nb[e[0]] = 1; });
    [].forEach.call(r.querySelectorAll(".dsf path"), function(p){ p.classList.toggle("on", +p.dataset.a === i || +p.dataset.b === i); });
    [].forEach.call(r.querySelectorAll(".dsp,.dsa"), function(p){ var j = +p.dataset.i; p.classList.toggle("on", j === i); p.classList.toggle("nb", !!nb[j]); });
  };
  /* Bilder in festen Rahmen: Hochformate nie oben abschneiden – ganz zeigen, Rest mit unscharfer Kopie füllen */
  window.bildFit = function(root){
    var SEL = ".zsb,.zskb,.gskb,.rfb,.skcb,.dsab,.dspb,.rfk,.skpb";
    [].forEach.call((root || document).querySelectorAll(SEL), function(el){
      var m = (el.style.backgroundImage || "").match(/url\(["']?([^"')]+)["']?\)/); if(!m) return;
      if(el.dataset.fit === m[1]) return; el.dataset.fit = m[1];
      var im = new Image(); im.onload = function(){
        var r = el.getBoundingClientRect(), br = r.width / Math.max(1, r.height), ir = im.naturalWidth / im.naturalHeight;
        el.classList.remove("bfit", "boben"); el.style.backgroundPosition = "";
        if(ir >= br * .8) return;
        if(ir >= 1.15 || el.matches(".skpb,.rfk")){ el.classList.add("boben"); return; }
        el.style.setProperty("--bi", "url(" + m[1] + ")"); el.classList.add("bfit");
      }; im.src = m[1];
    });
  };
  window.rsOn = function(e){ [].forEach.call(e.parentNode.children, function(c){ c.classList.toggle("on", c === e); }); };
  window.rsBlitz = function(){ var h = document.querySelector(".rsh"); if(!h) return; h.classList.remove("blitz"); void h.offsetWidth; h.classList.add("blitz"); };
  window.rosharThema = function(){
    var r = document.querySelector(".rs"); if(!r || !/^#sl\//.test(location.hash)) return;
    var b = document.body; b.classList.add("th", "ro"); b.style.setProperty("--mcr", "150,190,255"); b.style.setProperty("--mcr2", "226,197,138"); b.style.setProperty("--mta", "url(img/welcome/schlucht.webp)");
    var s = r.closest(".kab"), h2 = s && s.querySelector("h2"), pg = h2 && h2.querySelector(".pg");
    if(pg){ var p = document.createElement("div"); p.className = "okp"; p.appendChild(pg); r.querySelector(".rsh").appendChild(p); }
    if(h2) h2.remove();
    clearInterval(window.__rsT); window.__rsT = setInterval(function(){ if(!document.querySelector(".rsh")){ clearInterval(window.__rsT); return; } if(Math.random() < .45) rsBlitz(); }, 5200);
    setTimeout(rsBlitz, 700);
  };
  window.tiereThema = function(){ var K = window.__kapK; if(K && K.id === "tiere" && /^#(sl|mb)\//.test(location.hash)) document.body.classList.add("fb"); };
  window.kapFold = function(){ window.__kapZu = !window.__kapZu; var k = document.querySelector(".kap"); if(k) k.classList.toggle("zu", window.__kapZu); };
  window.kapSpy = function(){
    var secs = [].slice.call(document.querySelectorAll(".kab")); if(!secs.length) return;
    function on(){ var cur = secs[0]; secs.forEach(function(s){ if(s.getBoundingClientRect().top < 140) cur = s; });
      [].forEach.call(document.querySelectorAll("#skap a"), function(a){ a.classList.toggle("on", "kab-" + a.dataset.id === cur.id); }); }
    window.onscroll = on; on();
  };
})();
