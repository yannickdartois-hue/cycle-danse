/* Données du cycle de danse CA3 Seconde (Lycée G. Pompidou) : porters, procédés, focales, thèmes, contraintes,
   séances, banque, évaluation, schémas. Partagées par l'écran de cours (index.html) et l'outil complet (outils.html). */
/* ================== DONNÉES DU CYCLE DANSE CA3 — SECONDE ================== */
const DUREE = 75;

/* ---------- Règles de sécurité (affichées en S1, rappelées partout) ---------- */
const SECU = {
  tenue: ["Pieds nus ou chaussettes antidérapantes sur le tatami, jamais en chaussettes simples.", "Cheveux attachés, aucun bijou, poches vides, pas de ceinture ni de fermeture éclair contre la peau du partenaire.", "Ongles courts : on saisit avec la paume, pas avec les doigts crochetés."],
  regles: [
    "On ne porte jamais au-dessus des épaules du porteur. Au-dessus de la taille : un pareur obligatoire, les mains prêtes avant le départ.",
    "On n’appuie que sur les « piliers » : bassin, haut des cuisses, épaules (jamais sur la nuque, les reins, le ventre, une articulation pliée).",
    "Le porter se fait en 4 temps : contact, transfert du poids, poussée, freinage. Aucun à-coup.",
    "Le voltigeur annonce, le porteur décide : un mot code (« stop ») arrête tout, immédiatement, sans discussion.",
    "Le porteur garde le dos plat, les genoux fléchis, le poids du voltigeur près de son bassin.",
    "Le voltigeur reste gainé (corps « en planche ») : un corps mou est deux fois plus lourd.",
    "On redescend toujours pieds en premier, ou par une roulade, jamais sur la tête ni sur les mains bras tendus.",
    "Le « danger » est une illusion : une chute rattrapée part de 20 cm et ne dépasse jamais 45°. Ce que le public croit dangereux doit être facile pour nous.",
    "La feinte se joue AVANT la chute : dès que le voltigeur bascule, le porteur et les pareurs le regardent, mains placées, pieds fixes. Personne ne part, personne ne se retourne.",
    "Un porter de niveau 3 ou 4 est montré au professeur avant d’entrer dans la chorégraphie."
  ],
  prises: [
    ["Prise en crochet", "Poignet contre poignet (chacun tient l’avant-bras de l’autre). La plus solide : c’est la prise par défaut."],
    ["Prise en coupe", "Paume sous le bassin, l’omoplate ou la cuisse, doigts serrés. Pour soutenir sans serrer."],
    ["Appui plat", "Le voltigeur pose une surface large (bassin, dos, avant-bras), jamais un point (genou, coude)."]
  ],
  roles: [
    ["Porteur", "Base stable (pieds écartés largeur de bassin, genoux fléchis, dos plat). Il décide du moment."],
    ["Voltigeur", "Gainé, regard fixe, il annonce ses intentions. Il ne lâche jamais son appui sans prévenir."],
    ["Pareur", "À un pas, mains ouvertes près des épaules ou du bassin du voltigeur. Il ne touche que si ça tombe."]
  ]
};

/* ---------- Répertoire des porters ----------
   niv : 1 bas, au sol ou en contrepoids · 2 à hauteur de hanche · 3 à plusieurs, en déplacement · 4 réservé (validation du professeur)
   nb : nombre d'élèves · lev : focales que le porter sert le mieux */
const NIVEAUX_P = {
  1:{nom:"Niveau 1 · au sol, en contrepoids", c:"#15803d"},
  2:{nom:"Niveau 2 · à hauteur de hanche", c:"#0e7490"},
  3:{nom:"Niveau 3 · à plusieurs, en mouvement", c:"#b45309"},
  4:{nom:"Niveau 4 · réservé, validé par le professeur", c:"#b91c1c"}
};
const PORTERS = [
 {id:"P1", nom:"Contrepoids face à face", niv:1, nb:2, lev:["emotion","danger"],
  entree:"On marche l’un vers l’autre et on se saisit aux poignets au passage, sans s’arrêter.",
  porte:"Pieds contre pieds, on s’éloigne bras tendus jusqu’à ce que le poids de chacun tienne l’autre ; on descend accroupis ensemble, on remonte.",
  sortie:"Lâcher annoncé (« 3, 2, 1 ») et chacun part en roulade arrière ou en tournant.",
  secu:"Prise poignet contre poignet. Lâcher seulement accroupis, jamais debout bras tendus.",
  dyn:"Version dansée : tourner ensemble en contrepoids (toupie) avant de descendre."},
 {id:"P2", nom:"Dos à dos", niv:1, nb:2, lev:["rire","emotion"],
  entree:"On recule l’un vers l’autre sans se voir jusqu’au contact des dos.",
  porte:"Dos collés, bras croisés ou en crochet, on descend assis et on remonte en poussant l’un contre l’autre.",
  sortie:"On roule chacun sur le côté et on se relève face au public.",
  secu:"Pieds à 50 cm devant soi. On pousse avec les jambes, pas avec le dos.",
  dyn:"Version rire : on se cherche dos à dos sans jamais se trouver, puis on se « rate » une fois."},
 {id:"P3", nom:"Appui épaule", niv:1, nb:2, lev:["emotion"],
  entree:"L’un se laisse tomber de côté vers l’autre, qui avance pour recevoir.",
  porte:"Le poids passe sur l’épaule du partenaire ; on s’incline ensemble, on tourne autour du point de contact.",
  sortie:"Le porteur se retire lentement : le voltigeur rattrape son équilibre en un pas.",
  secu:"Contact épaule contre épaule ou épaule contre omoplate, jamais contre la tête.",
  dyn:"Le point de contact « roule » : épaule, dos, bras, sans jamais se perdre (contact improvisation)."},
 {id:"P4", nom:"La planche rattrapée", niv:1, nb:2, lev:["danger","emotion"],
  entree:"Le voltigeur se fige, gainé, dos au porteur.",
  porte:"Il tombe en arrière, raide ; le porteur, en fente, le rattrape aux omoplates à 20° puis le repousse debout.",
  sortie:"Repoussé, le voltigeur part en marchant comme si de rien n’était.",
  secu:"Le porteur est à 30 cm, les mains déjà levées. On commence à 20°, on ne dépasse jamais 45°.",
  dyn:"Effet danger : le porteur joue l’inattention avant la chute (visage vers le public), mains déjà levées, pieds fixes. Dès que le voltigeur bascule, il le regarde (seulement à 20°)."},
 {id:"P5", nom:"Le dos à dos roulé", niv:1, nb:2, lev:["spectaculaire","rire"],
  entree:"Le porteur se met à quatre pattes (la table). Le voltigeur s’assoit de côté sur son bassin, les deux jambes derrière lui.",
  porte:"Il bascule en arrière et roule dos contre dos, têtes du même côté.",
  sortie:"Il arrive à quatre pattes de l’autre côté et devient la table. On inverse.",
  secu:"Table gainée, mains sous les épaules. S’asseoir sur le bassin, jamais au creux des reins. Ne pas appuyer sur la nuque ni la tête du porteur.",
  dyn:"En relais : on change de rôle à chaque roulé et le duo traverse la scène."},
 {id:"P6", nom:"Porté hanche", niv:2, nb:2, lev:["emotion","spectaculaire"],
  entree:"Le voltigeur arrive de côté, 2 pas d’élan maximum. Le porteur l’attend debout, genoux fléchis.",
  porte:"Il saute à cheval sur la hanche du porteur, bras autour des épaules. Le porteur le tient au dos et sous la cuisse, puis pivote d’un quart de tour.",
  sortie:"Le porteur fléchit et le voltigeur repose un pied, puis l’autre.",
  secu:"Gabarits proches, dos droit, ne pas tirer sur le cou. D’abord sans élan.",
  dyn:"Le quart de tour peut devenir une spirale vers le sol."},
 {id:"P7", nom:"Le sac", niv:2, nb:2, lev:["rire","emotion"],
  entree:"Dos à dos, le porteur se penche en avant en attrapant les bras du voltigeur en crochet.",
  porte:"Le voltigeur s’allonge sur son dos, face au plafond, pieds décollés ; le porteur tourne lentement.",
  sortie:"Le porteur se redresse doucement : le voltigeur repose les pieds au sol derrière lui.",
  secu:"Le bassin du voltigeur au-dessus du bassin du porteur. Le porteur fléchit les genoux, il ne se cambre pas.",
  dyn:"Version rire : le porteur « oublie » qu’il porte quelqu’un et regarde sa montre."},
 {id:"P8", test:1, nom:"Dos à dos debout", niv:2, nb:2, lev:["spectaculaire"],
  entree:"Le porteur se penche, genoux fléchis, mains sur les cuisses. Le voltigeur s’assoit au bord de son bassin.",
  porte:"Il roule dos contre dos, sans passer les jambes par-dessus la tête.",
  sortie:"Il pose un pied, puis l’autre, de l’autre côté. Le porteur se redresse ensuite.",
  secu:"P5 réussi des deux côtés avant d’essayer. Pareur côté arrivée.",
  dyn:"Enchaîner deux passages sur deux porteurs différents (trajet)."},
 {id:"P9", nom:"L’envolée à trois", niv:2, nb:3, lev:["spectaculaire","emotion"],
  entree:"Deux porteurs de part et d’autre ; le voltigeur prend leurs avant-bras en crochet.",
  porte:"Il saute, les porteurs le soulèvent à hauteur de hanche (une main au crochet, une sous l’aisselle) et avancent de 3 pas.",
  sortie:"Ils le reposent pieds en premier et les trois continuent en courant.",
  secu:"Porteurs de taille proche. Hauteur de hanche, pas plus. On repose avant de fatiguer.",
  dyn:"L’envolée peut être un « ralenti » : 3 pas en 8 temps."},
 {id:"P10", nom:"La bouteille saoule", niv:2, nb:3, lev:["danger","rire"],
  entree:"Le voltigeur se fige gainé, les bras croisés sur la poitrine, entre deux pareurs.",
  porte:"Il bascule raide en avant puis en arrière ; les pareurs le reçoivent aux épaules et le renvoient.",
  sortie:"Le dernier renvoi le remet debout et il repart, « réveillé ».",
  secu:"Pareurs à un pas, en fente, mains ouvertes. Amplitude de 20 à 30° au début.",
  dyn:"À 4 en cercle autour du voltigeur : il bascule dans toutes les directions."},
 {id:"P11", test:1, nom:"Le brancard", niv:3, nb:3, lev:["emotion","spectaculaire"],
  entree:"Le voltigeur se laisse tomber en arrière, raide ; deux porteurs le rattrapent aux épaules et aux cuisses.",
  porte:"Porté horizontal à hauteur de hanche, on se déplace ou on tourne sur place.",
  sortie:"On le repose pieds en premier (les porteurs des pieds descendent d’abord).",
  secu:"3 porteurs pour un voltigeur lourd. Prises en coupe sous les omoplates, le bassin et les cuisses.",
  dyn:"Le brancard peut devenir un berceau (voltigeur assis dans les bras croisés des porteurs)."},
 {id:"P12", test:1, nom:"La vague", niv:3, nb:4, lev:["spectaculaire"],
  entree:"Trois tables (P5) se forment en cascade, l’une après l’autre.",
  porte:"Le voltigeur roule sur les trois dos ; chaque table se relève dès qu’il est passé.",
  sortie:"Le dernier qui se relève devient voltigeur de la vague suivante.",
  secu:"Tables serrées (épaule contre bassin), toutes gainées. On roule sur le haut du dos.",
  dyn:"C’est un procédé à elle seule : cascade + répétition + transposition."},
 {id:"P13", nom:"Saut rattrapé", niv:3, nb:3, lev:["danger","spectaculaire"],
  entree:"Le voltigeur court 2 pas et saute vers deux porteurs côte à côte.",
  porte:"Ils le reçoivent dans leurs bras (un bras sous le dos, un sous les cuisses) à hauteur de taille.",
  sortie:"Reposé pieds en premier ; il repart en courant.",
  secu:"Élan de 2 pas. Porteurs genoux fléchis, bras déjà en berceau. Un pareur derrière pour les premiers essais.",
  dyn:"Effet : les porteurs, bras en berceau et regard sur le voltigeur, l’appellent ; la surprise vient de la vitesse d’entrée. On ne se retourne jamais."},
 {id:"P14", test:1, nom:"L’avion bas", niv:3, nb:2, lev:["spectaculaire","emotion"],
  entree:"Le porteur roule au sol sur le dos en direction du voltigeur, jambes repliées.",
  porte:"Pieds du porteur sur le haut des cuisses du voltigeur, mains en crochet : il le décolle à hauteur de genoux puis de hanche.",
  sortie:"Le voltigeur repose les mains au sol et finit en roulade avant.",
  secu:"Pieds du porteur sur les crêtes iliaques (hanches), jamais sur le ventre. Un pareur sur le côté.",
  dyn:"Le porteur fait tourner le voltigeur d’un quart de tour en restant au sol."},
 {id:"P15", test:1, nom:"Porté épaule", niv:4, nb:3, lev:["spectaculaire"],
  entree:"Le porteur en fente, le voltigeur monte par sa cuisse.",
  porte:"Il s’assoit sur l’épaule, le porteur se relève en tenant les cuisses ; on tourne lentement.",
  sortie:"Le voltigeur redescend par la cuisse, accompagné par le pareur.",
  secu:"Validation du professeur. Pareur derrière, mains au bassin du voltigeur pendant toute la figure. Hauteur maximale : l’épaule.",
  dyn:"Montée et descente sans arrêt : la figure dure 8 temps, pas plus."},
 {id:"P16", test:1, nom:"L’ange", niv:4, nb:4, lev:["spectaculaire","emotion"],
  entree:"Le voltigeur prend appui sur les avant-bras de deux porteurs.",
  porte:"Ils le soulèvent à plat ventre, gainé, à hauteur de poitrine (mains sous les épaules, le bassin et les cuisses) et avancent.",
  sortie:"Ils le reposent pieds en premier, le pareur reçoit le haut du corps.",
  secu:"Validation du professeur. Trois porteurs + un pareur. Jamais plus haut que la poitrine.",
  dyn:"L’ange « vole » d’un groupe à l’autre en se faisant passer (réservé aux groupes de 5)."},
 {id:"P17", nom:"Le tourbillon", niv:2, nb:2, lev:["spectaculaire","danger"],
  entree:"Côte à côte, le voltigeur passe un bras sur les épaules du porteur, qui fléchit et le prend sous les genoux et dans le dos.",
  porte:"Le porteur pivote sur lui-même, un tour au maximum.",
  sortie:"Le porteur s’arrête, fléchit, et le voltigeur repose un pied, puis l’autre. Le duo repart en tournant.",
  secu:"D’abord sans tourner, puis un seul tour, sans accélérer. Porteur plus grand et plus lourd que le voltigeur.",
  dyn:"Le tour peut se transposer au sol (spirale descendante)."}
];

/* ---------- Procédés de composition ----------
   fam : collectif · temps · espace · gestuel. frise : code de la frise temporelle (schéma) */
const FAMILLES_PROC = {
  col:{nom:"Entre les danseurs", c:"#a21caf"},
  tps:{nom:"Le temps", c:"#0e7490"},
  esp:{nom:"L’espace", c:"#b45309"},
  ges:{nom:"Le geste", c:"#15803d"}
};
const PROCEDES = [
 {id:"unisson", nom:"Unisson", fam:"col", def:"Tous les danseurs font la même chose, en même temps, à l’identique (même vitesse, même énergie).", porter:"Tous les duos montent le même porter sur le même temps : c’est l’effet « régiment ».", piege:"Un unisson raté se voit plus qu’un solo : compter à voix haute au début.", frise:"unisson"},
 {id:"miroir", nom:"Miroir", fam:"col", def:"Deux danseurs face à face (ou côte à côte), l’un est le reflet de l’autre : quand l’un lève le bras droit, l’autre lève le gauche.", porter:"Deux duos font le même porter en symétrie, de part et d’autre de l’axe de la scène.", piege:"Ne pas confondre avec « faire pareil » : le miroir inverse droite et gauche.", frise:"miroir"},
 {id:"cascade", nom:"Cascade", fam:"col", def:"Le même geste passe d’un danseur à l’autre, l’un après l’autre, comme la « ola » d’un stade. Chacun part quand le précédent a fini son geste.", porter:"Les porters partent l’un après l’autre : quand le premier voltigeur se pose, le deuxième décolle.", piege:"La cascade se lit si les danseurs sont alignés face au public ou en diagonale.", frise:"cascade"},
 {id:"canon", nom:"Canon", fam:"col", def:"Tous font la même phrase, mais démarrent avec un décalage régulier (4 temps, 8 temps) ; ils finissent donc les uns après les autres.", porter:"Le porter tombe à des moments différents pour chaque duo : le public voit la figure « se propager ».", piege:"Garder le même décalage jusqu’au bout : c’est la régularité qui fait le canon.", frise:"canon"},
 {id:"question", nom:"Question-réponse (riposte)", fam:"col", def:"Un danseur ou un groupe fait une phrase adressée à l’autre ; l’autre répond (riposte) sur le même mode, en l’imitant, en l’amplifiant ou en la contredisant.", porter:"Un duo montre un porter, l’autre « répond » par un porter plus haut, plus lent ou plus drôle.", piege:"On attend la fin de la question avant de répondre ; sinon c’est un unisson raté.", frise:"question"},
 {id:"accumulation", nom:"Accumulation", fam:"col", def:"Sur un unisson, les danseurs rejoignent le groupe un par un, jusqu’à ce que tous fassent la même phrase.", porter:"Un porter à 2 devient à 3, puis à 4 : chaque nouvel arrivant entre dans la figure.", piege:"Chaque arrivée doit tomber sur un temps fort (1 ou 5).", frise:"accumulation"},
 {id:"lacher", nom:"Lâcher-rattraper", fam:"col", def:"Sur un unisson, un danseur quitte le groupe pour faire autre chose, puis le rejoint là où il en est.", porter:"Le voltigeur quitte l’unisson, il est porté, puis il rattrape la phrase du groupe à sa place.", piege:"Le groupe ne s’arrête pas pendant l’absence : c’est ce qui rend le retour lisible.", frise:"lacher"},
 {id:"contrepoint", nom:"Contrepoint", fam:"col", def:"Un danseur isolé fait un solo différent pendant que le groupe fait autre chose.", porter:"Le groupe monte un porter pendant que le soliste danse au sol, loin de lui : deux histoires en même temps.", piege:"Le public doit pouvoir regarder les deux : séparer les espaces.", frise:"contrepoint"},
 {id:"contagion", nom:"Contagion", fam:"col", def:"Un mouvement apparaît chez un danseur et se propage au groupe, qui le reprend peu à peu.", porter:"Un tremblement, une chute… gagne tout le groupe et finit en porter collectif.", piege:"La contagion part d’un point précis de la scène.", frise:"cascade"},
 {id:"permutation", nom:"Permutation", fam:"ges", def:"Changer l’ordre des éléments d’une phrase : ABCD devient DBCA, BDAC… Chacun garde les mêmes gestes, l’ordre change.", porter:"Deux duos ont les mêmes figures mais pas dans le même ordre : le public les reconnaît, décalées.", piege:"Écrire l’ordre sur la fiche projet : sinon, chacun improvise.", frise:"permutation"},
 {id:"repetition", nom:"Répétition", fam:"tps", def:"Refaire un geste ou une phrase à l’identique, ou en changeant un seul paramètre (vitesse, taille, direction).", porter:"Le même porter 3 fois : la 3e fois, il rate (rire) ou il monte plus haut (spectaculaire).", piege:"Trois fois, c’est un motif ; quatre fois, c’est long.", frise:"repetition"},
 {id:"crescendo", nom:"Crescendo / décrescendo", fam:"tps", def:"Une phrase répétée de plus en plus vite (ou de plus en plus lentement).", porter:"Un porter de plus en plus lent jusqu’à l’arrêt : l’émotion monte.", piege:"Le ralenti demande plus de force que la vitesse : on le prépare.", frise:"crescendo"},
 {id:"arret", nom:"Arrêt sur image", fam:"tps", def:"Tous s’immobilisent dans une figure, puis repartent. C’est la figure d’acrosport mise au service de la danse.", porter:"La figure tenue 3 secondes devient une « photo » ; le mouvement d’entrée et de sortie compte autant que la figure.", piege:"Une immobilité vraie : regard fixe, souffle calme, pas de réajustement.", frise:"arret"},
 {id:"inversion", nom:"Inversion", fam:"ges", def:"Refaire une phrase à l’envers, de la fin vers le début, comme une vidéo rembobinée.", porter:"La sortie du porter devient l’entrée : on « déchute » vers le haut.", piege:"Choisir une phrase courte (8 temps) : à l’envers, tout est plus difficile.", frise:"inversion"},
 {id:"transposition", nom:"Transposition", fam:"ges", def:"Faire le même mouvement à un autre niveau ou avec une autre partie du corps : un tour debout devient un tour au sol.", porter:"Le porter debout est transposé au sol (même dessin, couché).", piege:"On doit reconnaître le mouvement d’origine.", frise:"repetition"},
 {id:"contraste", nom:"Contraste", fam:"esp", def:"Opposer deux qualités en même temps ou à la suite : haut/bas, vite/lent, serré/dispersé.", porter:"Un porter très lent à côté d’un duo qui court ; ou un porter haut à côté d’un danseur au sol.", piege:"Un seul contraste à la fois, sinon on ne voit rien.", frise:"contrepoint"},
 {id:"niveaux", nom:"Niveaux et trajets", fam:"esp", def:"Utiliser le sol, le niveau moyen et le haut ; dessiner des trajets lisibles (diagonale, cercle, ligne).", porter:"Le porter amène un danseur en haut pendant que les autres sont au sol : le regard du public monte.", piege:"La diagonale fond de scène → avant-scène est le trajet le plus fort.", frise:""},
 {id:"polyphonie", nom:"Polyphonie", fam:"col", def:"Chaque danseur fait sa propre phrase, en même temps que les autres : plusieurs voix superposées.", porter:"Chaque duo monte un porter différent au même moment : le public ne sait plus où regarder, puis tout se resserre en unisson.", piege:"Courte (8 à 16 temps) et suivie d’un unisson, sinon on ne lit plus rien."},
 {id:"soustraction", nom:"Soustraction", fam:"ges", def:"L’inverse de l’accumulation gestuelle : on répète la phrase en retirant le dernier geste à chaque fois (ABCDE, ABCD, ABC, AB, A).", porter:"Le porter disparaît de la phrase en premier : le groupe « oublie » peu à peu ce qu’il savait faire.", piege:"Le dernier geste qui reste (A) doit être fort : c’est l’image finale."}
];

/* Effet produit sur le public (d'après la fiche « Procédés de composition et effets sur le spectateur » de l'équipe EPS) */
const EFFETS = {unisson:"Cohésion, force, harmonie ; ennui s’il dure trop.", miroir:"Dialogue, symétrie, couple ; étrangeté si le reflet se dérègle.", cascade:"Surprise, jeu, gaieté : la vague attire l’œil.", canon:"Ordre, insistance, développement ; ennui si trop long.", question:"Dialogue ou dispute, selon l’énergie de la réponse.", accumulation:"Progression, montée en puissance, effet de groupe.", lacher:"Différence, exclusion puis acceptation ; surprise au retour.", contrepoint:"Différence, solitude, exclusion : on suit l’isolé.", contagion:"Inquiétude ou entraînement collectif : quelque chose se propage.", permutation:"Désordre, dispute (le « concassage ») : même matière, ordre différent.", repetition:"Insistance, obsession ; humour si la 3e fois rate.", crescendo:"Crescendo : urgence, montée en puissance. Décrescendo : sérénité ou dégénérescence.", arret:"Suspension : le public retient son souffle.", inversion:"Retour en arrière, remonter le temps, regret.", transposition:"Énigme : différent et pourtant pareil.", contraste:"Tension entre deux mondes ; le regard va et vient.", niveaux:"Le regard monte et descend : grandeur, chute, élévation.", polyphonie:"Variété, singularité, désordre ; foule ou chaos.", soustraction:"Oubli, effacement, repli sur soi, dégénérescence."};
PROCEDES.forEach(p => { p.effet = EFFETS[p.id] || ""; });
const ACCU_GESTE = "Autre accumulation, sur la phrase : on ajoute un geste à chaque reprise en repartant du début (A, AB, ABC, ABCD).";
PROCEDES.find(p => p.id === "accumulation").variante = ACCU_GESTE;

/* Musique : du bruit de fond à la musique porteuse de sens (grille de l'équipe EPS) */
const MUSIQUE = {
 niveaux:[["N1","Bruit de fond","Musique de fond, sans rapport avec la chorégraphie ; les danseurs ne l’écoutent pas."],["N2","Atmosphère","Ambiance adaptée à l’énergie de la composition ; support rythmique qui aide à danser ensemble."],["N3","Accompagnement","Support de la structure : les temps forts sont valorisés, les phrases musicales coïncident avec les phrases dansées."],["N4","Évocation","La musique porte le sens : elle guide l’action, renforce les émotions et parle au public avec les danseurs."]],
 outils:["Une phrase musicale dure en général 8 temps : compter les phrases pour connaître la structure du morceau.","Repérer les temps forts et les temps faibles pour placer les porters, les arrêts et les départs.","Utiliser un silence ou une rupture de la musique : c’est un moment fort pour un arrêt sur image."]
};
/* Inducteurs pour démarrer une création (cycle d'acrodanse de Carine) */
const INDUCTEURS = [
 {t:"Le mot ou le verbe du groupe", txt:"Chaque danseur apporte un mot ou un verbe lié au thème et le traduit en un mouvement de 8 temps. Le groupe ne peut pas refuser : on enchaîne les 7 ou 8 mouvements dans un ordre choisi ensemble, puis on fait varier niveaux, regroupements et énergie."},
 {t:"La murmuration (bras seuls)", txt:"Inspiré du tutting de Sadeck Berrabah : les danseurs restent immobiles, seuls les bras bougent, en gestes très angulaires. Plus il y a de danseurs, plus les images sont fortes : idéal en cascade et en canon."},
 {t:"Les percussions corporelles", txt:"Frapper mains, cuisses, poitrine, pieds (sur soi ou sur un partenaire) en suivant la musique. Le rythme se voit et s’entend : on dérive ensuite vers un mouvement évocateur du thème."}
];

/* ---------- Verbes d'action (grille du lycée : au moins 4 verbes différents) ---------- */
const VERBES = ["sauter","tourner","rouler","tomber","glisser","porter","pousser","tirer","s’équilibrer","se renverser","ramper","courir","s’arrêter","se figer","s’enrouler","se déplier"];
/* ---------- Focales : l'effet recherché chez le spectateur ---------- */
const LEVIERS = [
 {id:"emotion", nom:"Émotion", c:"#a21caf", but:"Toucher le spectateur : qu’il ressente quelque chose (tendresse, tristesse, solitude, tension).",
  moyens:["Lenteur et continuité, poids abandonné dans les bras de l’autre.","Regards entre danseurs, puis vers le public.","Contact doux, mains qui retiennent.","Silence ou musique calme ; immobilités longues."],
  porters:["P1","P3","P25","P27"], piege:"Le surjeu (grimaces) casse l’émotion : c’est le corps qui parle, pas le visage."},
 {id:"rire", nom:"Rire", c:"#c2410c", but:"Surprendre, décaler : le spectateur rit parce que ça ne se passe pas comme prévu.",
  moyens:["Répétition qui « rate » la 3e fois.","Décalage volontaire : un danseur en retard, à contretemps.","Inversion des rôles : le plus petit « porte » le plus grand (illusion).","Gestes du quotidien détournés, rupture de musique."],
  porters:["P2","P5","P7","P10"], piege:"Le rire vient du timing : il faut le répéter autant qu’un unisson."},
 {id:"spectaculaire", nom:"Spectaculaire", c:"#1d4ed8", but:"Impressionner : le spectateur est épaté par la hauteur, la vitesse, le nombre.",
  moyens:["Unisson parfait de tout le groupe.","Envolées, porters en déplacement, cascades rapides.","Niveaux haut et bas en même temps.","Accumulation : de plus en plus de monde dans la figure."],
  porters:["P9","P13","P20","P23"], piege:"Le spectaculaire raté devient comique : ne montrer que ce qui réussit 4 fois sur 5."},
 {id:"danger", nom:"Danger (illusion)", c:"#b91c1c", but:"Faire frissonner : le spectateur croit que ça va tomber… et c’est rattrapé.",
  moyens:["Chute raide rattrapée (20 à 30°), mains du porteur déjà en place.","Contrepoids où l’un fait mine de lâcher une main : l’autre main tient.","Déséquilibre tenu, contraste vitesse/arrêt net.","Le porteur joue l’inattention avant la chute ; dès que ça bascule, il regarde le voltigeur."],
  porters:["P4","P10","P13"], piege:"Le danger est une illusion : ce qui paraît risqué doit être facile et réussi à 100 % à l’entraînement."}
];

/* ---------- Thèmes et contraintes du tirage au sort (thème en fin de S2 depuis le 11/12/2026, contraintes en S4 et S5) ---------- */
/* 11/12/2026 : 4 thèmes revus (sécurité, groupes de 3 à 5, exclusion) et, pour chacun, des pistes pour démarrer :
   v = 3 verbes d'action, p = porters du répertoire qui le servent, deb / fin = image de début et de fin.
   Ce sont des pistes, pas des obligations : garder au moins un verbe, inventer sa propre image de fin. */
const THEMES = [
 {t:"La chute", arg:"Tomber, être rattrapé, recommencer.", lev:"danger", v:["tomber","rattraper","se relever"], p:["P4","P10"], deb:"Un seul debout au centre, les autres accroupis autour.", fin:"Tout le groupe tombe ensemble, au ralenti."},
 {t:"Tout tourne", arg:"Le groupe perd ses repères, puis retrouve un centre.", lev:"danger", v:["tourner","chanceler","se stabiliser"], p:["P1","P10"], deb:"Chacun tourne seul, le regard perdu.", fin:"Tous serrés autour d’un centre, immobiles."},
 {t:"Les automates", arg:"Une machine parfaite qui se dérègle.", lev:"rire", v:["se mécaniser","se bloquer","se dérégler"], p:["P2","P19"], deb:"En ligne, figés comme des pantins.", fin:"Un automate retombe, les autres le remontent."},
 {t:"La tempête", arg:"Une force emporte le groupe.", lev:"spectaculaire", v:["être emporté","résister","s’accrocher"], p:["P1","P24"], deb:"Debout, serrés, immobiles.", fin:"Un seul debout, les autres au sol."},
 {t:"Les retrouvailles", arg:"Deux camps se cherchent, se trouvent, se perdent.", lev:"emotion", v:["chercher","s’élancer","se séparer"], p:["P3","P6"], deb:"Deux camps dos à dos, aux deux bouts de la scène.", fin:"Deux élèves se tendent la main sans se toucher."},
 {t:"La place libre", arg:"Un groupe soudé, un nouveau qui cherche sa place : chacun joue le nouveau à tour de rôle.", lev:"emotion", v:["entourer","repousser","accueillir"], p:["P9","P27"], deb:"Le groupe serré, un élève à l’écart.", fin:"Le groupe porte celui qui était seul."},
 {t:"L’effet domino", arg:"Un geste en entraîne un autre, jusqu’à la catastrophe.", lev:"spectaculaire", v:["pousser","basculer","enchaîner"], p:["P10","P4"], deb:"En ligne, tous immobiles.", fin:"Le dernier rattrape le premier."},
 {t:"Le défi", arg:"Deux camps qui se provoquent et se répondent.", lev:"spectaculaire", v:["provoquer","imiter","surpasser"], p:["P13","P18"], deb:"Deux camps face à face.", fin:"Les deux camps finissent à l’unisson."},
 {t:"Les rôles s’inversent", arg:"Celui qui portait se retrouve porté ; celui qu’on ignorait mène le groupe.", lev:"rire", v:["porter","céder","échanger"], p:["P7","P19"], deb:"Un chef porté par le groupe.", fin:"Le chef porte à son tour, les autres le suivent."},
 {t:"Fragile", arg:"Quelqu’un qu’on déplace avec précaution.", lev:"emotion", v:["déplacer","protéger","poser"], p:["P9","P21"], deb:"Un élève immobile au sol, les autres autour.", fin:"Il est posé debout et fait seul un pas."},
 {t:"Apesanteur", arg:"Le poids disparaît, on flotte.", lev:"spectaculaire", v:["flotter","s’envoler","se poser"], p:["P9","P23"], deb:"Tous au sol, gestes très lents.", fin:"Un élève porté, suspendu, immobile."},
 {t:"L’heure de pointe", arg:"La foule, le métro, chacun pour soi.", lev:"rire", v:["se presser","se bousculer","s’ignorer"], p:["P22","P5"], deb:"Chacun traverse vite, sans regarder les autres.", fin:"Tout le monde s’arrête en même temps."},
 {t:"Sur le fil", arg:"Le groupe avance sur une ligne et rattrape celui qui perd l’équilibre.", lev:"danger", v:["avancer","vaciller","rattraper"], p:["P3","P4"], deb:"En file sur une ligne, bras écartés.", fin:"Le groupe arrive au bout, emporté par l’élan."},
 {t:"Les marionnettes", arg:"Quelqu’un tire les ficelles… jusqu’à ce qu’elles cassent.", lev:"rire", v:["manipuler","pendre","se libérer"], p:["P2","P25"], deb:"Un manipulateur, les autres pendus, inertes.", fin:"Les ficelles cassent : chacun s’effondre, puis se redresse seul."},
 {t:"Retenir", arg:"Empêcher quelqu’un de partir.", lev:"emotion", v:["retenir","tirer","lâcher"], p:["P1","P6"], deb:"Un élève part, les autres le tiennent.", fin:"Il est parti ; les autres restent tendus vers lui."},
 {t:"La révolte", arg:"Un groupe soumis qui se soulève.", lev:"spectaculaire", v:["plier","se redresser","se soulever"], p:["P9","P27"], deb:"Tous courbés, en rang.", fin:"Le groupe debout porte un élève en triomphe, à hauteur de taille."}
];
const CONTRAINTES = {
  procede:{nom:"Procédé imposé", s:"S4", l:["Unisson","Miroir","Cascade","Canon","Question-réponse (riposte)","Accumulation","Lâcher-rattraper","Contrepoint","Contagion","Répétition (3 fois, la 3e change)","Arrêt sur image","Inversion","Permutation"]},
  levier:{nom:"Focale dominante", s:"S4", l:["Émotion","Rire","Spectaculaire","Danger (illusion)"]},
  espace:{nom:"Contrainte d’espace", s:"S5", l:["Commencer en fond de scène, finir en avant-scène","Une diagonale complète","Un cercle","Trois niveaux (sol, moyen, haut) en même temps","Une ligne face au public","Être dos au public au moins une fois","Passer par les 4 coins de la scène","Un passage où tout le groupe tient dans 2 m²"]},
  porter:{nom:"Porter imposé", s:"S5", l:["Un porter entré en courant","Un porter à 3 ou plus","Un porter repris en cascade","Un porter tenu 3 s en arrêt sur image","Un porter pendant un déplacement","Deux porters en même temps sur scène"]},
  temps:{nom:"Contrainte de temps (facultative)", s:"S5", l:["Commencer dans le silence","Un arrêt collectif de 4 temps","Un passage au ralenti","Une accélération (crescendo)","Finir par une immobilité de 5 s","8 temps sans musique au milieu"]}
};

/* ---------- Organisation des passages devant le public ---------- */
const PASSAGES = {
  ensemble:{nom:"Plusieurs groupes ensemble", seances:"S1, S2", txt:"La moitié ou le tiers de la classe danse en même temps sur la scène, l’autre partie regarde. Personne n’est seul devant tout le monde : on s’habitue au regard sans être exposé."},
  jumeles:{nom:"Groupes jumelés", seances:"S3 à S6", txt:"Deux groupes se montrent leur travail l’un à l’autre dans leur espace, avec une grille d’observation. Puis on change de partenaire. Un retour précis, sans toute la classe."},
  classe:{nom:"Seul devant la classe", seances:"S7, S8", txt:"Chaque groupe passe seul sur la scène, devant la classe assise côté public. C’est l’évaluation : deux passages, on garde le meilleur pour l’interprétation."}
};

/* ---------- Les 8 séances (75 min de pratique) ----------
   tl : [libellé, durée, type] — inst = information sans fiche ; ech, ex, sf, bil = une fiche chacun, dans l'ordre.
   passage : ensemble (plusieurs groupes à la fois) · jumeles (entre groupes) · classe (seul devant la classe, évaluation)
   tirage : étape du tirage au sort faite pendant la séance */
const TL_CREA = [["Installation, sécurité",4,"inst"],["Échauffement",10,"ech"],["Exercice 1",13,"ex"],["Exercice 2",15,"ex"],["Situation finale",18,"sf"],["Présentation, bilan",15,"bil"]];
const TL_EVAL = [["Installation",3,"inst"],["Échauffement autonome",10,"ech"],["Dernière répétition",15,"ex"],["Passages évalués",40,"sf"],["Bilan",7,"bil"]];

const SEANCES = [
/* ============ S1 ============ (fusion avec la séance 1 de Yannick) */
{id:"S1", titre:"Donner son poids : solos, duos et contrepoids", passage:"ensemble", tirage:"",
 obj:"Apprendre à donner son poids dans des solos et des duos sûrs, puis les transformer en un duo dansé, sans arrêt sur les figures, présenté côté par côté en tenant les quatre rôles : gymnaste, chorégraphe, juge, spectateur.",
 porters:["P1","P2","P10","P19","P18"], procedes:["unisson","cascade"],
 tl:[["Installation, sécurité",3,"inst"],["Échauffement",12,"ech"],["Exercice 1",13,"ex"],["Exercice 2",14,"ex"],["Situation finale",18,"sf"],["Mini-spectacle, bilan",15,"bil"]],
 prepare:["Gymnaste : horizontal, vertical, oblique ; tenir 5 s immobile, démonter sans chute.","Chorégraphe : créer un solo et un duo, un début, une fin, des liaisons à l’unisson et en cascade.","Juge : repérer l’entrée en mouvement, le poids partagé et la sortie en mouvement, sans chute.","Spectateur : silence, respect, une critique précise après le passage.","AFL2 · Premier passage devant un public, protégé : 8 élèves dansent à l’unisson en même temps."],
 install:"Former les groupes affinitaires de 3 à 5 : ils restent les mêmes jusqu’à l’évaluation. Tatamis jointifs ; la classe répartie sur les 4 côtés du tatami (environ 8 élèves par côté). Règles de sécurité des duos : les appuis du voltigeur sur les appuis du porteur (bassin, épaules, cuisses), on ne saute pas pour monter, on prévient avant de bouger, on réfléchit au sol avant de monter.",
 bilan:"Tenir 5 s sert à apprendre la figure en sécurité ; pour danser, on la traverse : on y entre et on en sort en mouvement.",
 fiches:[
  {titre:"Échauffement à deux, par vagues", duree:12, cat:"Échauffement", dispo:"Les 4 côtés du tatami ; par deux, puis par groupe. Une vague traverse pendant que les autres attendent sur leur côté.",
   roles:"Tous pratiquent. Par deux : A mène, B suit, on change à chaque traversée. Dans chaque groupe, on part à l’unisson ; entre les groupes, on part en cascade.",
   deroul:["Footing 3 min : A court, B le suit ; A change de déplacement toutes les 5 s (pas chassés, talons-fesses, à reculons…).","Au top : face à face, saisie aux coudes, on descend accroupis et on remonte ensemble. Au top : saut et arrêt pile, puis la même chose sans faire de bruit.","Traversées par vagues, d’un côté du tatami à l’autre : marche de l’éléphant, brouette (P19), saute-mouton (P18), roulade avant, déménageur à 3.","Articulaire et gainage (3 min) : culbuto, enroulement arrière ; poignets à deux (A à genoux, B s’appuie et pousse sur lui) ; cervicales (A pousse, B résiste) ; planches."],
   crit:"Arrêts nets et silencieux. Dans la brouette, prise au-dessus des genoux. Dans le saute-mouton, on pousse sur les mains, on ne s’assoit pas sur le dos.",
   reussite:"Chaque vague traverse à l’unisson et repart en cascade derrière la précédente.",
   moins:"Traversées en marchant ; pas de déménageur à 3.", plus:"Roulade avant à deux ; ATR contre le partenaire (pareur obligatoire).", schema:"img:figures-a-deux-1+img:figures-a-deux-2"},
  {titre:"Contrepoids à deux, à trois, à quatre", duree:13, cat:"Contact, transfert de poids", dispo:"Par deux dans son espace, puis par 3 ou 4. Groupe de 3 : un trio qui tourne. Groupe de 5 : un duo et un trio.",
   roles:"Le duo travaille. Le 3e élève pare (à un pas, mains ouvertes) et compte. Dans la bouteille saoule, deux pareurs et un voltigeur. Les rôles tournent à chaque figure.",
   deroul:["Échauffement des porters : au top, A s’allonge sur le ventre, B s’allonge sur son dos, puis on renverse la figure. Au top, A se met en boule, B s’allonge dos contre dos pour épouser la boule. Au top, A se met à 4 pattes, B s’allonge dessus.","P1 Contrepoids face à face, bras tendus : on s’assoit à deux et on remonte, puis à quatre en carré.","P2 Dos à dos : on descend et on remonte sans se tenir.","P10 Bouteille saoule à trois, de 20° à 30° ; variante bouteille à l’ATR pour les plus à l’aise, avec deux pareurs."],
   crit:"Prise en crochet ou aux poignets. Le poids passe d’un corps à l’autre progressivement. Le voltigeur reste gainé ; le porteur garde le dos plat.",
   reussite:"Chaque groupe réussit P1 à deux et à quatre, P2 et P10, chacun dans chaque rôle.",
   moins:"P10 à 15°, pareurs très proches.", plus:"P1 sur un pied ou en se tenant d’une seule main.", schema:"img:contrepoids"},
  {titre:"Solos et duos : horizontal, vertical", duree:14, cat:"Figures et liaisons", dispo:"Chacun dans son espace, puis par deux. Le côté public marqué.",
   roles:"Seul, puis par deux. Le partenaire compte les 5 secondes et dit : immobile oui ou non, chute oui ou non.",
   deroul:["Seul, en 20 s, créer un solo vertical qui tient 5 s immobile sans chuter ; puis un solo horizontal. Chercher plus difficile : moins d’appuis, plus haut, renversé, ou « ce que le voisin n’aura pas pensé à faire ».","Seul, enchaîner ses deux solos par une liaison : choisir l’ordre, la direction et le déplacement (marche, roulade, tour).","Par deux, créer un duo horizontal et un duo vertical. Démonstration des lignes d’appuis par le professeur : appuis du voltigeur sur ceux du porteur, on ne saute pas, on prévient, on cherche au sol avant de monter."],
   crit:"5 s immobiles vraies, démontage maîtrisé (on redescend par où on est monté). On cherche d’abord au sol.",
   reussite:"Chaque élève a 2 solos et chaque duo 2 duos, tenus 5 s sans chute.",
   moins:"Solos à 3 appuis ; duo au sol uniquement.", plus:"Duo avec entrée et sortie en mouvement (vers S2).", schema:"img:elements-dyn-1"},
  {titre:"Le duo dansé", duree:18, cat:"Situation finale", dispo:"Par deux dans l’espace du groupe. Musique lente en boucle.",
   roles:"Chaque duo crée son enchaînement ; dans un trio, le 3e pare pendant les duos et danse les liaisons. Le professeur passe valider la sécurité de chaque duo.",
   deroul:["Reprendre ses figures de l’exercice 2 : 1 solo chacun et 2 duos (1 horizontal, 1 vertical).","Ne plus tenir 5 s : on arrive en mouvement, on donne son poids, on repart sans s’arrêter. On garde le même démontage qu’à l’exercice 2, plus lentement si besoin.","2 déplacements à l’unisson strict (même chose au même moment), qui relient les figures.","1 début et 1 fin immobiles et nets : ce sont les seuls arrêts.","Répéter 3 fois sur la musique, la dernière sans parler."],
   crit:"On ne voit pas la préparation du duo. Fluide ne veut pas dire rapide : le poids passe progressivement. L’unisson se voit : même départ, même vitesse.",
   reussite:"L’enchaînement passe 2 fois de suite sans chute, avec pour seuls arrêts le début et la fin.",
   moins:"Un seul duo, un seul déplacement à l’unisson.", plus:"Une liaison en cascade entre deux duos du groupe.", schema:"frise:spectacle"},
  {titre:"Mini-spectacle aux quatre côtés", duree:15, cat:"Présentation et bilan", dispo:"La classe sur les 4 côtés du tatami. Un côté danse, le côté en face juge, les deux autres côtés regardent. Puis on tourne.",
   roles:"Danseurs : les duos d’un côté (environ 8 élèves) dansent en même temps. Juges : le côté en face note chaque duo vu sur 3 points (entrée en mouvement, poids partagé sans chute, sortie en mouvement). Spectateurs : les deux autres côtés, silencieux, commentent après.",
   deroul:["4 passages, un par côté (environ 2 min chacun avec le placement : 8 min).","Après chaque passage, les juges annoncent leurs points et un spectateur dit ce qu’il a retenu (4 min au total).","Bilan (3 min) : qu’est-ce qui change entre une figure tenue et une figure dansée ?"],
   crit:"Silence pendant le passage ; on applaudit à la fin. Le juge note ce qu’il voit, pas ce qu’il pense de l’élève.",
   reussite:"Les 4 côtés passent ; chaque duo reçoit sa note sur 3 et un commentaire.",
   moins:"Les juges notent seulement l’entrée et la sortie.", plus:"Les juges disent aussi quel moment ils ont préféré, et pourquoi.", schema:"scene:cotes4"}
 ]},
/* ============ S2 ============ (fusion avec la séance 2 de Yannick) */
{id:"S2", titre:"À deux, à trois : porter, phrase dansée, unisson et cascade", passage:"ensemble", tirage:"S2",
 obj:"Construire un porter à 3 et une phrase dansée de 16 temps à partir de gestes quotidiens, puis préparer par groupe un spectacle qui les réunit, à l’unisson et en cascade.",
 porters:["P3","P5","P9","P10"], procedes:["unisson","cascade"],
 tl:[["Installation, sécurité",3,"inst"],["Échauffement",10,"ech"],["Exercice 1",13,"ex"],["Exercice 2",14,"ex"],["Situation finale",20,"sf"],["Mini-spectacle, bilan",15,"bil"]],
 prepare:["Composer (grille du lycée) : relation aux autres, au moins 1 cascade et 1 unisson, adaptés au rythme musical.","Composer : un début et une fin à l’extérieur du tatami, la première trace d’un schéma de la prestation.","Interpréter : qualité de l’unisson, gestes amples et précis, sécurité du porter à 3.","AFL3 · Juges : unisson validé, cascade validée, entrée et sortie du porter validées.","AFL2 · Deuxième passage protégé : un côté du tatami danse à la fois.","Composer · En fin de séance, le thème est tiré au sort : les groupes y réfléchissent jusqu’à la S3 (titre, argument, deux porters qui le racontent)."],
 install:"Mêmes groupes, côtés du tatami comme en S1. Nouvelle règle : on ne « monte » plus une figure, on y entre en mouvement et on en sort en mouvement (4 temps : contact, transfert du poids, poussée, freinage). Au-dessus de la taille, un pareur, les mains prêtes avant le départ.",
 bilan:"Un unisson raté se voit plus qu’un solo raté : on compte à voix haute au début, puis on s’écoute. Un geste de tous les jours devient de la danse quand on change son amplitude, sa vitesse ou son énergie.",
 videos:[["Vidéo 1 choisie par le professeur","https://www.youtube.com/watch?v=K7iq9PtHYtA"],["Vidéo 2 choisie par le professeur","https://youtu.be/wP4uIuHUats"]],
 fiches:[
  {titre:"Footing, traversées et éléments gymniques", duree:10, cat:"Échauffement", dispo:"Les 4 côtés du tatami. Chaque groupe traverse par vague.",
   roles:"Tous pratiquent. Dans chaque groupe, on part à l’unisson ; entre les groupes, on part en cascade.",
   deroul:["Footing 3 min.","Traversées par vagues, des 4 côtés : MG, TF, PC, CP… à l’unisson dans le groupe, en cascade entre les groupes.","Roue : main, main, pied, pied ; poussée de la jambe avant, le bassin passe au-dessus des mains.","Roulade avant, roulade arrière."],
   crit:"Roue dans une ligne droite, jambes tendues au-dessus. Roulade : menton rentré, on roule sur le dos rond, jamais sur la tête.",
   reussite:"Chaque vague traverse à l’unisson ; chaque élève réussit une roue et une roulade dans l’axe.",
   moins:"Roue à genoux pliés ; roulade sur plan incliné.", plus:"ATR contre un partenaire pareur ; enchaîner roulade avant et roulade arrière.", schema:"img:figures-a-deux-1+img:figures-a-deux-2"},
  {titre:"À deux, à trois : rouler, porter", duree:13, cat:"Porters", dispo:"Par groupe dans son espace. Groupe de 3 : on tourne. Groupe de 4 ou 5 : le dernier pare et compte.",
   roles:"Les rôles tournent à chaque figure : porteur, voltigeur, pareur. Le pareur est à un pas, mains ouvertes.",
   deroul:["P3 Appui épaule, en marchant : chacun donne son poids à l’autre, sans se tenir avec les mains (2 min).","P5 Le dos à dos roulé : d’abord s’asseoir et se laisser porter sur la table, puis rouler. Chacun passe dans les deux rôles (5 min).","Porter à 3 : P9 L’envolée à trois, ou P10 La bouteille saoule, déjà vue en S1. On y entre et on en sort en mouvement (6 min)."],
   crit:"P5 : on s’assoit sur le bassin de la table, jamais au creux des reins. Porter à 3 : les porteurs prennent à la même hauteur, le voltigeur reste gainé.",
   reussite:"Chaque élève réussit P5 dans les deux rôles ; chaque groupe réussit un porter à 3 avec chaque élève voltigeur au moins une fois.",
   moins:"P5 sans rouler : on s’allonge dos contre dos et on revient ; P10 à 20°.", plus:"P5 deux fois de suite, en changeant de rôle ; roue à 2 ou à 3 en cascade, juste avant le porter.", schema:"porters:P3,P5,P9,P10"},
  {titre:"La phrase de 16 temps : du geste quotidien au geste dansé", duree:14, cat:"Procédés de composition", dispo:"Le groupe entier, le côté public marqué. Outil : Outils › Créer › Transformer un geste.",
   roles:"Tous dansent. Chacun à son tour sort une minute, se met côté public et dit : unisson réussi ou pas, cascade lisible ou pas.",
   deroul:["Chacun choisit un geste de tous les jours (se coiffer, fermer son sac, regarder l’heure…) et le transforme en changeant deux choses : plus grand ou plus petit, plus lent ou plus rapide, au sol, avec une autre partie du corps (3 min).","Le groupe garde 4 gestes de 4 temps et les enchaîne : c’est la phrase de 16 temps du groupe. La noter sur la fiche projet, elle resservira en S3 (5 min).","Unisson : toute la phrase, exactement en même temps, même direction, même vitesse (3 min).","Cascade : un geste de la phrase passe d’un danseur à l’autre, chacun part quand le voisin a fini (3 min)."],
   crit:"Chaque geste est transformé : on ne mime pas. Unisson : même départ, même vitesse, même fin. Cascade : chacun attend son tour, décalage régulier.",
   reussite:"La phrase de 16 temps est refaite 2 fois à l’identique ; le regardeur valide un unisson et une cascade.",
   moins:"Phrase de 8 temps (2 gestes), en se regardant.", plus:"L’unisson sans compter à voix haute ; ou le miroir, deux sous-groupes face à face (droite et gauche inversées).", schema:"proc:unisson,cascade"},
  {titre:"Préparer le spectacle du groupe", duree:20, cat:"Situation finale", dispo:"Par groupe ; le spectacle commence et finit à l’extérieur du tatami. Musique choisie par le professeur, la même pour tous.",
   roles:"Le groupe crée ensemble. Un élève est chorégraphe pendant 5 min : il regarde de face et décide d’un changement ; on tourne.",
   deroul:["Début à l’extérieur du tatami.","La phrase de 16 temps à l’unisson, puis un passage en cascade.","1 duo dansé de S1 et 1 porter à 3, avec entrée et sortie en mouvement.","1 liaison au choix entre deux moments : un geste de la phrase, un passage au sol, une roue ou une roulade.","Fin à l’extérieur du tatami.","Répéter 3 fois sur la musique, la dernière sans parler."],
   crit:"Entre deux porters, on danse : on ne marche pas pour se replacer. Les porters sont faits face ou de profil au public.",
   reussite:"Le spectacle passe 2 fois de suite sans arrêt, avec tous les éléments de la liste.",
   moins:"La phrase et le porter à 3 seulement.", plus:"Un procédé en plus : répétition, accumulation, inversion ou permutation.", schema:"frise:spectacle2"},
  {titre:"Mini-spectacle et juges", duree:15, cat:"Présentation et bilan", dispo:"La classe sur les 4 côtés du tatami. Les groupes d’un côté passent ensemble ; le côté en face juge, les deux autres regardent. Puis on tourne.",
   roles:"Danseurs : les groupes d’un côté. Juges : le côté en face, chacun chargé d’une tâche (valider l’unisson ; valider la cascade ; valider l’entrée et la sortie en mouvement du porter à 3). Spectateurs : les deux autres côtés, silencieux, commentent après.",
   deroul:["4 passages, un par côté (environ 2 min chacun avec le placement : 8 min).","Les juges donnent leurs résultats et un spectateur dit ce qu’il a retenu (4 min).","Bilan (2 min) : qu’est-ce qui rend un unisson lisible ? Où place-t-on la cascade pour qu’on la voie ?","Tirage du thème (1 min, onglet Tirage, « Tirer S2 pour tous ») : chaque groupe note son thème et son argument sur la fiche projet. Pour la S3 : un titre, deux porters qui racontent ce thème, et une musique qui le sert (ou une idée de musique)."],
   crit:"Silence pendant le passage. Le juge note ce qu’il voit, sur la tâche qui lui est confiée.",
   reussite:"Les 4 côtés passent ; chaque groupe repart avec un retour sur l’unisson, la cascade et le porter.",
   moins:"Une seule tâche de juge : l’unisson.", plus:"Un juge de plus : repérer un geste quotidien transformé.", schema:"scene:cotes4"}
 ]},
/* ============ S3 ============ */
{id:"S3", titre:"Cascade, canon et espace scénique", passage:"jumeles", tirage:"",
 obj:"Organiser les porters dans le temps (cascade, canon) et dans l’espace (orientation, trajets, niveaux) pour que le public lise la composition, en choisissant les porters qui racontent le thème tiré en S2.",
 porters:["P5","P24"], procedes:["cascade","canon","niveaux"],
 tl:TL_CREA,
 prepare:["AFL1 · Composer : espace scénique (avant-scène, diagonale, niveaux) et procédés cascade et canon.","AFL3 · Premier rôle de spectateur-lecteur avec une grille, en groupes jumelés.","AFL2 · Se montrer entre groupes, sans toute la classe.","AFL1 · Composer : le thème tiré en S2 guide le choix des porters (« ce porter, qu’est-ce qu’il raconte ? »).","AFL1 · Composer : la musique du groupe est choisie et validée : on compose dessus dès maintenant."],
 install:"Chaque groupe est jumelé avec un autre (G1-G2, G3-G4, G5-G6, G7-G8). Dans chaque espace, le côté public est marqué par un plot. Distribuer une grille de spectateur par groupe. Chaque groupe a sa fiche projet avec le thème tiré en S2. Musique : en début de séance, chaque groupe fait écouter 30 s de sa proposition ; le professeur la valide (durée, paroles, tempo) ; sans proposition validée, le groupe prend une des musiques de secours du professeur. Une enceinte (ou un téléphone) par groupe jumelé.",
 bilan:"L’avant-scène est l’endroit le plus fort, le fond le plus faible ; la diagonale donne de la profondeur.",
 fiches:[
  {titre:"La cascade de réveil", duree:10, cat:"Échauffement", dispo:"Par groupe, en ligne face au côté public.",
   roles:"Tous pratiquent. Le premier de la ligne propose un geste ; on change de meneur toutes les minutes.",
   deroul:["Le meneur fait un geste de mobilisation (épaules, hanches, genoux) ; les autres le reprennent l’un après l’autre, comme une ola (4 min).","Gainage en ligne : planche ventrale en cascade, chacun se pose quand le voisin est posé (2 min).","P24 Le contrepoids tourné, par deux : rappel de P1, puis on lâche une main et on s’ouvre (4 min)."],
   crit:"On attend que le voisin ait fini pour partir.",
   reussite:"Une cascade de 4 gestes de suite sans « collision ».",
   moins:"Le meneur reste le même.", plus:"Cascade aller puis retour.", schema:""},
  {titre:"Cascade et canon avec un porter", duree:13, cat:"Procédés de composition", dispo:"Le groupe, en ligne ou en diagonale face au côté public.",
   roles:"Tous dansent, sauf un regardeur qui change à chaque procédé et dit ce qu’il a vu.",
   deroul:["Cascade : en ligne, chacun fait le même geste (une chute au sol, un tour) quand le voisin a fini le sien.","Cascade de porters : P5 en relais. Dès que le voltigeur a roulé, il devient la table ; l’autre se relève et roule à son tour.","Canon : la phrase de 16 temps de S2, départs décalés de 4 temps.","Canon de porters : chaque duo démarre 8 temps après le précédent, le porter « se propage »."],
   crit:"Cascade : chacun part quand le précédent finit. Canon : le décalage reste le même jusqu’au bout.",
   reussite:"Le regardeur reconnaît sans aide la cascade et le canon.",
   moins:"Cascade de gestes seulement, sans porter.", plus:"Canon à 3 départs différents.", schema:"proc:cascade,canon"},
  {titre:"La scène et le public", duree:15, cat:"Espace scénique", dispo:"Le groupe dans son espace, le jumeau n’intervient pas encore.",
   roles:"Tous dansent ; un regardeur côté public, qui change à chaque passage.",
   deroul:["La phrase de S2 faite 3 fois : au fond, dos au public ; en avant-scène, de face ; sur une diagonale fond → avant-scène. Le regardeur dit laquelle est la plus forte et pourquoi.","Niveaux : un danseur au sol, un au niveau moyen, un porté en haut, en même temps, 3 s.","Trajet : P5 en relais, le duo traverse la diagonale ; les autres dansent la phrase autour."],
   crit:"Porters face ou de profil au public. On choisit où l’on est, on ne le subit pas.",
   reussite:"Le groupe choisit son espace (entrée, trajet, fin) et le justifie en une phrase.",
   moins:"Deux emplacements seulement : fond et avant-scène.", plus:"Les 3 niveaux pendant un déplacement.", schema:"scene:espace"},
  {titre:"Une minute : cascade, canon, trajet", duree:18, cat:"Situation finale", dispo:"Le groupe, sur sa musique (validée en début de séance).",
   roles:"Le groupe crée. Un chorégraphe tournant (5 min chacun) regarde de face et décide.",
   deroul:["Partir de la phrase de S2.","Ajouter une cascade (de gestes ou de porters) et un canon.","Dessiner un trajet (diagonale ou cercle) et finir en avant-scène.","Répéter 4 fois, la dernière sans parler."],
   crit:"Chaque procédé est lisible depuis le côté public.",
   reussite:"Une minute enchaînée 2 fois sans arrêt, avec cascade, canon et trajet.",
   moins:"La cascade seule.", plus:"Le canon finit par un unisson.", schema:"frise:groupe"},
  {titre:"Groupes jumelés : se montrer entre nous", duree:15, cat:"Présentation et bilan", dispo:"Dans l’espace du groupe A : le groupe B assis côté public, à 2 m. Puis on inverse.",
   roles:"Danseurs : le groupe qui passe. Spectateurs : le groupe jumeau, avec la grille (cascade ? canon ? trajet ? meilleur moment ?) ; un élève écrit, un élève donne le retour.",
   deroul:["A danse pour B (1 min). B remplit la grille et donne un point fort et un conseil (2 min).","On inverse (3 min).","Chaque groupe garde un conseil et retravaille le passage concerné (4 min).","Bilan collectif (3 min) : où est l’endroit le plus fort de la scène ? Rangement (2 min)."],
   crit:"Un retour = un point fort + un conseil précis (« le canon se perd après le porter »), pas « c’était bien ».",
   reussite:"Chaque groupe repart avec un conseil précis et l’a appliqué.",
   moins:"Grille à cocher seulement.", plus:"Le jumeau propose un changement d’espace.", schema:"scene:jumeles"}
 ]},
/* ============ S4 ============ */
{id:"S4", titre:"Les focales du spectateur au service du thème", passage:"jumeles", tirage:"S4",
 obj:"Faire varier l’effet produit sur le spectateur (émotion, rire, spectaculaire, danger) avec les mêmes porters, puis choisir la focale qui sert le thème du groupe et tirer le procédé imposé.",
 porters:["P1","P5","P4","P6","P23"], procedes:["lacher"],
 tl:TL_CREA,
 prepare:["AFL1 · Composer : un propos (le thème) et un effet choisi (la focale).","AFL1 · Interpréter : intention, énergie, regard.","AFL2 · La fiche projet s’enrichit : focale et procédé imposé (titre et argument écrits depuis la S2).","AFL3 · Spectateur : dire l’effet ressenti et ce qui l’a produit."],
 install:"Groupes jumelés comme en S3 (ou nouveaux jumeaux). Préparer l’onglet Tirage sur l’iPad et une fiche projet par groupe. Chaque groupe travaille sur sa musique, validée en S3.",
 bilan:"Le rire est souvent la focale la plus difficile : il demande un timing aussi précis qu’un unisson.",
 fiches:[
  {titre:"Les quatre énergies", duree:10, cat:"Échauffement", dispo:"Toute la classe, puis par groupe.",
   roles:"Tous pratiquent.",
   deroul:["Marche lourde puis légère, saccadée puis continue, rapide puis au ralenti, au signal (3 min).","Gainage (2 min).","Par groupe : refaire la minute de S3 en changeant d’énergie toutes les 16 temps (5 min)."],
   crit:"On garde le même trajet, seule l’énergie change.",
   reussite:"Le groupe passe d’une énergie à l’autre sur le temps 1.",
   moins:"Deux énergies seulement (lourd et léger).", plus:"Une énergie différente par danseur, en même temps.", schema:""},
  {titre:"Un porter, quatre effets", duree:13, cat:"Interprétation, focales", dispo:"Par duo dans le groupe ; le reste du groupe regarde.",
   roles:"Un duo joue, les autres devinent la focale. On change de duo à chaque série.",
   deroul:["Chaque duo prend un porter connu (P1 ou P5).","Le jouer 4 fois en changeant seulement l’énergie, le temps et le regard. Émotion : lent, regard entre partenaires, poids abandonné. Rire : la 3e fois, ça « rate », décalage, regard étonné au public. Spectaculaire : entrée en courant, on s’arrête, porter net, regard fier au public. Danger (P1 seulement) : l’un fait mine de lâcher une main, l’autre main tient.","Le groupe devine la focale et dit ce qui l’a trahi."],
   crit:"Le porter reste le même : seuls l’énergie, la vitesse et le regard changent.",
   reussite:"Le groupe devine 3 focales sur 4.",
   moins:"Deux focales seulement : émotion et rire.", plus:"Les spectateurs disent aussi ce qui a changé.", schema:"leviers"},
  {titre:"L’illusion du danger, puis un porter nouveau", duree:15, cat:"Porters", dispo:"Le groupe, pareurs placés avant chaque essai.",
   roles:"Voltigeur, porteur(s), pareur. Le 5e élève vérifie l’angle et le placement avant chaque essai. Les rôles tournent.",
   deroul:["P4 La planche rattrapée : le porteur est à 30 cm, mains levées, pieds fixes. Il joue l’inattention avec le visage AVANT la chute ; dès que le voltigeur bascule, il le regarde. Angle de 20° puis 30° (6 min).","Un porter nouveau, au choix, sans élan et avec un pareur : P6 Porté hanche ou P23 Le saut vertical. Le groupe garde celui qui sert son thème (9 min)."],
   crit:"Tout ce qui ressemble à une chute est préparé : mains placées et pieds fixes avant le départ, regard sur le voltigeur dès qu’il bascule, angle limité, gainage.",
   reussite:"Chaque groupe a un moment de « danger » réussi 4 fois sur 4.",
   moins:"P4 face à face, à 15°.", plus:"P6 ou P23 avec 2 pas d’élan maximum, puis un quart de tour.", schema:"porters:P4,P6,P23"},
  {titre:"Tirage au sort : procédé et focale", duree:18, cat:"Situation finale", dispo:"Chaque groupe passe à l’iPad (onglet Tirage), puis retourne dans son espace avec sa fiche projet.",
   roles:"Un secrétaire écrit la fiche projet, un chorégraphe regarde de face, les autres dansent ; on tourne toutes les 6 min.",
   deroul:["Le thème est celui tiré en S2. Chaque groupe tire un procédé imposé ; l’outil propose la focale qui sert son thème. Un joker par groupe pour tout le cycle : on peut relancer une seule case, une seule fois.","Relire le titre et l’argument (« c’est l’histoire de… ») écrits depuis la S2, les corriger si besoin, ajouter la focale.","Construire une esquisse d’une minute qui reprend la phrase de S3 et intègre le procédé imposé.","Répéter 3 fois."],
   crit:"Le procédé imposé et la focale doivent se voir sans explication.",
   reussite:"Une esquisse d’une minute enchaînée ; le jumeau reconnaît le procédé imposé.",
   moins:"Garder la focale suggérée par le thème.", plus:"La focale est contraire au thème (une « chute » drôle).", schema:"frise:debutfin"},
  {titre:"Jumelés : devine le thème", duree:15, cat:"Présentation et bilan", dispo:"Groupes jumelés, dans l’espace du groupe qui passe.",
   roles:"Danseurs : le groupe qui passe. Spectateurs : le jumeau, qui doit deviner le thème et la focale avant qu’on les lui dise.",
   deroul:["A montre son esquisse ; B devine le thème et la focale, puis donne un point fort et un conseil (3 min).","On inverse (3 min).","On retravaille avec le conseil reçu (4 min).","Bilan collectif (3 min) : quelle focale est la plus difficile à produire ? Rangement (2 min)."],
   crit:"On dit ce qu’on a ressenti et ce qui l’a produit (« j’ai eu peur quand il a lâché la main »).",
   reussite:"Le jumeau trouve la focale ; le thème est au moins approché.",
   moins:"Le jumeau choisit entre deux thèmes proposés.", plus:"Le jumeau propose un titre.", schema:"scene:jumeles"}
 ]},
/* ============ S5 ============ */
{id:"S5", titre:"Écrire la chorégraphie : un procédé nouveau, une structure", passage:"jumeles", tirage:"S5",
 obj:"Construire la chorégraphie complète (1 min 30 à 2 min) en début, développement et fin, avec un seul procédé nouveau, choisi par le groupe, et les contraintes tirées.",
 porters:["P5","P6","P9","P23"], procedes:["question","accumulation","lacher","contrepoint"],
 tl:TL_CREA,
 prepare:["AFL1 · Composer : structure début, développement, fin ; au moins 3 procédés dont l’imposé.","AFL2 · Premier échauffement mené par un élève du groupe.","AFL3 · Spectateur-lecteur avec la grille complète, nouveau jumeau."],
 install:"Nouveaux jumeaux (G1-G3, G2-G4, G5-G7, G6-G8). Fiches d’échauffement autonome distribuées.",
 bilan:"Une chorégraphie se lit si l’on voit où elle commence, ce qui se développe et comment elle finit.",
 fiches:[
  {titre:"Échauffement mené par un élève", duree:10, cat:"Échauffement", dispo:"Par groupe, avec la fiche d’échauffement autonome.",
   roles:"Un élève mène, les autres suivent ; un élève coche la fiche. Le meneur change à chaque séance.",
   deroul:["Phase 1 · Marche et mobilisation (2 min).","Phase 2 · Gainage, planche raide soulevée (2 min).","Phase 3 · Contact : petite danse, contrepoids (3 min).","Phase 4 · Un porter du groupe, puis la phrase de S4 (3 min)."],
   crit:"Progressif : pas de porter avant la phase 4.",
   reussite:"7 ou 8 critères cochés sur la fiche (voir onglet Échauffements).",
   moins:"Le professeur mène les phases 1 et 2.", plus:"Le meneur adapte au thème du groupe.", schema:""},
  {titre:"Un procédé nouveau, au choix", duree:13, cat:"Procédés de composition", dispo:"Le groupe, côté public marqué. Chaque groupe choisit UN SEUL procédé, celui qui sert son thème.",
   roles:"Tous dansent ; un regardeur tournant côté public dit si le procédé se voit.",
   deroul:["Choisir en 1 min un procédé parmi les quatre ci-dessous, pas encore utilisé par le groupe. Si le procédé imposé en S4 n’est pas encore maîtrisé, on travaille celui-là.","Question-réponse : le camp A fait 8 temps adressés à B ; B riposte en 8 temps (il imite, amplifie ou contredit). Trois échanges, puis une fin commune.","Accumulation : un danseur commence la phrase de 16 temps ; un 2e le rejoint au temps 1 suivant, puis un 3e, jusqu’à tout le groupe.","Lâcher-rattraper : sur l’unisson, un danseur sort, il est porté (P6, P9 ou P23), puis rejoint la phrase là où en est le groupe.","Contrepoint : un soliste danse au sol pendant que le groupe monte un porter."],
   crit:"Le procédé se voit sans explication, et le groupe sait dire ce qu’il apporte au thème.",
   reussite:"Le regardeur reconnaît le procédé 2 fois de suite.",
   moins:"Retravailler la cascade ou le canon de S3 à la place.", plus:"Le procédé se fait avec un porter : une riposte de porters, une figure qui grossit à chaque arrivée.", schema:"proc:question,accumulation,lacher,contrepoint"},
  {titre:"Tirage 2 et écriture de la structure", duree:15, cat:"Composition", dispo:"Le groupe, fiche projet, sa musique (choisie en S3).",
   roles:"Un secrétaire écrit, un chorégraphe regarde de face, les autres marquent les déplacements ; on tourne toutes les 5 min.",
   deroul:["Tirer la contrainte d’espace et le porter imposé (onglet Tirage).","Écrire la structure sur la fiche projet : début (entrée ou présence immobile), développement (au moins 3 procédés dont l’imposé, 2 porters dont l’imposé), fin (immobilité ou sortie). Cascade, unisson et canon, déjà vus, comptent.","Marcher la structure une fois, sans les porters, pour vérifier les trajets."],
   crit:"Chaque partie a un rôle : le début installe, le développement fait monter l’effet, la fin le fixe.",
   reussite:"La structure est écrite et le groupe l’a marchée une fois en entier.",
   moins:"Une seule contrainte, 2 procédés.", plus:"Groupe en avance : tirer aussi la contrainte de temps (facultative).", schema:"frise:debutfin"},
  {titre:"Assembler et filer la chorégraphie", duree:18, cat:"Situation finale", dispo:"Le groupe dans son espace, sa musique.",
   roles:"Tous dansent ; un chorégraphe tournant regarde de face (5 min chacun).",
   deroul:["Mettre bout à bout le début, le développement et la fin : 1 min 30 au minimum.","Régler les passages entre deux moments : on danse, on ne marche pas pour se replacer.","Filage 2 fois avec la musique, sans s’arrêter."],
   crit:"Les porters imposés et choisis sont préparés avant le filage, pareurs placés.",
   reussite:"1 min 30 enchaînée avec les deux contraintes tirées.",
   moins:"1 min 15, une seule contrainte.", plus:"Un leitmotiv : un geste qui revient au début et à la fin.", schema:""},
  {titre:"Jumelés : le spectateur-lecteur", duree:15, cat:"Présentation et bilan", dispo:"Nouveaux jumeaux, dans l’espace du groupe qui passe.",
   roles:"Danseurs : le groupe qui passe. Spectateurs : le jumeau, avec la grille complète (procédés repérés, espace, focale, moment fort) ; chacun regarde un point de la grille.",
   deroul:["A danse (1 min 30) ; B remplit la grille et donne 2 retours (3 min).","On inverse (3 min).","On retravaille avec les conseils reçus (4 min).","Bilan collectif (3 min) et rangement (2 min)."],
   crit:"Chaque spectateur nomme au moins un procédé et l’endroit où il l’a vu.",
   reussite:"La grille du jumeau retrouve le procédé imposé et la focale.",
   moins:"Grille à cocher.", plus:"Le jumeau propose où placer un porter pour plus d’effet.", schema:"scene:jumeles"}
 ]},
/* ============ S6 ============ */
{id:"S6", titre:"Interpréter : présence, regard, musique — répétition générale", passage:"jumeles", tirage:"",
 obj:"Rendre la chorégraphie lisible et habitée (présence, regard, immobilités, calage sur la musique), finaliser la fiche projet et faire une répétition générale avec la grille d’évaluation.",
 porters:[], procedes:["arret","crescendo"],
 tl:TL_CREA,
 prepare:["AFL1 · Interpréter : engagement, regard, immobilités tenues.","AFL1 · Composer : fiche projet complète, contraintes tirées intégrées.","AFL3 · Simulation de l’évaluation : le jumeau utilise la vraie grille."],
 install:"Jumeaux de S5. Grilles d’évaluation à blanc. La musique de chaque groupe prête sur l’enceinte (ou le téléphone du groupe).",
 bilan:"Ce qui fait la différence entre deux groupes de même niveau, c’est la présence : regard, immobilités, engagement jusqu’au bout.",
 fiches:[
  {titre:"Échauffement autonome", duree:10, cat:"Échauffement", dispo:"Par groupe, avec la fiche d’échauffement autonome.",
   roles:"Un nouveau meneur ; un élève coche la fiche.",
   deroul:["Les 4 phases de la fiche (marche, gainage, contact, porter du groupe).","Finir par la première minute de la chorégraphie."],
   crit:"Progressif, complet, en 10 min.",
   reussite:"7 ou 8 critères cochés.",
   moins:"Le professeur mène la phase 2.", plus:"Le meneur chronomètre et adapte.", schema:""},
  {titre:"Présence et regard", duree:13, cat:"Interprétation", dispo:"Le groupe dans son espace, côté public marqué.",
   roles:"Tous dansent ; un regardeur compte les « réajustements » (bouger un pied, toucher ses cheveux, rire).",
   deroul:["Entrée et immobilité de départ : on se place, on attend 3 s, regard au public, puis on démarre (5 fois).","Le regard qui porte : pendant un porter, le voltigeur regarde un point loin au-dessus du public ; les porteurs regardent le voltigeur ou le public, jamais le sol.","Immobilités : chaque fin de phrase tenue 3 s.","Un passage « à 50 % », puis un « à 120 % » : le regardeur dit ce qui change."],
   crit:"Le corps reste habité même à l’arrêt : regard fixe, souffle calme.",
   reussite:"Zéro réajustement sur les immobilités de début et de fin.",
   moins:"Immobilités de 2 s.", plus:"Immobilité de 5 s en fin, regard au public.", schema:""},
  {titre:"Musique et temps forts", duree:15, cat:"Composition", dispo:"Le groupe, sa musique.",
   roles:"Le chorégraphe tient la musique et compte ; les autres dansent.",
   deroul:["Aucune contrainte nouvelle : la musique est celle validée en S3, la chorégraphie celle de S5.","Écouter la musique une fois sans danser ; repérer les temps forts, les changements, les silences.","Placer les porters sur les temps forts, ou à contretemps pour surprendre.","Caler le début et la fin sur la musique, puis refaire le passage le moins juste 3 fois."],
   crit:"La musique est un partenaire : on la suit ou on la contredit, mais on ne l’ignore pas.",
   reussite:"Les porters tombent là où le groupe l’a décidé, 2 fois de suite.",
   moins:"Une musique très marquée (temps forts nets).", plus:"Un passage sans musique au milieu.", schema:"proc:arret,crescendo"},
  {titre:"Répétition générale", duree:18, cat:"Situation finale", dispo:"Le groupe, sa musique, la fiche projet.",
   roles:"Tous dansent ; à chaque correction, un élève différent dit ce qu’il change.",
   deroul:["Filage complet, 2 min de corrections, filage, 2 min de corrections, filage.","Finaliser la fiche projet : titre, argument, focale, procédés (dont l’imposé), porters (dont l’imposé), contrainte d’espace (et de temps si elle a été tirée), musique.","Remettre la fiche au professeur."],
   crit:"Le filage ne s’arrête jamais : on corrige après.",
   reussite:"Chorégraphie de 1 min 30 à 2 min enchaînée sans arrêt ; fiche projet complète remise.",
   moins:"1 min 15 acceptée.", plus:"Un passage les yeux du public suivis : on sait où le spectateur regarde à chaque instant.", schema:"frise:debutfin"},
  {titre:"Jumelés avec la grille d’évaluation", duree:15, cat:"Présentation et bilan", dispo:"Jumeaux de S5, dans l’espace du groupe qui passe.",
   roles:"Danseurs : le groupe qui passe. Spectateurs : le jumeau évalue avec la vraie grille (simulation) et donne 2 conseils.",
   deroul:["A danse ; B évalue et donne 2 conseils (4 min).","On inverse (4 min).","Dernier ajustement (4 min).","Bilan (3 min) : ordre de passage de S7 tiré au sort."],
   crit:"La grille sert à progresser : on dit ce qui ferait gagner un degré.",
   reussite:"Chaque groupe connaît son degré estimé et 2 choses à améliorer.",
   moins:"Le jumeau ne remplit que la partie Composer.", plus:"Le jumeau remplit aussi l’interprétation de chaque danseur.", schema:"scene:jumeles"}
 ]},
/* ============ S7 ============ */
{id:"S7", titre:"Évaluation 1 : passage devant la classe", passage:"classe", tirage:"",
 obj:"Présenter sa chorégraphie seul devant la classe, et observer un autre groupe en spectateur-lecteur.",
 porters:[], procedes:[],
 tl:TL_EVAL,
 prepare:["AFL1 · Premier passage noté (composer et interpréter).","AFL2 · Échauffement autonome observé.","AFL3 · Spectateur-lecteur : chaque élève observe un groupe désigné avec la fiche."],
 install:"Scène d’environ 8 × 6 m sur le tatami, plots aux 4 coins, côté public marqué. Classe assise face à la scène, à 2 m. Professeur côté public avec l’iPad (Outils › Groupe qui passe). Ordre de passage tiré en S6, affiché.",
 bilan:"Chaque groupe note 2 corrections pour le passage de S8.",
 fiches:[
  {titre:"Échauffement autonome observé", duree:10, cat:"Échauffement", dispo:"Par groupe, dans son espace, avec la fiche.",
   roles:"Un meneur ; le professeur observe pour l’AFL2.",
   deroul:["Les 4 phases de la fiche.","Finir par le porter le plus difficile de la chorégraphie, 2 fois."],
   crit:"Complet, progressif, sans aide.",
   reussite:"7 ou 8 critères cochés.",
   moins:"", plus:"", schema:""},
  {titre:"Dernière répétition", duree:15, cat:"Répétition", dispo:"Par groupe, dans son espace, avec sa musique.",
   roles:"Tous dansent ; le chorégraphe regarde de face.",
   deroul:["Filage complet, corrections, filage.","Répéter l’entrée en scène et l’immobilité de départ."],
   crit:"On ne change plus la chorégraphie : on la fixe.",
   reussite:"Deux filages sans arrêt.",
   moins:"", plus:"", schema:""},
  {titre:"Passages devant la classe", duree:40, cat:"Évaluation", dispo:"Scène de 8 × 6 m, classe assise côté public. Environ 4 min 20 par groupe : 9 groupes en 40 min. À partir de 10 groupes, les retours se font par écrit (environ 3 min 20 par groupe, 12 groupes au maximum).",
   roles:"Danseurs : le groupe qui passe annonce son titre puis danse. Spectateurs-lecteurs : un autre groupe désigné remplit la fiche du groupe qui passe. Le groupe suivant se prépare en coulisse.",
   deroul:["Le groupe annonce son titre (20 s), se place, immobile ; musique.","Chorégraphie (1 min 30 à 2 min). Applaudissements.","Les spectateurs-lecteurs désignés donnent 2 retours (1 min) : un point fort, un conseil.","Changement (1 min)."],
   crit:"Silence total pendant les passages. On applaudit chaque groupe.",
   reussite:"Tous les groupes passent dans le temps.",
   moins:"", plus:"", schema:"scene:seul"},
  {titre:"Bilan : ce qu’on change pour S8", duree:7, cat:"Bilan", dispo:"Par groupe.",
   roles:"Le secrétaire écrit 2 corrections sur la fiche projet.",
   deroul:["Lire la fiche du spectateur-lecteur.","Choisir 2 corrections (une de composition, une d’interprétation)."],
   crit:"Des corrections réalisables en une répétition.",
   reussite:"2 corrections écrites par groupe.",
   moins:"", plus:"", schema:""}
 ]},
/* ============ S8 ============ */
{id:"S8", titre:"Évaluation 2 : passage final", passage:"classe", tirage:"",
 obj:"Présenter la version corrigée de sa chorégraphie devant la classe ; on garde le meilleur des deux passages pour l’interprétation.",
 porters:[], procedes:[],
 tl:TL_EVAL,
 prepare:["AFL1 · Deuxième passage : on garde le meilleur des deux pour l’interprétation ; la composition est notée sur la version finale.","AFL2 · Prise en compte des conseils de S7.","AFL3 · Spectateur-lecteur sur un autre groupe qu’en S7."],
 install:"Même scène qu’en S7. Ordre de passage inversé. Les spectateurs-lecteurs changent de groupe.",
 bilan:"Fin du cycle : chaque élève dit ce qu’il a le plus aimé produire chez le spectateur, et ce qu’il a le plus aimé voir.",
 fiches:[
  {titre:"Échauffement autonome", duree:10, cat:"Échauffement", dispo:"Par groupe, avec la fiche.",
   roles:"Un meneur qui n’a pas encore mené.",
   deroul:["Les 4 phases de la fiche.","Finir par les 2 passages corrigés depuis S7."],
   crit:"Complet, progressif, sans aide.",
   reussite:"7 ou 8 critères cochés.",
   moins:"", plus:"", schema:""},
  {titre:"Répétition des corrections", duree:15, cat:"Répétition", dispo:"Par groupe, avec sa musique.",
   roles:"Tous dansent ; le chorégraphe vérifie les 2 corrections.",
   deroul:["Travailler les 2 corrections notées en S7.","Filage complet, deux fois."],
   crit:"Les corrections sont visibles.",
   reussite:"Deux filages sans arrêt, corrections intégrées.",
   moins:"", plus:"", schema:""},
  {titre:"Passages finaux", duree:40, cat:"Évaluation", dispo:"Scène de 8 × 6 m, classe assise côté public, ordre inversé. À partir de 10 groupes, retours par écrit, comme en S7.",
   roles:"Danseurs : le groupe qui passe. Spectateurs-lecteurs : un autre groupe qu’en S7. Le groupe suivant se prépare en coulisse.",
   deroul:["Titre annoncé (20 s), immobilité de départ, musique.","Chorégraphie (1 min 30 à 2 min). Applaudissements.","Retours des spectateurs-lecteurs (1 min).","Changement (1 min)."],
   crit:"Silence total, applaudissements pour chaque groupe.",
   reussite:"Tous les groupes passent dans le temps.",
   moins:"", plus:"", schema:"scene:seul"},
  {titre:"Bilan du cycle", duree:7, cat:"Bilan", dispo:"Classe assise.",
   roles:"Chacun répond à une question.",
   deroul:["Quel effet as-tu le plus aimé produire chez le spectateur ?","Quel moment as-tu le plus aimé voir chez un autre groupe, et pourquoi ?","Auto-évaluation rapide sur la grille (interprétation)."],
   crit:"Réponses courtes et précises.",
   reussite:"Chaque élève a répondu.",
   moins:"", plus:"", schema:""}
 ]}
];

/* ---------- Échauffement autonome de groupe (S5 à S8) ---------- */
const ECHAUFF = {
  phases:[
   ["1 · Se mettre en route","Marche dans l’espace, changements de vitesse, arrêts sur signal ; mobilisation chevilles, genoux, hanches, épaules, nuque.","2 min"],
   ["2 · Gainer","Planches ventrale, dorsale, latérales ; « corps en planche » soulevé par les pieds.","2 min"],
   ["3 · Entrer en contact","Petite danse (point de contact qui roule), contrepoids P1, dos à dos P2.","3 min"],
   ["4 · Porter","Un porter du groupe (le plus simple), puis le plus difficile ; un passage de la chorégraphie.","3 min"]
  ],
  checks:["Commence par du déplacement, sans porter","Mobilise chevilles, genoux, hanches, épaules et nuque","Fait au moins 3 gainages différents","Passe par le contact à deux avant les porters","Porter simple avant le porter difficile","Pareurs placés dès le premier porter","Tous les élèves du groupe passent voltigeur ou porteur","Tient en 10 min"],
  regle:"7 ou 8 critères cochés : le groupe est prêt. 5 ou 6 : refaire la phase manquante. 4 ou moins : reprendre l’échauffement guidé avec le professeur."
};

/* ---------- Banque de situations (4 par catégorie) ---------- */
const BANQUE = [
 {cat:"Contact et transfert de poids", items:[
  {t:"La petite danse", niv:"N1", rem:"Remplace : l’échauffement de contact", txt:"Par deux, un point de contact qui roule d’une partie du corps à l’autre sans jamais se perdre. Variante : en marchant, les yeux fermés pour celui qui suit."},
  {t:"Le cercle en contrepoids", niv:"N1", rem:"Remplace : P1 à deux", txt:"À 4 ou 5 en cercle, prises en crochet, tous se penchent en arrière en même temps puis descendent accroupis. Celui qui lâche fait tomber le cercle : on apprend à tenir ensemble."},
  {t:"L’aveugle guidé", niv:"N2", rem:"Remplace : le travail du regard", txt:"Un élève les yeux fermés est guidé par le contact d’une main ; le guide l’emmène vers un partenaire qui le reçoit en appui épaule (P3)."},
  {t:"Tomber vers quelqu’un", niv:"N2", rem:"Remplace : P4 trop difficile", txt:"Le voltigeur choisit un porteur dans le groupe, le regarde et se laisse tomber vers lui (face à face, 15°) ; le porteur avance et reçoit. Puis de côté, puis de dos (20°)."}
 ]},
 {cat:"Porters", items:[
  {t:"Le relais de porters", niv:"N2", rem:"Remplace : l’exercice 1 de S2", txt:"Le voltigeur est porté (P6) par un premier porteur, reposé, et repart immédiatement vers un deuxième porteur (P9 ou P7) : trois porters sans arrêt."},
  {t:"Porter en traversée", niv:"N3", rem:"Remplace : le trajet de S3", txt:"Traverser toute la scène sur la diagonale en enchaînant P5 en relais, P6 et P9 : on ne marche jamais plus de 2 pas entre deux porters."},
  {t:"Rattraper avec le corps", niv:"N1", rem:"Remplace : l’échauffement de contact", txt:"P25 Le poids dans le dos : on reçoit le partenaire avec les mains, puis l’épaule, puis le dos, sans jamais le saisir."},
  {t:"Le tas qui voyage", niv:"N1", rem:"Remplace : l’échauffement de S4 ou S5", txt:"P26 Le tas : le groupe se dépose, s’allège, puis celui du dessous sort et va se déposer plus loin. Le tas traverse la scène."},
  {t:"Le groupe qui porte", niv:"N3", rem:"Remplace : l’accumulation de S5", txt:"P27 Offrir son poids : le groupe marche serré, un danseur offre son poids, il est décollé, déplacé, reposé ; un autre enchaîne. Avec le professeur à côté la première fois."},
  {t:"Le duel de porters", niv:"N3", rem:"Remplace : la riposte de S5", txt:"Deux duos face à face : l’un montre un porter, l’autre doit répondre par un porter plus haut, plus lent ou plus drôle. Trois échanges."},
  {t:"Porter les yeux fermés", niv:"N2", rem:"Remplace : l’illusion du danger", txt:"P1 ou P3 avec le voltigeur les yeux fermés, porteur qui parle (« je suis là ») puis qui se tait. Seulement au niveau 1, jamais au-dessus du bassin."}
 ]},
 {cat:"Procédés de composition", items:[
  {t:"La dictée", niv:"N1", rem:"Remplace : l’exercice 2 de S2 ou S3", txt:"Le professeur annonce un procédé (« canon ! », « miroir ! », « cascade ! ») ; le groupe l’applique tout de suite à sa phrase, sans s’arrêter de danser."},
  {t:"Le chef d’orchestre", niv:"N2", rem:"Remplace : le chorégraphe tournant", txt:"Un élève se place face au groupe et dirige par gestes : départs en canon, arrêts, reprises à l’unisson. On change de chef toutes les 2 min."},
  {t:"La phrase en kit", niv:"N2", rem:"Remplace : l’accumulation de S5", txt:"Addition : geste A, puis A + B, puis A + B + C. Soustraction : on retire un geste à chaque reprise. Le porter est le dernier geste ajouté."},
  {t:"Le rembobinage", niv:"N3", rem:"Remplace : la répétition simple", txt:"Inversion : refaire 8 temps de la chorégraphie à l’envers, porter compris (on « déchute » vers le haut), comme une vidéo rembobinée."}
 ]},
 {cat:"Espace scénique", items:[
  {t:"Le photographe", niv:"N1", rem:"Remplace : le regardeur", txt:"Un élève côté public dit « clic » quand il voit la plus belle image ; le groupe s’immobilise et regarde où chacun est. On garde cette image comme arrêt sur image."},
  {t:"Les 9 cases", niv:"N1", rem:"Remplace : la scène et le public", txt:"La scène est découpée en 9 cases. Le même porter dans 3 cases différentes : le groupe classe les cases de la plus forte à la plus faible."},
  {t:"Changer de façade", niv:"N2", rem:"Remplace : le travail d’orientation", txt:"La chorégraphie est refaite en changeant le côté public (on tourne d’un quart de tour) : qu’est-ce qui ne se voit plus ?"},
  {t:"Serré, dispersé", niv:"N2", rem:"Remplace : la contrainte d’espace", txt:"Alterner 8 temps tous serrés dans 2 m², puis 8 temps dispersés aux 4 coins : le contraste se lit immédiatement."}
 ]},
 {cat:"Interprétation et focales", items:[
  {t:"La boucle qui rate", niv:"N1", rem:"Remplace : la focale rire", txt:"Un geste ou un porter répété 3 fois à l’identique ; la 3e fois, un danseur « rate » volontairement (retard, mauvais côté). Le rire vient du timing."},
  {t:"Le ralenti", niv:"N2", rem:"Remplace : la focale émotion", txt:"Un porter exécuté en 16 temps au lieu de 4. Il demande plus de force et de gainage : on le prépare."},
  {t:"Le regard-laser", niv:"N1", rem:"Remplace : présence et regard", txt:"Chaque danseur choisit un spectateur et le regarde pendant toute l’immobilité de départ. Puis on change de spectateur à chaque fin de phrase."},
  {t:"50 %, 120 %", niv:"N2", rem:"Remplace : l’engagement", txt:"La même minute dansée « à 50 % » puis « à 120 % » : amplitude, énergie, regard. Le groupe décide où il doit être à 120 %."}
 ]},
 {cat:"Spectateur et chorégraphe", items:[
  {t:"Le spectateur-lecteur", niv:"N1", rem:"Remplace : les retours oraux", txt:"Avec la grille : procédés vus, espace, focale, moment fort, un conseil. Un élève par point de la grille."},
  {t:"La critique en 3 mots", niv:"N1", rem:"Remplace : le bilan oral", txt:"Après un passage, chaque spectateur écrit 3 mots (un effet ressenti, un procédé, un conseil) sur un papier remis au groupe."},
  {t:"Le chorégraphe invité", niv:"N2", rem:"Remplace : le retour du jumeau", txt:"Un élève d’un autre groupe change un seul détail de la chorégraphie (un regard, une orientation, un moment) ; le groupe garde ou refuse, en justifiant."},
  {t:"Deviner le titre", niv:"N2", rem:"Remplace : devine le thème", txt:"Le jumeau propose un titre après avoir vu la chorégraphie ; on compare avec le vrai titre : le propos est-il lisible ?"}
 ]}
];

/* ---------- Différenciation ---------- */
const DIFF = [
 {cas:"Groupe qui a peur du contact ou des porters", reponse:["Rester au niveau 1 (P1 à P5), porters au sol ou en contrepoids.","Contact par l’intermédiaire d’un objet au début (bâton, foulard tenu à deux).","Le danger devient « illusion de chute » sans porter : se laisser tomber au sol en roulant.","Ne jamais imposer un partenaire : groupes affinitaires."]},
 {cas:"Groupe très à l’aise (gym, cirque, danse)", reponse:["Niveau 3 (P13, P21, P27), après validation du professeur.","Contrainte supplémentaire : la sortie d’un porter est l’entrée du suivant.","Deux procédés en même temps (canon et contrepoint).","Exiger la focale la plus difficile pour eux (souvent l’émotion)."]},
 {cas:"Élève qui ne peut pas porter (dispense partielle, douleur)", reponse:["Voltigeur seulement sur des porters de niveau 1, ou danseur au sol en contrepoint.","Rôle de chorégraphe principal : il regarde de face et décide.","Il reste dans l’évaluation : composer, interpréter les phrases sans porter, spectateur-lecteur."]},
 {cas:"Différences de taille et de poids", reponse:["Le porteur est le plus lourd ou le plus grand, quel que soit le sexe.","Le « monde à l’envers » (le petit porte le grand) se joue en illusion : le grand porte son poids lui-même.","Porters à 3 pour un voltigeur lourd."]},
 {cas:"Pudeur, contact difficile entre filles et garçons", reponse:["Les prises se font sur les piliers (bassin, cuisses, épaules), jamais ailleurs : on le dit dès S1.","Groupes affinitaires, mixité non imposée.","Prise en crochet (avant-bras) par défaut."]},
 {cas:"Groupe de 3 seulement", reponse:["Porters à 2 avec un pareur, ou à 3 (P9, P10).","Cascade et canon à 3, question-réponse à 1 contre 2.","Le contrepoint est très lisible à 3 : un soliste contre un duo."]},
 {cas:"Groupe qui n’avance pas en création", reponse:["Banque : « La dictée », « La phrase en kit ».","Le professeur impose la structure (début, développement, fin) et le groupe remplit les cases.","Réduire à 1 min 15 avec deux procédés bien faits."]}
];

/* ---------- Évaluation (/20) ---------- */
const EVAL = {
 afl1:[
  {el:"Composer · Procédés chorégraphiques", qui:"groupe", pts:1, rep:["Moins de 4 verbes d’action et aucun procédé lisible : 0","Au moins 4 verbes différents, ou un à deux procédés lisibles : 0,5","Au moins 4 verbes différents et au moins 3 procédés lisibles, dont l’imposé : 1"]},
  {el:"Composer · Espace", qui:"groupe", pts:2, rep:["Ni schéma ni orientation au public : 0","Schéma de la prestation ou orientation au public : 1","Schéma de la prestation et orientation au public (directions, trajets, niveaux) : 2"]},
  {el:"Composer · Relation aux autres", qui:"groupe", pts:2, rep:["Ni cascade ni unisson lisible : 0","1 cascade ou 1 unisson, ou adaptation au rythme musical : 1","Au moins 1 séquence en cascade et 1 unisson, adaptés au rythme musical : 2"]},
  {el:"Composer · Propos et effet lisibles", qui:"groupe", pts:2, rep:["Suite de figures : ni thème ni effet reconnaissables : 0","Le thème ou l’effet recherché se reconnaît par moments : 1","Le thème se lit du début à la fin et l’effet choisi (focale) est ressenti par les spectateurs : 2"]},
  {el:"Interpréter · Engagement et présence", qui:"élève", pts:2, rep:["Regard au sol, gestes réduits, rires : 0,5","Engagement par moments : 1","Présence continue, regard au public : 1,5","Présence forte, immobilités tenues, effet assumé : 2"]},
  {el:"Interpréter · Ses 4 figures, dans au moins 2 rôles", qui:"élève", pts:1, rep:["Mise en danger, ou moins de 2 figures réussies : 0","2 ou 3 figures réussies, ou un seul rôle tenu : 0,5","4 figures réussies dans 2 rôles (porteur, voltigeur, pareur), entrées et sorties en mouvement : 1"]},
  {el:"Interpréter · Relation aux partenaires et au temps", qui:"élève", pts:2, rep:["Décalé, sans regard aux partenaires : 0,5","Synchronisé par moments : 1","Unissons justes, départs ensemble : 1,5","Écoute du groupe et de la musique, précision constante : 2"]}
 ],
 afl2:{titre:"Se préparer et s’engager pour s’exprimer devant un public", pts:4, deg:[["Subit",0.5,"Échauffement suivi sans le mener, fiche projet vide, passages évités."],["Exécute",1.5,"Participe aux passages, fiche projet partielle, conseils peu repris."],["Prépare",3,"Échauffement autonome complet, fiche projet tenue, conseils repris d’une séance à l’autre."],["Anticipe",4,"Mène l’échauffement, fait évoluer la chorégraphie à partir des retours, répète ce qui doit l’être."]]},
 afl3:{titre:"Choisir et assumer les rôles (spectateur-lecteur, pareur, chorégraphe)", pts:4, deg:[["Absent",0.5,"Jugement global (« c’était bien »), pareur distrait."],["Témoin",1.5,"Repère un élément (un porter, un moment), pare quand on le lui demande."],["Lecteur",3,"Nomme les procédés et la focale, pare sans qu’on le lui rappelle."],["Conseiller",4,"Donne un conseil précis qui fait progresser l’autre groupe ; chorégraphe force de proposition."]]},
 lien:[
  ["Procédés chorégraphiques (verbes, procédés)","S2 (phrase, unisson, cascade), S3 (cascade, canon), S4 (procédé imposé), S5 (un procédé nouveau au choix)"],
  ["Espace (schéma, orientation)","S1 et S2 (côté public), S3 (scène et public), S5 (structure, schéma)"],
  ["Relation aux autres (cascade, unisson, rythme)","S1 et S2 (unisson, cascade), S3 (canon), S6 (musique)"],
  ["Propos et effet lisibles","S2 (tirage du thème), S3 (porters qui le racontent), S4 (focales, « devine le thème »), S5 (structure)"],
  ["Engagement et présence","S4 (focales), S6 (présence, regard)"],
  ["Ses 4 figures dans au moins 2 rôles","S1 et S2 (rôles qui tournent), S3 à S6 (fiche projet : qui fait quoi), règles affichées dès S1"],
  ["Relation aux partenaires et au temps","S2 (unisson), S3 (canon), S6 (musique)"],
  ["AFL2 · Se préparer","S1 à S6 (passages), S5 à S8 (échauffement autonome), fiche projet S4 à S6"],
  ["AFL3 · Rôles","S1 (pareur), S3 à S6 (jumelés), S7 et S8 (spectateur-lecteur)"]
 ],
 regle:"Composer (7 points) part de la grille « dimension artistique » de l’équipe EPS du lycée (6 points) : les procédés passent de 2 à 1 point et une ligne « Propos et effet lisibles » (2 points) est ajoutée. Interpréter compte 5 points. Modification à valider en équipe. Deux passages (S7 et S8). Composer : noté sur la version finale (S8). Interpréter : on garde le meilleur des deux passages. AFL2 et AFL3 : notés sur tout le cycle."
};

/* ---------- Sources ---------- */
const SOURCES = [
 ["Programme d’EPS du lycée général et technologique (enseignement commun)","BO spécial n° 1 du 22 janvier 2019 : CA3 et attendus de fin de lycée.",""],
 ["Fiche d’épreuve CA3 danse (EPPCS), académie de Grenoble, 2024","Composer et interpréter : éléments notés, repères de degrés, organisation d’un passage devant des spectateurs.","https://eps-pedagogie.web.ac-grenoble.fr/sites/default/files/media-fichiers/2024-04/2024_fca_eppcs_danse.pdf"],
 ["Danse bac pro, académie de Lyon, 2021","Chorégraphie collective de 3 à 5 élèves, 1 min 30 à 2 min 30, titre et argument, spectateurs-lecteurs.","https://eps.enseigne.ac-lyon.fr/spip/IMG/pdf/danse-bacpro-n4-2021.pdf"],
 ["Les procédés de composition, académie d’Orléans-Tours","Définitions de l’unisson, du canon, de la cascade, de la question-réponse, de l’accumulation, du lâcher-rattraper…","https://pedagogie.ac-orleans-tours.fr/documents/docx/les_procedes_de_composition.docx"],
 ["Aborder l’activité en sécurité (acrosport), académie de Grenoble","Rythme du porter en 4 temps, piliers, rôles de porteur, voltigeur et pareur.","https://eps-pedagogie.web.ac-grenoble.fr/sites/default/files/media-d7/media-fichiers/2019-07/aborder_l_activite_en_securite-2.pdf"],
 ["Stage académique danse, académie de Nantes, 2010","Relations entre danseurs (contact, porter, unisson, miroir, cascade) et procédés.","https://pedagogie.ac-nantes.fr/medias/fichier/stageacadnantesfev2010_1269205096630.pdf"],
 ["Projet de cycle acrosport, collège (D. Santelli)","Figures statiques et dynamiques, liaisons, enchaînement entrée-figure-liaison-figure-sortie.","http://danysantelli.free.fr/chamontin/EPS/APA/ACROSPORT/acrosport.htm"],
 ["Kinogrammes de figures dynamiques (P. Messin)","Animations de figures dynamiques d’acrosport. Non lu ici (site fermé aux robots) : à consulter pour enrichir le répertoire.","http://patrick.messin.free.fr/acrospor/pages/kinogrammes_animations/toutes_les_animations_dynamique1.htm"],
 ["Rapport de stage FPC acrosport (P. Messin), académie de Dijon, 2024","Non lu ici (site fermé aux robots) : à consulter.","https://eps.wp.ac-dijon.fr/wp-content/uploads/sites/20/2024/12/stage_fpc_acrosport_rapport_messin_p-2.pdf"],
 ["Acrosport, figures dynamiques (blog bjerome)","Non lu ici (site fermé aux robots) : à consulter.","https://bjerome.eklablog.com/acrosport-figures-dynamiques-a149202848"]
];

/* ================== SCHÉMAS ================== */
const escD = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const porterById = id => PORTERS.find(p => p.id === id);
const procById = id => PROCEDES.find(p => p.id === id);

/* Styles des schémas, injectés une fois (servent à l'écran de cours et à l'outil complet) */
(function(){
  if(typeof document === "undefined" || document.getElementById("danse-sch")) return;
  const s = document.createElement("style"); s.id = "danse-sch";
  s.textContent = `
.dz{background:#fff;color:#1c2128;border-radius:14px;padding:10px;font-family:"Atkinson","Segoe UI",Roboto,Arial,sans-serif}
.dz svg{display:block;width:100%;height:auto;max-width:560px;margin:0 auto}
.dz .cap{font-size:max(13px,var(--fs-min,15px));color:#5b6470;margin:6px 2px 0;text-align:center}
.dz-t{font:700 13px "Atkinson",Arial,sans-serif;fill:#1c2128}
.dz-s{font:400 11.5px "Atkinson",Arial,sans-serif;fill:#5b6470}
.dz-w{font:700 12px "Atkinson",Arial,sans-serif;fill:#fff}
.dz-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
.dz-pc{border:1.5px solid #dde2e8;border-radius:12px;overflow:hidden;background:#fff;break-inside:avoid}
.dz-pc h5{margin:0;padding:6px 10px;color:#fff;font:700 15px "Archivo","Arial Narrow",Arial,sans-serif;display:flex;justify-content:space-between;gap:6px}
.dz-pc h5 small{font:600 12.5px "Atkinson",Arial,sans-serif;opacity:.95;white-space:nowrap}
.dz-img{margin:0}.dz-img img{display:block;width:100%;height:auto;border-radius:8px}
.dz-k{padding:6px 6px 0}.dz-k svg{max-width:100%}
.dz-pc ol{margin:0;padding:6px 10px 4px 10px;list-style:none;display:grid;gap:4px}
.dz-pc li{font-size:max(13.5px,var(--fs-min,15px));line-height:1.3}
.dz-pc li b{display:inline-block;min-width:54px;color:#5b6470;font-size:max(12px,var(--fs-min,15px));text-transform:uppercase;letter-spacing:.03em}
.dz-pc p{margin:0;padding:4px 10px 8px;font-size:max(13px,var(--fs-min,15px));color:#8a1c1c}
.dz-fr{display:flex;gap:4px;align-items:stretch;flex-wrap:nowrap;overflow:hidden}
.dz-fr div{flex:1 1 0;min-width:0;border-radius:8px;padding:6px 6px;color:#fff;font-size:max(12.5px,var(--fs-min,15px));line-height:1.2;display:flex;flex-direction:column;justify-content:center}
.dz-fr div b{font:700 max(13px,var(--fs-min,15px)) "Archivo","Arial Narrow",Arial,sans-serif}
.dz-fr div small{opacity:.9;font-size:max(11.5px,var(--fs-min,15px))}
.dz-fr .im{background:#5b6470}.dz-fr .mv{background:#a21caf}.dz-fr .po{background:#701a75}.dz-fr .li{background:#0e7490}.dz-fr .pr{background:#b45309}
.dz-lv{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}
.dz-lv div{border-radius:12px;padding:8px 10px;color:#fff}
.dz-lv div b{font:700 17px "Archivo","Arial Narrow",Arial,sans-serif;display:block}
.dz-lv div span{font-size:max(13.5px,var(--fs-min,15px));line-height:1.3;display:block;margin-top:2px}
@media (max-width:520px){.dz-fr{flex-wrap:wrap}.dz-fr div{flex:1 1 40%}}
@media print{.dz{padding:4px}.dz svg{max-width:400px}.dz-pc,.dz-fr div,.dz-lv div,.dz-pc h5{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
`;
  (document.head || document.documentElement).appendChild(s);
})();

/* Tatami : les espaces de travail */
function svgTatami(){
  let s = `<svg viewBox="0 0 360 262" role="img" aria-label="Tatami découpé en 8 espaces de groupe">`;
  s += `<rect x="8" y="8" width="344" height="196" rx="6" fill="#dfe9d8" stroke="#9fb39a" stroke-width="1.5"/>`;
  for(let x = 8 + 43; x < 352; x += 43) s += `<line x1="${x}" y1="8" x2="${x}" y2="204" stroke="#c9d6c3" stroke-width="1"/>`;
  for(let y = 8 + 49; y < 204; y += 49) s += `<line x1="8" y1="${y}" x2="352" y2="${y}" stroke="#c9d6c3" stroke-width="1"/>`;
  for(let r = 0; r < 2; r++) for(let c = 0; c < 4; c++){
    const x = 16 + c*84, y = 16 + r*94, n = r*4 + c + 1;
    s += `<rect x="${x}" y="${y}" width="76" height="84" rx="6" fill="#fff" fill-opacity=".55" stroke="#a21caf" stroke-width="1.5" stroke-dasharray="5 3"/>`;
    [[x,y],[x+76,y],[x,y+84],[x+76,y+84]].forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#e8590c"/>`);
    s += `<text x="${x+38}" y="${y+38}" text-anchor="middle" class="dz-t" style="font-size:16px">G${n}</text>`;
    s += `<rect x="${x+14}" y="${y+64}" width="48" height="4" rx="2" fill="#1c2128"/><text x="${x+38}" y="${y+58}" text-anchor="middle" class="dz-s">public</text>`;
  }
  s += `<rect x="8" y="214" width="344" height="40" rx="8" fill="#f3f5f8"/>`;
  for(let i = 0; i < 18; i++) s += `<circle cx="${24 + i*18.5}" cy="234" r="5" fill="#94a3b8"/>`;
  s += `<text x="180" y="250" text-anchor="middle" class="dz-s">bancs ou sacs hors tatami</text></svg>`;
  return `<div class="dz">${s}<p class="cap">Un espace d’environ 3 × 4 m par groupe, 4 plots, un côté public marqué (trait noir). À adapter à la surface réelle des tatamis.</p></div>`;
}

/* Scène et public */
function svgPublic(y, n, w, x0){ let s = ""; for(let r = 0; r < 2; r++) for(let i = 0; i < n; i++) s += `<circle cx="${x0 + i*(w/(n-1))}" cy="${y + r*16}" r="5.5" fill="#94a3b8"/>`; return s; }
function svgScene(mode){
  let s = `<svg viewBox="0 0 360 290" role="img" aria-label="Organisation du passage">`;
  const tat = `<rect x="8" y="8" width="344" height="196" rx="6" fill="#dfe9d8" stroke="#9fb39a" stroke-width="1.5"/>`;
  const dancer = (x,y,c) => `<circle cx="${x}" cy="${y}" r="7" fill="${c||"#a21caf"}" stroke="#fff" stroke-width="1.5"/>`;
  const label = (x,y,t,cls) => `<text x="${x}" y="${y}" text-anchor="middle" class="${cls||"dz-t"}">${t}</text>`;
  let cap = "";
  if(mode === "vagues3" || mode === "vagues2"){
    const n = mode === "vagues3" ? 3 : 2, w = 328/n;
    s += tat + `<rect x="16" y="96" width="328" height="100" rx="6" fill="#fff" fill-opacity=".7" stroke="#a21caf" stroke-width="2"/>`;
    s += label(180, 60, "Groupes en attente (assis au fond)", "dz-s");
    for(let i = 0; i < 9; i++) s += dancer(60 + i*30, 78, "#cbd5e1");
    for(let g = 0; g < n; g++){
      const x = 16 + g*w;
      if(g) s += `<line x1="${x}" y1="100" x2="${x}" y2="192" stroke="#a21caf" stroke-dasharray="4 3"/>`;
      s += label(x + w/2, 116, "G" + (g+1));
      const pos = [[-22,-6],[-6,8],[12,-4],[26,10]];
      pos.forEach(p => s += dancer(x + w/2 + p[0], 156 + p[1]));
    }
    s += `<rect x="8" y="214" width="344" height="62" rx="8" fill="#f3f5f8"/>` + svgPublic(232, 14, 300, 30);
    s += label(180, 272, "le reste de la classe, assis côté public", "dz-s");
    cap = n === 3 ? "S1 · 3 vagues (G1-G3, G4-G6, G7-G8) : chaque duo danse dans son coin de scène, en même temps que les autres." : "S2 · 4 vagues de 2 groupes, chacun sur sa moitié de scène.";
  } else if(mode === "cotes4"){
    s += `<rect x="90" y="46" width="180" height="170" rx="6" fill="#dfe9d8" stroke="#9fb39a" stroke-width="1.5"/>`;
    [[130,150],[160,170],[200,150],[230,170],[140,110],[180,120],[220,110],[190,90]].forEach(p => s += dancer(p[0], p[1]));
    for(let i = 0; i < 8; i++) s += dancer(104 + i*22, 30, "#0e7490");
    for(let i = 0; i < 7; i++){ s += dancer(68, 64 + i*22, "#94a3b8"); s += dancer(292, 64 + i*22, "#94a3b8"); }
    s += label(180, 16, "JUGES : les 3 points du jour", "dz-t");
    s += label(180, 236, "le côté qui danse (environ 8 élèves) est entré sur le tatami", "dz-s");
    s += `<text x="40" y="140" text-anchor="middle" class="dz-s" transform="rotate(-90 40 140)">spectateurs</text><text x="320" y="140" text-anchor="middle" class="dz-s" transform="rotate(90 320 140)">spectateurs</text>`;
    s += `<path d="M180 262 m-40 0 a40 14 0 1 0 80 0 a40 14 0 1 0 -80 0" fill="none" stroke="#1c2128" stroke-width="1.6"/>` + label(180, 286, "puis on tourne : chaque côté danse, juge, regarde", "dz-s");
    cap = "S1 et S2 · Mini-spectacle aux quatre côtés du tatami : un côté danse à l’unisson, le côté en face juge, les deux autres regardent en silence.";
  } else if(mode === "jumeles"){
    s += tat;
    [[16,"A","danse"],[188,"B","regarde"]].forEach(([x,g,r], k) => {
      s += `<rect x="${x}" y="20" width="156" height="120" rx="6" fill="#fff" fill-opacity=".7" stroke="#a21caf" stroke-width="1.5" stroke-dasharray="5 3"/>`;
      s += label(x + 78, 40, (k ? "C" : "A") + " danse");
    });
    [[60,80],[88,96],[116,78],[96,64]].forEach(p => s += dancer(p[0], p[1]));
    s += `<rect x="30" y="150" width="128" height="4" rx="2" fill="#1c2128"/>`;
    for(let i = 0; i < 4; i++) s += dancer(48 + i*30, 172, "#0e7490");
    s += label(94, 196, "B regarde, grille en main", "dz-s");
    [[232,80],[260,96],[288,78],[268,64]].forEach(p => s += dancer(p[0], p[1], "#b45309"));
    s += `<rect x="202" y="150" width="128" height="4" rx="2" fill="#1c2128"/>`;
    for(let i = 0; i < 4; i++) s += dancer(220 + i*30, 172, "#64748b");
    s += label(266, 196, "D regarde C", "dz-s");
    s += `<path d="M60 238 C 120 214, 240 214, 300 238" fill="none" stroke="#1c2128" stroke-width="2" marker-end="url(#fl)"/>`;
    s += `<defs><marker id="fl" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1c2128"/></marker></defs>`;
    s += label(180, 262, "puis on inverse : B danse pour A, D pour C", "dz-t");
    cap = "S3 à S6 · Deux groupes jumelés se montrent leur travail dans leur espace. Toute la classe le fait en même temps, sans spectateurs extérieurs.";
  } else if(mode === "seul"){
    s += tat + `<rect x="40" y="40" width="210" height="150" rx="4" fill="#fff" stroke="#a21caf" stroke-width="2.5"/>`;
    [[40,40],[250,40],[40,190],[250,190]].forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#e8590c"/>`);
    s += label(145, 60, "Scène ≈ 8 × 6 m");
    [[110,120],[140,104],[170,124],[150,146],[120,150]].forEach(p => s += dancer(p[0], p[1]));
    s += `<rect x="266" y="40" width="78" height="150" rx="6" fill="#fff" fill-opacity=".5" stroke="#94a3b8" stroke-dasharray="4 3"/>`;
    s += label(305, 62, "coulisse", "dz-s");
    for(let i = 0; i < 4; i++) s += dancer(305, 86 + i*22, "#cbd5e1");
    s += label(305, 176, "suivant", "dz-s");
    s += `<rect x="8" y="214" width="344" height="62" rx="8" fill="#f3f5f8"/>` + svgPublic(230, 12, 240, 30);
    s += `<rect x="20" y="222" width="120" height="16" rx="8" fill="none" stroke="#0e7490" stroke-width="2"/>`;
    s += `<rect x="300" y="244" width="40" height="24" rx="6" fill="#334155"/>` + label(320, 261, "Prof", "dz-w");
    s += label(160, 284, "spectateurs-lecteurs (cerclés) · classe côté public", "dz-s");
    cap = "S7 et S8 · Chaque groupe passe seul. Un autre groupe est désigné spectateur-lecteur. Le professeur note depuis le côté public.";
  } else if(mode === "espace"){
    s = `<svg viewBox="0 0 360 290" role="img" aria-label="Les zones de la scène">`;
    const X = [40, 133, 226], Y = [30, 100, 170], nomsY = ["Fond de scène","Milieu","Avant-scène"], nomsX = ["côté gauche","centre","côté droit"];
    const force = [[1,1,1],[2,3,2],[3,4,3]];
    const col = ["#f1f5f9","#e9d5ef","#d8a6df","#b45fbe"];
    for(let r = 0; r < 3; r++) for(let c = 0; c < 3; c++){
      const f = force[r][c];
      s += `<rect x="${X[c]}" y="${Y[r]}" width="93" height="70" fill="${col[f-1]}" stroke="#fff" stroke-width="2"/>`;
    }
    for(let r = 0; r < 3; r++) s += `<text x="34" y="${Y[r]+40}" text-anchor="end" class="dz-s" transform="rotate(0)">${["fond","milieu","avant"][r]}</text>`;
    nomsX.forEach((n,c) => s += label(X[c] + 46, 22, n, "dz-s"));
    s += `<text x="179.5" y="${Y[2]+44}" text-anchor="middle" class="dz-w" style="font-size:13px">★ point fort</text>`;
    s += `<path d="M58 44 L 300 226" stroke="#1c2128" stroke-width="2.5" stroke-dasharray="7 4" marker-end="url(#fl2)"/>`;
    s += `<defs><marker id="fl2" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#1c2128"/></marker></defs>`;
    s += label(268, 96, "diagonale", "dz-t");
    s += `<rect x="40" y="250" width="279" height="6" rx="3" fill="#1c2128"/>` + label(180, 276, "PUBLIC", "dz-t");
    cap = "Plus la case est foncée, plus elle est forte pour le public. La diagonale fond → avant-scène est le trajet le plus lisible. Gauche et droite sont vues du public.";
  }
  return `<div class="dz">${s}</svg><p class="cap">${cap}</p></div>`;
}

/* Frises temporelles des procédés : une ligne par danseur, le temps de gauche à droite */
const PROC_DESSIN = {
  unisson:{T:16, l:[[[0,16,"a"]],[[0,16,"a"]],[[0,16,"a"]],[[0,16,"a"]]], txt:"tous en même temps"},
  miroir:{T:16, l:[[[0,16,"a",">"]],[[0,16,"b","<"]]], txt:"le reflet : droite ↔ gauche"},
  cascade:{T:16, l:[[[0,3,"a"]],[[3,6,"a"]],[[6,9,"a"]],[[9,12,"a"]]], txt:"chacun part quand le précédent finit"},
  canon:{T:24, l:[[[0,12,"a"]],[[4,16,"a"]],[[8,20,"a"]],[[12,24,"a"]]], txt:"même phrase, décalage régulier de 4 temps"},
  question:{T:16, l:[[[0,4,"a"],[8,10,"a"],[12,16,"c"]],[[0,4,"a"],[8,10,"a"],[12,16,"c"]],[[4,8,"b"],[10,12,"b"],[12,16,"c"]],[[4,8,"b"],[10,12,"b"],[12,16,"c"]]], txt:"A questionne, B riposte, puis tous ensemble"},
  accumulation:{T:16, l:[[[0,16,"a"]],[[4,16,"a"]],[[8,16,"a"]],[[12,16,"a"]]], txt:"on rejoint le groupe un par un"},
  lacher:{T:16, l:[[[0,16,"a"]],[[0,16,"a"]],[[0,4,"a"],[4,10,"p"],[10,16,"a"]],[[0,16,"a"]]], txt:"un danseur sort (porté), puis rattrape la phrase"},
  contrepoint:{T:16, l:[[[0,16,"a"]],[[0,16,"a"]],[[0,16,"a"]],[[0,16,"b"]]], txt:"un soliste fait autre chose que le groupe"},
  repetition:{T:16, l:[[[0,5,"a"],[5,10,"a"],[10,15,"b"]]], txt:"3 fois : la 3e change (plus haut, ou ça rate)"},
  crescendo:{T:16, l:[[[0,6,"a"],[6,10,"a"],[10,12.5,"a"],[12.5,14,"a"]]], txt:"la même phrase, de plus en plus vite"},
  arret:{T:16, l:[[[0,7,"a"],[7,11,"i"],[11,16,"a"]],[[0,7,"a"],[7,11,"i"],[11,16,"a"]],[[0,7,"a"],[7,11,"i"],[11,16,"a"]]], txt:"tous figés dans la figure, puis on repart"},
  permutation:{T:16, l:[[[0,4,"a"],[4,8,"b"],[8,12,"c"],[12,16,"p"]],[[0,4,"p"],[4,8,"b"],[8,12,"c"],[12,16,"a"]],[[0,4,"b"],[4,8,"p"],[8,12,"a"],[12,16,"c"]]], txt:"les mêmes éléments A B C D, dans un autre ordre"},
  inversion:{T:16, l:[[[0,8,"a",">"],[8,16,"b","<"]]], txt:"la phrase, puis la même à l’envers"},
  polyphonie:{T:16, l:[[[0,8,"a"],[8,16,"a"]],[[0,8,"b"],[8,16,"a"]],[[0,8,"c"],[8,16,"a"]],[[0,8,"b"],[8,16,"a"]]], txt:"chacun sa phrase, puis tous à l’unisson"},
  soustraction:{T:16, l:[[[0,5,"a"],[5,9,"a"],[9,12,"a"],[12,14,"a"]]], txt:"la phrase de plus en plus courte"}
};
const PROC_COUL = {a:"#a21caf", b:"#0e7490", c:"#701a75", p:"#b45309", i:"#94a3b8"};
function svgProc(id){
  const d = PROC_DESSIN[id], P = procById(id); if(!d || !P) return "";
  const n = d.l.length, Y0 = 40, H = Y0 + n*24 + 22, x0 = 34, W = 316, u = W / d.T;
  let s = `<svg viewBox="0 0 360 ${H}" role="img" aria-label="${escD(P.nom)}">`;
  s += `<text x="4" y="15" class="dz-t" style="font-size:14px">${escD(P.nom)}</text><text x="4" y="31" class="dz-s">${escD(d.txt)}</text>`;
  for(let t = 0; t <= d.T; t += 4){ const x = x0 + t*u; s += `<line x1="${x}" y1="${Y0-4}" x2="${x}" y2="${Y0 + n*24}" stroke="#e2e8f0"/><text x="${x}" y="${H-6}" text-anchor="middle" class="dz-s">${t}</text>`; }
  d.l.forEach((row, i) => {
    const y = Y0 + i*24;
    s += `<text x="${x0-6}" y="${y+15}" text-anchor="end" class="dz-s">D${i+1}</text>`;
    row.forEach(([a,b,k,ar]) => {
      const x = x0 + a*u + 1, w = Math.max(3, (b-a)*u - 2);
      s += `<rect x="${x}" y="${y+3}" width="${w}" height="17" rx="4" fill="${PROC_COUL[k]}"/>`;
      if(ar) s += `<text x="${x + w/2}" y="${y+16}" text-anchor="middle" class="dz-w">${ar === ">" ? "→ → →" : "← ← ←"}</text>`;
      if(k === "p" && w > 30) s += `<text x="${x + w/2}" y="${y+16}" text-anchor="middle" class="dz-w">porté</text>`;
      if(k === "i" && w > 30) s += `<text x="${x + w/2}" y="${y+16}" text-anchor="middle" class="dz-w">figé</text>`;
    });
  });
  return s + `</svg>`;
}
function procedesHTML(ids){
  const L = ids.map(svgProc).filter(Boolean);
  const E = ids.map(procById).filter(p => p && p.effet).map(p => `<b>${escD(p.nom)}</b> : ${escD(p.effet)}`);
  return L.length ? `<div class="dz">${L.join("")}<p class="cap">Une ligne par danseur (D1, D2…), le temps en temps musicaux de gauche à droite.</p>${E.length ? `<p class="cap">Effet sur le public · ${E.join(" · ")}</p>` : ""}</div>` : "";
}

/* Cartes de porters */
function porterCarte(p){
  const c = NIVEAUX_P[p.niv].c;
  return `<article class="dz-pc"><h5 style="background:${c}"><span>${p.id} · ${escD(p.nom)}</span><small>${p.nb} élèves · niv. ${p.niv}</small></h5>
  ${typeof svgKino === "function" ? `<div class="dz-k">${svgKino(p.id)}</div>` : ""}<ol><li><b>Entrée</b> ${escD(p.entree)}</li><li><b>Porté</b> ${escD(p.porte)}</li><li><b>Sortie</b> ${escD(p.sortie)}</li></ol><p>⚠ ${escD(p.secu)}</p></article>`;
}
function portersHTML(ids){ return `<div class="dz"><div class="dz-grid">${ids.map(porterById).filter(Boolean).map(porterCarte).join("")}</div>${typeof KINO_LEG === "string" ? KINO_LEG : ""}</div>`; }

/* Frises de construction */
const FRISES = {
  entree:{cap:"Un porter dansé : on ne voit pas la préparation. Les 4 temps du porter se font sans arrêt entre l’arrivée et le départ.", b:[["mv","Arriver","en mouvement"],["po","1 · Contact",""],["po","2 · Transfert","du poids"],["po","3 · Poussée",""],["po","4 · Freinage",""],["mv","Repartir","en mouvement"]]},
  phrase:{cap:"Phrase à deux de 32 temps (4 × 8).", b:[["im","Immobile","4 t"],["mv","Entrée","4 t"],["po","Porter 1","6 t"],["li","Liaison","4 t"],["po","Porter 2","6 t"],["mv","Sortie","4 t"],["im","Immobile","4 t"]]},
  spectacle:{cap:"S1 · Le duo dansé : on traverse les figures sans s’y arrêter. Seuls le début et la fin sont immobiles.", b:[["im","Début","immobile"],["li","Solo","traversé"],["mv","Unisson","déplacement"],["po","Duo 1","sans arrêt"],["mv","Unisson","déplacement"],["po","Duo 2","sans arrêt"],["im","Fin","immobile"]]},
  spectacle2:{cap:"S2 · Le spectacle du groupe : la phrase de 16 temps en est le cœur. Il commence et finit à l’extérieur du tatami.", b:[["im","Début","hors tatami"],["mv","Phrase 16 t","unisson"],["po","Duo","de S1"],["li","Liaison","dansée"],["mv","Phrase 16 t","cascade"],["po","Porter à 3","en mouvement"],["im","Fin","hors tatami"]]},
  groupe:{cap:"Phrase de groupe : chaque case est lisible depuis le côté public.", b:[["im","Immobile","départ"],["mv","Entrée","unisson"],["po","Porter","à 3 ou 4"],["li","Miroir","ou cascade"],["po","2e porter","unisson ou canon"],["im","Fin","immobile 3 s"]]},
  debutfin:{cap:"La chorégraphie : 1 min 30 à 2 min. Au moins 3 procédés dont l’imposé, 2 porters dont l’imposé, les contraintes tirées.", b:[["im","DÉBUT","installer · 15 s"],["mv","DÉVELOPPEMENT","procédés, porters · 1 à 1 min 30"],["pr","Moment fort","la focale au maximum"],["im","FIN","fixer · immobilité 5 s"]]}
};
function friseHTML(k){ const F = FRISES[k]; if(!F) return ""; return `<div class="dz"><div class="dz-fr">${F.b.map(x => `<div class="${x[0]}"><b>${escD(x[1])}</b>${x[2] ? `<small>${escD(x[2])}</small>` : ""}</div>`).join("")}</div><p class="cap">${escD(F.cap)}</p></div>`; }
function leviersHTML(){ return `<div class="dz"><div class="dz-lv">${LEVIERS.map(l => `<div style="background:${l.c}"><b>${escD(l.nom)}</b><span>${escD(l.but)}</span><span>→ ${escD(l.moyens[0])}</span></div>`).join("")}</div><p class="cap">Un même porter, quatre effets : on change l’énergie, la vitesse et le regard, pas la figure.</p></div>`; }

const PLANCHES = {
  "figures-a-deux-1":"Figures à deux et à trois, page 1 : brouettes, saute-moutons, roulades. Les figures à étiquette rouge sont réservées aux élèves à l’aise, avec un pareur.",
  "figures-a-deux-2":"Figures à deux et à trois, page 2 : contrepoids, dos à dos, bouteille saoule. Les figures à étiquette rouge sont réservées aux élèves à l’aise, avec un pareur.",
  "elements-dyn-1":"Éléments dynamiques, pour commencer (n° 3, 4, 5, 6, 9 et 11).",
  "elements-dyn-2":"Éléments dynamiques sur validation du professeur uniquement : jamais en autonomie.",
  "figures-deux":"Figures à deux et à trois : brouettes, saute-moutons, roulades, descentes en contrepoids, bouteille saoule.",
  "contrepoids":"Échauffement : bouteille saoule, descente accroupie en contrepoids, appui et repoussé gainé.",
  "elements-dynamiques":"Exemples d’éléments dynamiques (fiche n° 5).",
  "echauffement-banc":"Échauffement à deux sur le banc (exercices 1 à 7).",
  "echauffement-banc-2":"Échauffement à deux (exercices 8 à 12) et appuis faciaux.",
  "grille-dimension-artistique":"Grille de l’équipe EPS du lycée Pompidou : dimension artistique en acrosport Seconde, 6 points."
};
function imgHTML(n){ if(!PLANCHES[n]) return ""; const pl = /^(figures-a-deux|elements-dyn-)/.test(n); return `<figure class="dz dz-img${pl ? " dz-pl" : ""}"><img src="img/${n}.jpg" alt="${escD(PLANCHES[n])}" loading="lazy"><figcaption class="cap">${escD(PLANCHES[n])}${/^(figures-a-deux|elements-dyn-)/.test(n) ? "" : " Planche du document de séance du professeur."}${pl ? `<b class="pl-zoom"> Toucher pour agrandir.</b><b class="pl-imp"> Planche à imprimer à part (PDF A4, voir Préparer › Documents à imprimer).</b>` : ""}</figcaption></figure>`; }
function schema(spec){
  if(!spec) return "";
  const i = spec.indexOf(":"), t = i < 0 ? spec : spec.slice(0, i), a = i < 0 ? "" : spec.slice(i + 1);
  if(t === "tatami") return svgTatami();
  if(t === "scene") return svgScene(a);
  if(t === "proc") return procedesHTML(a.split(","));
  if(t === "porters") return portersHTML(a.split(","));
  if(t === "frise") return friseHTML(a);
  if(t === "leviers") return leviersHTML();
  if(spec.includes("+")) return spec.split("+").map(schema).join("");
  if(t === "img") return imgHTML(a);
  if(t === "duo") return duoHTML(a ? a.split(",") : []);
  if(t === "induc") return inducHTML(a ? a.split(",") : []);
  return "";
}


/* ================== ÉCHAUFFEMENT MUSCULAIRE EN DUO (planche de Yannick, img/duo/) ================== */
const DUO_CAT = {act:"Activation et cardio", jam:"Jambes", haut:"Haut du corps et gainage", abd:"Abdominaux"};
const DUO = [
 {id:"d01", cat:"act", nom:"Jumping jacks et fentes en miroir", txt:"Face à face : l’un fait des jumping jacks, l’autre des fentes avant alternées ; on change au signal."},
 {id:"d02", cat:"act", nom:"Montées de genoux et tapping en miroir", txt:"Face à face, l’un monte les genoux, l’autre fait un tapping rapide sur place ; 20 s chacun."},
 {id:"d03", cat:"act", nom:"Saut par-dessus le partenaire en planche", txt:"A en planche basse, bien gainé ; B saute par-dessus pieds joints, aller-retour. On change après 6 sauts."},
 {id:"d12", cat:"act", nom:"Sauts par-dessus la jambe tendue", txt:"A assis, une jambe tendue au sol ; B saute par-dessus, de côté, en restant léger. A peut lever la jambe pour corser."},
 {id:"d18", cat:"act", nom:"Passer par-dessus à quatre pattes", txt:"A en planche sur les coudes ; B passe par-dessus à quatre pattes, mains et pieds de chaque côté, sans s’appuyer sur lui."},
 {id:"d14", cat:"act", nom:"Passer sous le pont", txt:"A en planche bras tendus, bassin haut ; B rampe dessous puis repasse par-dessus. A reste gainé tout du long."},
 {id:"d04", cat:"jam", nom:"Squat face à face en contrepoids", txt:"Mains tenues, on descend ensemble cuisses à l’horizontale en se penchant en arrière, et on remonte ensemble. C’est le contrepoids P1."},
 {id:"d06", cat:"jam", nom:"Chaise dos à dos", txt:"Dos contre dos, bras entrelacés : on descend ensemble jusqu’à la chaise et on tient 20 s, puis on remonte sans se lâcher."},
 {id:"d08", cat:"jam", nom:"Fentes face à face, mains tenues", txt:"Fentes alternées en même temps, genou avant au-dessus du pied ; le partenaire aide à garder l’équilibre."},
 {id:"d19", cat:"jam", nom:"Squats en miroir, mains au sol", txt:"Côte à côte ou face à face, squat jusqu’à toucher le sol, puis extension complète ; même rythme que le partenaire."},
 {id:"d23", cat:"jam", nom:"Squat sur une jambe, main tenue", txt:"B tient la main de A qui descend sur une jambe, l’autre tendue devant ; 5 de chaque côté. B aide juste à l’équilibre."},
 {id:"d30", cat:"jam", nom:"Squat avec le partenaire sur le dos", txt:"Niveau 3, gabarits proches seulement : A porte B sur le dos et fait 5 squats lents, dos droit. Un pareur à côté."},
 {id:"d33", cat:"jam", nom:"Fente avec le pied arrière sur le partenaire", txt:"B assis, genoux pliés ; A pose le pied arrière sur ses cuisses et descend en fente. 6 de chaque côté."},
 {id:"d11", cat:"haut", nom:"Planche face à face, taper dans la main", txt:"Les deux en planche, tête contre tête à 50 cm : on se tape dans la main droite, puis la gauche, sans bouger le bassin."},
 {id:"d20", cat:"haut", nom:"Planche, mains sur les pieds du partenaire", txt:"A en planche, mains posées sur les pieds de B qui fait des squats lents ; A tient gainé pendant toute la série."},
 {id:"d21", cat:"haut", nom:"Pompes mains sur les genoux du partenaire", txt:"B allongé, genoux pliés serrés ; A fait ses pompes mains sur ses genoux. B garde les genoux immobiles."},
 {id:"d24", cat:"haut", nom:"Pompes superposées", txt:"A en planche au-dessus de B, qui fait ses pompes dessous ; puis on échange. A garde le bassin haut."},
 {id:"d13", cat:"haut", nom:"ATR tenu par le partenaire", txt:"B tient A par les chevilles, en se plaçant de côté ; A pousse dans les épaules, bras tendus, 3 à 5 s. A descend une jambe après l’autre."},
 {id:"d32", cat:"haut", nom:"Relevé de buste et planche, taper dans la main", txt:"A fait un relevé de buste, B en planche face à lui : on se tape dans la main à chaque montée. On change au bout de 10."},
 {id:"d10", cat:"abd", nom:"Relevés de buste, pieds bloqués", txt:"B bloque les pieds de A avec les siens ; A monte le buste en soufflant, sans tirer sur la nuque. 10, puis on change."},
 {id:"d15", cat:"abd", nom:"Relevé de buste vers les mains du partenaire", txt:"B debout ou accroupi tend les mains ; A monte toucher ses mains, et B les recule un peu à chaque fois."},
 {id:"d16", cat:"abd", nom:"Relevés de buste face à face", txt:"Assis face à face, pieds emmêlés : on monte ensemble et on se tape dans les mains en haut."},
 {id:"d17", cat:"abd", nom:"Relevés de jambes, jambes renvoyées", txt:"A allongé tient les chevilles de B debout ; A monte les jambes, B les repousse vers le sol, A freine la descente sans toucher le sol. Bas du dos collé au sol."},
 {id:"d25", cat:"abd", nom:"V face à face, pieds contre pieds", txt:"Assis en V, pieds contre ceux du partenaire, jambes en l’air : tenir 15 s, puis petits pédalages ensemble."},
 {id:"d26", cat:"abd", nom:"Passes en V avec un ballon", txt:"Assis en V côte à côte, le ballon passe de l’un à l’autre en tournant le buste ; on ne pose pas les pieds."},
 {id:"d35", cat:"abd", nom:"Relevés de jambes tête-bêche", txt:"Allongés tête contre tête, mains tenues : on monte les jambes ensemble jusqu’à la verticale, et on redescend lentement."},
 {id:"d09", cat:"abd", nom:"Passe de ballon dos à dos", txt:"Dos à dos, jambes écartées : on passe le ballon entre les jambes puis au-dessus de la tête, et on change de sens."}
];
const duoById = id => DUO.find(d => d.id === id);
function duoHTML(ids){
  const L = (ids && ids.length ? ids.map(duoById) : DUO).filter(Boolean);
  return `<div class="dz"><div class="duo-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px">${L.map(d => `<figure style="margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:8px"><img src="img/duo/${d.id}.jpg" alt="${escD(d.nom)}" loading="lazy" style="width:100%;height:150px;object-fit:contain"><figcaption style="font-size:14px;line-height:1.35"><b>${escD(d.nom)}</b><br>${escD(d.txt)}</figcaption></figure>`).join("")}</div><p class="cap">30 s de travail, 15 s pour changer ; on inverse les rôles à chaque série. Pas de partenaire porté sans gainage.</p></div>`;
}

/* ================== CARTES INDUCTEURS (émotions) ================== */
const INDUC = [
 {n:1, debut:"Entrée de chaque côté de la scène… se croiser, puis arrêt.", contrainte:"Lent au départ → accélérer au croisement → arrêt net.", plus:["Évolution","Indifférence → attirance"], mots:"passion, affection, admiration, tendresse, sympathie, engouement"},
 {n:2, debut:"Au sol… se relever, puis chute au sol.", contrainte:"Montée lente → chute rapide.", plus:["Évolution","Joie → perte de contrôle"], mots:"joie, gaieté, allégresse, plaisir, extase, jubilation, entrain, satisfaction"},
 {n:3, debut:"Proche du public… se lever, courir en cercle sur scène, arrêt au centre.", contrainte:"Vitesse rapide constante → arrêt figé.", plus:["Relation","Tous suivent le même trajet (effet de groupe)"], mots:"colère, agressivité, haine, rage, irritation, amertume, tourment, exaspération"},
 {n:4, debut:"Assis en avant-scène… se lever lentement, un par un.", contrainte:"Très lent du début à la fin.", plus:["Relation","Décalage : chacun attend le précédent"], mots:"tristesse, accablement, déception, cafard, chagrin, mélancolie, désespoir, désarroi"},
 {n:5, debut:"Hors scène… arriver en courant, arrêt.", contrainte:"Entrée très rapide → petits mouvements rapides sur place après l’arrêt.", plus:["Évolution","Fuite → peur qui reste dans le corps"], mots:"crainte, anxiété, appréhension, effroi, terreur, panique, inquiétude, peur, détresse, horreur"},
 {n:6, debut:"Au centre de la scène.", contrainte:"Alterner lent / rapide / lent.", plus:["Évolution","Assurance → doute"], mots:"honte, remords, embarras, culpabilité, confusion"},
 {n:7, debut:"Au sol… se déplacer au sol.", contrainte:"Vitesse très lente, constante.", plus:["Limitation","Répéter 2 fois le même mouvement"], mots:"nonchalance, paresse, mollesse, apathie, somnolence, inertie"},
 {n:8, debut:"Deux debout en fond de scène, dos au public… un en avant-scène.", contrainte:"Deux rapides / un lent : contraste permanent.", plus:["Relation","Les deux observent le troisième et réagissent"], mots:"curiosité, intrigue, suspicion, manigance, machination, conspiration"},
 {n:9, debut:"Marche libre sur scène.", contrainte:"Changer de vitesse toutes les 5 secondes (lent, moyen, rapide).", plus:null, mots:"surprise, étonnement, stupeur, sidération, ébahissement"},
 {n:10, debut:"Immobiles… un démarre, puis les autres suivent.", contrainte:"Départ lent → accélération collective.", plus:["Relation","Effet domino (décalage entre les élèves)"], mots:"enthousiasme, engouement, excitation, ferveur"},
 {n:11, debut:"En ligne face au public… traverser la scène.", contrainte:"Vitesse rapide, sans arrêt.", plus:["Limitation","Un seul type de déplacement"], mots:"urgence, stress, pression, affolement, précipitation"},
 {n:12, debut:"En duo, face à face, immobiles.", contrainte:"Très lent → accélération brutale.", plus:["Relation","Opposition : se rapprocher, s’éloigner"], mots:"tension, conflit, provocation, défi"},
 {n:13, debut:"Un au centre… les autres autour, immobiles.", contrainte:"Solo rapide / groupe lent, puis inversion.", plus:["Relation","Un meneur, puis changement de meneur"], mots:"domination, pouvoir, contrôle, supériorité"},
 {n:14, debut:"Hors scène… entrée progressive de tous.", contrainte:"Lent → rapide → arrêt collectif.", plus:["Évolution","Attente → espoir"], mots:"espoir, attente, désir, élan, aspiration"}
];
function inducHTML(nums){
  const L = (nums && nums.length ? nums.map(n => INDUC.find(x => x.n === +n)) : INDUC).filter(Boolean);
  return `<div class="dz"><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px">${L.map(c => `<article style="border:2px solid #a21caf;border-radius:12px;padding:10px 12px;background:#fdf4ff"><b style="color:#a21caf">Carte ${c.n}</b><p style="margin:4px 0"><b>Début.</b> ${escD(c.debut)}</p><p style="margin:4px 0"><b>Contrainte.</b> ${escD(c.contrainte)}</p>${c.plus ? `<p style="margin:4px 0"><b>${escD(c.plus[0])}.</b> ${escD(c.plus[1])}</p>` : ""}<p style="margin:4px 0;font-size:14px"><b>Mots inducteurs.</b> ${escD(c.mots)}</p></article>`).join("")}</div></div>`;
}

/* ================== FIGURES DYNAMIQUES DE NORMANDIE, EN VERSION DANSÉE ================== */
PORTERS.push(
 {id:"P18", nom:"Saute-mouton dansé", niv:2, nb:2, lev:["spectaculaire","rire"], src:"normandie",
  entree:"Le porteur se plie en avant, dos plat, mains sur les genoux ; le voltigeur arrive en courant.",
  porte:"Le voltigeur pose les mains sur le haut du dos (bassin et épaules) et passe jambes écartées par-dessus.",
  sortie:"Il se réceptionne genoux fléchis et se baisse à son tour : le porteur saute par-dessus lui (relais).",
  secu:"Porteur gainé, tête rentrée. Le voltigeur pousse sur les mains, il ne s’assoit jamais sur le dos.",
  dyn:"En canon à 4 : chacun saute puis devient l’obstacle du suivant."},
 {id:"P19", nom:"La brouette", niv:1, nb:2, lev:["rire","spectaculaire"], src:"normandie",
  entree:"Le voltigeur pose les mains au sol en avançant ; le porteur attrape ses jambes au-dessus des genoux.",
  porte:"Le voltigeur avance sur les mains, corps gainé ; le porteur suit à son rythme.",
  sortie:"Le porteur repose les jambes une par une ; le voltigeur finit en roulade avant ou se relève.",
  secu:"Prise au-dessus des genoux, jamais aux chevilles. Le porteur suit, il ne pousse pas.",
  dyn:"La brouette change de direction sur un temps fort, ou s’arrête net (arrêt sur image)."},
 {id:"P20", nom:"Saut aidé à la taille", niv:2, nb:2, lev:["spectaculaire","emotion"], src:"normandie",
  entree:"Le porteur se place derrière, mains en coupe sur les hanches du voltigeur ; flexion ensemble.",
  porte:"Le voltigeur saute en extension, le porteur accompagne la poussée vers le haut, bras tendus à hauteur de poitrine.",
  sortie:"Le porteur freine la descente ; réception genoux fléchis, et le duo repart en tournant.",
  secu:"Le porteur ne lâche pas les hanches. Il pousse vers le haut, jamais vers l’avant.",
  dyn:"Trois sauts de plus en plus hauts (crescendo), le 3e au ralenti à la descente."},
 {id:"P21", nom:"La chaise à deux porteurs", niv:3, nb:3, lev:["emotion","spectaculaire"], src:"normandie",
  entree:"Les deux porteurs se font une prise carrée (mains croisées) et se baissent ; le voltigeur s’assoit, bras sur leurs épaules.",
  porte:"Ils se redressent ensemble et déplacent le voltigeur assis, à hauteur de taille.",
  sortie:"Ils fléchissent et le voltigeur se pose pieds au sol, puis les trois repartent.",
  secu:"Prise carrée vérifiée avant de s’asseoir. On ne lance pas le voltigeur en l’air en Seconde : on le porte.",
  dyn:"La chaise traverse la scène en diagonale pendant que les autres dansent au sol (contraste)."},
 {id:"P22", nom:"Le franchissement", niv:2, nb:3, lev:["spectaculaire"], src:"normandie",
  entree:"Deux porteurs forment un obstacle : l’un en table (P5), l’autre à genoux à côté.",
  porte:"Le voltigeur franchit l’obstacle en prenant appui sur les dos et les épaules, sans s’arrêter.",
  sortie:"Il retombe pieds en premier et devient obstacle à son tour.",
  secu:"Appuis sur le bassin et les épaules seulement, jamais sur la tête ni sur la nuque. Obstacle bas.",
  dyn:"En cascade : l’obstacle se reforme plus loin, le franchissement devient un trajet."}
);

/* 23/12/2026 : porters de danse tirés de ressources publiées (voir SRC_P) */
PORTERS.push(
 {id:"P23", nom:"Le saut vertical (porté en « I »)", niv:2, nb:2, lev:["emotion","spectaculaire"],
  entree:"Le voltigeur arrive de face, 2 pas d’élan maximum. Le porteur l’attend, genoux fléchis.",
  porte:"Il pose les mains sur les épaules du porteur et saute. Le porteur le serre sous le bassin, le garde droit contre lui et fait un demi-tour.",
  sortie:"Le porteur fléchit, le voltigeur se pose sur ses deux pieds, genoux fléchis.",
  secu:"Le porteur soulève avec les jambes, dos droit. Le voltigeur pousse sur les épaules, jamais sur le cou, et reste gainé. D’abord sans élan et sans tourner.",
  dyn:"Le même porté au ralenti (retrouvailles) ou vif (surprise jouée avec le visage, jamais sans prévenir) : l’histoire change."},
 {id:"P24", nom:"Le contrepoids tourné", niv:1, nb:2, lev:["emotion","danger"],
  entree:"Face à face, pieds contre pieds, on se tient aux poignets et on s’éloigne bras tendus.",
  porte:"Une main se lâche : l’un s’ouvre et tourne le buste vers l’extérieur, l’autre main tient les deux corps.",
  sortie:"Il revient de face, on reprend les deux mains et on remonte ensemble.",
  secu:"P1 réussi avant. Prise poignet contre poignet. On prévient avant de lâcher la première main ; la seconde ne lâche jamais.",
  dyn:"Les deux s’ouvrent en même temps, en miroir, le regard vers le public."},
 {id:"P25", nom:"Le poids dans le dos", niv:1, nb:2, lev:["emotion","rire"],
  entree:"L’un perd l’équilibre, l’autre le reçoit avec les mains et le remet droit.",
  porte:"On recommence en le recevant avec l’épaule, puis avec le dos : le voltigeur dépose son poids doucement, le porteur s’incline et l’allège du sol.",
  sortie:"Le porteur se redresse lentement et rend au voltigeur son équilibre.",
  secu:"Porteur genoux fléchis, pieds écartés. Les pieds du voltigeur quittent à peine le sol. Poids sur le bassin et le dos, jamais sur la nuque.",
  dyn:"On n’utilise plus du tout les mains : le corps entier rattrape."},
 {id:"P26", nom:"Le tas", niv:1, nb:4, lev:["rire","emotion"],
  entree:"Un premier danseur prend une position basse et stable. Un deuxième s’appuie doucement sur lui, puis un troisième sur le deuxième.",
  porte:"Quand tout le groupe est déposé, chacun reprend un peu de son poids sans bouger : le tas s’allège.",
  sortie:"Celui du dessous se dégage lentement, sans que les autres bougent, et va se déposer ailleurs.",
  secu:"On s’appuie, on ne s’allonge pas de tout son poids. Rien sur la tête, la nuque ni les reins. « Stop » : tout le monde se relève.",
  dyn:"Le tas voyage : celui qui sort va toujours vers l’avant-scène."},
 {id:"P27", nom:"Offrir son poids", niv:3, nb:4, lev:["emotion","spectaculaire"],
  entree:"Le groupe marche serré autour d’un danseur. Il penche lentement : il offre son poids, il ne se laisse pas tomber.",
  porte:"Les autres le reçoivent, le décollent du sol à hauteur de hanche et le déplacent de 2 ou 3 pas.",
  sortie:"On repose ses pieds en premier, il retrouve son équilibre, un autre offre son poids.",
  secu:"P3 et P10 réussis avant. Trois porteurs au minimum, un à la hauteur de la tête et des épaules. Le voltigeur part lentement et garde un pied au sol jusqu’à la prise.",
  dyn:"Flux continu : le groupe ne s’arrête jamais, on ne sait plus qui porte qui."}
);
/* Source de chaque porter quand elle est vérifiée : [libellé, adresse] */
const SRC_P = {
 P3:[["« Contre-poids internes », EPS et Société","https://epsetsociete.fr/Un-cycle-de-danse/"]],
 P4:[["« La bouteille », EPS et Société","https://epsetsociete.fr/Un-cycle-de-danse/"]],
 P10:[["« La bouteille » à trois, EPS et Société","https://epsetsociete.fr/Un-cycle-de-danse/"]],
 P23:[["Porter « I », Passeurs de danse","http://www.passeursdedanse.fr/pdf/amouhi_feron_danse_contemporaine.pdf"]],
 P25:[["« Déséquilibre contre-poids porté », académie de Limoges","https://pedagogie.ac-limoges.fr/eps/IMG/pdf/dossier_stage_danse_en_eps_au_cycle_4_-_paf_limoges.pdf"]],
 P26:[["« Jeu du tas », académie de Limoges","https://pedagogie.ac-limoges.fr/eps/IMG/pdf/dossier_stage_danse_en_eps_au_cycle_4_-_paf_limoges.pdf"]],
 P27:[["« Les portés », EPS et Société","https://epsetsociete.fr/Un-cycle-de-danse/"]]
};

/* Où voir ces porters en photo et en vidéo (ressources académiques, consultées en ligne) */
const VOIR_FILM = {P1:"Le contrepoids", P5:"Le dos à dos", P6:"Le câlin côté", P17:"La boule", P23:"Le saut vertical", P24:"Le contrepoids tourné"}; // seuls porters présents dans le diaporama
const VOIR = {
  boguta:["Diaporama « Les portés en danse » (G. Boguta, académie de Rouen) : photos et vidéos au ralenti","https://eps.ac-normandie.fr/IMG/pptx/diaporamaportes.pptx"],
  normandie:["Construction de figures dynamiques (académie de Normandie)","https://eps.ac-normandie.fr/IMG/pdf/4_acrosport_construction_figures_dynamiques.pdf"]
};
SOURCES.splice(1, 0,
 ["Un cycle de danse (S. Duboz, B. Flippe, F. Torrent, EPS et Société, 2017)","La bouteille, contre-poids internes et externes, portés de groupe où l’on offre son poids. Source de P3, P4, P10 et P27.","https://epsetsociete.fr/Un-cycle-de-danse/"],
 ["Danse contemporaine (A. Amouhi Zaoug, M. Feron, Passeurs de danse)","Repères techniques : porter, chuter, s’équilibrer, avec consignes de sécurité. Source de P23.","http://www.passeursdedanse.fr/pdf/amouhi_feron_danse_contemporaine.pdf"],
 ["La danse en EPS au cycle 4 (stage PAF, académie de Limoges, 2016)","Volume percé, déséquilibre et contrepoids, jeu du tas. Source de P25 et P26.","https://pedagogie.ac-limoges.fr/eps/IMG/pdf/dossier_stage_danse_en_eps_au_cycle_4_-_paf_limoges.pdf"],
 ["Séance 1 d’acrosport en Seconde (Y. Dartois)","Échauffement à deux, renforcement, contrepoids, solos et duos horizontaux et verticaux, mini-spectacle aux quatre côtés ; planches de manuels incluses dans le document.",""],
 ["Les portés en danse, diaporama de G. Boguta (académie de Rouen)","19 portés à deux, classés par niveaux, avec vidéos en vitesse normale et au ralenti. Proches de nos fiches : P1 (« Le contrepoids »), P5 (« Le dos à dos »), P6 (« Le câlin côté »), P17 (« La boule »), P23 (« Le saut vertical ») et P24 (« Le contrepoids tourné »). Fichier PowerPoint d’environ 180 Mo.","https://eps.ac-normandie.fr/IMG/pptx/diaporamaportes.pptx"],
 ["Construction de figures dynamiques, académie de Normandie","Saute-mouton, brouette, saut aidé, chaise à deux porteurs, franchissement… repris ici en version dansée (P18 à P22).","https://eps.ac-normandie.fr/IMG/pdf/4_acrosport_construction_figures_dynamiques.pdf"]
);

/* ================== KINOGRAMMES ==================
   Un personnage = {r: rôle (p porteur, v voltigeur, a pareur), x, y : position du bassin,
   t : direction du tronc (degrés : 0 droite, -90 haut, 90 bas, 180 gauche),
   a : [bras 1 : haut, bas, bras 2 : haut, bas], l : [jambe 1 : cuisse, tibia, jambe 2 : cuisse, tibia], s : échelle}.
   Chaque porter a 3 images : entrée, porté, sortie. f : flèches [x1,y1,x2,y2]. */
const KINO_COUL = {p:"#0e7490", v:"#a21caf", a:"#94a3b8"};
const KST = (r, x, o) => Object.assign({r, x, y:58, t:-90, a:[95,92,85,88], l:[92,90,88,90]}, o || {});
const KMIR = f => Object.assign({}, f, {x:120 - f.x, t:180 - f.t, a:f.a.map(v => 180 - v), l:f.l.map(v => 180 - v)});
const KF = (...fr) => fr;
const KINO = {
 P1: KF(
  {g:[KST("p",34,{t:-86,a:[-15,-5,20,30],l:[70,95,110,95]}), KMIR(KST("v",34,{t:-86,a:[-15,-5,20,30],l:[70,95,110,95]}))], f:[[40,12,50,12],[80,12,70,12]]},
  {g:[{r:"p",x:44,y:62,t:-115,a:[0,0,6,2],l:[60,100,72,100]}, KMIR({r:"v",x:44,y:62,t:-115,a:[0,0,6,2],l:[60,100,72,100]})]},
  {g:[{r:"p",x:40,y:84,t:-135,a:[170,150,160,130],l:[-35,100,-25,95]}, KMIR({r:"v",x:40,y:84,t:-135,a:[170,150,160,130],l:[-35,100,-25,95]})], f:[[30,52,14,60],[90,52,106,60]]}),
 P2: KF(
  {g:[KST("p",42,{t:-92}), KMIR(KST("v",42,{t:-92}))], f:[[30,14,44,14],[90,14,76,14]]},
  {g:[{r:"p",x:53,y:80,t:-84,a:[120,30,130,20],l:[180,95,175,95]}, KMIR({r:"v",x:53,y:80,t:-84,a:[120,30,130,20],l:[180,95,175,95]})]},
  {g:[KST("p",30,{a:[175,180,175,185]}), KST("v",90,{a:[5,0,5,-5]})]}),
 P3: KF(
  {g:[KST("v",40,{t:-72,a:[80,85,70,80],l:[100,95,95,95]}), KST("p",82,{t:-95,a:[160,170,170,180],l:[100,95,70,95]})], f:[[50,14,66,22]]},
  {g:[{r:"v",x:42,y:62,t:-56,a:[70,90,60,85],l:[112,105,104,100]}, {r:"p",x:72,y:60,t:-104,a:[200,170,150,160],l:[115,95,70,95]}]},
  {g:[KST("v",46,{l:[70,95,95,90]}), KST("p",90)], f:[[78,14,96,14]]}),
 P4: KF(
  {g:[KST("p",32,{t:-85,a:[-30,-50,-20,-40],l:[60,95,120,95]}), KST("v",56,{a:[40,170,50,160]})]},
  {g:[{r:"p",x:26,y:62,t:-80,a:[0,-10,10,0],l:[70,95,115,95]}, {r:"v",x:47,y:62,t:-110,a:[40,170,50,160],l:[70,70,70,70]}], f:[[64,26,54,34]]},
  {g:[KST("p",28,{a:[-20,-40,-10,-30]}), KST("v",84,{t:-86,l:[70,95,110,95]})], f:[[66,14,86,14]]}),
 P5: KF(
  {g:[{r:"p",x:70,y:79,t:180,a:[90,90,90,90],l:[90,0,90,0]}, {r:"v",x:76,y:66,t:-105,a:[60,30,110,80],l:[135,72,128,78]}]},
  {g:[{r:"p",x:70,y:79,t:180,a:[90,90,90,90],l:[90,0,90,0]}, {r:"v",x:72,y:67,t:180,a:[-110,-150,-60,-20],l:[-75,15,35,82]}]},
  {g:[{r:"p",x:90,y:79,t:180,a:[90,90,90,90],l:[90,0,90,0]}, {r:"v",x:44,y:79,t:180,a:[90,90,90,90],l:[90,0,90,0]}]}),
 P6: KF(
  {g:[KST("v",26,{t:-80,a:[-30,-20,200,150],l:[60,110,125,80]}), KST("p",84,{t:-92,a:[150,120,60,80],l:[105,75,75,105]})], f:[[36,14,54,22]]},
  {g:[KST("p",70,{t:-88,a:[150,190,130,170],l:[105,75,75,105]}), {r:"v",x:56,y:48,t:-90,a:[-5,10,10,0],l:[5,85,15,65]}], f:[[44,8,92,8]]},
  {g:[KST("p",76,{t:-94,a:[165,185,60,80],l:[105,75,75,105]}), KST("v",50,{t:-88,a:[-5,10,10,5],l:[92,90,60,125]})]}),
 P7: KF(
  {g:[KST("p",52,{t:-106,a:[-60,-40,-70,-50]}), KST("v",68,{t:-84,a:[-120,-140,-110,-130]})]},
  {g:[{r:"p",x:62,y:62,t:-168,a:[-150,-170,-160,-175],l:[100,85,70,95]}, {r:"v",x:66,y:52,t:-168,a:[200,180,190,170],l:[30,90,40,95]}], f:[[30,20,40,10]]},
  {g:[KST("p",44,{t:-92}), KMIR(KST("v",44,{t:-92}))]}),
 P8: KF(
  {g:[{r:"p",x:66,y:58,t:180,a:[60,10,65,15],l:[105,72,100,76]}, {r:"v",x:78,y:55,t:-100,a:[60,30,110,80],l:[100,88,80,92]}]},
  {g:[{r:"p",x:70,y:58,t:180,a:[60,10,65,15],l:[105,72,100,76]}, {r:"v",x:74,y:46,t:180,a:[-110,-150,-60,-20],l:[-45,65,-30,75]}]},
  {g:[{r:"p",x:92,y:58,t:180,a:[60,10,65,15],l:[105,72,100,76]}, KST("v",36,{a:[150,170,30,10],l:[92,90,55,115]}), KST("a",12,{a:[-10,-20,0,-10],l:[70,95,110,95]})]}),
 P9: KF(
  {g:[KST("p",20,{a:[-10,0,95,90]}), KST("v",60,{a:[180,180,0,0]}), KST("p",100,{a:[95,90,190,180]})]},
  {g:[{r:"p",x:22,y:62,t:-92,a:[-20,-30,-10,-30],l:[80,100,100,80]}, {r:"v",x:60,y:44,t:-90,a:[180,175,0,5],l:[110,70,70,110]}, {r:"p",x:98,y:62,t:-88,a:[200,210,190,210],l:[100,80,80,100]}], f:[[60,100,60,84]]},
  {g:[KST("p",20), KST("v",60,{a:[-120,-100,-60,-80]}), KST("p",100)]}),
 P10: KF(
  {g:[KST("a",36,{t:-88,a:[-20,-30,-10,-20],l:[70,95,110,95]}), KST("v",60,{a:[40,170,50,160]}), KMIR(KST("a",36,{t:-88,a:[-20,-30,-10,-20],l:[70,95,110,95]}))]},
  {g:[KST("a",30,{t:-88,a:[-20,-30,-10,-20],l:[70,95,110,95]}), {r:"v",x:78,y:63,t:-65,a:[40,170,50,160],l:[115,115,115,115]}, {r:"a",x:100,y:62,t:-100,a:[195,185,185,180],l:[70,95,115,95]}], f:[[66,20,82,26]]},
  {g:[{r:"a",x:20,y:62,t:-80,a:[-15,-5,-5,5],l:[65,95,110,95]}, {r:"v",x:42,y:63,t:-115,a:[40,170,50,160],l:[65,65,65,65]}, KST("a",96,{t:-88,a:[200,190,190,200],l:[70,95,110,95]})], f:[[54,20,38,26]]}),
 P11: KF(
  {g:[KST("p",24,{t:-85,a:[-30,-50,-20,-40],l:[60,95,120,95]}), KST("p",44,{t:-85,a:[-20,-10,-30,-20],l:[60,95,120,95]}), {r:"v",x:66,y:62,t:-110,a:[40,170,50,160],l:[70,70,70,70]}]},
  {g:[KST("p",36,{a:[80,40,70,30]}), KST("p",84,{a:[100,140,110,150]}), {r:"v",x:62,y:50,t:180,a:[0,0,5,0],l:[0,0,2,0]}], f:[[40,96,80,96]]},
  {g:[KST("p",28,{a:[30,0,20,-10]}), {r:"v",x:70,y:60,t:-120,a:[40,170,50,160],l:[60,60,60,60]}, KST("p",100,{t:-100,a:[150,120,160,130],l:[80,95,105,95]})]}),
 P12: KF(
  {g:[{r:"p",x:28,y:88,t:180,a:[90,90,90,90],l:[90,0,90,0],s:.6}, {r:"p",x:64,y:84,t:-120,a:[100,95,95,95],l:[90,0,90,0],s:.6}, KST("p",98,{y:76,s:.6}), KST("v",8,{y:76,s:.6,t:-80,l:[70,95,110,95]})]},
  {g:[{r:"p",x:28,y:88,t:180,a:[90,90,90,90],l:[90,0,90,0],s:.6}, {r:"p",x:64,y:88,t:180,a:[90,90,90,90],l:[90,0,90,0],s:.6}, {r:"p",x:100,y:88,t:180,a:[90,90,90,90],l:[90,0,90,0],s:.6}, {r:"v",x:56,y:72,t:165,a:[100,120,90,110],l:[-100,30,-80,40],s:.6}], f:[[20,40,104,40]]},
  {g:[KST("p",14,{y:76,s:.6}), KST("p",46,{y:76,s:.6}), {r:"p",x:84,y:84,t:-120,a:[100,95,95,95],l:[90,0,90,0],s:.6}, KST("v",112,{y:76,s:.6,a:[-60,-80,-50,-70]})]}),
 P13: KF(
  {g:[KST("v",26,{t:-72,a:[-30,-20,200,150],l:[55,110,130,80]}), KST("p",78,{t:-95,a:[160,200,150,200],l:[100,95,70,95]}), KST("p",96,{t:-95,a:[160,200,150,200],l:[100,95,70,95]})], f:[[36,14,56,22]]},
  {g:[KST("p",74,{t:-96,a:[150,210,140,200],l:[105,90,75,95]}), KST("p",92,{t:-96,a:[150,210,140,200],l:[105,90,75,95]}), {r:"v",x:72,y:62,t:-160,a:[-30,10,200,220],l:[-15,30,-5,40]}]},
  {g:[KST("p",78), KST("p",98), KST("v",26,{t:-96,a:[20,30,160,150],l:[110,85,70,95]})], f:[[50,14,32,14]]}),
 P14: KF(
  {g:[{r:"p",x:56,y:96,t:180,a:[-90,-80,-100,-90],l:[-90,-20,-80,-30]}, KST("v",96,{a:[100,110,80,70]})]},
  {g:[{r:"p",x:62,y:96,t:180,a:[-65,-45,-75,-55],l:[-82,-95,-78,-100]}, {r:"v",x:64,y:50,t:180,a:[95,80,90,75],l:[2,0,-2,0]}, KST("a",104,{t:-95,a:[200,190,190,180],l:[100,95,80,95]})]},
  {g:[{r:"p",x:62,y:96,t:180,a:[-90,-80,-100,-90],l:[-90,-40,-80,-50]}, {r:"v",x:36,y:78,t:120,a:[100,90,80,90],l:[-60,20,-50,30]}], f:[[54,60,30,66]]}),
 P15: KF(
  {g:[{r:"p",x:56,y:76,t:-90,a:[0,-30,10,-20],l:[10,90,120,120]}, {r:"v",x:88,y:58,t:-92,a:[200,180,-150,-120],l:[160,95,95,90]}, KST("a",104,{t:-95,a:[200,-150,190,-140],l:[100,95,80,95]})]},
  {g:[KST("p",56,{y:70,s:.8,a:[-60,-120,-80,-60]}), {r:"v",x:58,y:46,t:-90,a:[150,120,30,60],l:[0,90,10,95],s:.8}, KST("a",24,{y:70,s:.8,t:-80,a:[-40,-30,-30,-20],l:[70,95,110,95]})], f:[[90,96,90,80]]},
  {g:[{r:"p",x:56,y:76,t:-90,a:[0,-30,10,-20],l:[10,90,120,120]}, {r:"v",x:88,y:62,t:-92,a:[200,180,-150,-120],l:[95,90,170,100]}, KST("a",104,{t:-95,a:[200,-150,190,-140],l:[100,95,80,95]})], f:[[98,30,98,46]]}),
 P16: KF(
  {g:[KST("p",40,{a:[-20,-10,-10,0]}), KST("p",74,{a:[-20,-10,-10,0]}), {r:"v",x:86,y:52,t:-140,a:[200,190,190,180],l:[80,90,95,90]}]},
  {g:[KST("p",36,{a:[-5,0,5,0]}), KST("p",64,{a:[-5,0,5,0]}), KST("p",90,{a:[-5,0,5,0]}), {r:"v",x:66,y:44,t:180,a:[180,180,175,180],l:[0,0,2,0],s:.9}], f:[[30,104,90,104]]},
  {g:[KST("p",30,{a:[-20,0,-10,10]}), {r:"v",x:62,y:58,t:-110,a:[30,0,20,-10],l:[80,90,95,90]}, KST("a",94,{t:-100,a:[190,180,180,170],l:[100,95,80,95]})]}),
 P17: KF(
  {g:[KST("v",30,{t:-80,a:[-20,0,200,180],l:[60,110,125,80]}), KST("p",80,{t:-96,a:[160,200,150,200],l:[100,95,75,95]})], f:[[40,14,58,24]]},
  {g:[KST("p",64,{t:-92,a:[150,210,140,200],l:[100,90,80,90]}), {r:"v",x:62,y:56,t:-165,a:[-40,-10,-60,-30],l:[-10,30,0,40]}], f:[[30,90,90,90]]},
  {g:[KST("p",72,{t:-92,a:[170,160,180,170]}), KST("v",44,{a:[-20,-10,10,0]})], f:[[50,96,30,100]]}),
 P23: KF(
  {g:[KST("p",36,{t:-88,a:[20,-10,40,10],l:[75,105,105,75]}), KST("v",90,{t:-104,a:[190,180,210,190],l:[120,70,55,110]})], f:[[82,10,64,10]]},
  {g:[KST("p",52,{t:-88,a:[10,-25,20,-10],l:[80,100,100,80]}), {r:"v",x:70,y:46,t:-92,a:[150,170,160,190],l:[90,92,86,90]}], f:[[96,96,96,60]]},
  {g:[KST("p",44,{t:-86,a:[10,0,30,10],l:[75,105,105,75]}), {r:"v",x:78,y:64,t:-94,a:[190,180,200,180],l:[130,65,120,70]}]}),
 P24: KF(
  {g:[{r:"p",x:44,y:62,t:-115,a:[0,0,6,2],l:[60,100,72,100]}, KMIR({r:"v",x:44,y:62,t:-115,a:[0,0,6,2],l:[60,100,72,100]})]},
  {g:[{r:"p",x:44,y:62,t:-115,a:[0,0,110,95],l:[60,100,72,100]}, {r:"v",x:78,y:62,t:-52,a:[178,180,40,60],l:[118,82,104,82]}], f:[[98,10,114,26]]},
  {g:[KST("p",42,{a:[10,-10,20,0]}), KST("v",78,{a:[170,190,160,180]})]}),
 P25: KF(
  {g:[KST("p",36,{t:-84,a:[-10,0,5,10],l:[70,100,110,90]}), {r:"v",x:66,y:60,t:-112,a:[60,100,120,110],l:[72,76,66,72]}]},
  {g:[{r:"p",x:52,y:62,t:-140,a:[80,60,90,70],l:[70,105,110,80]}, {r:"v",x:62,y:52,t:-142,a:[-160,-190,70,40],l:[45,80,58,86]}]},
  {g:[KST("p",44,{t:-94}), KST("v",74,{t:-86,a:[30,10,150,170]})]}),
 P26: KF(
  {g:[{r:"p",x:42,y:88,t:-165,a:[80,60,90,70],l:[150,20,160,10]}, {r:"v",x:72,y:80,t:-125,a:[150,130,160,140],l:[90,0,100,0]}, KST("a",106,{s:.95,y:60,t:-100})]},
  {g:[{r:"p",x:42,y:88,t:-165,a:[80,60,90,70],l:[150,20,160,10]}, {r:"v",x:62,y:80,t:-150,a:[150,120,160,130],l:[80,0,90,0]}, {r:"a",x:88,y:62,t:-160,a:[150,120,130,100],l:[70,100,95,95]}]},
  {g:[{r:"p",x:22,y:66,t:-70,a:[-10,10,150,130],l:[40,110,120,90]}, {r:"v",x:72,y:82,t:-150,a:[110,90,120,95],l:[80,0,90,0]}, {r:"a",x:96,y:62,t:-160,a:[150,120,130,100],l:[70,100,95,95]}], f:[[34,14,14,14]]}),
 P27: KF(
  {g:[KST("p",28,{a:[10,0,-20,-10]}), {r:"v",x:62,y:59,t:-112,a:[60,90,130,110],l:[80,84,74,80]}, KST("p",98,{a:[180,190,200,190]})]},
  {g:[KST("p",34,{a:[30,0,20,-5]}), KST("p",62,{a:[60,0,110,180]}), KST("p",90,{a:[150,180,160,190]}), {r:"v",x:66,y:50,t:-176,a:[20,60,160,120],l:[2,6,-4,4]}], f:[[40,8,80,8]]},
  {g:[KST("p",26,{a:[10,0,20,10]}), {r:"v",x:60,y:60,t:-84,a:[20,0,160,180],l:[70,100,105,85]}, KST("p",96,{a:[180,190,170,180]})]}),
 P18: KF(
  {g:[{r:"p",x:76,y:58,t:180,a:[95,80,100,85],l:[95,90,85,90]}, KST("v",24,{t:-80,a:[-10,10,200,170],l:[60,110,125,80]})], f:[[34,14,50,22]]},
  {g:[{r:"p",x:76,y:58,t:180,a:[95,80,100,85],l:[95,90,85,90]}, {r:"v",x:66,y:46,t:-100,a:[110,100,80,90],l:[-10,10,170,190]}], f:[[44,20,90,20]]},
  {g:[KST("p",48,{y:80,t:180,a:[95,80,100,85],l:[95,0,85,0],s:.8}), KST("v",104,{y:64,a:[120,140,60,40],l:[70,110,110,70]})]}),
 P19: KF(
  {g:[{r:"v",x:62,y:64,t:150,a:[100,95,110,100],l:[70,95,110,95]}, KST("p",90,{t:-100,a:[150,140,160,150],l:[100,95,80,95]})]},
  {g:[{r:"v",x:66,y:62,t:165,a:[100,95,80,90],l:[2,0,-4,0]}, {r:"p",x:100,y:58,t:-100,a:[150,170,140,160],l:[100,95,80,95]}], f:[[40,96,20,96]]},
  {g:[{r:"v",x:34,y:72,t:120,a:[100,90,80,90],l:[-60,20,-50,30]}, KST("p",84)], f:[[46,62,26,66]]}),
 P20: KF(
  {g:[{r:"v",x:56,y:68,t:-80,a:[100,60,110,70],l:[30,110,35,115]}, {r:"p",x:36,y:68,t:-75,a:[10,0,20,10],l:[40,110,50,115]}]},
  {g:[{r:"v",x:62,y:46,t:-90,a:[-110,-100,-70,-80],l:[95,92,85,88]}, KST("p",40,{t:-85,a:[-15,-35,-5,-25]})], f:[[80,96,80,74]]},
  {g:[{r:"v",x:62,y:68,t:-80,a:[150,190,30,-10],l:[30,110,35,115]}, {r:"p",x:40,y:68,t:-75,a:[10,0,20,10],l:[40,110,50,115]}], f:[[78,40,98,40]]}),
 P21: KF(
  {g:[{r:"p",x:36,y:74,t:-80,a:[40,10,30,0],l:[30,110,40,115]}, {r:"p",x:84,y:74,t:-100,a:[140,170,150,180],l:[150,70,140,65]}, {r:"v",x:60,y:66,t:-95,a:[-160,-170,-20,-10],l:[5,95,15,100]}]},
  {g:[KST("p",34,{a:[40,0,30,-10]}), KST("p",86,{a:[140,180,150,190]}), {r:"v",x:60,y:52,t:-95,a:[-160,-170,-20,-10],l:[0,90,170,90]}], f:[[40,100,80,100]]},
  {g:[KST("p",30), KST("v",60,{a:[180,180,0,0]}), KST("p",90)]}),
 P22: KF(
  {g:[{r:"p",x:62,y:79,t:180,a:[90,90,90,90],l:[90,0,90,0]}, {r:"p",x:96,y:80,t:-90,a:[95,90,85,90],l:[90,0,90,0]}, KST("v",18,{t:-80,l:[60,110,125,80]})], f:[[28,14,44,22]]},
  {g:[{r:"p",x:62,y:79,t:180,a:[90,90,90,90],l:[90,0,90,0]}, {r:"p",x:96,y:80,t:-90,a:[95,90,85,90],l:[90,0,90,0]}, {r:"v",x:60,y:40,t:150,a:[100,90,80,90],l:[-30,20,-10,30]}], f:[[30,30,110,30]]},
  {g:[KST("p",40), {r:"p",x:70,y:80,t:-90,a:[95,90,85,90],l:[90,0,90,0]}, KST("v",98)]})
};
const KL = {torse:24, cou:9, bras:13, avbras:12, cuisse:21, tibia:22};
function kinoFig(f){
  f = Object.assign({a:[95,92,85,88], l:[92,90,88,90]}, f);
  const s = f.s || 1, c = KINO_COUL[f.r], rad = d => d * Math.PI / 180;
  const pt = (o, ang, L) => [o[0] + Math.cos(rad(ang)) * L * s, o[1] + Math.sin(rad(ang)) * L * s];
  const hip = [f.x, f.y], sh = pt(hip, f.t, KL.torse), head = pt(sh, f.t, KL.cou);
  const seg = (a, b, w) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${(w*s).toFixed(1)}" stroke-linecap="round"/>`;
  let o = seg(hip, sh, 8.5);
  [[0,1],[2,3]].forEach(([u, b]) => { const e = pt(sh, f.a[u], KL.bras), m = pt(e, f.a[b], KL.avbras); o += seg(sh, e, 5.5) + seg(e, m, 5); });
  [[0,1],[2,3]].forEach(([u, b]) => { const k = pt(hip, f.l[u], KL.cuisse), p = pt(k, f.l[b], KL.tibia); o += seg(hip, k, 6.5) + seg(k, p, 5.5); });
  return o + `<circle cx="${head[0].toFixed(1)}" cy="${head[1].toFixed(1)}" r="${(6.5*s).toFixed(1)}" fill="${c}"/>`;
}
/* Portés dessinés (posture vérifiée) : l'image remplace le kinogramme partout, à l'écran et à l'impression */
const IMG_P = {P3:"le voltigeur tombe de côté, le porteur avance en fente ; appui épaule contre épaule, têtes séparées ; le porteur se retire, le voltigeur rattrape son équilibre en un pas", P4:"voltigeur gainé dos au porteur, qui a déjà les mains levées ; chute raide en arrière rattrapée aux omoplates ; repoussé, il repart en marchant", P19:"brouette, le porteur tient les cuisses juste au-dessus des genoux, le voltigeur avance sur les mains, corps gainé", P10:"voltigeur gainé bras croisés sur la poitrine, basculé entre deux pareurs en fente qui le reçoivent aux épaules", P1:"face à face, prise poignet contre poignet, penchés en arrière bras tendus, puis descente accroupis ensemble", P20:"porteur derrière mains à la taille, saut en extension accompagné, réception genoux fléchis ensemble", P18:"porteur dos plat mains sur les genoux, le voltigeur passe par-dessus mains sur le haut du dos, réception genoux fléchis", P2:"descente dos à dos : dos collés, bras croisés, on descend accroupis puis on remonte", P24:"face à face pieds contre pieds, penchés en arrière bras tendus, une main lâchée et buste ouvert, reprise des deux poignets", P23:"course de face, saut mains sur les épaules, porté droit serré sous le bassin avec un demi-tour, pose genoux fléchis", P5:"assis au bout du dos, basculer, rouler dos contre dos, finir en table", P6:"arriver, sauter à cheval sur la hanche, reposer les pieds", P17:"se placer à côté, porter groupé en tournant, reposer un pied", P7:"dos à dos, puis le porteur s’incline genoux fléchis, le voltigeur allongé dos contre dos, retour debout", P9:"le voltigeur au milieu, soulevé par les avant-bras et sous les aisselles, pieds à hauteur des genoux, puis reposé", P13:"course et saut vers deux porteurs bras prêts, réception à l’horizontale, sortie pieds en premier", P21:"assis sur les mains croisées des deux porteurs, qui se relèvent ensemble, puis reposé", P22:"mains sur l’épaule et le bassin du porteur en table, franchissement jambes groupées, réception genoux fléchis", P25:"déséquilibre rattrapé avec les mains, puis poids déposé dans le dos, pieds au ras du sol, et retour à l’équilibre", P26:"appui du deuxième sur le premier, puis du troisième, le premier sort et le tas se reforme", P27:"le voltigeur gainé se laisse aller, porté à l’horizontale par trois porteurs, puis remis debout"};
function svgKino(id){
  if(IMG_P[id]) return `<img class="kimg" src="img/portes/${id}.jpg" alt="${id}, en étapes : ${escD(IMG_P[id])}">`;
  const F = KINO[id]; if(!F) return "";
  const ordre = {p:0, a:1, v:2}, noms = ["Entrée","Porté","Sortie"];
  let s = `<svg viewBox="0 0 372 132" role="img" aria-label="Kinogramme ${escD(id)} : entrée, porté, sortie"><defs><marker id="kf-${id}" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#1c2128"/></marker></defs>`;
  F.forEach((fr, i) => {
    const x0 = i * 126;
    s += `<g transform="translate(${x0},0)"><rect x="0" y="0" width="120" height="110" rx="8" fill="#f6f7f9"/><line x1="6" y1="103.5" x2="114" y2="103.5" stroke="#c9ced6" stroke-width="2"/>`;
    s += `<g transform="translate(0,1)">${fr.g.slice().sort((a, b) => ordre[a.r] - ordre[b.r]).map(kinoFig).join("")}</g>`;
    (fr.f || []).forEach(a => s += `<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="#1c2128" stroke-width="1.6" marker-end="url(#kf-${id})"/>`);
    s += `<text x="60" y="126" text-anchor="middle" class="dz-t">${i + 1}. ${noms[i]}</text></g>`;
  });
  return s + `</svg>`;
}
const KINO_LEG = `<p class="cap"><span style="color:${KINO_COUL.p};font-weight:700">● porteur</span> · <span style="color:${KINO_COUL.v};font-weight:700">● voltigeur</span> · <span style="color:#64748b;font-weight:700">● pareur</span></p>`;

/* ================== CODE DES FIGURES DYNAMIQUES (FPC acrosport, E. Courtelarre) ==================
   Fiches détaillées : critères de réalisation et conduites typiques, pour enseigner et pour les juges.
   risque : "" · "atr" (passage à l'ATR, avec aide au début) · "rot" (rotation arrière : réservé) */
const FIGDYN = [
 {id:"B1", nom:"Trio renversement avant", nb:3, risque:"atr",
  p:["Bras au niveau de la ligne des épaules du voltigeur et juste au-dessus de ses genoux","Au déséquilibre, action des bras vers le haut et l’arrière pour placer V à l’horizontale","Déposer les mains de V au sol, lâcher la prise aux épaules et attraper ses jambes","Se déplacer pour renverser V en ATR et accompagner sa roulade avant"],
  v:["Au contact des bras des porteurs, se laisser déséquilibrer vers l’avant, corps gainé et aligné","Regarder ses mains et pousser sur les bras pendant le passage en ATR","Rentrer le menton et arrondir le dos pour rouler"],
  cp:["Buste rond et penché, jambes tendues","Reste loin de V","Attend V bras à l’horizontale","Action des bras absente ou vers le haut","Reste statique"],
  cv:["Se laisse tomber avant le contact","Corps relâché","Plie les bras et roule dès que les mains touchent le sol"]},
 {id:"B2", nom:"Trio renversement arrière", nb:3, risque:"atr",
  p:["Bras au niveau des aisselles de V et juste au-dessus de ses genoux","Serrer V contre soi","Au déséquilibre, action des bras vers le haut et l’avant pour placer V à l’horizontale","Se déplacer pour renverser V en ATR et déposer ses mains au sol","Laisser V descendre de l’ATR sans lâcher la prise"],
  v:["Au signal des porteurs, se laisser déséquilibrer vers l’arrière, corps gainé et aligné","Regarder son nombril jusqu’à l’horizontale","Au renversement, regarder ses mains et pousser sur les bras au contact du sol","Une fois aligné en ATR, descendre une jambe après l’autre pour finir en fente avant"],
  cp:["Buste rond et penché, jambes tendues","Reste loin de V","Descend le bras placé aux aisselles pour renverser V","Reste statique"],
  cv:["Cherche le sol du regard dès le début","Corps relâché (pont)","Laisse partir les épaules en avant quand les mains touchent le sol"]},
 {id:"B3", nom:"Duo renversement avant, porteur au sol", nb:2, risque:"atr",
  p:["Pieds en V sur le bassin de V, mains sur ses poignets (pouces vers l’intérieur)","Déséquilibrer V en pliant les genoux vers la poitrine et les bras pour amener ses mains derrière sa tête","Quand V décolle, pousser sur ses jambes vers le haut et l’arrière pour le renverser"],
  v:["Se laisser déséquilibrer vers l’avant, corps gainé","Après le décollage, envoyer ses talons vers le haut et l’arrière","Regarder ses mains et pousser sur les bras pendant le passage en ATR","Rentrer le menton et arrondir le dos pour rouler"],
  cp:["Pieds parallèles","Mains à l’envers sur les poignets de V","Pousse sur ses jambes avant le déséquilibre ou dans le sens opposé au déplacement de V","Envoie ses bras tendus"],
  cv:["Saute sur le porteur","Corps relâché","Action des talons absente","Plie les bras et roule dès que les mains touchent le sol"]},
 {id:"B4", nom:"Duo renversement avant, porteur debout", nb:2, risque:"atr",
  p:["De dos à V, mains sur ses poignets (pouces vers l’intérieur)","Plier les jambes dos droit pour amener son bassin sous celui de V","Pousser sur ses jambes en envoyant les fesses en arrière (regard devant)","Se pencher en avant bassin haut et amener les mains de V au sol pour le renverser"],
  v:["Se laisser déséquilibrer vers l’avant, corps gainé","Après le décollage, envoyer les talons vers le haut et l’arrière","Regarder ses mains et pousser sur les bras pendant le passage en ATR","Rentrer le menton et arrondir le dos pour rouler"],
  cp:["Garde son bassin au niveau de celui de V","Se penche en avant dos rond, jambes tendues","Plie les jambes mais se penche avant de pousser","Se laisse déséquilibrer en arrière au décollage de V"],
  cv:["Saute sur le porteur","Corps relâché","Action des talons absente","Plie les bras et roule dès que les mains touchent le sol"]},
 {id:"C1", nom:"Trio redressement de l’ATR, porteurs debout", nb:3, risque:"atr",
  p:["Les deux porteurs se placent en V","La main extérieure au couple de porteurs se place en crochet à l’épaule","L’avant-bras intérieur se place au niveau des reins de V","Au déséquilibre, pousser vers le haut avec le crochet et pivoter ses épaules vers l’autre porteur","Garder la main à l’épaule pour contrôler l’arrivée de V"],
  v:["Monter à l’ATR (avec ou sans aide), mains au niveau du pied avant des porteurs","Se laisser déséquilibrer en « tombé dos »"],
  cp:["Se trompe de main dans ses prises","Reste face à V et le fait passer au-dessus de l’épaule au lieu de l’avant-bras","Attend que V soit à la verticale pour se placer","Se penche en avant dos rond pour se placer"],
  cv:["Corps relâché","Se met en boule au redressement","Cherche à se redresser tout seul","S’accroche à ses porteurs au redressement"]},
 {id:"C2", nom:"Trio redressement de l’ATR, porteurs à genou", nb:3, risque:"atr",
  p:["Les deux porteurs à genou côte à côte (genou intérieur au sol)","Main extérieure en crochet à l’épaule, main intérieure au niveau des reins de V","À la montée en ATR, se pencher légèrement en avant dos droit, épaule au niveau des reins de V","Au déséquilibre, pousser vers le haut avec le crochet, amener l’autre main à son épaule et pousser sur la jambe avant pour se redresser"],
  v:["Monter à l’ATR (avec ou sans aide), mains au niveau du pied avant des porteurs","Se laisser déséquilibrer en « tombé dos »"],
  cp:["Se trompe de main dans ses prises","Tourne ses épaules vers l’autre porteur au renversement","Attend que V soit à la verticale pour se placer","Se penche en avant dos rond pour se placer"],
  cv:["Corps relâché","Se met en boule au redressement","Cherche à se redresser tout seul","S’accroche à ses porteurs au redressement"]},
 {id:"C3", nom:"Duo « salto arrière »", nb:2, risque:"rot",
  p:["De dos à V, mains sur ses poignets (pouces vers l’intérieur)","Plier les jambes dos droit, bassin sous celui de V","Pousser sur ses jambes en envoyant les fesses en arrière (regard devant)","Se pencher en avant bassin haut ; à la rotation de V, remonter les mains pour l’aider à se redresser"],
  v:["Se laisser déséquilibrer vers l’arrière, corps gainé","À l’horizontale, grouper","Chercher à regarder le porteur quand les pieds vont vers le sol"],
  cp:["Garde son bassin au niveau de celui de V et tire sur les bras","Se penche en avant dos rond, jambes tendues","Plie les jambes mais se penche avant de pousser","Laisse descendre ses mains vers le sol"],
  cv:["Corps relâché","Groupe trop tôt","Cherche à regarder le sol sur le côté","Attitude passive à la réception"]},
 {id:"C4", nom:"Trio « croix »", nb:3, risque:"",
  p:["Main côté V à l’aisselle, l’autre au poignet, pouces vers l’avant","Les porteurs comptent : 1, prêts ; 2, ils fléchissent ; 3, ils poussent jambes et bras et se rapprochent de V pour aligner main-épaule-bassin-pied","Regard devant, épaules alignées avec V"],
  v:["À 2 : plier les jambes","À 3 : sauter vers le haut en appuyant vers le bas dans ses épaules","Regarder devant"],
  cp:["Mains pouces vers soi","Serre ses doigts sur le bras de V","Pousse vers l’avant","Pousse seulement avec les bras et creuse le dos","Poussée des jambes et des bras trop faible"],
  cv:["Poussée des jambes trop faible","Saute vers l’avant","N’appuie pas dans ses épaules","Regarde par terre et se penche en avant"]},
 {id:"D1", nom:"Trio renversement puis redressement de l’ATR", nb:3, risque:"atr",
  p:["Renverser V pour amener ses mains au sol (comme B1)","Déposer ses mains au sol, lâcher la prise haute et placer l’avant-bras au niveau des reins","Accompagner V en « tombé dos » avec la prise aux jambes en se déplaçant","Dès que la verticale est dépassée, crochet à l’épaule et pousser vers le haut pour le redresser","Garder la main à l’épaule pour contrôler l’arrivée ; laisser V descendre sans lâcher"],
  v:["Au contact des bras des porteurs, se laisser déséquilibrer vers l’avant, corps gainé et aligné","Regarder ses mains et pousser sur les bras pendant le passage en ATR","Garder le corps aligné et gainé pendant le redressement"],
  cp:["Change de prise en maintenant V en ATR","Renverse V à la force des bras sans se déplacer","Place l’avant-bras aux jambes au lieu des reins","Accroche le bras de V au lieu du crochet à l’épaule"],
  cv:["Se laisse tomber avant le contact","Corps relâché","Se met en boule au redressement","Cherche à se redresser tout seul","S’accroche à ses porteurs au redressement"]},
 {id:"D2", nom:"Duo redressement de l’ATR, porteur à genou", nb:2, risque:"atr",
  p:["Un genou au sol","À la montée en ATR : main côté genou devant en crochet à l’épaule ; se pencher légèrement dos droit, épaule au niveau des reins de V, le bras entoure sa taille","Au déséquilibre : pousser vers le haut avec le crochet, pousser sur la jambe avant pour se redresser, garder haut le coude côté genou au sol"],
  v:["Monter à l’ATR (avec ou sans aide), mains de chaque côté du genou au sol du porteur","Se laisser déséquilibrer en « tombé dos »"],
  cp:["Se trompe de main dans ses prises","Attend que V soit à la verticale pour se placer","Se penche en avant dos rond pour se placer","Baisse le coude côté genou au sol : V chute sur le côté"],
  cv:["Monte son ATR sur le côté du porteur au lieu d’en face","Corps relâché","Se met en boule au redressement","Cherche à se redresser tout seul"]},
 {id:"D3", nom:"Duo « flip arrière »", nb:2, risque:"rot",
  p:["Allongé sur le dos, jambes groupées, bras tendus vers le haut","Au contact des omoplates de V avec ses mains, pousser sur les jambes vers le haut et l’arrière","Accompagner légèrement avec les bras"],
  v:["Se placer dos au porteur, pieds près de ses fesses","S’asseoir sur ses pieds, bras le long du corps, puis s’allonger en arrière","Au contact des omoplates, envoyer les bras en arrière en regardant ses mains","Au renversement à l’ATR, regarder ses mains et pousser sur les bras au contact du sol"],
  cp:["Pousse avant le contact des omoplates","Pousse dans le sens opposé au déplacement de V","Envoie ses bras trop loin derrière"],
  cv:["Se place loin des fesses du porteur","Envoie ses bras trop tôt","Se met en boule au renversement","Cherche à regarder le sol sur le côté","Laisse partir les épaules en avant quand les mains touchent le sol"]},
 {id:"D4", nom:"Trio « salto arrière » prise carrée", nb:5, risque:"rot",
  p:["P1 et P2 face à face en prise carrée ; P3 et P4 une main à l’épaule, une main au bassin","Quand V se penche en arrière, P1 et P2 montent les mains vers le haut pour le pousser","À la poussée, P3 et P4 gardent la main à l’épaule et poussent le bassin vers le haut et l’arrière","P3 et P4 se déplacent pour accompagner V sans lâcher l’épaule"],
  v:["S’asseoir sur la prise carrée, mains sur le sommet de la tête de P1 et P2","Au signal, se pencher en arrière","À la poussée, envoyer les bras vers le haut","Regarder la zone de réception puis devant"],
  cp:["P1 et P2 poussent vers l’arrière","P3 et P4 perdent l’équilibre car ils ne se déplacent pas","P3 et P4 lâchent leur prise à l’épaule"],
  cv:["N’ose pas se pencher en arrière","Cherche à regarder le sol sur le côté","Cherche à s’accrocher à ses porteurs","Attitude passive à la réception"]}
];
SOURCES.splice(1, 0, ["Code des figures dynamiques (FPC acrosport, E. Courtelarre)","Code de niveaux A à D et 12 fiches détaillées : prises, critères de réalisation et conduites typiques du porteur et du voltigeur.",""]);

/* ================== PLANCHES DE P. MESSIN (dossier Drive du professeur) ==================
   Notes de Messin sur 5 : d difficulté, r risque, e énergie (porteur / voltigeur), s spectaculaire, v valeur /1.
   seconde : "oui" (adapté) · "aide" (avec parade et validation) · "non" (rotation ou risque trop élevé en Seconde) */
const MESSIN = [
 {id:"l078", nom:"Roulade costale sur quadrupède", nb:2, d:2, r:2, e:"1 / 2", s:2, v:"0,4", seconde:"oui", lien:"P5", drive:"https://drive.google.com/file/d/1seg1A91qSghofmPHlYEYywV5c1Hkc2Bg/view",
  etapes:["Les deux sont à quatre pattes côte à côte.","Le voltigeur replie la jambe qui va pousser, pousse et roule sur le dos du porteur.","Il replie l’autre jambe pour amortir et se repose main et pied en même temps, de nouveau à quatre pattes.","Le mouvement s’enchaîne plusieurs fois ; bras et jambes écartés donnent l’effet visuel."]},
 {id:"l007", nom:"Roulade à deux (tenus aux chevilles)", nb:2, d:2, r:2, e:"3 / 3", s:3, v:"0,4", seconde:"oui", lien:"", drive:"https://drive.google.com/file/d/1j8eKPlx_wu4ldZP6YJ5At8XZtN5QwuqN/view",
  etapes:["P au sol, V debout ; chacun tient les chevilles de l’autre pendant tout le mouvement.","V donne une impulsion et porte son poids sur les bras, gainé ; P garde les jambes toniques.","P pose ses pieds pour offrir un appui aux mains de V, qui plie les bras et rentre la tête.","V touche le sol avec l’arrière de la tête entre les pieds de P, qui freine la descente ; l’élan relève P et les rôles s’échangent."]},
 {id:"l073", nom:"Franchissement et réception à plat", nb:"6 à 8", d:2, r:2, e:"2 / 3", s:3, v:"0,3", seconde:"aide", lien:"P22", drive:"https://drive.google.com/file/d/1c87Za8kjfBFrlV019zm0PRTT7uYyqD3T/view",
  etapes:["La voltigeuse prend quelques mètres d’élan vers un porteur plié en deux, solidaire d’une porteuse au sol.","Elle prend appui sur le dos tonique du porteur plié et décolle par l’impulsion des bras et la fermeture jambes-tronc.","Elle ouvre l’angle pour mettre son corps à plat ; les porteurs debout, mains en supination et intercalées, se préparent.","Les porteurs amortissent la réception en pliant les jambes, dos vertical."]},
 {id:"l069", nom:"Passage par-dessus un porteur, réception par un second", nb:3, d:3, r:3, e:"3 / 4", s:3, v:"0,6", seconde:"aide", lien:"", drive:"https://drive.google.com/file/d/13JSr0ttiMwdOr33gOJGuco7TQHBuGgS1/view",
  etapes:["Après un élan, V arrive pieds décalés, main gauche sur les épaules et main droite sur le bassin de P1.","Poussée verticale de la jambe d’appui, jambe libre lancée en arrière, bras verticaux pour ne pas pousser P1.","P2 réceptionne V aux épaules et au bassin et l’aide à retrouver la position debout.","Jambes légèrement fléchies : plus facile ; jambes tendues : plus esthétique, plus exigeant."]},
 {id:"l071", nom:"Envol en trio (lancer aux épaules)", nb:"3 + joker", d:3, r:3, e:"4 / 3", s:4, v:"0,6", seconde:"aide", lien:"P9", drive:"https://drive.google.com/file/d/1ucy9KaGYaaGxnauspmNcgtiEqgWLLtMX/view",
  etapes:["Les porteurs se placent de part et d’autre de la voltigeuse et la soulèvent en poussant sur les jambes.","Ils montent les bras, une main sous le genou ; la voltigeuse étend les jambes.","Au point haut, ils lâchent les genoux et la poussent aux épaules ; elle amplifie par un lancer de bras.","Réception tonique ; un joker peut stabiliser."]},
 {id:"l074", nom:"Bascule dos à dos vers l’appui des mains", nb:2, d:3, r:3, e:"2 / 2", s:3, v:"0,5", seconde:"non", lien:"", drive:"https://drive.google.com/file/d/12z7jmnNQS8mQnpg5BYH97K76gya7wafN/view",
  etapes:["Le porteur, dos à dos, attrape les poignets de la voltigeuse et la charge sur son dos.","Il continue la bascule et pose les mains de la voltigeuse au sol sans la lâcher.","Elle ramène ses jambes en gardant l’écart et se pose au sol en douceur.","Attention : dos en hyperextension, déconseillé en cas de douleurs lombaires ou de manque de souplesse."]},
 {id:"l072", nom:"Rotation arrière, épaules sur les pieds d’un porteur", nb:3, d:3, r:3, e:"3 / 2", s:4, v:"0,6", seconde:"non", lien:"", drive:"https://drive.google.com/file/d/1AtkiCIHQdpe2TeeedgLXEGrOo2vq1I23/view",
  etapes:["Le porteur debout, dos à dos, prend la voltigeuse sous les aisselles et la bascule vers un porteur allongé.","Elle se retrouve en appui épaules sur les pieds du porteur allongé, bassin sur les épaules du porteur debout.","Elle tourne autour de l’axe des épaules, aidée au bassin, et arrive au sol pieds décalés."]},
 {id:"l076", nom:"Rotation arrière en marchant à trois", nb:3, d:3, r:3, e:"3 / 3", s:4, v:"0,7", seconde:"non", lien:"", drive:"https://drive.google.com/file/d/1GpRYo4UpkWsiQOArbUCvwIOgvdQesTMU/view",
  etapes:["Les porteurs tiennent le voltigeur main par-dessus, tous avancent.","Le voltigeur prend une impulsion sur un pied et envoie les épaules en arrière ; les porteurs s’inclinent pour résister.","Il tourne en continuant d’avancer et pose le pied d’appui, puis le pied libre loin devant."]},
 {id:"l068", nom:"Salto arrière aidé à deux", nb:2, d:3, r:4, e:"3 / 3", s:4, v:"1", seconde:"non", lien:"", drive:"https://drive.google.com/file/d/18i3vBr4r5z_UoHuKhofzhr_z0MjxYmVA/view",
  etapes:["V donne la jambe la plus proche ; P l’attrape à deux bras au-dessus du genou.","Flexion synchrone, puis poussée des jambes ; V part épaules en arrière en appui sur les bras de P.","P aide la rotation ; V rassemble les jambes et stabilise la réception."]},
 {id:"l075", nom:"Souplesse arrière enchaînée à deux", nb:2, d:4, r:4, e:"4 / 3", s:5, v:"1", seconde:"non", lien:"", drive:"https://drive.google.com/file/d/1rO6BOxy_arA0e2PiyjCN7z1_f6P2e3Zb/view",
  etapes:["Le voltigeur monte en ATR devant le porteur qui le prend à la taille.","Le porteur le redresse en tirant sur le bassin, puis part lui-même en souplesse arrière.","Le mouvement se répète ; forte traction sur le bas du dos : genoux montés pour protéger les lombaires."]}
];
const COMMANDEMENTS = ["Dos plat, tu te positionneras.","La solidité, par de bonnes prises, tu rechercheras.","À Aldo Maccione, Lucky Luke tu préféreras.","Les segments tendus (bras, tronc, jambes), tu aligneras ; en charge, verticalement tu les placeras.","Au relâchement, la tonicité tu choisiras.","Tes jambes, surtout, pour soulever tu utiliseras.","Au milieu du dos du partenaire, tu n’appuieras point.","Sur la base la plus solide, ton ascension tu débuteras.","Les leviers tu raccourciras.","Dans la plupart des cas, en sens inverse de ta montée, tu désescaladeras.","Des appuis suffisants en nombre, surface et orientation, tu étudieras.","Le plus près de l’axe, tu graviras.","Comme un chat, sur la pyramide, tu t’élèveras et tu redescendras.","Rapidement, mais sans précipitation, tu bâtiras : 10 à 20 secondes les piliers supporteront.","Des procédures adéquates, avant de construire, tu définiras.","À l’équilibre de l’ensemble, constamment tu veilleras.","De la moindre difficulté, les partenaires tu alerteras.","Le risque de chute, par ton positionnement, tu anticiperas.","Par ton aide intégrée au mouvement, aucune pyramide ne s’écroulera.","Par l’aménagement de l’espace, aucun démontage ne créera de dégât."];
SOURCES.splice(1, 0, ["Planches d’animations et « 20 commandements » de P. Messin (dossier Drive du professeur)","10 figures dynamiques décrites étape par étape avec la note subjective de Messin (difficulté, risque, énergie, spectaculaire), et les règles de construction des pyramides.","https://drive.google.com/drive/folders/1NxAZCkX1KxSXCjXNiEA2CdGfmPwAvaxN"]);

/* Illustrations ajoutées (échauffement musculaire en duo, cartes inducteurs) */
(function(){
  const F = (id, cat) => SEANCES.find(x => x.id === id).fiches.find(f => f.cat === cat);
  const add = (f, sch) => { f.schema = f.schema ? f.schema + "+" + sch : sch; };
  add(F("S1","Échauffement"), "duo:d01,d02,d03,d12,d18,d14");
  add(F("S2","Échauffement"), "duo:d04,d06,d08,d11,d21,d10");
  add(F("S5","Échauffement"), "duo:d19,d23,d33,d16,d25,d35");
  const e4 = F("S4","Échauffement"); add(e4, "induc:1,2,3,5");
  e4.plus = (e4.plus ? e4.plus + " " : "") + "Ou : chaque groupe tire une carte inducteur (début, contrainte, mots) et l’improvise 30 s.";
})();

/* 22/12/2026 (v1.68) : planches illustrées — agrandissement au toucher (hors ligne), et renvoi au PDF dans les fiches imprimées */
if(typeof document !== "undefined") (function(){
  const st = document.createElement("style");
  st.textContent = `.kimg{display:block;width:100%;height:auto;max-height:46vh;object-fit:contain;cursor:zoom-in}.dz-pl img{cursor:zoom-in}.pl-imp{display:none}#printzone .dz-pl img,#printzone .pl-zoom{display:none}#printzone .pl-imp{display:inline}@media print{.dz-pl img,.pl-zoom{display:none}.pl-imp{display:inline}}
  .pl-plein{position:fixed;inset:0;z-index:99999;background:#fff;overflow:auto;-webkit-overflow-scrolling:touch}.pl-plein img{display:block;width:100%;max-width:1100px;height:auto;margin:0 auto}
  .pl-plein button{position:fixed;top:max(12px,env(safe-area-inset-top));right:12px;min-height:56px;padding:0 22px;font:700 18px/1 Archivo,Arial,sans-serif;color:#fff;background:#12222b;border:0;border-radius:14px}`;
  document.head.appendChild(st);
  document.addEventListener("click", e => {
    const i = e.target.closest && e.target.closest(".dz-pl img,.kimg"); if(!i) return;
    e.preventDefault(); e.stopPropagation();
    const d = document.createElement("div"); d.className = "pl-plein"; d.setAttribute("role","dialog"); d.setAttribute("aria-label", i.alt);
    const b = document.createElement("button"); b.type = "button"; b.textContent = "✕ Fermer";
    const g = new Image(); g.src = i.src; g.alt = i.alt; d.append(g, b);
    const fin = () => { d.remove(); document.removeEventListener("keydown", k); }, k = v => { if(v.key === "Escape") fin(); };
    b.onclick = fin; document.addEventListener("keydown", k); document.body.appendChild(d); b.focus();
  }, true);
})();
