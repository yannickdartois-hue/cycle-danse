/* Acrodance : classe, observations, passages, notes, sauvegarde.
   Données sur l'appareil seulement (clé danse2de_notes), même structure qu'avant : eleves[], grp{}, el{} ; ajouts : obs{}, absA / absB. */
const NK = "danse2de_notes";
const VIDE = () => ({eleves:[], grp:{}, el:{}, obs:{}});
const plein = v => v !== "" && v != null;
const fr = v => String(v).replace(".", ",");
function notLu(){ const s = LS.get(NK, null); return s && s.classes ? s : {cur:"Classe 1", classes:{"Classe 1":VIDE()}}; }
/* Classes et groupes communs au tirage et aux notes */
function notState(){
  const s = notLu(), t = tirState(); let bs = false, bt = false;
  Object.keys(t.classes).forEach(k => { if(!s.classes[k]){ s.classes[k] = VIDE(); bs = true; } });
  Object.keys(s.classes).forEach(k => { if(!t.classes[k]){ t.classes[k] = {}; bt = true; } });
  if(!s.classes[s.cur]){ s.cur = Object.keys(s.classes)[0]; bs = true; }
  if(s.cur !== t.cur){ const c = s.classes[s.cur]; if((c && c.eleves.length) || !t.classes[t.cur]){ t.cur = s.cur; bt = true; } else { s.cur = t.cur; bs = true; } }
  if(bs) LS.set(NK, s); if(bt) tirSave(t);
  const c = s.classes[s.cur]; c.obs = c.obs || {}; c.grp = c.grp || {}; c.el = c.el || {};
  return s;
}
function notSave(s){ s.mod = (s.mod || 0) + 1; LS.set(NK, s); }
function classeActive(n){ const s = notState(), t = tirState(); if(!s.classes[n]) return; s.cur = n; t.cur = n; LS.set(NK, s); tirSave(t); }
function classeNouvelle(){ const s = notState(), n = (prompt("Nom de la classe (ex. 2de 8) :") || "").trim(); if(!n) return;
  if(!s.classes[n]){ s.classes[n] = VIDE(); LS.set(NK, s); } notState(); classeActive(n); }
function classeRenommer(){
  const s = notState(), t = tirState(), a = s.cur, n = (prompt("Nouveau nom de la classe :", a) || "").trim(); if(!n || n === a) return;
  const tv = x => !x || !Object.keys(x).length, nv = x => !x || !x.eleves.length;
  if((!tv(t.classes[n]) && !tv(t.classes[a])) || (!nv(s.classes[n]) && !nv(s.classes[a]))){ alert("La classe « " + n + " » existe déjà et contient des données. Rien n’a été changé."); return; }
  if(tv(t.classes[n])) t.classes[n] = t.classes[a] || {}; if(nv(s.classes[n])) s.classes[n] = s.classes[a];
  delete t.classes[a]; delete s.classes[a]; s.cur = t.cur = n; notSave(s); tirSave(t);
  const o = LS.get("danse2de_oeuvres", null); if(o && o.classes && o.classes[a]){ if(tv(o.classes[n])) o.classes[n] = o.classes[a]; delete o.classes[a]; LS.set("danse2de_oeuvres", o); }
}
/* ---------- Calcul ---------- */
const COMP = EVAL.afl1.filter(e => e.qui === "groupe"), INTERP = EVAL.afl1.filter(e => e.qui === "élève");
const ptsDe = L => L.reduce((a, e) => a + e.pts, 0);
/* une note saisie avec l'ancien barème ne dépasse jamais le nouveau maximum de la ligne */
const borne = (v, e) => Math.min(+v || 0, e.pts);
const degres = e => e.rep.map(r => { const m = r.match(/^(.*?)\s*:\s*(\d+(?:,\d+)?)\s*$/); return [m[1], parseFloat(m[2].replace(",", "."))]; });
function noteEleve(c, e){
  const g = c.grp[e.g] || {}, x = c.el[e.nom] || {};
  const comp = COMP.reduce((a, k, i) => a + borne(g["c" + i], k), 0);
  const p = (n, abs) => abs ? 0 : INTERP.reduce((a, k, i) => a + borne(x[n + i], k), 0);
  const interp = Math.max(p("a", x.absA), p("b", x.absB));
  return {comp, interp, tot:comp + interp + (+x.afl2 || 0) + (+x.afl3 || 0)};
}
/* Une note sur 20 n'existe que si tout est évalué ; sinon on dit ce qui manque */
function bilanEleve(c, e){
  const g = c.grp[e.g] || {}, x = c.el[e.nom] || {}, n = noteEleve(c, e), m = [];
  const ok = (p, abs) => !abs && INTERP.every((_, i) => plein(x[p + i]));
  n.compOk = !!e.g && COMP.every((_, i) => plein(g["c" + i])); n.interpOk = ok("a", x.absA) || ok("b", x.absB);
  if(!e.g) m.push("groupe"); if(!n.compOk) m.push("Composer");
  if(!n.interpOk) m.push(x.absA && x.absB ? "absent aux deux passages" : "Interpréter");
  if(!plein(x.afl2)) m.push("AFL2"); if(!plein(x.afl3)) m.push("AFL3");
  n.manque = m; n.note = m.length ? null : Math.round(n.tot * 4) / 4;
  n.rem = [x.absA ? "absent S7" : "", x.absB ? "absent S8" : ""].filter(Boolean).join(", ");
  return n;
}
/* Proposition AFL2 / AFL3 : le degré le plus souvent observé, le plus récent en cas d'égalité */
function propose(c, nom, k){ const L = (c.obs[nom] || []).filter(o => o.k === k).sort((a, b) => a.s < b.s ? -1 : 1); if(!L.length) return null;
  const n = {}; L.forEach(o => n[o.v] = (n[o.v] || 0) + 1); const M = Math.max(...Object.values(n)); return L.filter(o => n[o.v] === M).pop().v; }
const degAfl = (k, v) => (EVAL[k].deg.find(d => d[1] === +v) || [""])[0];
const groupesDe = c => [...new Set(c.eleves.map(e => e.g).filter(Boolean))].sort((a, b) => a.localeCompare(b, "fr", {numeric:true}));
const nomG = g => { const x = (tirState().classes[notLu().cur] || {})[g]; return x && x.nom ? g + " · " + x.nom : g; };
/* ---------- Écrans ---------- */
let ntP = null, ntG = null, obS = null, obD = null, clG = "G1";
const seaJour = () => (typeof seaH !== "undefined" && seaH) ? +seaH : LS.get("danse2de_jour", 0) + 1;
const chipN = (attr, l, on) => `<button type="button" class="chip ${on ? "on" : ""}" ${attr} aria-pressed="${!!on}">${l}</button>`;
function teteClasse(){ const s = notState(); return `<div class="form noprint ntcl"><label>Classe <select id="nt-cl">${Object.keys(s.classes).map(k => `<option ${k === s.cur ? "selected" : ""}>${esc(k)}</option>`).join("")}</select></label></div>`; }
const sansEleve = `<p class="note">Aucun élève pour cette classe. <button class="btn mini" type="button" data-tab="classe">Importer la liste</button></p>`;
const NOTE_VIEWS = {};
NOTE_VIEWS.classe = () => {
  const s = notState(), c = s.classes[s.cur], nb = tirState().nb, G = Array.from({length:nb}, (_, i) => "G" + (i + 1)), n = g => c.eleves.filter(e => e.g === g).length;
  return `<h2>Classe et groupes</h2>${teteClasse()}
  <div class="actions noprint"><button class="btn ghost mini" type="button" id="nt-add">Nouvelle classe</button><button class="btn ghost mini" type="button" id="nt-ren">Renommer</button></div>
  ${c.eleves.length ? `<h3>Répartir en groupes</h3><p>1. Choisir un groupe. 2. Toucher ses élèves. Ces groupes servent au tirage au sort et aux notes.</p>
  <div class="chips">${G.map(g => chipN(`data-clg="${g}"`, `${esc(nomG(g))} <small>(${n(g)})</small>`, clG === g)).join("")}${chipN('data-clg=""', "Sans groupe", clG === "")}${chipN('data-clg="x"', "✕ Retirer un élève", clG === "x")}</div>
  <div class="elgr">${c.eleves.map((e, k) => `<button type="button" class="elv ${e.g && e.g === clG ? "on" : ""}" data-cle-el="${k}">${esc(e.nom)}<small>${e.g || "sans groupe"}</small></button>`).join("")}</div>` : `<p class="note">Aucun élève pour cette classe : importe la liste ci-dessous.</p>`}
  <details class="sec" data-cle="classe|import" ${!c.eleves.length || OUVERTS["classe|import"] ? "open" : ""}><summary>Importer la liste Pronote</summary>
  <div class="form"><label>Fichier « Mes classes », Excel (.xlsx) ou .csv <input type="file" id="nt-file" accept=".xlsx,.csv,.txt,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv,text/plain"></label></div>
  <p>Ou coller la liste, un élève par ligne :</p><textarea id="nt-paste" placeholder="NOM Prénom"></textarea><div class="actions"><button class="btn mini" type="button" id="nt-pasteok">Ajouter ces élèves</button></div>
  <p class="small muted">Réimporter une liste ajoute les nouveaux élèves sans effacer les notes.</p></details>`;
};
NOTE_VIEWS.observer = () => {
  const s = notState(), c = s.classes[s.cur]; obS = obS || "S" + Math.min(8, Math.max(1, seaJour()));
  const D = [["afl2", "Se préparer (AFL2)"], ["afl3", "Tenir les rôles (AFL3)"]];
  const lig = ([k, t]) => `<div class="obl"><b>${t}</b><div class="deg">${EVAL[k].deg.map(d => `<button type="button" class="${obD === k + "|" + d[1] ? "on" : ""}" data-obd="${k}|${d[1]}">${esc(d[0])}</button>`).join("")}</div></div>`;
  const [ok, ov] = (obD || "|").split("|"), dt = ok && EVAL[ok].deg.find(d => d[1] === +ov);
  const vu = e => (c.obs[e.nom] || []).filter(o => o.s === obS);
  const L = c.eleves.map((e, k) => ({e, k})).sort((a, b) => (a.e.g || "zz").localeCompare(b.e.g || "zz", "fr", {numeric:true}));
  return `<h2>Observer en séance</h2>${teteClasse()}<div class="chips">${SEANCES.map(x => chipN(`data-obs="${x.id}"`, x.id, x.id === obS)).join("")}</div>
  ${c.eleves.length ? `<div class="obt">${D.map(lig).join("")}<p>${dt ? `<b>${esc(dt[0])} :</b> ${esc(dt[2])} <b>Touche les élèves concernés.</b>` : "1. Toucher ce que tu vois. 2. Toucher les élèves concernés."}</p></div>
  <div class="elgr">${L.map(({e, k}) => { const v = vu(e); return `<button type="button" class="elv ${dt && v.some(o => o.k === ok && o.v === +ov) ? "on" : ""}" data-obe="${k}" ${dt ? "" : "disabled"}>${esc(e.nom)}<small>${e.g || "–"}${v.map(o => ` · ${o.k === "afl2" ? "2" : "3"} ${esc(degAfl(o.k, o.v))}`).join("")}</small></button>`; }).join("")}</div>
  <p class="small muted">Retoucher un élève enlève l’observation. Ces observations proposent un degré au moment de noter ; c’est toi qui valides.</p>` : sansEleve}`;
};
function ligDeg(titre, D, v, attr, txt){ const d = plein(v) && D.find(x => x[1] === +v);
  return `<div class="ldeg"><span class="lt">${esc(titre)}</span><div class="deg">${D.map(x => `<button type="button" class="${plein(v) && +v === x[1] ? "on" : ""}" data-nv="${attr}|${x[1]}" title="${esc(x[0])}" aria-label="${esc(titre + " : " + x[0] + ", " + fr(x[1]))}">${txt ? `${esc(x[0])}<b>${fr(x[1])}</b>` : fr(x[1])}</button>`).join("")}</div>${d && !txt ? `<small>${esc(d[0])}</small>` : ""}</div>`; }
NOTE_VIEWS.notation = () => {
  const s = notState(), c = s.classes[s.cur], G = groupesDe(c); ntP = ntP || (seaJour() === 7 ? "a" : "b"); if(!G.includes(ntG)) ntG = G[0];
  const abs = ntP === "a" ? "absA" : "absB", fait = g => c.eleves.filter(e => e.g === g).every(e => { const x = c.el[e.nom] || {}; return x[abs] || INTERP.every((_, i) => plein(x[ntP + i])); }) && (ntP === "a" || COMP.every((_, i) => plein((c.grp[g] || {})["c" + i])));
  const v = c.grp[ntG] || {}, L = c.eleves.map((e, k) => ({e, k})).filter(o => o.e.g === ntG), i0 = G.indexOf(ntG), nx = G[i0 + 1];
  const court = e => e.el.replace(/^(Interpréter|Composer) · /, "");
  const comp = COMP.map((e, i) => ligDeg(court(e) + " /" + e.pts, degres(e), v["c" + i], `g|${ntG}|c${i}`, true)).join("");
  const sansG = c.eleves.filter(e => !e.g).length;
  return `<h2>Groupe qui passe</h2>${teteClasse()}
  ${!c.eleves.length ? sansEleve : !G.length ? `<p class="note">Les élèves ne sont pas encore répartis. <button class="btn mini" type="button" data-tab="classe">Faire les groupes</button></p>` : `
  <div class="chips">${chipN('data-ntp="a"', "S7 · 1er passage", ntP === "a")}${chipN('data-ntp="b"', "S8 · passage final", ntP === "b")}</div>
  <div class="chips">${G.map(g => chipN(`data-ntg="${g}"`, (fait(g) ? "✓ " : "") + esc(nomG(g)), g === ntG)).join("")}</div>
  ${sansG ? `<p class="warnbox">${sansG} élève${sansG > 1 ? "s" : ""} sans groupe : <button class="btn mini ghost" type="button" data-tab="classe">compléter</button></p>` : ""}
  ${ntP === "b" ? `<h3>Composer · le groupe (${fr(COMP.reduce((a, e, i) => a + borne(v["c" + i], e), 0))} / ${ptsDe(COMP)})</h3><div class="card ntc">${comp}</div>`
    : `<details class="sec" data-cle="nt|comp" ${OUVERTS["nt|comp"] ? "open" : ""}><summary>Composer : se note en S8 (repérage possible)</summary><div class="ntc">${comp}</div></details>`}
  <h3>Interpréter · chaque élève</h3><div class="nte">${L.map(({e, k}) => { const x = c.el[e.nom] || {}; return `<div class="card nteg ${x[abs] ? "abs" : ""}"><header><b>${esc(e.nom)}</b><button type="button" class="chip ${x[abs] ? "on" : ""}" data-nabs="${k}" aria-pressed="${!!x[abs]}">Absent</button></header>${x[abs] ? `<p class="small">Absent à ce passage. ${ntP === "a" ? "Seul S8 comptera." : "Seul S7 comptera."}</p>` : INTERP.map((q, i) => ligDeg(["Engagement", "4 figures, 2 rôles", "Écoute, temps"][i] + " /" + q.pts, degres(q), x[ntP + i], `e|${k}|${ntP}${i}`)).join("")}</div>`; }).join("")}</div>
  <details class="sec" data-cle="nt|afl" ${OUVERTS["nt|afl"] ? "open" : ""}><summary>AFL2 et AFL3 de ce groupe (tout le cycle)</summary>
  ${L.some(({e}) => ["afl2", "afl3"].some(a => !plein((c.el[e.nom] || {})[a]) && propose(c, e.nom, a) != null)) ? `<div class="actions"><button class="btn" type="button" id="nt-prop">Valider les degrés proposés</button></div>` : ""}
  <div class="nte">${L.map(({e, k}) => { const x = c.el[e.nom] || {}; return `<div class="card nteg"><header><b>${esc(e.nom)}</b></header>${["afl2", "afl3"].map(a => { const p = propose(c, e.nom, a), O = (c.obs[e.nom] || []).filter(o => o.k === a).sort((m, n) => m.s < n.s ? -1 : 1); return ligDeg(a.toUpperCase() + " /4", EVAL[a].deg.map(d => [d[0], d[1]]), x[a], `e|${k}|${a}`) + (O.length ? `<small class="ob">Vu : ${O.map(o => o.s + " " + esc(degAfl(a, o.v))).join(", ")}${!plein(x[a]) ? ` → proposé : <b>${esc(degAfl(a, p))} ${fr(p)}</b>` : ""}</small>` : ""); }).join("")}</div>`; }).join("")}</div></details>
  <div class="actions">${nx ? `<button class="btn" type="button" data-ntg="${nx}">Groupe suivant : ${esc(nomG(nx))} ▶</button>` : `<button class="btn" type="button" data-tab="synthese">Voir les notes ▶</button>`}<button class="btn ghost" type="button" data-tab="eval">Revoir la grille</button></div>`}`;
};
NOTE_VIEWS.synthese = () => {
  const s = notState(), c = s.classes[s.cur], B = c.eleves.map((e, k) => ({e, k, b:bilanEleve(c, e)})), inc = B.filter(x => x.b.manque.length).length, neuf = (s.mod || 0) - (s.sauvMod || 0);
  return `<h2>Notes et export</h2>${teteClasse()}
  ${c.eleves.length ? `<p class="${inc ? "warnbox" : "note"}">${inc ? `<b>${inc} élève${inc > 1 ? "s" : ""} sur ${B.length} sans note complète.</b> Ils sortent sans note dans l’export, jamais avec un 0.` : `Les ${B.length} élèves ont une note complète.`}</p>
  <table class="tab nts"><tr><th>Élève</th><th>Gr.</th><th>Comp. /${ptsDe(COMP)}</th><th>Interp. /${ptsDe(INTERP)}</th><th>AFL2</th><th>AFL3</th><th>/20</th></tr>${B.map(({e, k, b}) => { const x = c.el[e.nom] || {}, t = (ok, v) => ok ? fr(v) : "–"; return `<tr><td>${esc(e.nom)}${b.rem ? `<br><small>${b.rem}</small>` : ""}</td><td>${e.g ? `<button type="button" class="btn mini ghost" data-ntg="${e.g}" data-aller="1">${e.g}</button>` : "–"}</td><td>${t(b.compOk, b.comp)}</td><td>${t(b.interpOk, b.interp)}</td><td>${t(plein(x.afl2), x.afl2)}</td><td>${t(plein(x.afl3), x.afl3)}</td><td class="tot">${b.note != null ? fr(b.note) : `<small>manque : ${b.manque.join(", ")}</small>`}</td></tr>`; }).join("")}</table>` : sansEleve}
  <div class="actions noprint"><button class="btn" type="button" id="nt-csv" ${c.eleves.length ? "" : "disabled"}>Exporter en CSV</button></div>
  <h3>Sauvegarde</h3><p class="${neuf > 0 && (c.eleves.length || s.sauvT) ? "warnbox" : ""}">${s.sauvT ? "Dernière sauvegarde : " + new Date(s.sauvT).toLocaleString("fr-FR", {day:"2-digit", month:"2-digit", year:"numeric", hour:"2-digit", minute:"2-digit"}) + (neuf > 0 ? " · modifié depuis" : " · à jour") : "Aucune sauvegarde pour l’instant."} Un iPad perdu ou effacé, c’est tout le cycle à refaire : sauvegarde après S7 et S8.</p>
  <div class="actions noprint"><button class="btn" type="button" id="nt-sauv">💾 Sauvegarder toutes mes classes</button><label class="btn ghost">Restaurer<input type="file" id="nt-rest" accept=".json,application/json" hidden></label></div>
  <details class="sec" data-cle="syn|raz"><summary>Fin de cycle : effacer cette classe</summary><p>Efface les élèves, les observations et les notes de ${esc(s.cur)}. Les tirages restent.</p><button class="btn ghost" type="button" id="nt-raz">Effacer cette classe</button></details>`;
};
/* ---------- Import ---------- */
const COMPLET = n => { const w = n.split(/\s+/); return w.length > 1 && w.some(x => /[A-ZÀ-Ý]{2}/.test(x) && x === x.toUpperCase()) && w.some(x => x !== x.toUpperCase()); };
function lireLignes(txt){
  const l = txt.replace(/^\uFEFF/, "").split(/\r?\n/).filter(x => x.trim()), t = l.slice(0, 5).join("\n"), sep = /;/.test(t) ? ";" : /\t/.test(t) ? "\t" : /,/.test(t) ? "," : null;
  return l.map(x => { if(!sep) return [x.trim().replace(/^"|"$/g, "")]; const o = []; let q = false, v = "";
    for(let i = 0; i < x.length; i++){ const ch = x[i]; if(ch === '"'){ if(q && x[i + 1] === '"'){ v += '"'; i++; } else q = !q; } else if(ch === sep && !q){ o.push(v.trim()); v = ""; } else v += ch; }
    o.push(v.trim()); return o; });
}
const nettes = R => R.map(r => r.map(x => String(x == null ? "" : x).replace(/\s+/g, " ").trim())).filter(r => r.some(Boolean));
/* Fichier « Mes classes » du portail (ou toute liste avec plusieurs classes) : {classe: lignes} ; sinon null */
function parClasse(R){
  R = nettes(R); const h = R.slice(0, 10).findIndex(r => r.some(x => /^classe$/i.test(x)) && r.some(x => /^(nom|[ée]l[èe]ve)/i.test(x))); if(h < 0) return null;
  const i = R[h].findIndex(x => /^classe$/i.test(x)), o = {}; R.slice(h + 1).forEach(r => { if(r[i]) (o[r[i]] = o[r[i]] || [R[h]]).push(r); });
  return Object.keys(o).length > 1 ? o : null;
}
function ajouterListe(R){
  const P = parClasse(R); if(!P){ ajouterNoms(nomsDe(R)); return; }
  const K = Object.keys(P), s0 = notState().cur, sec = K.filter(k => /^2/.test(k)), rep = prompt("Classes trouvées : " + K.join(", ") + ".\nLesquelles importer ? (séparées par des virgules)", (K.includes(s0) ? [s0] : sec.length ? sec : K).join(", "));
  if(rep === null) return; const V = rep.split(/[,;]/).map(x => x.trim().toLowerCase()).filter(Boolean), L = K.filter(k => V.includes(k.toLowerCase()));
  if(!L.length){ alert("Aucune classe reconnue. Rien n’a été importé."); return; }
  const s = notState(); let n = 0; L.forEach(k => { s.classes[k] = s.classes[k] || VIDE(); n += verser(s.classes[k], nomsDe(P[k])).n; }); notSave(s); notState(); classeActive(L[0]);
  OUVERTS["classe|import"] = false; render(); alert(`${n} élèves ajoutés : ${L.join(", ")}.`);
}
function nomsDe(R){
  R = R.map(r => r.map(x => String(x == null ? "" : x).replace(/\s+/g, " ").trim())).filter(r => r.some(Boolean));
  const eN = x => /^nom\b/i.test(x) && x.length < 30, eP = x => /^pr[ée]nom/i.test(x), eE = x => /^([ée]l[èe]ves?|nom et pr[ée]nom|nom pr[ée]nom)$/i.test(x);
  const h = R.slice(0, 10).findIndex(r => r.some(x => eN(x) || eP(x) || eE(x)));
  if(h >= 0){ const T = R[h], iE = T.findIndex(eE), iP = T.findIndex(eP), iN = T.findIndex((x, i) => eN(x) && i !== iE);
    const f = iE >= 0 ? r => r[iE] : iN >= 0 && iP >= 0 ? r => (r[iN] || "") + " " + (r[iP] || "") : r => r[iN >= 0 ? iN : iP];
    return R.slice(h + 1).map(r => (f(r) || "").trim()).filter(n => /[A-Za-zÀ-ÿ]{2}/.test(n)); }
  return R.map(r => { const a = r[0] || "", b = r[1] || ""; return b.length > 1 && !/\d/.test(b) && !/^(fille|gar[cç]on|f[ée]minin|masculin)$/i.test(b) && !COMPLET(a) ? a + " " + b : a; }).filter(n => /[A-Za-zÀ-ÿ]{2}/.test(n));
}
function verser(c, noms){ const vu = {}, plus = []; let n = 0;
  noms.forEach(x => { const k = x.toLowerCase(); vu[k] = (vu[k] || 0) + 1; const nom = vu[k] > 1 ? `${x} (${vu[k]})` : x; if(vu[k] > 1) plus.push(x);
    if(!c.eleves.some(e => e.nom.toLowerCase() === nom.toLowerCase())){ c.eleves.push({nom, g:""}); n++; } });
  return {n, plus};
}
function ajouterNoms(noms){
  const s = notState(), {n, plus} = verser(s.classes[s.cur], noms);
  notSave(s); OUVERTS["classe|import"] = false; render();
  alert(!noms.length ? "Aucun nom trouvé dans cette liste." : `${n} élève${n > 1 ? "s ajoutés" : " ajouté"} à ${s.cur}.${plus.length ? "\nMême nom deux fois : " + plus.join(", ") + " → noté « (2) ». Si c’est une erreur, retire-le." : ""}`);
}
function importNoms(txt){ ajouterListe(lireLignes(txt)); }
/* Excel .xlsx lu sans bibliothèque : archive zip, première feuille */
async function lireXlsx(buf){
  const u = new Uint8Array(buf), d = new DataView(buf), td = new TextDecoder(); let p = u.length - 22; while(p >= 0 && d.getUint32(p, true) !== 0x06054b50) p--; if(p < 0) throw Error("zip");
  const F = {}; let q = d.getUint32(p + 16, true); for(let i = d.getUint16(p + 10, true); i--;){ const l = d.getUint16(q + 28, true); F[td.decode(u.subarray(q + 46, q + 46 + l))] = [d.getUint16(q + 10, true), d.getUint32(q + 20, true), d.getUint32(q + 42, true)]; q += 46 + l + d.getUint16(q + 30, true) + d.getUint16(q + 32, true); }
  const lire = async n => { const f = F[n]; if(!f) return null; const o = f[2] + 30 + d.getUint16(f[2] + 26, true) + d.getUint16(f[2] + 28, true), z = u.subarray(o, o + f[1]);
    const t = f[0] ? await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text() : td.decode(z); return new DOMParser().parseFromString(t, "text/xml"); };
  const tous = (x, n) => [...x.getElementsByTagNameNS("*", n)], txt = x => tous(x, "t").filter(t => t.parentNode.localName !== "rPh").map(t => t.textContent).join("");
  const ss = await lire("xl/sharedStrings.xml"), S = ss ? tous(ss, "si").map(txt) : [];
  const nom = Object.keys(F).filter(n => /^xl\/worksheets\/[^/]+\.xml$/.test(n)).sort((a, b) => a.localeCompare(b, "en", {numeric:true}))[0], w = await lire(nom); if(!w) throw Error("feuille");
  return tous(w, "row").map(r => { const o = []; tous(r, "c").forEach((c, i) => { const m = (c.getAttribute("r") || "").match(/^[A-Z]+/), k = m ? [...m[0]].reduce((a, x) => a * 26 + x.charCodeAt(0) - 64, 0) - 1 : i, v = tous(c, "v")[0], t = c.getAttribute("t"); o[k] = t === "s" ? S[+v.textContent] : t === "inlineStr" ? txt(c) : v ? v.textContent : ""; }); return Array.from(o, x => x || ""); });
}
async function importFichier(f){
  try{ const b = await f.arrayBuffer(), u = new Uint8Array(b);
    if(u[0] === 0x50 && u[1] === 0x4b){ ajouterListe(await lireXlsx(b)); return; }
    if(u[0] === 0xd0 && u[1] === 0xcf){ alert("Ancien format Excel (.xls) : enregistre le fichier en .xlsx, ou colle la liste."); return; }
    let t; try{ t = new TextDecoder("utf-8", {fatal:true}).decode(b); }catch(e){ t = new TextDecoder("windows-1252").decode(b); }
    importNoms(t);
  }catch(e){ alert("Fichier illisible sur cet appareil. Colle la liste à la place (copier la colonne des noms dans Excel)."); }
}
/* ---------- Export et sauvegarde ---------- */
function telecharger(nom, texte, type){ const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([texte], {type})); a.download = nom; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); }
const nomFic = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "-");
function exportCSV(){
  const s = notState(), c = s.classes[s.cur], q = v => /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  const L = [["Classe", "Élève", "Groupe", "Composer /" + ptsDe(COMP), "Interpréter /" + ptsDe(INTERP), "AFL2 /4", "AFL3 /4", "Note /20", "Remarque"]];
  c.eleves.forEach(e => { const x = c.el[e.nom] || {}, b = bilanEleve(c, e); L.push([s.cur, e.nom, e.g, b.compOk ? fr(b.comp) : "", b.interpOk ? fr(b.interp) : "", plein(x.afl2) ? fr(x.afl2) : "", plein(x.afl3) ? fr(x.afl3) : "", b.note != null ? fr(b.note) : "", [b.rem, b.manque.length ? "non évalué : " + b.manque.join(", ") : ""].filter(Boolean).join(" ; ")]); });
  telecharger(`danse-2de-${nomFic(s.cur)}.csv`, "\uFEFF" + L.map(l => l.map(q).join(";")).join("\n"), "text/csv;charset=utf-8");
}
const CLES = ["danse2de_notes", "danse2de_tirages", "danse2de_jour", "danse2de_oeuvres", "danse2de_cartes"];
function sauvegarder(){
  const s = notState(); s.sauvT = Date.now(); s.sauvMod = s.mod || 0; const d = {}; CLES.forEach(k => { const v = k === NK ? s : LS.get(k, null); if(v !== null) d[k] = v; });
  window.telecharger("acrodance_sauvegarde_" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify({app:"cycle-danse", v:1, le:s.sauvT, donnees:d}), "application/json");
  LS.set(NK, s); render();
}
async function restaurer(f){
  try{ const o = JSON.parse(await EPSCoffre.lireFichier(f)); if(!o || o.app !== "cycle-danse" || !o.donnees || !o.donnees[NK] || !o.donnees[NK].classes) throw Error("Ce fichier n’est pas une sauvegarde d’Acrodance.");
    const n = Object.entries(o.donnees[NK].classes).map(([k, c]) => `${k} (${c.eleves.length} élèves)`).join(", ");
    if(!confirm(`Restaurer la sauvegarde du ${new Date(o.le).toLocaleDateString("fr-FR")} : ${n} ?\nElle REMPLACE toutes les classes, les tirages et les notes de cet appareil.`)) return;
    CLES.forEach(k => { if(k in o.donnees) LS.set(k, o.donnees[k]); else localStorage.removeItem(k); }); render(); alert("Sauvegarde restaurée.");
  }catch(e){ alert(e instanceof SyntaxError ? "Fichier illisible." : e.message); }
}
/* ---------- Événements ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if(!b) return; const d = b.dataset, maj = f => { const s = notState(); f(s.classes[s.cur]); notSave(s); render(); };
  if(b.id === "nt-add" || b.id === "tir-add"){ classeNouvelle(); render(); }
  else if(b.id === "nt-ren" || b.id === "tir-ren"){ classeRenommer(); render(); }
  else if(b.id === "nt-pasteok") importNoms($("#nt-paste").value);
  else if(b.id === "nt-csv") exportCSV();
  else if(b.id === "nt-sauv") sauvegarder();
  else if(b.id === "nt-raz"){ const s = notState(); if(confirm("Effacer les élèves, les observations et les notes de " + s.cur + " ?")){ s.classes[s.cur] = VIDE(); notSave(s); render(); } }
  else if(d.clg !== undefined){ clG = d.clg; render(); }
  else if(d.cleEl !== undefined) maj(c => { const x = c.eleves[+d.cleEl]; if(clG === "x"){ if(confirm(`Retirer ${x.nom} de la classe, avec ses notes ?`)){ c.eleves.splice(+d.cleEl, 1); delete c.el[x.nom]; delete c.obs[x.nom]; } } else x.g = x.g === clG ? "" : clG; });
  else if(d.obs){ obS = d.obs; render(); }
  else if(d.obd){ obD = obD === d.obd ? null : d.obd; render(); }
  else if(d.obe !== undefined && obD) maj(c => { const n = c.eleves[+d.obe].nom, [k, v] = obD.split("|"), L = c.obs[n] || [], o = L.find(x => x.s === obS && x.k === k); c.obs[n] = L.filter(x => x !== o); if(!o || o.v !== +v) c.obs[n].push({s:obS, k, v:+v}); });
  else if(d.ntp){ ntP = d.ntp; render(); }
  else if(d.ntg){ ntG = d.ntg; if(d.aller) curTab = "notation"; render(); window.scrollTo(0, 0); }
  else if(d.nabs !== undefined) maj(c => { const n = c.eleves[+d.nabs].nom, x = c.el[n] = c.el[n] || {}, k = ntP === "a" ? "absA" : "absB"; x[k] = x[k] ? 0 : 1; });
  else if(d.nv) maj(c => { const [t, i, k, v] = d.nv.split("|"), o = t === "g" ? c.grp : c.el, n = t === "g" ? i : c.eleves[+i].nom, x = o[n] = o[n] || {}; x[k] = plein(x[k]) && +x[k] === +v ? "" : v; });
  else if(b.id === "nt-prop") maj(c => c.eleves.filter(e => e.g === ntG).forEach(e => { const x = c.el[e.nom] = c.el[e.nom] || {}; ["afl2", "afl3"].forEach(a => { const p = propose(c, e.nom, a); if(!plein(x[a]) && p != null) x[a] = String(p); }); }));
});
document.addEventListener("change", e => { const t = e.target;
  if(t.id === "nt-cl" || t.id === "tir-cl"){ classeActive(t.value); ntG = null; render(); }
  else if(t.id === "nt-file" && t.files[0]) importFichier(t.files[0]);
  else if(t.id === "nt-rest" && t.files[0]){ restaurer(t.files[0]); t.value = ""; }
});
