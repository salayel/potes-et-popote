/*
  LES RECETTES
  ------------
  Pour ajouter une recette : copier un bloc { ... }, le coller à la suite, changer les valeurs.

  categorie   : "entree" | "plat" | "dessert" | "apero"
  temps       : en minutes (total)
  niveau      : 1 facile, 2 moyen, 3 costaud
  personnes   : nombre de parts de base (les quantités s'adaptent sur le site)
  photo       : null, ou un chemin vers une image, ex. "photos/risotto.jpg"
  coupDeCoeur : true pour afficher le tampon
  source      : d'où vient la recette (facultatif)
  note        : l'astuce ou le souvenir (facultatif)
  ingredients : q = quantité (nombre), u = unité, n = nom. Sans q : affiché tel quel.
  etapes      : t = texte ; minuteur = minutes (facultatif, 5.5 = 5'30)
  { groupe: "Caramel" } dans ingredients : un intertitre

*/
const DIEGO = "D'après Diego Alary · En cuisine avec Diego Alary";
const LIVRE = "D'après un livre de cuisine";            // titre et auteur à compléter
const MANUEL = "D'après Whoogys · Manuel du cuisinier amateur";

window.RECETTES = [
  {
    slug: "brochettes-yakitori-boeuf-fromage",
    titre: "Brochettes yakitori",
    sousTitre: "bœuf-fromage",
    categorie: "plat",
    temps: 25,
    niveau: 1,
    personnes: 4,
    photo: "photos/brochettes-yakitori-boeuf-fromage.jpg",
    coupDeCoeur: false,
    source: DIEGO,
    note: "Avec un bol de riz blanc à côté, c'est parfait.",
    ingredients: [
      { q: 2, u: "", n: "blocs d'emmental" },
      { q: 16, u: "", n: "tranches de carpaccio de bœuf" },
      { n: "huile neutre (pépins de raisin, tournesol…)" },
      { q: 6, u: "c. à café", n: "sauce soja sucrée (marinade)" },
      { q: 2, u: "c. à café", n: "saké (marinade)" },
      { q: 2, u: "c. à café", n: "huile de sésame (marinade)" },
      { q: 2, u: "c. à café", n: "ail en poudre (marinade)" },
      { n: "piques en bois" }
    ],
    etapes: [
      { t: "Taillez l'emmental en 8 pavés et plantez une pique en bois dans chacun." },
      { t: "Enroulez 2 tranches de carpaccio autour de chaque pavé, en pressant bien pour que la viande colle au fromage. Rangez les brochettes dans un plat." },
      { t: "Mélangez la sauce soja, le saké, l'huile de sésame et l'ail. Nappez les brochettes, retournez-les pour bien les enrober, et laissez mariner au moins 5 minutes.", minuteur: 5 },
      { t: "Saisissez les brochettes dans une poêle bien chaude avec un filet d'huile, environ 1 minute par face, jusqu'à ce qu'elles soient laquées et le fromage fondant.", minuteur: 1 }
    ]
  },
  {
    slug: "tourte-boeuf-forestiere",
    titre: "Tourte de bœuf",
    sousTitre: "forestière",
    categorie: "plat",
    temps: 50,
    niveau: 3,
    personnes: 2,
    photo: "photos/tourte-boeuf-forestiere.jpg",
    coupDeCoeur: false,
    source: DIEGO,
    note: "C'est le temps au four qui décide de la cuisson du bœuf : 11 minutes saignant, 14 à point, 20 bien cuit.",
    ingredients: [
      { q: 2, u: "", n: "pavés de filet de bœuf (150 g env. chacun)" },
      { q: 0.5, u: "", n: "oignon" },
      { q: 2, u: "", n: "gousses d'ail" },
      { q: 300, u: "g", n: "champignons de Paris ou girolles" },
      { q: 200, u: "g", n: "crème liquide fleurette" },
      { q: 1, u: "c. à soupe", n: "moutarde à l'ancienne (+ un peu pour le montage)" },
      { q: 2, u: "", n: "grosses poignées de pousses d'épinards" },
      { q: 2, u: "", n: "carrés de pâte feuilletée (15 cm de côté)" },
      { q: 1, u: "", n: "jaune d'œuf" },
      { q: 2, u: "", n: "poignées de salade mesclun" },
      { n: "huile d'olive" },
      { n: "sel, poivre" }
    ],
    etapes: [
      { t: "Préchauffez le four à 250 °C (th. 8-9)." },
      { t: "Salez et poivrez les pavés. Saisissez-les 1 minute par face dans une poêle très chaude avec un filet d'huile d'olive : ils doivent être colorés, pas cuits. Réservez sur une assiette.", minuteur: 1 },
      { t: "Dans la même poêle, faites revenir l'oignon et l'ail hachés avec les champignons rincés et émincés. Salez, poivrez et laissez colorer à feu moyen.", minuteur: 5 },
      { t: "Versez la crème, baissez le feu et laissez infuser.", minuteur: 10 },
      { t: "Retirez les champignons avec une cuillère en les pressant, pour garder un maximum de crème dans la poêle. Réservez-les. Ajoutez la moutarde à la crème et laissez infuser à feu doux.", minuteur: 10 },
      { t: "Faites tomber les épinards 30 secondes dans une casserole avec un filet d'huile d'olive. Salez, poivrez, réservez." },
      { t: "Sur le plan de travail fariné, étalez un carré de pâte. Au centre, empilez : une cuillerée de champignons, un pavé, une fine couche de moutarde au pinceau, les épinards, puis encore des champignons. Faites pareil pour la deuxième tourte." },
      { t: "Rabattez les bords de la pâte comme un petit chausson et badigeonnez toute la tourte de jaune d'œuf." },
      { t: "Enfournez jusqu'à ce que la pâte soit bien dorée : 11 minutes pour saignant, 14 pour à point, 20 pour bien cuit.", minuteur: 14 },
      { t: "Réchauffez la sauce et assaisonnez le mesclun avec la vinaigrette de votre choix. Servez chaque tourte nappée de sauce, avec la salade." }
    ]
  },
  {
    slug: "tarte-champignons-comte-moutarde",
    titre: "Tarte champignons",
    sousTitre: "comté & moutarde à l'ancienne",
    categorie: "plat",
    temps: 55,
    niveau: 1,
    personnes: 4,
    photo: "photos/tarte-champignons-comte-moutarde.jpg",
    coupDeCoeur: false,
    source: DIEGO,
    note: "Pour plus de peps, pressez un demi-citron sur la tarte.",
    ingredients: [
      { q: 500, u: "g", n: "gros champignons crème ou de Paris" },
      { q: 150, u: "g", n: "cantal ou comté" },
      { q: 150, u: "g", n: "crème fleurette liquide" },
      { q: 100, u: "g", n: "moutarde à l'ancienne" },
      { n: "1 noix de beurre" },
      { q: 1, u: "", n: "pâte feuilletée pur beurre" },
      { q: 1, u: "", n: "poignée de mesclun ou de mâche" }
    ],
    etapes: [
      { t: "Préchauffez le four à 180 °C (th. 6)." },
      { t: "Retirez le pied des champignons et émincez-les finement. Taillez le fromage en fines lamelles à l'économe." },
      { t: "Mélangez la crème et la moutarde dans un bol. Laissez à température ambiante pendant la suite." },
      { t: "Beurrez le moule et posez-y la pâte, bien plaquée contre les bords. Piquez le fond à la fourchette." },
      { t: "Versez la crème moutardée, puis disposez en rosace les lamelles de champignons et de fromage, en les alternant." },
      { t: "Enfournez.", minuteur: 40 },
      { t: "Laissez tiédir quelques minutes, puis servez avec la salade." }
    ]
  },
  {
    slug: "salade-pois-chiches-chorizo",
    titre: "Salade de pois chiches",
    sousTitre: "chorizo grillé & citron vert",
    categorie: "entree",
    temps: 10,
    niveau: 1,
    personnes: 4,
    photo: "photos/salade-pois-chiches-chorizo.jpg",
    coupDeCoeur: false,
    source: DIEGO,
    note: "Gardez un peu du jus de la boîte de pois chiches : ajouté à la salade, il la lie.",
    ingredients: [
      { q: 2, u: "", n: "petits chorizos à griller" },
      { q: 1, u: "", n: "boîte de pois chiches cuits (300 g env.)" },
      { q: 0.5, u: "", n: "oignon rouge" },
      { q: 2, u: "", n: "gousses d'ail" },
      { q: 0.5, u: "", n: "botte de coriandre" },
      { q: 10, u: "", n: "feuilles de persil plat" },
      { q: 2, u: "", n: "citrons verts (le jus)" },
      { q: 1, u: "c. à café", n: "paprika" },
      { q: 2, u: "pincées", n: "piment d'Espelette" },
      { n: "huile d'olive" },
      { n: "fleur de sel" },
      { n: "sel, poivre" }
    ],
    etapes: [
      { t: "Coupez les chorizos en petits dés et faites-les griller dans une poêle chaude, sans matière grasse.", minuteur: 5 },
      { t: "Quand ils sont bien dorés, mettez-les dans un saladier avec les pois chiches égouttés, l'oignon rouge ciselé, l'ail haché, les herbes ciselées, les épices, le jus des citrons et du sel. Mélangez délicatement." },
      { t: "Servez avec un bon filet d'huile d'olive et une pointe de fleur de sel. À manger tout de suite." }
    ]
  }
,
  /* ——— Livre express (PORTIONS / PRÉPARATION / CUISSON) ——— */
  {
    slug: "pate-pommes-de-terre",
    titre: "Pâté de pommes de terre",
    sousTitre: "feuilleté, crème et persil",
    categorie: "plat", temps: 90, niveau: 2, personnes: 4,
    photo: "photos/pate-pommes-de-terre.jpg", coupDeCoeur: false, source: LIVRE,
    note: "La crème versée sous le chapeau à la sortie du four, c'est tout le secret. Une salade verte à côté suffit.",
    ingredients: [
      { q: 1, u: "kg", n: "pommes de terre à chair ferme" },
      { q: 2, u: "", n: "rouleaux de pâte feuilletée" },
      { q: 1, u: "", n: "jaune d'œuf" },
      { q: 20, u: "cl", n: "crème fraîche" },
      { q: 3, u: "", n: "oignons jaunes" },
      { q: 2, u: "", n: "gousses d'ail" },
      { q: 1, u: "", n: "bouquet de persil plat" },
      { n: "sel, poivre noir" },
      { n: "salade verte, pour servir" }
    ],
    etapes: [
      { t: "Préchauffer le four à 180 °C, chaleur tournante." },
      { t: "Éplucher les pommes de terre et les couper en rondelles de 2 mm. Les rincer, puis bien les sécher dans un torchon." },
      { t: "Ciseler les oignons, l'ail et le persil. Les mélanger aux pommes de terre avec sel et poivre." },
      { t: "Foncer un moule avec un rouleau de pâte. Y monter les pommes de terre en couches bien tassées." },
      { t: "Couvrir avec le second rouleau et pincer les bords pour souder." },
      { t: "Dorer au jaune d'œuf, tracer quelques entailles et percer de petites cheminées." },
      { t: "Enfourner pour 1 heure.", minuteur: 60 },
      { t: "Découper le chapeau, répartir la crème sur les pommes de terre, reposer le chapeau. Laisser reposer quelques minutes.", minuteur: 5 },
      { t: "Servir avec la salade verte." }
    ]
  },
  {
    slug: "boudin-noir-brick-sweet-chili",
    titre: "Boudin noir en brick",
    sousTitre: "pommes poêlées, sauce sweet chili",
    categorie: "entree", temps: 30, niveau: 1, personnes: 4,
    photo: "photos/boudin-noir-brick-sweet-chili.jpg", coupDeCoeur: false, source: LIVRE,
    note: "Le sucré de la pomme et le piquant du sweet chili réveillent le boudin. Bien serrer les triangles pour qu'ils ne s'ouvrent pas.",
    ingredients: [
      { q: 4, u: "", n: "boudins noirs" },
      { q: 4, u: "", n: "feuilles de brick" },
      { q: 2, u: "", n: "pommes (golden ou granny)" },
      { q: 20, u: "g", n: "beurre" },
      { q: 1, u: "c. à café", n: "sucre" },
      { n: "huile d'olive" },
      { q: 4, u: "c. à soupe", n: "sauce sweet chili" },
      { q: 1, u: "", n: "citron vert" },
      { n: "sel, poivre" }
    ],
    etapes: [
      { t: "Couper les pommes en petits dés. Les poêler avec le beurre et le sucre, puis laisser tiédir.", minuteur: 5 },
      { t: "Retirer la peau des boudins et écraser la chair. Y mélanger les pommes, saler, poivrer." },
      { t: "Déposer la farce sur une bande de brick, rabattre et rouler en triangles bien serrés. Huiler légèrement." },
      { t: "Dorer à la poêle, 3 minutes par face.", minuteur: 6 },
      { t: "Mélanger la sauce sweet chili avec 1 c. à soupe de jus de citron vert." },
      { t: "Servir chaud avec la sauce et des rondelles de citron vert." }
    ]
  },
  {
    slug: "pasta-saucisses-gochujang",
    titre: "Pasta saucisses",
    sousTitre: "crème et gochujang",
    categorie: "plat", temps: 25, niveau: 1, personnes: 4,
    photo: "photos/pasta-saucisses-gochujang.jpg", coupDeCoeur: false, source: LIVRE,
    note: "Une seule cuillère de gochujang suffit à donner du relief à la crème. On en remet si on aime quand ça pique.",
    ingredients: [
      { q: 400, u: "g", n: "rigatonis" },
      { q: 200, u: "g", n: "saucisses au fenouil" },
      { q: 2, u: "", n: "échalotes" },
      { q: 1, u: "", n: "gousse d'ail" },
      { q: 8, u: "cl", n: "vin blanc" },
      { q: 15, u: "cl", n: "crème fraîche" },
      { q: 1, u: "c. à café", n: "gochujang" },
      { q: 50, u: "g", n: "parmesan" },
      { q: 2, u: "", n: "cébettes" },
      { n: "huile d'olive, sel, poivre" }
    ],
    etapes: [
      { t: "Ciseler échalotes et ail. Retirer le boyau des saucisses." },
      { t: "Émietter la chair dans une poêle huilée et la saisir à feu vif.", minuteur: 5 },
      { t: "Baisser le feu, ajouter échalotes et ail et les faire fondre.", minuteur: 4 },
      { t: "Verser le vin blanc et laisser réduire de moitié.", minuteur: 2 },
      { t: "Ajouter crème et gochujang. Mijoter à feu doux, puis saler et poivrer.", minuteur: 5 },
      { t: "Pendant ce temps, cuire les pâtes al dente. Garder un peu d'eau de cuisson." },
      { t: "Mélanger les pâtes à la sauce avec le parmesan et un trait d'eau de cuisson. Parsemer de cébettes émincées." }
    ]
  },
  {
    slug: "salade-peches-halloumi-jambon",
    titre: "Salade de pêches",
    sousTitre: "halloumi grillé et jambon cru",
    categorie: "entree", temps: 25, niveau: 1, personnes: 4,
    photo: "photos/salade-peches-halloumi-jambon.jpg", coupDeCoeur: false, source: LIVRE,
    note: "Pas de sel sur l'halloumi, il l'est déjà. La harissa se dose selon les goûts.",
    ingredients: [
      { q: 4, u: "", n: "pêches" },
      { q: 500, u: "g", n: "halloumi" },
      { q: 8, u: "", n: "tranches de jambon cru" },
      { q: 120, u: "g", n: "roquette" },
      { n: "basilic" },
      { n: "pignons de pin" },
      { n: "fleur de sel" },
      { groupe: "Vinaigrette" },
      { q: 6, u: "c. à soupe", n: "huile d'olive" },
      { q: 2, u: "c. à soupe", n: "vinaigre de cidre" },
      { q: 2, u: "c. à café", n: "miel" },
      { q: 1, u: "c. à café", n: "harissa (à ajuster)" },
      { q: 1, u: "", n: "petite gousse d'ail râpée" },
      { n: "sel, poivre du moulin" }
    ],
    etapes: [
      { t: "Fouetter tous les ingrédients de la vinaigrette." },
      { t: "Torréfier les pignons à sec dans une poêle.", minuteur: 3 },
      { t: "Couper les pêches en quartiers et l'halloumi en tranches." },
      { t: "Griller l'halloumi à feu vif, 2 à 3 minutes par côté. Poivrer, sans saler.", minuteur: 5 },
      { t: "Dresser : roquette, pêches, halloumi, jambon en chiffonnade, pignons et basilic." },
      { t: "Arroser de vinaigrette, finir avec fleur de sel et poivre." }
    ]
  },
  {
    slug: "banana-bread-choco-noix",
    titre: "Banana bread",
    sousTitre: "chocolat et noix",
    categorie: "dessert", temps: 80, niveau: 1, personnes: 8,
    photo: "photos/banana-bread-choco-noix.jpg", coupDeCoeur: false, source: LIVRE,
    note: "Plus les bananes sont noires, meilleur il est. Le beurre noisette donne ce goût de biscuit.",
    ingredients: [
      { q: 4, u: "", n: "bananes bien mûres" },
      { q: 2, u: "", n: "œufs" },
      { q: 100, u: "g", n: "beurre" },
      { q: 150, u: "g", n: "cassonade (+ 2 c. à soupe pour finir)" },
      { q: 180, u: "g", n: "farine" },
      { q: 1, u: "c. à café", n: "bicarbonate" },
      { q: 1, u: "c. à café", n: "extrait de vanille" },
      { q: 1, u: "", n: "pincée de sel" },
      { q: 100, u: "g", n: "chocolat noir" },
      { q: 80, u: "g", n: "noix" }
    ],
    etapes: [
      { t: "Préchauffer le four à 170 °C, chaleur tournante. Chemiser un moule à cake." },
      { t: "Faire fondre le beurre jusqu'à ce qu'il blondisse et sente la noisette. Laisser tiédir." },
      { t: "Écraser 3 bananes. Y mélanger les œufs, le beurre noisette, 150 g de cassonade et la vanille." },
      { t: "Ajouter farine, bicarbonate et sel, puis le chocolat haché et les noix." },
      { t: "Verser dans le moule. Poser dessus la dernière banane coupée en deux dans la longueur et saupoudrer de cassonade." },
      { t: "Cuire 50 à 55 minutes. La lame d'un couteau doit ressortir sèche.", minuteur: 55 },
      { t: "Laisser tiédir 10 minutes avant de démouler.", minuteur: 10 }
    ]
  },
  {
    slug: "ile-flottante-caramel-beurre-sale",
    titre: "Île flottante",
    sousTitre: "caramel beurre salé",
    categorie: "dessert", temps: 45, niveau: 2, personnes: 4,
    photo: "photos/ile-flottante-caramel-beurre-sale.jpg", coupDeCoeur: false, source: LIVRE,
    note: "La crème anglaise est prête quand elle nappe la cuillère : un doigt passé dessus laisse une trace nette. À faire à l'avance, elle se sert bien froide.",
    ingredients: [
      { groupe: "Crème anglaise" },
      { q: 200, u: "g", n: "lait" },
      { q: 200, u: "g", n: "crème liquide" },
      { q: 4, u: "", n: "jaunes d'œufs" },
      { q: 60, u: "g", n: "sucre" },
      { q: 1, u: "", n: "gousse de vanille" },
      { q: 1, u: "", n: "pincée de sel" },
      { groupe: "Caramel" },
      { q: 50, u: "g", n: "sucre" },
      { q: 55, u: "g", n: "crème liquide" },
      { q: 30, u: "g", n: "beurre demi-sel" },
      { q: 1, u: "", n: "pincée de fleur de sel" },
      { groupe: "Blancs" },
      { q: 4, u: "", n: "blancs d'œufs" },
      { q: 30, u: "g", n: "sucre" },
      { q: 1, u: "", n: "pincée de sel" },
      { groupe: "Pour servir" },
      { n: "amandes effilées" }
    ],
    etapes: [
      { t: "Chauffer lait, crème et vanille fendue jusqu'au frémissement." },
      { t: "Blanchir les jaunes avec le sucre et le sel." },
      { t: "Verser le lait chaud en filet sur les jaunes en fouettant." },
      { t: "Remettre à feu doux et remuer sans cesse jusqu'à ce que la crème nappe la cuillère (82 °C). Ne pas faire bouillir." },
      { t: "Laisser refroidir, puis réserver au frais." },
      { t: "Caramel : faire fondre le sucre à sec jusqu'à une couleur ambrée. Hors du feu, verser la crème chaude en filet, puis le beurre en dés et la fleur de sel." },
      { t: "Monter les blancs avec le sel. Ajouter le sucre à mi-parcours et continuer jusqu'à ce qu'ils soient fermes." },
      { t: "Former des quenelles et les pocher dans l'eau frémissante, 1 minute par côté (ou 30 secondes au micro-ondes). Égoutter.", minuteur: 2 },
      { t: "Dresser : crème anglaise froide, une quenelle, du caramel et des amandes effilées." }
    ]
  },
  {
    slug: "tourte-poulet-miso",
    titre: "Tourte au poulet",
    sousTitre: "poireau, champignons et miso",
    categorie: "plat", temps: 65, niveau: 2, personnes: 4,
    photo: "photos/tourte-poulet-miso.jpg", coupDeCoeur: false, source: LIVRE,
    note: "Le miso et la sauce soja donnent une profondeur incroyable à une béchamel toute simple.",
    ingredients: [
      { q: 2, u: "", n: "pâtes feuilletées" },
      { q: 500, u: "g", n: "cuisses de poulet désossées" },
      { q: 1, u: "", n: "poireau" },
      { q: 300, u: "g", n: "champignons de Paris" },
      { q: 2, u: "", n: "gousses d'ail" },
      { q: 20, u: "g", n: "beurre" },
      { q: 20, u: "g", n: "farine" },
      { q: 40, u: "cl", n: "lait entier" },
      { q: 1, u: "", n: "œuf" },
      { q: 1, u: "c. à soupe", n: "miso" },
      { q: 0.5, u: "c. à café", n: "huile de sésame" },
      { q: 2, u: "c. à soupe", n: "sauce soja" },
      { n: "sel, poivre" }
    ],
    etapes: [
      { t: "Couper le poulet en morceaux. Émincer le poireau, les champignons et l'ail." },
      { t: "Dorer le poulet dans le beurre, puis le réserver.", minuteur: 5 },
      { t: "Dans la même poêle, faire revenir poireau, ail et champignons.", minuteur: 10 },
      { t: "Saupoudrer de farine et remuer 1 minute. Verser le lait petit à petit jusqu'à obtenir une sauce épaisse." },
      { t: "Ajouter miso, huile de sésame, soja et le poulet. Laisser épaissir, puis assaisonner.", minuteur: 5 },
      { t: "Préchauffer le four à 180 °C. Foncer le moule avec une pâte, verser la garniture." },
      { t: "Couvrir avec la seconde pâte, souder les bords et dorer à l'œuf battu." },
      { t: "Cuire 45 minutes.", minuteur: 45 }
    ]
  },
  {
    slug: "salade-concombres-riz-oeufs",
    titre: "Bol riz, concombre",
    sousTitre: "œufs mollets, sauce tahini-soja",
    categorie: "plat", temps: 25, niveau: 1, personnes: 4,
    photo: "photos/salade-concombres-riz-oeufs.jpg", coupDeCoeur: false, source: LIVRE,
    note: "Une mandoline donne des rondelles de concombre très fines, qui boivent mieux la sauce.",
    ingredients: [
      { q: 350, u: "g", n: "riz à sushi" },
      { q: 6, u: "", n: "œufs" },
      { q: 2, u: "", n: "concombres" },
      { q: 6, u: "c. à soupe", n: "sauce soja" },
      { q: 2, u: "c. à soupe", n: "vinaigre de riz" },
      { q: 3, u: "c. à soupe", n: "tahini" },
      { q: 4, u: "c. à soupe", n: "sésame torréfié" },
      { n: "flocons de piment, poivre" }
    ],
    etapes: [
      { t: "Rincer le riz jusqu'à ce que l'eau soit claire. Le mettre dans une casserole avec 1,2 fois son volume d'eau." },
      { t: "Porter à ébullition, couvrir et cuire à feu doux.", minuteur: 8 },
      { t: "Laisser reposer à couvert hors du feu, puis égrener.", minuteur: 10 },
      { t: "Plonger les œufs dans l'eau bouillante.", minuteur: 5.5 },
      { t: "Les refroidir dans l'eau très froide, puis les écaler." },
      { t: "Trancher les concombres en fines rondelles." },
      { t: "Mélanger soja, vinaigre, tahini, piment et poivre. Y mettre les concombres et le sésame." },
      { t: "Dans les bols : riz, concombres, œufs coupés en deux, un peu de sésame et de piment." }
    ]
  },
  {
    slug: "soupe-nouilles-aubergines-curry-vert",
    titre: "Soupe de nouilles",
    sousTitre: "aubergines rôties, curry vert",
    categorie: "plat", temps: 55, niveau: 2, personnes: 4,
    photo: "photos/soupe-nouilles-aubergines-curry-vert.jpg", coupDeCoeur: false, source: LIVRE,
    note: "Les aubergines rôties au soja peuvent se faire en avance. Les shiitakés se remplacent par des champignons de Paris.",
    ingredients: [
      { groupe: "Aubergines rôties" },
      { q: 2, u: "", n: "aubergines" },
      { q: 3, u: "c. à soupe", n: "sauce soja" },
      { q: 2, u: "", n: "gousses d'ail" },
      { q: 2, u: "c. à soupe", n: "huile de tournesol" },
      { groupe: "Nouilles" },
      { q: 400, u: "g", n: "nouilles" },
      { q: 2, u: "", n: "cébettes" },
      { q: 2, u: "", n: "échalotes" },
      { q: 150, u: "g", n: "shiitakés (ou champignons de Paris)" },
      { q: 2, u: "c. à soupe", n: "pâte de curry verte" },
      { q: 2, u: "", n: "gousses d'ail râpées" },
      { q: 40, u: "cl", n: "lait de coco" },
      { q: 50, u: "cl", n: "bouillon de légumes ou de volaille" },
      { q: 2, u: "c. à soupe", n: "sauce soja" },
      { q: 1, u: "c. à café", n: "vinaigre de riz" },
      { q: 1, u: "c. à soupe", n: "huile neutre" },
      { groupe: "Pour servir" },
      { q: 0.5, u: "", n: "botte de coriandre" },
      { q: 2, u: "c. à café", n: "jus de citron vert" },
      { n: "huile pimentée (facultatif)" }
    ],
    etapes: [
      { t: "Préchauffer le four à 220 °C. Couper les aubergines en cubes de 1 cm et les mélanger avec soja, ail et huile." },
      { t: "Rôtir 20 à 25 minutes en les retournant à mi-cuisson.", minuteur: 25 },
      { t: "Cuire les nouilles, puis les égoutter." },
      { t: "Dans une casserole huilée, faire revenir les champignons, le blanc des cébettes et les échalotes.", minuteur: 2 },
      { t: "Ajouter la pâte de curry et remuer 1 minute, puis l'ail et cuire encore 2 minutes.", minuteur: 3 },
      { t: "Verser lait de coco, bouillon, soja et vinaigre. Laisser frémir.", minuteur: 5 },
      { t: "Dans les bols : nouilles, bouillon, aubergines, champignons, vert de cébette, coriandre, citron vert et huile pimentée." }
    ]
  },
  {
    slug: "risotto-creme-petits-pois-chevre",
    titre: "Risotto",
    sousTitre: "crème de petits pois et chèvre frais",
    categorie: "plat", temps: 35, niveau: 2, personnes: 4,
    photo: "photos/risotto-creme-petits-pois-chevre.jpg", coupDeCoeur: false, source: LIVRE,
    note: "La crème de petits pois s'ajoute hors du feu, pour garder sa couleur bien verte.",
    ingredients: [
      { q: 320, u: "g", n: "riz à risotto" },
      { q: 1, u: "", n: "oignon jaune" },
      { q: 2, u: "", n: "gousses d'ail" },
      { q: 15, u: "cl", n: "vin blanc sec" },
      { q: 1.2, u: "L", n: "bouillon de légumes" },
      { q: 400, u: "g", n: "petits pois surgelés" },
      { q: 150, u: "g", n: "fromage de chèvre frais" },
      { q: 1, u: "", n: "citron (zeste et jus)" },
      { n: "huile d'olive, sel, poivre" },
      { groupe: "Pour servir" },
      { q: 50, u: "g", n: "chèvre frais" },
      { n: "menthe" },
      { q: 0.5, u: "", n: "citron (zeste)" },
      { n: "huile d'olive, fleur de sel" }
    ],
    etapes: [
      { t: "Cuire les petits pois dans l'eau bouillante salée. En garder une poignée.", minuteur: 3 },
      { t: "Mixer le reste avec le chèvre, le zeste et le jus de citron, sel et poivre." },
      { t: "Faire suer l'oignon et l'ail émincés dans l'huile d'olive." },
      { t: "Ajouter le riz et le nacrer en remuant.", minuteur: 2 },
      { t: "Déglacer au vin blanc." },
      { t: "Ajouter le bouillon chaud louche par louche, en attendant qu'il soit absorbé avant la suivante.", minuteur: 18 },
      { t: "Hors du feu, incorporer la crème de petits pois." },
      { t: "Servir avec les petits pois gardés, le chèvre émietté, la menthe, le zeste, un filet d'huile et la fleur de sel." }
    ]
  },
  /* ——— Manuel du cuisinier amateur ——— */
  {
    slug: "cookies-mi-cuits",
    titre: "Cookies mi-cuits",
    sousTitre: "chocolat noir et noisettes",
    categorie: "dessert", temps: 35, niveau: 2, personnes: 6,
    photo: "photos/cookies-mi-cuits.jpg", coupDeCoeur: false, source: MANUEL,
    note: "À commencer la veille : les boules passent la nuit au congélateur et cuisent encore congelées. C'est ce qui garde le cœur fondant.",
    ingredients: [
      { q: 125, u: "g", n: "beurre" },
      { q: 90, u: "g", n: "sucre blanc" },
      { q: 90, u: "g", n: "vergeoise" },
      { q: 1, u: "", n: "pincée de sel" },
      { q: 1, u: "c. à café", n: "vanille liquide" },
      { q: 1, u: "", n: "œuf" },
      { q: 230, u: "g", n: "farine" },
      { q: 200, u: "g", n: "chocolat noir" },
      { q: 30, u: "g", n: "noisettes" },
      { n: "fleur de sel" }
    ],
    etapes: [
      { t: "La veille, faire fondre le beurre." },
      { t: "Y mélanger les deux sucres, le sel, la vanille, puis l'œuf." },
      { t: "Ajouter la farine." },
      { t: "Incorporer le chocolat en gros morceaux et les noisettes concassées." },
      { t: "Former 6 grosses boules sur une plaque et les mettre au congélateur pour la nuit." },
      { t: "Le lendemain, cuire les boules encore congelées à 200 °C, chaleur tournante.", minuteur: 15 },
      { t: "Parsemer de fleur de sel à la sortie. À manger tièdes." }
    ]
  },
  {
    slug: "mousse-chocolat-huile-olive",
    titre: "Mousse au chocolat",
    sousTitre: "huile d'olive et fleur de sel",
    categorie: "dessert", temps: 40, niveau: 2, personnes: 6,
    photo: "photos/mousse-chocolat-huile-olive.jpg", coupDeCoeur: false, source: MANUEL,
    note: "La première cuillerée de blancs se mélange franchement pour détendre le chocolat. Le reste, tout en douceur. Prévoir 4 heures de froid.",
    ingredients: [
      { q: 300, u: "g", n: "chocolat noir" },
      { q: 200, u: "g", n: "crème liquide" },
      { q: 30, u: "g", n: "beurre" },
      { q: 4, u: "", n: "œufs" },
      { q: 50, u: "g", n: "sucre" },
      { n: "noisettes" },
      { n: "huile d'olive" },
      { n: "piment d'Espelette" },
      { n: "sel, fleur de sel" }
    ],
    etapes: [
      { t: "Faire fondre le chocolat au bain-marie." },
      { t: "Y ajouter la crème, le beurre, une pincée de sel et d'Espelette." },
      { t: "Séparer les œufs. Blanchir les jaunes avec le sucre. Monter les blancs en neige." },
      { t: "Verser les jaunes sucrés dans le chocolat, puis une première cuillerée de blancs en mélangeant vigoureusement." },
      { t: "Incorporer le reste des blancs délicatement, en soulevant la masse." },
      { t: "Réserver au frais au moins 4 heures.", minuteur: 240 },
      { t: "Torréfier les noisettes 5 minutes à 180 °C.", minuteur: 5 },
      { t: "Servir avec un filet d'huile d'olive, de la fleur de sel, des copeaux de chocolat et les noisettes." }
    ]
  },
  {
    slug: "tiramisu-speculoos",
    titre: "Tiramisu",
    sousTitre: "aux spéculoos",
    categorie: "dessert", temps: 30, niveau: 1, personnes: 6,
    photo: "photos/tiramisu-speculoos.jpg", coupDeCoeur: false, source: MANUEL,
    note: "À préparer la veille : 12 heures au frais, c'est ce qu'il faut pour que tout se tienne.",
    ingredients: [
      { q: 4, u: "", n: "œufs" },
      { q: 500, u: "g", n: "mascarpone" },
      { q: 130, u: "g", n: "sucre blanc" },
      { q: 20, u: "", n: "spéculoos" },
      { q: 30, u: "", n: "boudoirs" },
      { q: 20, u: "cl", n: "café (2 tasses)" },
      { q: 2, u: "c. à soupe", n: "cacao en poudre" },
      { q: 1, u: "", n: "pincée de sel" }
    ],
    etapes: [
      { t: "Séparer les blancs des jaunes." },
      { t: "Monter les blancs en neige avec le sel et 30 g de sucre." },
      { t: "Fouetter les jaunes avec le reste du sucre, puis le mascarpone." },
      { t: "Incorporer les blancs délicatement à la crème." },
      { t: "Préparer un café allongé. Y tremper les boudoirs et en tapisser le fond du plat." },
      { t: "Étaler un tiers de la crème, puis une couche de spéculoos trempés." },
      { t: "Encore un tiers de crème, une couche de boudoirs, puis le reste de la crème." },
      { t: "Filmer et laisser 12 heures au frais. Saupoudrer de cacao au moment de servir." }
    ]
  },
  {
    slug: "udons-miso-shiitakes",
    titre: "Udons miso",
    sousTitre: "shiitakés et crème",
    categorie: "plat", temps: 20, niveau: 1, personnes: 4,
    photo: "photos/udons-miso-shiitakes.jpg", coupDeCoeur: false, source: MANUEL,
    note: "Pour des udons du commerce, compter une minute de moins que le temps indiqué sur le paquet.",
    ingredients: [
      { q: 400, u: "g", n: "udons" },
      { q: 200, u: "g", n: "shiitakés" },
      { q: 30, u: "g", n: "beurre" },
      { q: 1, u: "c. à soupe", n: "miso blanc" },
      { q: 15, u: "cl", n: "crème liquide entière" },
      { q: 1, u: "", n: "gousse d'ail" },
      { n: "huile neutre" },
      { n: "poivre, piment d'Espelette" }
    ],
    etapes: [
      { t: "Porter une grande casserole d'eau salée à ébullition." },
      { t: "Couper les shiitakés." },
      { t: "Écraser à la fourchette le beurre avec le miso, du poivre et de l'Espelette." },
      { t: "Plonger les udons (8 à 9 minutes s'ils sont frais).", minuteur: 8 },
      { t: "Pendant ce temps, poêler les champignons à l'huile, puis ajouter le beurre miso." },
      { t: "Râper l'ail dans la poêle, ajouter une louche d'eau de cuisson et la crème." },
      { t: "Y mélanger les udons al dente et donner un tour de poivre." }
    ]
  },
  {
    slug: "pasta-alla-norcina",
    titre: "Pasta alla norcina",
    sousTitre: "saucisse, champignons et crème",
    categorie: "plat", temps: 30, niveau: 1, personnes: 4,
    photo: "photos/pasta-alla-norcina.jpg", coupDeCoeur: false, source: MANUEL,
    note: "Les pleurotes se remplacent très bien par des champignons de Paris.",
    ingredients: [
      { q: 400, u: "g", n: "mezze rigatoni" },
      { q: 350, u: "g", n: "pleurotes (ou champignons de Paris)" },
      { q: 2, u: "", n: "belles saucisses" },
      { q: 15, u: "cl", n: "vin blanc" },
      { q: 3, u: "c. à soupe", n: "crème fraîche (3 à 4)" },
      { q: 80, u: "g", n: "parmesan" },
      { q: 1, u: "", n: "gousse d'ail" },
      { q: 1, u: "", n: "oignon jaune" },
      { n: "huile d'olive, sel, poivre" }
    ],
    etapes: [
      { t: "Faire revenir l'oignon et l'ail émincés dans l'huile jusqu'à ce qu'ils soient translucides." },
      { t: "Ajouter la chair des saucisses et la colorer." },
      { t: "Ajouter les champignons hachés.", minuteur: 2 },
      { t: "Déglacer au vin blanc, puis ajouter la crème." },
      { t: "Laisser réduire quelques minutes et assaisonner.", minuteur: 4 },
      { t: "Cuire les pâtes al dente." },
      { t: "Mettre une louche d'eau de cuisson dans la sauce, puis les pâtes et le parmesan. Mélanger." },
      { t: "Servir avec encore du parmesan et du poivre." }
    ]
  },
  {
    slug: "nouilles-spicy-express",
    titre: "Nouilles spicy",
    sousTitre: "express, concombre et coriandre",
    categorie: "plat", temps: 10, niveau: 1, personnes: 2,
    photo: "photos/nouilles-spicy-express.jpg", coupDeCoeur: false, source: MANUEL,
    note: "Le dîner de 10 minutes. Avec un œuf au plat par-dessus, c'est encore mieux.",
    ingredients: [
      { q: 2, u: "", n: "sachets de nouilles instantanées" },
      { q: 1, u: "", n: "concombre" },
      { q: 0.5, u: "", n: "botte de coriandre" },
      { q: 4, u: "c. à soupe", n: "huile pimentée" },
      { q: 2, u: "c. à soupe", n: "sauce soja" },
      { q: 1, u: "c. à soupe", n: "sésame blond" },
      { q: 1, u: "c. à soupe", n: "sésame noir" }
    ],
    etapes: [
      { t: "Tailler le concombre en rondelles de biais de 2 mm, puis en bâtonnets." },
      { t: "Répartir dans les bols l'huile pimentée, le soja et le sésame." },
      { t: "Cuire les nouilles selon le paquet." },
      { t: "Verser une petite louche d'eau de cuisson dans chaque bol, puis les nouilles. Mélanger." },
      { t: "Finir avec le concombre, la coriandre, du sésame et un trait d'huile pimentée." }
    ]
  },
  {
    slug: "keftas-boulgour-tzatziki",
    titre: "Keftas",
    sousTitre: "boulgour tomate et salade d'herbes",
    categorie: "plat", temps: 50, niveau: 1, personnes: 4,
    photo: "photos/keftas-boulgour-tzatziki.jpg", coupDeCoeur: false, source: MANUEL,
    note: "La farce gagne à reposer quelques heures au frais. Servir avec un tzatziki.",
    ingredients: [
      { groupe: "Keftas" },
      { q: 500, u: "g", n: "bœuf haché" },
      { q: 1, u: "", n: "petit oignon jaune" },
      { q: 2, u: "", n: "gousses d'ail" },
      { q: 60, u: "g", n: "chapelure panko" },
      { q: 0.5, u: "", n: "botte de persil" },
      { q: 1, u: "c. à café", n: "cumin" },
      { q: 1, u: "c. à café", n: "coriandre moulue" },
      { q: 0.5, u: "c. à café", n: "piment d'Espelette" },
      { q: 1, u: "c. à café", n: "paprika" },
      { n: "1 généreuse pincée de sel" },
      { q: 0.5, u: "c. à café", n: "poivre noir" },
      { q: 1, u: "c. à café", n: "huile d'olive" },
      { groupe: "Boulgour" },
      { q: 200, u: "g", n: "boulgour" },
      { q: 15, u: "cl", n: "eau" },
      { q: 2, u: "c. à soupe", n: "concentré de tomates" },
      { q: 1, u: "c. à soupe", n: "huile d'olive" },
      { n: "sel" },
      { groupe: "Salade d'herbes" },
      { q: 20, u: "", n: "feuilles de menthe" },
      { q: 0.5, u: "", n: "botte de persil" },
      { q: 1, u: "", n: "botte d'aneth" },
      { q: 1, u: "", n: "petit piment" },
      { q: 1, u: "c. à soupe", n: "huile d'olive" },
      { q: 1, u: "c. à soupe", n: "vinaigre de vin" },
      { n: "sel, poivre" },
      { groupe: "Pour servir" },
      { n: "tzatziki" }
    ],
    etapes: [
      { t: "Mixer l'ail, le persil et l'oignon." },
      { t: "Mélanger avec la viande, la chapelure, les épices, le sel, le poivre et l'huile. Réserver quelques heures au frais." },
      { t: "Boulgour : porter l'eau à ébullition avec le concentré, le sel et l'huile. Hors du feu, verser le boulgour et couvrir.", minuteur: 15 },
      { t: "Laver et essorer les herbes, émincer le piment, assaisonner d'huile, de vinaigre, sel et poivre." },
      { t: "Former les boulettes (une cuillère à glace aide), puis les remettre au frais." },
      { t: "Griller les keftas au barbecue 3 à 4 minutes sans y toucher, puis 2 minutes de l'autre côté.", minuteur: 6 },
      { t: "Servir chaud avec le boulgour, la salade d'herbes et le tzatziki." }
    ]
  },
  {
    slug: "dahl-vert-lentilles",
    titre: "Dahl vert",
    sousTitre: "lentilles corail, épinards et coco",
    categorie: "plat", temps: 40, niveau: 1, personnes: 4,
    photo: "photos/dahl-vert-lentilles.jpg", coupDeCoeur: false, source: MANUEL,
    note: "La soupe verte mixée à part et ajoutée à la fin garde au dahl sa couleur. Avec des naans pour saucer.",
    ingredients: [
      { q: 250, u: "g", n: "lentilles corail" },
      { q: 250, u: "g", n: "lait de coco" },
      { q: 1, u: "", n: "oignon jaune" },
      { q: 2, u: "", n: "gousses d'ail" },
      { q: 2, u: "cm", n: "de gingembre" },
      { q: 2, u: "", n: "branches de céleri" },
      { q: 0.5, u: "", n: "poireau" },
      { q: 1, u: "", n: "piment vert (facultatif)" },
      { q: 2, u: "", n: "grosses poignées d'épinards" },
      { q: 1, u: "c. à café", n: "curry" },
      { q: 1, u: "c. à café", n: "garam masala" },
      { q: 1, u: "", n: "citron vert" },
      { q: 1, u: "", n: "bouquet de coriandre" },
      { q: 30, u: "cl", n: "bouillon" },
      { n: "huile d'olive, sel, poivre" },
      { n: "naans, pour servir" }
    ],
    etapes: [
      { t: "Ciseler l'oignon, émincer céleri et poireau, râper le gingembre et l'ail." },
      { t: "Mixer épinards, coriandre, piment, jus de citron vert, lait de coco, sel et poivre : c'est la soupe verte." },
      { t: "Dans une cocotte huilée, faire revenir oignon, ail et gingembre, puis poireau et céleri." },
      { t: "Quand c'est translucide, ajouter curry et garam masala." },
      { t: "Ajouter les lentilles rincées et le bouillon. Cuire en remuant.", minuteur: 15 },
      { t: "Verser la soupe verte et cuire encore.", minuteur: 10 },
      { t: "Servir avec des herbes et des naans." }
    ]
  },
  {
    slug: "aubergine-yaourt-beurre-pimente",
    titre: "Aubergine grillée",
    sousTitre: "crème de feta, beurre pimenté",
    categorie: "entree", temps: 40, niveau: 1, personnes: 2,
    photo: "photos/aubergine-yaourt-beurre-pimente.jpg", coupDeCoeur: false, source: MANUEL,
    note: "L'aubergine cuit entière, directement sur la plancha ou le barbecue, jusqu'à devenir fondante.",
    ingredients: [
      { q: 2, u: "", n: "aubergines" },
      { q: 3, u: "", n: "brins de coriandre" },
      { groupe: "Crème de feta" },
      { q: 200, u: "g", n: "feta" },
      { q: 150, u: "g", n: "yaourt grec" },
      { q: 1, u: "", n: "citron bio" },
      { q: 1, u: "c. à soupe", n: "huile d'olive" },
      { groupe: "Beurre pimenté" },
      { q: 2, u: "", n: "gousses d'ail" },
      { q: 25, u: "g", n: "beurre" },
      { q: 3, u: "c. à soupe", n: "pignons" },
      { q: 2, u: "c. à soupe", n: "sésame grillé" },
      { n: "piment d'Espelette, sel, poivre" }
    ],
    etapes: [
      { t: "Griller les aubergines entières à feu moyen, en les retournant.", minuteur: 30 },
      { t: "Mixer feta, yaourt, huile d'olive, jus de citron, sel et poivre." },
      { t: "Torréfier sésame et pignons, ajouter le beurre, l'ail haché, l'Espelette, sel et poivre." },
      { t: "Étaler la crème de feta, poser l'aubergine incisée et ouverte, napper de beurre chaud." },
      { t: "Finir avec le zeste du citron et la coriandre." }
    ]
  },
  {
    slug: "concombres-smashes",
    titre: "Concombres smashés",
    sousTitre: "huile pimentée express",
    categorie: "apero", temps: 40, niveau: 1, personnes: 4,
    photo: "photos/concombres-smashes.jpg", coupDeCoeur: false, source: MANUEL,
    note: "Le concombre écrasé (et pas coupé) accroche bien mieux la sauce. Attention, l'huile crépite en touchant les aromates.",
    ingredients: [
      { q: 2, u: "", n: "concombres" },
      { q: 1, u: "c. à soupe", n: "sauce soja" },
      { q: 0.5, u: "c. à café", n: "huile de sésame" },
      { q: 0.5, u: "", n: "citron vert" },
      { n: "sel fin" },
      { groupe: "Huile pimentée express" },
      { q: 2, u: "", n: "gousses d'ail râpées" },
      { q: 2, u: "c. à soupe", n: "sésame blond" },
      { q: 2, u: "c. à soupe", n: "sésame noir" },
      { q: 2, u: "cm", n: "de gingembre râpé" },
      { q: 1, u: "c. à soupe", n: "piment d'Espelette" },
      { q: 4, u: "cl", n: "huile de tournesol" },
      { q: 1, u: "", n: "pincée de sel" },
      { n: "poivre" }
    ],
    etapes: [
      { t: "Écraser les concombres au rouleau, sans les réduire en purée." },
      { t: "Les couper en biais en morceaux de 1,5 cm et les masser au sel dans une passoire.", minuteur: 25 },
      { t: "Dans un bol qui résiste à la chaleur, mélanger ail, sésame, gingembre, Espelette, sel et poivre." },
      { t: "Chauffer l'huile 5 minutes, puis la verser sur les aromates (ça crépite). Mélanger et laisser refroidir.", minuteur: 5 },
      { t: "Rincer et égoutter les concombres." },
      { t: "Les assaisonner d'huile pimentée, de soja, d'huile de sésame et de citron vert. Parsemer de sésame." }
    ]
  },
  {
    slug: "bourbon-infuse-cacahuete",
    titre: "Bourbon à la cacahuète",
    sousTitre: "infusé maison",
    categorie: "apero", temps: 5, niveau: 1, personnes: 1,
    photo: "photos/bourbon-infuse-cacahuete.jpg", coupDeCoeur: false, source: MANUEL,
    note: "Les quantités donnent une bouteille. Compter 3 semaines à 1 mois d'infusion. Parfait dans un Old Fashioned.",
    ingredients: [
      { q: 50, u: "cl", n: "bourbon" },
      { q: 250, u: "g", n: "cacahuètes non salées, non grillées" }
    ],
    etapes: [
      { t: "Mettre les cacahuètes dans un pot hermétique et les recouvrir de bourbon." },
      { t: "Laisser infuser à l'abri de la lumière, à température stable, 3 semaines à 1 mois." },
      { t: "Filtrer et mettre en bouteille. Garder à l'abri de la lumière." },
      { t: "Servir frais, avec un glaçon ou en cocktail." }
    ]
  },
  {
    slug: "pop-corn-caramel-beurre-sale",
    titre: "Pop-corn",
    sousTitre: "caramel beurre salé",
    categorie: "apero", temps: 15, niveau: 1, personnes: 4,
    photo: "photos/pop-corn-caramel-beurre-sale.jpg", coupDeCoeur: false, source: MANUEL,
    note: "Étaler le pop-corn sur une plaque juste après l'avoir enrobé, sinon il fait un bloc.",
    ingredients: [
      { q: 80, u: "g", n: "maïs à pop-corn" },
      { q: 2, u: "c. à soupe", n: "huile végétale" },
      { q: 80, u: "g", n: "sucre" },
      { q: 1, u: "c. à soupe", n: "beurre salé" },
      { n: "fleur de sel" }
    ],
    etapes: [
      { t: "Chauffer l'huile et le maïs dans une casserole couverte, jusqu'à ce que les grains n'éclatent plus." },
      { t: "Faire brunir le sucre à sec dans une poêle." },
      { t: "Ajouter le beurre salé et mélanger 1 minute.", minuteur: 1 },
      { t: "Verser sur le pop-corn et bien enrober." },
      { t: "Étaler sur une plaque, saupoudrer de fleur de sel et laisser refroidir." }
    ]
  },
  {
    slug: "mayak-gyeran",
    titre: "Mayak gyeran",
    sousTitre: "œufs marinés au soja",
    categorie: "entree", temps: 15, niveau: 1, personnes: 2,
    photo: "photos/mayak-gyeran.jpg", coupDeCoeur: false, source: MANUEL,
    note: "Six heures de marinade minimum, douze c'est encore mieux. Couper les œufs dans la largeur : le jaune reste bien au centre.",
    ingredients: [
      { q: 4, u: "", n: "œufs" },
      { q: 1, u: "c. à café", n: "miel" },
      { q: 10, u: "cl", n: "sauce soja" },
      { q: 10, u: "cl", n: "eau" },
      { q: 1, u: "c. à café", n: "sésame noir" },
      { q: 1, u: "c. à café", n: "sésame blond" },
      { q: 1, u: "", n: "gousse d'ail" },
      { q: 1, u: "", n: "cébette" },
      { q: 1, u: "", n: "piment (facultatif)" },
      { n: "riz cuit, pour servir" }
    ],
    etapes: [
      { t: "Cuire les œufs dans l'eau bouillante.", minuteur: 5.5 },
      { t: "Les plonger dans l'eau glacée, puis les écaler une fois froids." },
      { t: "Mélanger soja, eau, miel, sésame, et l'ail, la cébette et le piment finement coupés." },
      { t: "Immerger les œufs dans la marinade. Laisser au frais au moins 6 heures." },
      { t: "Couper les œufs en deux, les poser sur du riz chaud et arroser de marinade." }
    ]
  },
  {
    slug: "toast-champignons-oeuf-poche",
    titre: "Toast champignons",
    sousTitre: "ricotta et œuf poché",
    categorie: "entree", temps: 15, niveau: 1, personnes: 1,
    photo: "photos/toast-champignons-oeuf-poche.jpg", coupDeCoeur: false, source: MANUEL,
    note: "Pour l'œuf poché : un tourbillon dans l'eau vinaigrée, on y casse l'œuf au centre, et c'est tout.",
    ingredients: [
      { q: 100, u: "g", n: "pleurotes" },
      { n: "huile d'olive, beurre" },
      { q: 1, u: "", n: "gousse d'ail" },
      { q: 1, u: "", n: "œuf" },
      { q: 1, u: "c. à soupe", n: "vinaigre blanc" },
      { q: 1, u: "", n: "belle tranche de pain de campagne" },
      { q: 1, u: "c. à soupe", n: "ricotta" },
      { n: "cerfeuil" },
      { n: "piment d'Espelette, sel, poivre" }
    ],
    etapes: [
      { t: "Griller le pain dans une poêle beurrée." },
      { t: "Poêler les pleurotes dans l'huile et le beurre. Râper l'ail par-dessus en fin de cuisson, saler, poivrer." },
      { t: "Porter de l'eau à frémissement avec le vinaigre. Créer un tourbillon et y casser l'œuf.", minuteur: 2 },
      { t: "Le sortir à l'écumoire et le passer dans l'eau glacée." },
      { t: "Étaler la ricotta sur la tartine. Sel, poivre, Espelette, un filet d'huile." },
      { t: "Ajouter les champignons, le cerfeuil, puis l'œuf poché." }
    ]
  }
];
