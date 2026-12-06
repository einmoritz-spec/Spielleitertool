/* Cosmere – Suche (Taste „f“): Bereiche, Unterpunkte, Teile und Abenteuer beider Welten */
GSuche.add(function(add){
  ["sl","mb"].forEach(function(set){
    var S = COS_SET[set];
    S.bereiche.forEach(function(b){
      b.unter.forEach(function(u){
        add(S.name + " › " + b.t + " › " + u[1], S.name, "#" + set + "/" + b.id + "/" + u[0], [u[2]]);
        (u[5] || []).forEach(function(t){ add(S.name + " › " + u[1] + " › " + t[0], S.name, function(){ openBook(u[3], t[2]); }, [t[1]]); });
      });
    });
    S.abenteuer.forEach(function(a){
      add(a.en, "Abenteuer", "#" + set + "/a/" + a.id, [a.de, a.art]);
      (a.teile || []).forEach(function(t, j){ add(a.en + " › " + t[0], "Abenteuer", "#" + set + "/a/" + a.id + "/" + j, [t[1]]); });
    });
  });
  COS_THEMEN.forEach(function(t){ add(t.t, "Cosmere", "#cos/" + t.id, []); });
});
window.sucheOpen = GSuche.open;
