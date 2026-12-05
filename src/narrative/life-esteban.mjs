// Esteban Valdés — il regarde le concret avant de parler de ce qu'il ressent ; l'humour sec lui sert de cadre.
import {L,M} from "./life-kit.mjs";

export const scenes=[
 L("Le pigeon critique","Un pigeon se pose sur l’appui de la fenêtre et inspecte le tirage affiché avec un sérieux inquiétant.",
  "Ne bougez pas. Il vient chaque matin, passe devant mes tirages en revue, et n’en aime aucun.",
  "Hier, il a tourné le dos à un portrait qui m’avait pris trois jours. Je commence à lui trouver du goût. Vous pensez que je devrais l’écouter ?",[
  ["Il a peut-être raison. Montrez-moi le portrait.","Regardez comme il boude. Je croyais que c’était la lumière. C’est l’œil gauche du modèle, qui n’est pas net.","Un pigeon a repéré en dix secondes ce que mon assistant n’a pas osé dire en trois jours.","avis-franc"],
  ["Les pigeons manquent de culture photographique.","Vous êtes dur avec lui. Je le soupçonne d’avoir fréquenté les Beaux-Arts, côté corniche.","Il a quand même laissé une trace sur l’appui. Je l’appelle sa signature.","humour-sec"],
  ["Proposez-lui un contrat.","Une croûte de pain par critique, ça se négocie. Je vais lui envoyer mon agent.","Je n’ai pas d’agent. Mais s’il signe une exclusivité, c’est vous qui lui expliquerez.","contrat-pigeon"]],{loc:["atelier","gallery","jetty"]}),
 L("La commande impossible",null,
  "Un client m’a demandé hier un portrait d’entreprise « où l’on sent la vie, mais sans les cernes ».",
  "J’ai proposé de photographier ses cernes avec une lumière flatteuse. Il a pris peur. Qu’auriez-vous répondu ?",[
  ["Qu’un visage sans cernes ressemble à un catalogue.","J’ai dit à peu près ça, avec plus de politesse et un reflet dans mes lunettes qui me trahissait.",null,"sans-retouche"],
  ["Que je les aurais retouchés, discrètement.","Moi aussi, au début. Maintenant je les laisse, avec une lumière douce. Ce sont eux qui racontent la semaine.",null,"retouche"],
  ["Que je lui aurais conseillé de dormir.","Il m’a répondu qu’il n’avait pas le temps. J’ai répondu qu’il n’avait pas le temps de ne pas dormir. Il a versé l’acompte.",null,"conseil-sommeil"]]),
 L("Le trépied récalcitrant","Le trépied se replie lentement sur lui-même, avec la dignité d’un parapluie vaincu par le vent.",
  "Ne dites rien. Il fait ça uniquement quand j’ai du public.",
  "On me l’a vendu comme « indestructible ». Quel objet vous a trahi avec le plus de style ?",[
  ["Un parapluie. Il se retourne dès qu’il pleut vraiment.","Il choisit son moment. Ce sont toujours les mêmes qui lâchent quand on se croit à l’abri.",null,"parapluie"],
  ["Un réveil qui sonne à l’heure, mais pas la mienne.","Un traître honnête. Le mien sonne très bien. C’est moi qui négocie avec lui, et je perds.",null,"reveil"],
  ["Aucun. Je m’entends très bien avec les objets.","Je vous crois. Mais je réserve mon jugement jusqu’à ce que vous touchiez au trépied.",null,"doue-objets"]],{loc:["beach","jetty","atelier","gallery"]}),
 L("Deux portraits, une dispute",null,
  "Raven et Noah se sont disputés hier devant mon mur, pour savoir quelle photo je devais accrocher. Ils se sont mis d’accord sur aucune.",
  "J’ai fini par accrocher les deux, côte à côte. Ils ne se parlent plus que par regards. Vous trancheriez comment ?",[
  ["Je laisserais les deux, ils se regarderont à tour de rôle.","Ils se regardent déjà. L’un a l’air de s’excuser, l’autre d’attendre qu’on s’excuse. C’est ma meilleure installation.",null,"deux-portraits"],
  ["Je demanderais l’avis d’un tiers neutre.","Je cherche quelqu’un de neutre depuis dix minutes. À Lunéa, ça n’existe pas, tout le monde a déjà une opinion sur mes murs.",null,"tiers-neutre"],
  ["Je cacherais les deux en disant que le mur est en travaux.","Un mur en travaux. J’aime. Personne n’ose contredire quelqu’un qui tient une perceuse.","Je n’ai pas de perceuse. Mais je vais en emprunter une, par principe.","mur-travaux"]],{loc:["atelier","gallery"]}),
 L("Le café sans compromis",null,
  "On me reproche mon café comme une insulte. « Du goudron », paraît-il. J’en suis fier.",
  "Je le bois noir, amer, sans sucre ni excuses. Vous voulez goûter, ou vous préférez vivre sans ce souvenir ?",[
  ["Je goûte. Du courage.","Respect. Pas de grimace avant trois secondes, c’est le règlement.","Deux secondes et demie. Je note, je ne dis rien.","courage-cafe"],
  ["Je préfère vivre sans.","Sage. Noah dit la même chose, avec plus de douceur et une pâtisserie pour faire passer le refus.",null,"sans-cafe"],
  ["Avec beaucoup de lait, alors.","Il y a des mots que je laisse à la porte de l’atelier. Je vous sers un verre d’eau, au cas où.",null,"cafe-lait"]],{loc:["atelier","cafe","gallery"],per:[0,1]}),
 L("La photo de groupe impossible","Quarante personnes, un trépied et une grand-mère de quatre-vingts ans qui dit à tout le monde de se redresser.",
  "Je photographie une famille entière dimanche. Dont trois membres qui ne se parlent plus. Je suis payé pour qu’ils sourient ensemble.",
  "On m’a donné la consigne suivante : « qu’ils aient l’air heureux ». Comment fait-on pour que des gens se supportent le temps d’un clic ?",[
  ["Une blague au dernier moment.","La technique du faux clic : je dis « c’est fini », ils respirent, et c’est là que je prends.",null,"faux-clic"],
  ["Je promettrais des crêpes.","Les crêpes marchent mieux que la déontologie. J’ai déjà obtenu un sourire sincère de la part d’un notaire grâce à elles.",null,"crepes"],
  ["Je ferais semblant de partir.","Ils se précipitent tous pour me rappeler. Et dans leur précipitation, ils se touchent. Voilà pour la photo de famille.",null,"faux-depart"]],{loc:["atelier","gallery","beach"]}),
 L("Le jour sans lumière",null,
  "Jour sans lumière. Je regarde le ciel comme un client qui hésite devant une carte.",
  "J’ai deux options : travailler dans le gris ou aller me plaindre à quelqu’un. J’ai choisi la deuxième. Vous êtes disponible ?",[
  ["Plaignez-vous, j’écoute.","Voilà. Le ciel est plat comme une feuille. Les gens aussi. Personne ne dit qu’en gris, les visages disent la vérité.",null,"ciel-gris"],
  ["Travaillons dans le gris, alors.","Ça, c’est une idée. On cherche des visages fatigués qui n’ont pas peur de l’être.",null,"travail-gris"],
  ["Allons chercher une éclaircie.","Il y a une fenêtre à l’est, au premier étage de la gare. La lumière y tombe comme dans un tableau qu’on n’aurait pas payé.",null,"eclaircie"]],{per:[0,1]}),
 L("La liste d’une vie","Esteban sort un carnet à la couverture molle, plié en deux, dont la tranche est brune de manipulations.",
  "J’ai une liste depuis l’adolescence : ce que je veux photographier avant de mourir. Il y a un phare, un orage et « la tête que fait quelqu’un qui comprend ».",
  "Je n’ai jamais barré la dernière ligne. Si vous deviez en ajouter une, ce serait quoi ?",[
  ["Un lever de soleil sans personne.","Facile. J’y vais tous les matins. Il y manque seulement un témoin.",null,"lever-soleil"],
  ["Quelqu’un qui se croit seul et qui rit.","Alors le déclencheur sur silencieux. Bonne idée, c’est cruel et délicat à la fois.",null,"rire-secret"],
  ["Votre propre portrait, pris par quelqu’un d’autre.","Personne ne m’a jamais photographié sans que je voie l’objectif. Je vais y penser avec une certaine panique.",null,"portrait-lui"]],{min:"familiar"}),
 L("Une valise à moitié faite",null,
  "Une femme m’a demandé dans le train combien de valises emportait un homme comme moi. J’ai répondu : une seule, mais elle est toujours à moitié faite.",
  "C’est sorti tout seul, et ça m’a surpris en le disant. Vous, vous partez facilement ?",[
  ["Je préfère rester là où je me sens bien.","Voilà qui m’intrigue. Je ne sais pas ce que ça fait, d’être sûr de rester.",null,"rester"],
  ["Je pars souvent, mais toujours pour revenir.","C’est ce que je cherche, je crois. Des départs qui ont un retour.",null,"partir-revenir"],
  ["Ça dépend de qui m’attend.","C’est la meilleure réponse que j’aie entendue depuis longtemps. Je la garde comme une pellicule.",null,"qui-attend"]],{min:"familiar",per:[1,2,3]}),
 L("Le tiroir qui ferme à clé",null,
  "Tu sais ce qui est ridicule ? J’ai posé un cadenas sur un tiroir dont je suis le seul à avoir la clé.",
  "C’est pour me protéger de moi-même. Je ne sais pas si ça marche, ou si ça fait de moi un cas clinique.",[
  ["On ferme parfois ce qu’on ne veut pas regarder.","Oui. Mais ça ne règle pas le problème, ça le range en hauteur.",null,"ranger-haut"],
  ["Tu me le montreras quand tu voudras.","Tu es patient. J’en suis presque irrité.","Disons que ça fait du bien d’être irrité par quelqu’un qui ne force pas.","patience"],
  ["Je peux garder la clé, si tu veux.","Tu me proposes de te confier mon seul secret. Je vais devoir réfléchir à la manière de refuser en étant touché.",null,"garder-cle"]],{min:"close",loc:["atelier"]}),
 L("Ce que vous faites de vos mains",null,
  "La semaine dernière, on m’a demandé ce que je faisais de mes mains quand je n’avais pas d’appareil. J’ai bafouillé quelque chose sur les poches.",
  "J’ai trouvé la réponse après. Je les tends. Aux gens, aux portes, aux rampes. Et vous, c’est quoi, votre premier réflexe ?",[
  ["Je range. Toujours quelque chose à ranger.","Quelqu’un qui range, c’est quelqu’un qui veut que ça tienne. Je préfère ça aux gens qui font du bruit.",null,"ranger"],
  ["Je dessine dans les marges.","Alors il faut que je voie ces marges. Il y a plus de vérité dans une marge que sur la plupart de mes tirages.",null,"marges"],
  ["Je triture ce que je peux.","Un stylo, un bouton, un fil. Bien. Je préfère les mains qui avouent à celles qui posent.",null,"triturer"]],{min:"familiar",loc:["atelier","beach","gallery","cafe"]})
];

export const sms=[
 M("salle-attente","Je suis chez le médecin. La salle d’attente a un tableau si laid que je lui trouve du charme. Je fais quoi ?",[
  ["Photographiez-le.",["Fait.","Il me regarde encore. Je crois que c’est réciproque."]],
  ["Faites semblant de l’aimer.","C’est ce que je fais depuis vingt minutes. Il commence à me convaincre."],
  ["Changez de salle.","Trop tard, on vient de m’appeler. Le tableau a gagné."]]),
 M("reflet","Un reflet de lampadaire dans une flaque. Je n’ai rien d’autre à dire, mais je tenais à ce que quelqu’un le sache.",[
  ["Envoyez-le-moi.","Je préfère vous le montrer. Les écrans aplatissent tout, même les lampadaires."],
  ["Vous prévenez tout le monde ?","Seulement ceux qui répondent. Ça fait quatre personnes à Lunéa. Vous en êtes."]]),
 M("avant-garde","J’ai envoyé une photo floue à mon assistant. Il m’a répondu « avant-garde ». Je ne sais pas si c’est un compliment.",[
  ["Probablement un compliment.","Alors je l’encadre. Si c’est une insulte, au moins elle est bien montée."],
  ["C’est de la diplomatie.","Je suis un grand admirateur de la diplomatie. Surtout celle qui m’épargne."]]),
 M("cafe-vanille","Quelqu’un m’a offert un café vanille caramel. Je l’ai bu. Je veux que vous le sachiez, au cas où il y aurait un procès.",[
  ["Je témoignerai en votre faveur.","Merci. Je plaiderai la légitime défense : c’était poli."],
  ["Vous avez bien fait de survivre.","Cela n’a pas été simple. Il m’est resté un goût de dessert dans la gorge jusqu’au déjeuner."],
  ["Je ne le dirai à personne.",["Parfait.","Surtout pas à Raven. Elle encadrerait le gobelet."]]],{min:"familiar"}),
 M("train-rate","Je viens de rater mon train de dix secondes. Le contrôleur m’a regardé comme si j’avais trahi l’horaire.",[
  ["Dix secondes, c’est presque à l’heure.","Je lui ai dit. Il a répondu que presque, ça n’existait pas dans un horaire. Je m’incline."],
  ["Prenez le suivant en photo.","C’est ce que je fais. Le quai est vide et très beau. Il paraît que c’est ça, la sagesse."]],{per:[0,1]}),
 M("nuit-fixateur","Je développe, il est tard. L’odeur du fixateur me rend poétique et un peu bête. Vous dormez ?",[
  ["Pas encore. Soyez poétique.","« La nuit est un révélateur à qui personne n’a demandé son avis. » C’est mauvais. Je le garde."],
  ["Je dors, laissez-moi.","Pardon. Je m’en vais parler au bac de révélateur. Il me comprend."]],{per:[2,3]}),
 M("mariage","On m’a commandé un mariage. J’ai demandé s’il y aurait du soleil. Le marié m’a répondu : « on a prévu de l’intimité ».",[
  ["C’est un plan intéressant.","J’ai demandé si je devais photographier l’intimité. Il a dit non. J’ai donc un contrat d’une intégrité douteuse."],
  ["Il faut bien que quelqu’un y pense.",["Oui.","Je vais photographier les invités qui font semblant de ne pas regarder. C’est là que se cachent les vraies émotions."]]]),
 M("bonjour-baie","Je regarde la baie. Elle est de bonne humeur ce matin. Je voulais que quelqu’un le sache.",[
  ["Merci de me prévenir.","Je ferai le point demain. Elle est capricieuse, il faut la suivre."],
  ["Dites-lui bonjour de ma part.","Je lui ai dit. Elle a répondu par une vague. Je crois que c’était un oui."]],{repeat:20,p:1}),
 M("promesse-restee","Vous m’avez demandé si je restais longtemps à Lunéa. Je n’ai pas su répondre. Ça m’agace d’y repenser.",[
  ["Vous pouvez répondre maintenant.",["Je ne sais toujours pas.","Mais j’ai arrêté de regarder les horaires de train. C’est un début."]],
  ["Ne vous pressez pas.","Merci. C’est une manière douce de ne pas me lâcher. Je vais y réfléchir sur un banc."]],{min:"familiar",p:4}),
 M("lune-atelier","Tu dors ? Non, ne réponds pas, je suis idiot. Je voulais juste dire que la lune est belle depuis l’atelier.",[
  ["Je regarde la même.",["Alors on est deux à regarder la même chose depuis deux fenêtres.","Je n’ai jamais trouvé ça aussi simple."]],
  ["Retourne développer.","Tu as raison. Mais je garde la lune. Elle est dans mon cadre, ça compte comme du travail."],
  ["Tu es romantique, tard le soir.","Je suis surtout fatigué. Mais pas seulement fatigué, tu as raison de le souligner."]],{min:"close",per:[3],p:5}),
 M("chat-absent","J’ai pris en photo un chat. Il est parti au moment du déclic. J’ai donc une belle image d’un trottoir vide. Je l’ai appelée « Absence ».",[
  ["Exposez-la.","Ce serait mon meilleur tirage. Et le plus économique."],
  ["Quel titre !","Il s’est imposé dès que j’ai vu le trottoir. J’ai passé dix minutes à me croire profond."]]),
 M("vernissage-vendredi","Vendredi, atelier ouvert. Du vin tiède, des gens qui parlent de la lumière d’un air grave. Venez : vous serez la seule personne à rire au bon moment.",[
  ["J’en suis.","Parfait. Je vous réserve le coin où le vin est le moins tiède. Disons le moins tragique."],
  ["Je viendrai pour le vin.","Honnêteté rare. Je l’indiquerai sur l’invitation : « présence d’un buveur de bonne foi »."],
  ["Je serai témoin de la gravité.","Rédigez votre déposition à l’avance. Elle sera lue à voix haute."]],{p:4,min:"familiar"})
];
