/* © Yannick Dartois — Tous droits réservés. Empreinte : YD-EPS-cycle-danse
   Acrodance · outils de création (v1.57, 18/12/2026) — ajoutés À CÔTÉ de l'existant, rien n'est modifié dans les séances.
   - Cartes de création : une consigne à piocher pour chaque étape de la démarche (improviser, fixer, relier, composer, présenter).
   - Paramètres du mouvement : corps, espace, temps, énergie, relation ; et « du geste quotidien au geste dansé ».
   - Œuvres inducteurs : œuvres d'art, œuvres chorégraphiques, objets, sons, personnages, à tirer par groupe en plus du thème.
   - Miroir vidéo : l'iPad filme et remontre l'image avec 3 à 30 s de décalage. RIEN n'est enregistré : les images restent
     quelques secondes en mémoire vive puis sont effacées ; tout s'efface à l'arrêt. Fonctionne hors ligne.
   Idée de départ : l'appli « Danse de création » d'EPS Mania ; contenus réécrits pour le cycle (porters, focales, Seconde).
   Chargé par outils.html AVANT le script principal : les vues sont ajoutées à VIEWS par Object.assign(VIEWS, CREA_VIEWS). */
'use strict';

/* ================== DONNÉES ================== */
const CR_ETAPES = [
  {id:"imp", nom:"Improviser", q:"Qu’est-ce qu’on pourrait essayer d’autre ?", c:"#0e7490"},
  {id:"fix", nom:"Fixer", q:"Qu’est-ce qu’on garde ?", c:"#15803d"},
  {id:"phr", nom:"Relier", q:"Comment on enchaîne nos trouvailles ?", c:"#b45309"},
  {id:"com", nom:"Composer", q:"Comment on s’organise à plusieurs ?", c:"#a21caf"},
  {id:"pre", nom:"Présenter", q:"Qu’est-ce que le public va voir et ressentir ?", c:"#1d4ed8"}
];
/* v:1 = carte « Variation » : on tire en plus un paramètre et une transformation. t = onglet à ouvrir. */
const CR_CARTES = {
  imp:[
    {t:"Trois façons d’entrer", c:"Trouvez trois manières d’arriver dans votre porter de départ : en roulant, à reculons, en glissant… Gardez la plus surprenante."},
    {t:"Le point de contact", c:"À deux, gardez un point de contact (épaule, dos, main) et déplacez-vous 30 s sans le perdre. Le contact peut rouler d’une partie du corps à l’autre."},
    {t:"Le verbe du thème", c:"Chacun choisit un verbe lié à votre thème et l’improvise 20 s. Les autres disent ce qu’ils ont reconnu."},
    {t:"Trois niveaux", c:"Improvisez 30 s en passant par le sol, les genoux et la station debout. À chaque changement de niveau, quelqu’un est soutenu ou porté."},
    {t:"Jusqu’où pencher ?", c:"Partez d’un contrepoids à deux. Cherchez jusqu’où vous pouvez vous pencher, puis comment revenir sans à-coup. Le pareur reste prêt."},
    {t:"La statue qui s’anime", c:"Le groupe forme une statue figée. Une seule personne bouge et transforme la statue, les autres s’adaptent. Puis la suivante."},
    {t:"Une image, 20 secondes", c:"Quelqu’un annonce une image (une vague, une machine, un arbre dans le vent). Vous avez 20 s pour la montrer avec un porter."},
    {t:"Change un paramètre", c:"Rejouez ce que vous venez de trouver en ne changeant QUE ce paramètre :", v:1}
  ],
  fix:[
    {t:"Garder trois trouvailles", c:"Parmi tout ce que vous avez essayé, gardez trois moments. Donnez un nom à chacun pour vous en souvenir."},
    {t:"Le test des trois fois", c:"Un moment est fixé quand le groupe le refait trois fois de suite à l’identique. Sinon, simplifiez-le."},
    {t:"Image de départ, image de fin", c:"Décidez où est chacun, ce qu’il regarde et combien de temps on tient, au début et à la fin."},
    {t:"Sur les temps", c:"Mettez chaque moment sur des temps (8 temps par moment). Notez qui fait quoi, sur quel temps."},
    {t:"Vu de loin", c:"Un élève s’éloigne à 6 m et regarde votre figure. Est-elle nette, lisible ? Corrigez ce qui flotte."},
    {t:"Où va le regard ?", c:"Pour chaque moment gardé, décidez où va le regard : le partenaire, le public, le sol ou le lointain."},
    {t:"Le pareur danse aussi", c:"Dans chaque porter gardé, le pareur a une place et un geste fixés : il fait partie de la chorégraphie, ses mains restent prêtes."},
    {t:"Garder ou changer ?", c:"Essayez ce paramètre sur un des moments fixés, puis votez : ancienne ou nouvelle version ?", v:1}
  ],
  phr:[
    {t:"Sortir pour mieux entrer", c:"Reliez vos trois moments sans vous arrêter : comment sort-on d’un porter pour entrer dans le suivant ?"},
    {t:"Par le sol", c:"Une liaison sur deux passe par le sol : roulade, glissade, reptation."},
    {t:"Le fil invisible", c:"Entre deux porters, un danseur en guide un autre à distance, sans le toucher, par le regard ou la main."},
    {t:"Trois secondes", c:"Placez un arrêt de 3 s dans votre phrase. Tout le groupe le tient, sans bouger d’un cil."},
    {t:"Lent pour monter, vite pour sortir", c:"Montez le porter lentement et sortez vite, puis l’inverse. Gardez la version la plus lisible."},
    {t:"Un geste de tous les jours", c:"Glissez un geste du quotidien, transformé, dans une liaison (onglet Paramètres › geste quotidien).", tab:"parametres"},
    {t:"Trente-deux temps", c:"Votre phrase doit tenir en 32 temps exactement. Coupez ou étirez."},
    {t:"Toute la phrase autrement", c:"Rejouez toute la phrase en modifiant ce paramètre ; le reste ne bouge pas :", v:1}
  ],
  com:[
    {t:"Deux procédés", c:"Choisissez deux procédés et placez-les dans la chorégraphie. Où se voient-ils le mieux ?", tab:"procedes"},
    {t:"Le canon de porters", c:"Les porters ne partent pas ensemble : décalez-les de 4 temps, le public voit une vague."},
    {t:"Unisson, puis rupture", c:"Un passage à l’unisson, puis un danseur se détache et fait autre chose. Qu’est-ce que ça raconte de votre thème ?"},
    {t:"Toute la scène", c:"Dessinez vos trajets : utilisez-vous l’avant, le fond, les côtés, la diagonale ? Ajoutez ce qui manque."},
    {t:"Le moment fort", c:"Où est le sommet de votre chorégraphie ? Placez-y votre porter le plus abouti et la focale au maximum.", tab:"leviers"},
    {t:"Celui qui regarde", c:"À un moment, un danseur ne danse plus : il regarde les autres. Le public suit son regard."},
    {t:"La musique décide", c:"Repérez dans votre musique un changement (rupture, montée, silence) et faites-y correspondre un changement dans la danse."},
    {t:"Un seul danseur change", c:"Pendant un passage, un seul danseur applique ce paramètre ; les autres gardent la phrase. Un contraste apparaît :", v:1}
  ],
  pre:[
    {t:"Entrer en scène", c:"Répétez votre entrée jusqu’à l’image de départ : pas de rire, pas de réglage, vous êtes déjà dans la danse."},
    {t:"Qu’avez-vous compris ?", c:"Passez devant un autre groupe ; à la fin, demandez-lui ce qu’il a compris de votre thème."},
    {t:"Une seule correction", c:"Après un passage, choisissez UNE chose à améliorer, pas plus, et repartez."},
    {t:"Le filage", c:"Tout, du début à la fin, avec la musique, sans s’arrêter même en cas d’erreur."},
    {t:"Se revoir", c:"Passez devant l’iPad (Miroir vidéo, 15 s de décalage) : une chose à garder, une chose à changer.", tab:"miroir"},
    {t:"La fin et le salut", c:"Tenez votre image de fin 3 s, puis saluez ensemble. Répétez-le comme une figure."},
    {t:"À 100 %", c:"Refaites un passage en exagérant tout : amplitude, vitesse, regard. Puis trouvez le juste milieu."},
    {t:"Le groupe jumeau", c:"Échangez avec le groupe jumeau : chacun remplit la fiche du spectateur, puis vous en parlez 2 min.", tab:"passages"}
  ]
};

const CR_PARAMS = [
  {id:"corps", nom:"Le corps", q:"Qu’est-ce qui bouge ?", c:"#a21caf",
   def:"Les parties du corps engagées, les formes (arrondie, anguleuse, tordue, étirée), les appuis, le regard et les actions : sauter, tourner, chuter, rouler, se renverser.",
   leviers:["une partie ou tout le corps","la forme","les appuis","le regard","l’action"],
   porter:"Changez la partie du corps qui porte ou qui est portée (dos, bassin, cuisses) et la forme du voltigeur : groupé, étiré, en étoile.",
   voit:["Le corps est-il engagé jusqu’au bout des doigts ?","Les formes sont-elles nettes et tenues ?","Le regard accompagne-t-il le mouvement ?"],
   sit:[["L’écriture","Écrivez le mot du thème dans l’espace avec quatre parties du corps différentes (tête, coude, genou, bassin)."],["La sculpture","À deux : l’un modèle l’autre en statue, puis le voltigeur garde la forme pendant un porter simple."]],
   tr:["avec une autre partie du corps (coude, genou, tête, dos)","en arrondi au lieu d’anguleux, ou l’inverse","en faisant partir le regard avant le geste","sur d’autres appuis (mains, genoux, dos)","avec tout le corps au lieu d’une seule partie"]},
  {id:"espace", nom:"L’espace", q:"Où ça bouge ?", c:"#b45309",
   def:"Les niveaux (sol, moyen, haut), les directions, les trajets, l’orientation par rapport au public, l’amplitude, la distance entre danseurs.",
   leviers:["le niveau","la direction","le trajet","l’orientation","l’amplitude","la distance"],
   porter:"Faites le même porter en avant-scène puis au fond, face puis de profil, sur place puis en déplacement.",
   voit:["Toute la scène est-elle utilisée ?","Les niveaux changent-ils ?","Le public voit-il les figures sous le bon angle ?"],
   sit:[["Le plan de scène","Chaque groupe dessine son trajet sur papier, puis le danse ; un spectateur le redessine sans voir le papier. Les deux dessins se ressemblent-ils ?"],["Trois étages","Une figure où il y a en même temps quelqu’un au sol, à genoux et debout ou porté."]],
   tr:["au sol","en hauteur, porté ou sur demi-pointes","en diagonale de la scène","dos au public","en tout petit, puis en immense","sur un trajet en cercle"]},
  {id:"temps", nom:"Le temps", q:"Quand et à quelle vitesse ?", c:"#0e7490",
   def:"La vitesse, les accélérations et ralentis, les arrêts, le rythme, la durée, le rapport à la musique (sur le temps, à contretemps, dans le silence).",
   leviers:["la vitesse","l’accélération","l’arrêt","le rythme","la musique"],
   porter:"Montée au ralenti, sortie rapide ; ou porter tenu 5 s dans l’immobilité totale. La vitesse change la lecture de la figure, pas sa difficulté.",
   voit:["Y a-t-il des contrastes de vitesse ?","Les arrêts sont-ils vraiment immobiles ?","Les danseurs partent-ils et s’arrêtent-ils ensemble ?"],
   sit:[["Les vitesses","Le groupe déroule sa phrase en vitesse 1 (ralenti) à 4 (très vite) ; 0 = arrêt. Le prof annonce les changements."],["Sans compter","Partez et arrêtez-vous ensemble, sans compter à voix haute : seulement par le regard et la respiration."]],
   tr:["au ralenti","très vite","en accélérant du début à la fin","avec un arrêt net au milieu","en répétant trois fois","à contretemps de la musique"]},
  {id:"energie", nom:"L’énergie", q:"Comment ça bouge ?", c:"#c2410c",
   def:"La qualité du mouvement : lourd ou léger, continu ou saccadé, tonique ou relâché, explosif ou retenu.",
   leviers:["lourd / léger","continu / saccadé","tonique / relâché","explosif / retenu"],
   porter:"Un porter « plume » (voltigeur gainé, pose sans bruit) ou un porter « tempête » (élan, réception amortie) : même figure, autre histoire.",
   voit:["L’énergie est-elle la même chez tous les danseurs ?","Change-t-elle au bon moment ?","Sert-elle le thème ?"],
   sit:[["Les matières","Traversez la salle comme de l’eau, du métal, de la fumée, du caoutchouc."],["Le porter en deux qualités","Faites votre porter en « fragile », puis en « explosif ». Le groupe choisit celui qui sert le thème."]],
   tr:["lourd, comme du plomb","léger, comme une plume","saccadé, comme un robot","continu, comme de l’eau","explosif puis relâché","retenu, comme si c’était fragile"]},
  {id:"relation", nom:"La relation", q:"Avec qui ?", c:"#1d4ed8",
   def:"Avec les partenaires (contact, porter, regard, unisson, décalage, opposition) et avec le public (s’adresser à lui, l’ignorer, le surprendre).",
   leviers:["le contact","le regard","ensemble / décalé","imiter / s’opposer","le public"],
   porter:"Le porter devient une relation : qui aide qui, qui retient, qui laisse tomber puis rattrape ? Le regard entre porteur et voltigeur raconte l’histoire.",
   voit:["Les danseurs se regardent-ils ?","Voit-on qui mène et qui suit ?","Le public est-il pris en compte ?"],
   sit:[["Question-réponse","Deux duos face à face : l’un propose un geste, l’autre répond, comme une conversation."],["Le marionnettiste","L’un tire des fils imaginaires attachés aux articulations de l’autre, qui se laisse guider jusqu’au porter."]],
   tr:["en miroir d’un partenaire","en contact permanent avec quelqu’un","en question-réponse","à l’unisson de tout le groupe","en canon, l’un après l’autre","en portant ou en étant porté"]}
];

const CR_GESTES = ["Se brosser les dents","Attendre le bus","Lacer ses chaussures","Regarder son téléphone","Porter un sac lourd","Ouvrir une porte","Se réveiller et s’étirer","Saluer quelqu’un","Applaudir","Enfiler une veste","Regarder l’heure","Tirer une corde","Nettoyer une vitre","Ramasser un objet","Faire du stop","Lancer un ballon","Se coiffer","Taper au clavier","Boire un verre","Se protéger de la pluie"];

/* Œuvres et inducteurs : à tirer par groupe, en plus du thème. a = auteur ou précision, k = type, p = piste pour le cycle. */
const CR_OTYPES = {art:"Œuvre d’art", cho:"Œuvre chorégraphique", obj:"Objet", img:"Image", son:"Monde sonore", per:"Personnage"};
const CR_OEUVRES = [
  {t:"La Danse", a:"Henri Matisse, 1910", k:"art", p:"Une ronde de corps qui s’entraînent : l’élan d’un danseur fait décoller l’autre. Cherchez un porter qui naît de la ronde."},
  {t:"La Grande Vague de Kanagawa", a:"Hokusai, vers 1830", k:"art", p:"La vague monte, se suspend, retombe : un porter en trois temps, avec une suspension tenue au sommet."},
  {t:"Le Radeau de la Méduse", a:"Théodore Géricault, 1819", k:"art", p:"Une pyramide de corps qui se soutiennent pour qu’un seul voie au loin : le porter collectif à 3 ou 4."},
  {t:"Le Cri", a:"Edvard Munch, 1893", k:"art", p:"Une émotion qui tord le corps, puis l’espace autour. Les porteurs « déforment » le voltigeur."},
  {t:"Golconde", a:"René Magritte, 1953", k:"art", p:"Des personnages identiques suspendus : unisson, immobilité, puis un seul qui tombe."},
  {t:"Relativité", a:"M. C. Escher, 1953", k:"art", p:"Des escaliers impossibles : chaque danseur a son propre « bas ». Jouez sur les orientations et les renversements."},
  {t:"Les mobiles", a:"Alexander Calder", k:"art", p:"Des corps reliés qui s’équilibrent : quand l’un bouge, tous compensent. Idéal pour les contrepoids."},
  {t:"L’Homme qui marche", a:"Alberto Giacometti, 1960", k:"art", p:"Une marche étirée, obstinée : le groupe avance malgré tout, un porté se fait sans s’arrêter de marcher."},
  {t:"Tuttomondo", a:"Keith Haring, 1989", k:"art", p:"Des silhouettes qui se portent, s’entraident et se tordent : relevez trois verbes et dansez-les."},
  {t:"Chronophotographies", a:"Étienne-Jules Marey, années 1880", k:"art", p:"Un saut décomposé image par image : rejouez votre porter en arrêts successifs, comme une série de photos."},
  {t:"Contact improvisation", a:"Steve Paxton, Magnesium, 1972", k:"cho", p:"Le point de contact qui roule et le poids partagé : la meilleure porte d’entrée vers des porters fluides."},
  {t:"Accumulation", a:"Trisha Brown, 1971", k:"cho", p:"Un geste, puis deux, puis trois : construisez votre phrase en accumulation avant d’y glisser un porter."},
  {t:"Rosas danst Rosas", a:"Anne Teresa De Keersmaeker, 1983", k:"cho", p:"Des gestes simples répétés en canon : un même porter repris en décalé par chaque duo."},
  {t:"Café Müller", a:"Pina Bausch, 1978", k:"cho", p:"Un corps qui tombe et qu’on rattrape, encore et encore, de plus en plus vite."},
  {t:"May B", a:"Maguy Marin, 1981", k:"cho", p:"Un groupe soudé qui avance en traînant les pieds et en se tenant : personne ne lâche personne."},
  {t:"Pixel", a:"Mourad Merzouki, 2014", k:"cho", p:"Des corps qui jouent avec des lignes et des points lumineux imaginaires : les porters suivent une trajectoire."},
  {t:"Näss", a:"Fouad Boussouf, 2018", k:"cho", p:"Énergie, répétition, frappes au sol : un unisson puissant qui prépare l’envol d’un porter."},
  {t:"Opus 14", a:"Kader Attou, 2014", k:"cho", p:"Un grand unisson qui se défait en petits groupes, puis se reforme."},
  {t:"Les corps-sculptures", a:"Compagnie Pilobolus", k:"cho", p:"Plusieurs corps assemblés forment une seule créature : votre groupe devient un animal, une machine, un arbre."},
  {t:"Une chaise", a:"objet", k:"obj", p:"Elle devient un appui pour monter, un abri, un obstacle. Attention : la chaise ne sert jamais d’appui à un porter en hauteur."},
  {t:"Un grand tissu", a:"objet", k:"obj", p:"Il relie deux danseurs, se tend, se relâche, cache un porter avant de le révéler."},
  {t:"Une corde imaginaire", a:"objet", k:"obj", p:"Elle relie, tire, retient : le contrepoids devient visible."},
  {t:"Un carton", a:"objet", k:"obj", p:"Il cache, enferme, transporte : on y entre, on en sort, on le porte ensemble."},
  {t:"Un ballon imaginaire", a:"objet", k:"obj", p:"Il est fragile, puis lourd, puis il s’envole : le voltigeur le suit jusqu’au porter."},
  {t:"Une photo de foule", a:"image", k:"img", p:"Reproduisez une photo de foule (manifestation, concert, gare) en statue, puis animez-la 10 s."},
  {t:"Trois postures", a:"image", k:"img", p:"Trois photos de postures (sport, danse, quotidien) : trouvez comment passer de l’une à l’autre, la 3e en porter."},
  {t:"Une affiche de film", a:"image", k:"img", p:"Dansez ce qui se passe juste avant et juste après l’image."},
  {t:"Un battement de cœur", a:"son", k:"son", p:"Il accélère, ralentit, s’arrête un instant : la vitesse du groupe le suit."},
  {t:"La pluie", a:"son", k:"son", p:"Quelques gouttes isolées, l’averse, puis le silence : des départs de plus en plus serrés."},
  {t:"Un chantier", a:"son", k:"son", p:"Frapper, soulever, transporter : les porters deviennent des gestes de travail."},
  {t:"Le silence", a:"son", k:"son", p:"Dansez sans musique, en écoutant les autres pour partir et vous arrêter ensemble."},
  {t:"Le robot", a:"personnage", k:"per", p:"Gestes saccadés, arrêts nets, batterie qui faiblit : le porteur « remonte » le robot qui retombe."},
  {t:"Le marionnettiste", a:"personnage", k:"per", p:"L’un tire des fils, l’autre se laisse guider ; puis les rôles s’inversent."},
  {t:"Le sumo", a:"personnage", k:"per", p:"Lourd, ancré au sol, puis soudain explosif : parfait pour un porteur stable."},
  {t:"Les mannequins de vitrine", a:"personnage", k:"per", p:"Des poses figées qui changent dès que le public ne regarde plus."}
];

/* ================== OUTILS ================== */
const CR_rand = n => Math.floor(Math.random() * n);
const CR_pick = L => L[CR_rand(L.length)];
const CR_KC = "danse2de_cartes", CR_KO = "danse2de_oeuvres";
const CR = {etape:"tout", carte:null, geste:0, perso:"", params:["corps","espace","temps"], res:null, param:"corps", otypes:Object.keys(CR_OTYPES), odern:null};
function CR_variation(){ const P = CR_pick(CR_PARAMS); return {p:P.id, tr:CR_pick(P.tr)}; }
const CR_paramById = id => CR_PARAMS.find(p => p.id === id);
const CR_etapeById = id => CR_ETAPES.find(e => e.id === id);
function CR_carteHTML(x, grand){
  const E = CR_etapeById(x.e), C = CR_CARTES[x.e][x.i], V = x.var ? CR_paramById(x.var.p) : null;
  return `<article class="cr-carte${grand ? " grand" : ""}" style="--c:${E.c}"><div class="cr-et">${E.nom}${C.v ? " · variation" : ""}</div><h3>${esc(C.t)}</h3><p>${esc(C.c)}</p>${V ? `<p class="cr-var" style="--p:${V.c}"><b>${esc(V.nom)}</b> ${esc(x.var.tr)}</p>` : ""}${grand && C.tab ? `<button class="btn ghost mini noprint" type="button" data-tab="${C.tab}">Ouvrir l’outil</button>` : ""}</article>`;
}

/* ================== VUES ================== */
const CREA_VIEWS = {};

CREA_VIEWS.cartes = () => {
  const hist = LS.get(CR_KC, []);
  const nb = CR.etape === "tout" ? CR_ETAPES.reduce((a, e) => a + CR_CARTES[e.id].length, 0) : CR_CARTES[CR.etape].length;
  return `<h2>Cartes de création</h2>
  <p>Le groupe pioche une carte quand il bloque ou pour relancer la recherche. On avance, on revient en arrière, on recommence : la création tourne en spirale. Les cartes « variation » tirent en plus un paramètre du mouvement.</p>
  <div class="cr-spirale">${CR_ETAPES.map((e, i) => `<button type="button" class="cr-chip${CR.etape === e.id ? " on" : ""}" style="--c:${e.c}" data-cr-etape="${e.id}"><b>${i + 1}. ${e.nom}</b><small>${esc(e.q)}</small></button>`).join("")}<button type="button" class="cr-chip${CR.etape === "tout" ? " on" : ""}" style="--c:#334155" data-cr-etape="tout"><b>Tout le paquet</b><small>40 cartes</small></button></div>
  <div class="actions"><button class="btn cr-gros" type="button" id="cr-pioche">🃏 Piocher une carte</button><span class="small muted">${nb} cartes${CR.etape === "tout" ? "" : " · étape " + esc(CR_etapeById(CR.etape).nom)}</span></div>
  ${CR.carte ? CR_carteHTML(CR.carte, true) : `<p class="note">Appuie sur « Piocher une carte ».</p>`}
  <h3>Cartes piochées</h3>${hist.length ? `<div class="cr-hist">${hist.map(x => CR_carteHTML(x, false)).join("")}</div><button class="btn ghost mini noprint" type="button" id="cr-histraz">Effacer la liste</button>` : `<p class="small muted">Aucune carte piochée.</p>`}
  <div class="actions noprint"><button class="btn ghost" type="button" data-print="cartes">Imprimer les 40 cartes (à découper)</button></div>`;
};

CREA_VIEWS.parametres = () => {
  const P = CR_paramById(CR.param);
  const geste = CR.perso.trim() || CR_GESTES[CR.geste];
  return `<h2>Les paramètres du mouvement</h2>
  <p>Cinq façons de transformer un geste ou un porter. En ne changeant qu’un seul paramètre, la même figure raconte autre chose.</p>
  <div class="cr-tabs">${CR_PARAMS.map((p, i) => `<button type="button" class="cr-chip${p.id === CR.param ? " on" : ""}" style="--c:${p.c}" data-cr-param="${p.id}"><b>${i + 1}. ${esc(p.nom)}</b><small>${esc(p.q)}</small></button>`).join("")}</div>
  <section class="seance cr-param" style="--c:${P.c}"><h3 style="margin-top:0;color:${P.c}">${esc(P.nom)} · ${esc(P.q)}</h3><p>${esc(P.def)}</p>
  <div>${P.leviers.map(l => `<span class="pill">${esc(l)}</span>`).join("")}</div>
  <p><b>Avec un porter.</b> ${esc(P.porter)}</p>
  <p><b>Ce que le spectateur observe.</b></p><ul>${P.voit.map(v => `<li>${esc(v)}</li>`).join("")}</ul>
  <p><b>Situations.</b></p>${P.sit.map(s => `<article class="proc"><h4>${esc(s[0])}</h4><p>${esc(s[1])}</p></article>`).join("")}
  <p class="small"><b>Pour transformer :</b> ${P.tr.map(esc).join(" · ")}.</p></section>
  <h3>Du geste quotidien au geste dansé</h3>
  <p>Choisis un geste de tous les jours, coche les paramètres à faire varier, puis transforme. Chaque élève du groupe peut prendre un geste différent : on les relie ensuite en une phrase.</p>
  <div class="form noprint cr-form"><label>Geste <select id="cr-geste">${CR_GESTES.map((g, i) => `<option value="${i}" ${i === CR.geste ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></label>
  <label>ou ton geste <input id="cr-perso" value="${esc(CR.perso)}" placeholder="ex. ranger son casier" maxlength="40"></label></div>
  <div class="cr-tabs">${CR_PARAMS.map(p => `<button type="button" class="cr-chip mini${CR.params.includes(p.id) ? " on" : ""}" style="--c:${p.c}" data-cr-tp="${p.id}" aria-pressed="${CR.params.includes(p.id)}">${CR.params.includes(p.id) ? "✓ " : ""}${esc(p.nom)}</button>`).join("")}</div>
  <div class="actions"><button class="btn cr-gros" type="button" id="cr-transf" ${CR.params.length ? "" : "disabled"}>✨ Transformer « ${esc(geste)} »</button></div>
  ${CR.res ? `<article class="cr-carte grand" style="--c:#a21caf"><div class="cr-et">Geste dansé</div><h3>${esc(CR.res.g)}</h3><ol>${CR.res.l.map(x => `<li><b style="color:${CR_paramById(x.p).c}">${esc(CR_paramById(x.p).nom)}</b> : ${esc(x.tr)}</li>`).join("")}</ol><p class="small">Puis : faites-le à deux, et cherchez comment ce geste peut lancer ou terminer un porter.</p></article>` : ""}`;
};

function CR_oState(){ const s = LS.get(CR_KO, null); return s && s.classes ? s : {classes:{}}; }
function CR_oTirer(cl, g){
  const pris = Object.values(cl).filter(v => v != null);
  let L = CR_OEUVRES.map((o, i) => i).filter(i => CR.otypes.includes(CR_OEUVRES[i].k));
  if(!L.length) return false;
  const libres = L.filter(i => !pris.includes(i) && cl[g] !== i);
  cl[g] = CR_pick(libres.length ? libres : L); return true;
}
CREA_VIEWS.oeuvres = () => {
  const t = tirState(), os = CR_oState(), cl = os.classes[t.cur] || {}, tc = t.classes[t.cur] || {};
  const G = Array.from({length: t.nb}, (_, i) => "G" + (i + 1));
  const lien = o => o.k === "cho" ? `https://www.youtube.com/results?search_query=${encodeURIComponent(o.t + " " + o.a + " danse")}` : (o.k === "art" ? `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(o.t + " " + o.a)}` : "");
  const carte = o => `<article class="proc"><h4>${esc(o.t)} <span class="small muted">· ${esc(o.a)}</span></h4><p>${esc(o.p)}</p>${lien(o) ? `<p class="small noprint"><a href="${lien(o)}" target="_blank" rel="noopener">${o.k === "cho" ? "▶️ Voir un extrait (en ligne)" : "🖼️ Voir l’œuvre (en ligne)"}</a></p>` : ""}</article>`;
  const d = CR.odern != null && cl[CR.odern] != null ? CR_OEUVRES[cl[CR.odern]] : null;
  return `<h2>Œuvres inducteurs</h2>
  <p>Le thème (tiré en S2) dit <b>de quoi</b> parle la danse ; l’inducteur donne <b>un point de départ</b> pour trouver les mouvements. Il peut rester secret : le public essaiera de le deviner. Facultatif : à tirer en S3 ou S4 pour un groupe qui manque d’idées.</p>
  <p class="small muted">Classe : <b>${esc(t.cur)}</b> (celle de l’onglet Tirage au sort) · ${t.nb} groupes. Les tirages restent sur cet appareil.</p>
  <div class="cr-tabs">${Object.entries(CR_OTYPES).map(([k, n]) => `<button type="button" class="cr-chip mini${CR.otypes.includes(k) ? " on" : ""}" style="--c:#a21caf" data-cr-ot="${k}" aria-pressed="${CR.otypes.includes(k)}">${CR.otypes.includes(k) ? "✓ " : ""}${n}</button>`).join("")}</div>
  ${d ? `<div class="tir-big"><div><small>${esc(CR.odern)}${tc[CR.odern] && tc[CR.odern].nom ? " · " + esc(tc[CR.odern].nom) : ""} · ${CR_OTYPES[d.k]}</small><b>${esc(d.t)}</b><i>${esc(d.a)}</i><div class="small" style="margin-top:4px">${esc(d.p)}</div></div></div>` : ""}
  <table class="tab scroll"><tr><th>Groupe</th><th>Thème (S2)</th><th>Inducteur</th></tr>${G.map(g => { const x = tc[g] || {}, o = cl[g] != null ? CR_OEUVRES[cl[g]] : null;
    return `<tr><th>${esc(x.nom || g)}</th><td>${x.theme != null ? esc(THEMES[x.theme].t) : `<span class="muted small">pas encore tiré</span>`}</td><td>${o ? `<b>${esc(o.t)}</b> <span class="small muted">${esc(o.a)}</span> <button class="rel noprint" type="button" title="Relancer" data-cr-otire="${g}">↻</button>` : `<button class="btn mini ghost" type="button" data-cr-otire="${g}">Tirer</button>`}</td></tr>`; }).join("")}</table>
  <div class="actions noprint"><button class="btn ghost" type="button" id="cr-oraz">Effacer les inducteurs de cette classe</button></div>
  ${Object.entries(CR_OTYPES).map(([k, n]) => `<h3>${n}s</h3>${CR_OEUVRES.filter(o => o.k === k).map(carte).join("")}`).join("")}
  <p class="small muted">Les œuvres encore protégées ne sont pas reproduites ici : les liens ouvrent une recherche en ligne.</p>`;
};

CREA_VIEWS.miroir = () => `<h2>Miroir vidéo</h2>
  <p>Posez l’iPad face à l’espace de danse : le groupe danse, puis se revoit sur l’écran avec le décalage choisi. <b>Rien n’est enregistré</b> : les images restent quelques secondes en mémoire, puis sont effacées. Tout s’efface à l’arrêt.</p>
  <div class="form noprint cr-form">
    <span class="cr-lab">Décalage</span><span class="cr-tabs" style="margin:0">${[5, 10, 15, 20, 30].map(d => `<button type="button" class="cr-chip mini${d === MIR.delai ? " on" : ""}" style="--c:#a21caf" data-mir-d="${d}">${d} s</button>`).join("")}</span>
    <label><input type="checkbox" id="mir-sym" ${MIR.sym ? "checked" : ""}> Effet miroir</label>
    <label>Caméra <select id="mir-cam"><option value="user" ${MIR.cam === "user" ? "selected" : ""}>avant (côté écran)</option><option value="environment" ${MIR.cam === "environment" ? "selected" : ""}>arrière</option></select></label>
  </div>
  <div class="actions noprint"><button class="btn cr-gros" type="button" id="mir-go">${MIR.flux ? "⏹ Arrêter la caméra" : "🎥 Allumer la caméra"}</button><button class="btn ghost" type="button" id="mir-grand" ${MIR.flux ? "" : "disabled"}>⛶ Grand écran</button></div>
  <div id="mir-scene" class="mir-scene${MIR.grand ? " grand" : ""}"><img id="mir-img" alt="Image en différé"><div id="mir-msg" class="mir-msg">${MIR.flux ? "" : "🎥 La caméra est éteinte."}</div><span id="mir-badge" class="mir-badge" hidden></span><div id="mir-live" class="mir-live"></div><button type="button" id="mir-sortir" class="btn mini mir-sortir">✕ Quitter le grand écran</button></div>
  <h3>Conseils</h3><ul>
  <li>Posez l’iPad stable, à 3 ou 4 m, à hauteur de poitrine, dos à la lumière des fenêtres. Caméra <b>avant</b> pour que les danseurs voient l’écran.</li>
  <li>10 à 15 s de décalage : le groupe danse son passage, se retourne et se voit aussitôt. 30 s pour une phrase complète.</li>
  <li>Une consigne d’observation à la fois : « regardez seulement vos arrêts », « seulement le pareur »…</li>
  <li>L’écran reste allumé pendant le miroir. Changer d’onglet ou quitter l’outil coupe la caméra.</li>
  <li>Si l’image ne s’affiche pas depuis l’écran de cours, <a href="outils.html#tab-miroir" target="_top">ouvrez le miroir en pleine page</a> et autorisez la caméra.</li></ul>`;

/* ================== MIROIR VIDÉO (aucun enregistrement) ================== */
const MIR = {flux:null, video:null, cv:null, ctx:null, tCap:0, raf:0, img:[], delai:10, sym:true, cam:"user", grand:false, url:null, montre:null, occupe:false, verrou:null, garde:32000, debut:0};
(function(){ let r = null; try{ r = JSON.parse(localStorage.getItem("danse2de_miroir") || "null"); }catch(e){} if(r){ MIR.delai = r.d || 10; MIR.sym = r.s !== false; MIR.cam = r.c || "user"; } })();
function MIR_reglages(){ LS.set("danse2de_miroir", {d:MIR.delai, s:MIR.sym, c:MIR.cam}); }
function MIR_msg(t){ const m = document.getElementById("mir-msg"); if(m){ m.textContent = t; m.hidden = !t; } }
async function MIR_start(){
  if(!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)){ MIR_msg("Caméra indisponible ici. Ouvrez l’outil dans Safari (adresse en https) et autorisez la caméra."); return; }
  MIR_msg("Autorisez la caméra…");
  try{ MIR.flux = await navigator.mediaDevices.getUserMedia({audio:false, video:{facingMode:MIR.cam, width:{ideal:640}, height:{ideal:480}}}); }
  catch(e){ MIR.flux = null; MIR_msg(e && e.name === "NotAllowedError" ? "Caméra refusée. Réglages de l’iPad › Safari › Caméra : Autoriser, puis rechargez." : "Impossible d’ouvrir la caméra (" + (e && e.name || "erreur") + ")."); CR_majBoutons(); return; }
  const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.setAttribute("muted", ""); v.srcObject = MIR.flux;
  try{ await v.play(); }catch(e){}
  MIR.video = v; MIR.img = []; MIR.montre = null; MIR.debut = performance.now();
  const live = document.getElementById("mir-live"); if(live){ live.innerHTML = ""; live.appendChild(v); }
  MIR.cv = document.createElement("canvas"); MIR.ctx = MIR.cv.getContext("2d");
  MIR.tCap = setInterval(MIR_capte, 100);           /* 10 images par seconde : assez pour se revoir, léger pour l’iPad */
  MIR.raf = requestAnimationFrame(MIR_affiche);
  try{ if(navigator.wakeLock) MIR.verrou = await navigator.wakeLock.request("screen"); }catch(e){}
  MIR_appliqueSym(); CR_majBoutons();
}
function MIR_capte(){
  const v = MIR.video; if(!v || !v.videoWidth || MIR.occupe) return;
  const k = Math.min(1, 640 / v.videoWidth), w = Math.round(v.videoWidth * k), h = Math.round(v.videoHeight * k);
  if(MIR.cv.width !== w){ MIR.cv.width = w; MIR.cv.height = h; }
  MIR.ctx.drawImage(v, 0, 0, w, h);
  const t = performance.now(); MIR.occupe = true;
  MIR.cv.toBlob(b => { MIR.occupe = false; if(!b || !MIR.flux) return; MIR.img.push({t, b});
    const lim = performance.now() - MIR.garde; while(MIR.img.length && MIR.img[0].t < lim) MIR.img.shift(); }, "image/jpeg", 0.6);
}
function MIR_affiche(){
  if(!MIR.flux) return;
  const cible = performance.now() - MIR.delai * 1000, L = MIR.img;
  let f = null; for(let i = L.length - 1; i >= 0; i--){ if(L[i].t <= cible){ f = L[i]; break; } }
  const badge = document.getElementById("mir-badge");
  if(f){ if(f !== MIR.montre){ const im = document.getElementById("mir-img"); if(im){ const u = URL.createObjectURL(f.b); im.src = u; if(MIR.url) URL.revokeObjectURL(MIR.url); MIR.url = u; } MIR.montre = f; MIR_msg(""); }
    if(badge){ badge.hidden = false; badge.textContent = "⏪ il y a " + MIR.delai + " s"; } }
  else { const reste = Math.ceil((MIR.delai * 1000 - (performance.now() - (L.length ? L[0].t : MIR.debut))) / 1000);
    MIR_msg("Dansez ! L’image arrive dans " + Math.max(1, reste) + " s"); if(badge) badge.hidden = true; }
  MIR.raf = requestAnimationFrame(MIR_affiche);
}
function MIR_stop(){
  if(MIR.tCap) clearInterval(MIR.tCap); MIR.tCap = 0;
  if(MIR.raf) cancelAnimationFrame(MIR.raf); MIR.raf = 0;
  if(MIR.flux) MIR.flux.getTracks().forEach(t => t.stop());
  MIR.flux = null; MIR.video = null; MIR.img = []; MIR.montre = null; MIR.occupe = false;
  if(MIR.url){ URL.revokeObjectURL(MIR.url); MIR.url = null; }
  if(MIR.verrou){ try{ MIR.verrou.release(); }catch(e){} MIR.verrou = null; }
  MIR.grand = false; const sc = document.getElementById("mir-scene"); if(sc) sc.classList.remove("grand");
  const im = document.getElementById("mir-img"); if(im) im.removeAttribute("src");
  const live = document.getElementById("mir-live"); if(live) live.innerHTML = "";
  const b = document.getElementById("mir-badge"); if(b) b.hidden = true;
  MIR_msg("🎥 La caméra est éteinte."); CR_majBoutons();
}
function MIR_appliqueSym(){ const sc = document.getElementById("mir-scene"); if(sc) sc.classList.toggle("sym", MIR.sym); }
function CR_majBoutons(){ const g = document.getElementById("mir-go"), gr = document.getElementById("mir-grand");
  if(g) g.textContent = MIR.flux ? "⏹ Arrêter la caméra" : "🎥 Allumer la caméra"; if(gr) gr.disabled = !MIR.flux; }

/* ================== ÉVÉNEMENTS ================== */
/* Changer d'onglet ou quitter la page coupe la caméra (capture : avant le gestionnaire principal). */
document.addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if(b && MIR.flux) MIR_stop(); }, true);
document.addEventListener("visibilitychange", () => { if(document.hidden && MIR.flux) MIR_stop(); });
window.addEventListener("pagehide", () => { if(MIR.flux) MIR_stop(); });

document.addEventListener("click", e => {
  const b = e.target.closest("button"); if(!b) return;
  /* cartes */
  if(b.dataset.crEtape){ CR.etape = b.dataset.crEtape; render(); return; }
  if(b.id === "cr-pioche"){
    const E = CR.etape === "tout" ? CR_pick(CR_ETAPES).id : CR.etape, L = CR_CARTES[E];
    let i = CR_rand(L.length); if(CR.carte && CR.carte.e === E && CR.carte.i === i && L.length > 1) i = (i + 1) % L.length;
    CR.carte = {e:E, i, var:L[i].v ? CR_variation() : null};
    const h = LS.get(CR_KC, []); h.unshift(CR.carte); LS.set(CR_KC, h.slice(0, 5)); render(); return;
  }
  if(b.id === "cr-histraz"){ LS.set(CR_KC, []); render(); return; }
  /* paramètres et geste quotidien */
  if(b.dataset.crParam){ CR.param = b.dataset.crParam; render(); return; }
  if(b.dataset.crTp){ const p = b.dataset.crTp; CR.params = CR.params.includes(p) ? CR.params.filter(x => x !== p) : CR_PARAMS.map(x => x.id).filter(x => x === p || CR.params.includes(x)); render(); return; }
  if(b.id === "cr-transf"){ const g = CR.perso.trim() || CR_GESTES[CR.geste]; CR.res = {g, l:CR.params.map(p => ({p, tr:CR_pick(CR_paramById(p).tr)}))}; render(); return; }
  /* œuvres */
  if(b.dataset.crOt){ const k = b.dataset.crOt; CR.otypes = CR.otypes.includes(k) ? CR.otypes.filter(x => x !== k) : CR.otypes.concat(k); render(); return; }
  if(b.dataset.crOtire){ const t = tirState(), s = CR_oState(), cl = s.classes[t.cur] || (s.classes[t.cur] = {});
    if(!CR_oTirer(cl, b.dataset.crOtire)){ alert("Cochez au moins un type d’inducteur."); return; }
    CR.odern = b.dataset.crOtire; LS.set(CR_KO, s); render(); return; }
  if(b.id === "cr-oraz"){ const t = tirState(), s = CR_oState(); if(confirm("Effacer les inducteurs tirés pour " + t.cur + " ?")){ s.classes[t.cur] = {}; CR.odern = null; LS.set(CR_KO, s); render(); } return; }
  /* miroir : pas de render() pendant que la caméra tourne (l'image serait détruite) */
  if(b.id === "mir-go"){ if(MIR.flux) MIR_stop(); else MIR_start(); return; }
  if(b.dataset.mirD){ MIR.delai = +b.dataset.mirD; MIR_reglages(); document.querySelectorAll("[data-mir-d]").forEach(x => x.classList.toggle("on", x === b)); MIR.montre = null; return; }
  if(b.id === "mir-grand" || b.id === "mir-sortir"){ MIR.grand = b.id === "mir-grand"; const sc = document.getElementById("mir-scene"); if(sc) sc.classList.toggle("grand", MIR.grand); return; }
});
document.addEventListener("change", e => {
  const t = e.target;
  if(t.id === "cr-geste"){ CR.geste = +t.value; CR.perso = ""; CR.res = null; render(); }
  else if(t.id === "cr-perso"){ CR.perso = t.value.slice(0, 40); CR.res = null; render(); }
  else if(t.id === "mir-sym"){ MIR.sym = t.checked; MIR_reglages(); MIR_appliqueSym(); }
  else if(t.id === "mir-cam"){ MIR.cam = t.value; MIR_reglages(); if(MIR.flux){ MIR_stop(); MIR_start(); } }
});

/* ================== IMPRESSION ================== */
const CREA_PRINT = {
  cartes: () => `<section><h2>Cartes de création · Acrodance</h2><p class="small">À découper. Cartes « variation » : tirer en plus un paramètre (corps, espace, temps, énergie, relation).</p><div class="cr-print">${CR_ETAPES.map(E => CR_CARTES[E.id].map((c, i) => CR_carteHTML({e:E.id, i, var:null}, false)).join("")).join("")}</div></section>`
};

/* ================== STYLE ================== */
document.head.insertAdjacentHTML("beforeend", `<style>
.cr-spirale,.cr-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.cr-chip{border:2px solid var(--c);background:var(--surface);color:var(--ink);border-radius:12px;padding:8px 12px;min-height:56px;text-align:left;cursor:pointer;font:inherit;display:flex;flex-direction:column;justify-content:center;max-width:260px}
.cr-chip b{font:800 17px/1.15 "Archivo",Arial,sans-serif;color:var(--c)}.cr-chip small{font-size:max(13px,var(--fs-min,15px));color:var(--muted);line-height:1.25}
.cr-chip.on{background:var(--c);color:#fff}.cr-chip.on b,.cr-chip.on small{color:#fff}
.cr-chip.mini{min-height:44px;font-weight:700;font-size:16px;color:var(--c)}.cr-chip.mini.on{color:#fff}
.btn.cr-gros{min-height:56px;font-size:18px;padding:10px 20px}
.cr-carte{border:2px solid var(--c);border-left-width:10px;border-radius:16px;background:var(--surface);padding:12px 16px;margin:10px 0;break-inside:avoid}
.cr-carte .cr-et{font-size:max(13px,var(--fs-min,15px));text-transform:uppercase;letter-spacing:.5px;font-weight:700;color:var(--c)}
.cr-carte h3{margin:4px 0 6px}.cr-carte p{margin:6px 0}
.cr-carte.grand h3{font-size:clamp(26px,4vw,36px)}.cr-carte.grand p,.cr-carte.grand li{font-size:20px;line-height:1.4}
.cr-var{border-left:5px solid var(--p);background:var(--chip);border-radius:8px;padding:8px 12px}.cr-var b{color:var(--p)}
.cr-hist{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px}
.cr-form{display:flex;flex-wrap:wrap;gap:12px;align-items:center}.cr-form select,.cr-form input[type=text],.cr-form input:not([type]){min-height:44px;font-size:16px}
.cr-lab{font-weight:700}
.mir-scene{position:relative;background:#12222b;border-radius:16px;overflow:hidden;aspect-ratio:4/3;max-height:70vh;width:100%;display:flex;align-items:center;justify-content:center;margin:10px 0}
.mir-scene img{width:100%;height:100%;object-fit:contain;display:block}.mir-scene img:not([src]){display:none}
.mir-scene.sym img,.mir-scene.sym video{transform:scaleX(-1)}
.mir-msg{position:absolute;inset:auto 0 auto 0;text-align:center;color:#fff;font:800 clamp(22px,4vw,40px)/1.2 "Archivo",Arial,sans-serif;padding:16px}
.mir-badge{position:absolute;top:10px;left:10px;background:rgba(0,0,0,.6);color:#fff;border-radius:999px;padding:4px 12px;font-weight:700;font-size:18px}
.mir-live{position:absolute;right:10px;bottom:10px;width:22%;max-width:180px;border:2px solid #fff;border-radius:8px;overflow:hidden;background:#000}.mir-live:empty{display:none}.mir-live video{width:100%;display:block}
.mir-sortir{display:none;position:absolute;top:10px;right:10px}
.mir-scene.grand{position:fixed;inset:0;z-index:9000;border-radius:0;max-height:none;aspect-ratio:auto}.mir-scene.grand .mir-sortir{display:inline-flex}
.cr-print{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cr-print .cr-carte{min-height:5.2cm}
@media print{.mir-scene{display:none}}
</style>`);
