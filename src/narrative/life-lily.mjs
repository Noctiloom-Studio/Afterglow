// Lily Andersen — elle choisit ses mots avec soin, s'interrompt, et laisse aux silences le temps d'exister.
import {L,M} from "./life-kit.mjs";

export const scenes=[
 L("Le livre bleu",null,
  "Quelqu’un est venu me demander « le livre bleu, vous savez, avec une histoire dedans ».",
  "J’ai proposé quarante-trois titres. Aucun n’était le bon. Il est reparti en disant qu’il reviendrait quand il s’en souviendrait. Que lui auriez-vous conseillé ?",[
  ["Un dictionnaire, il y a des histoires partout.","Ce serait presque élégant. Je lui en glisserai un avec un mot dedans : « pour retrouver le livre bleu, commencez par le mot bleu ».",null,"dictionnaire"],
  ["Le premier roman bleu qui vous tombe sous la main.","Ça, c’est une méthode. Je me suis levée, j’ai pris le plus bleu. Il est de la même couleur, au moins.",null,"roman-bleu"],
  ["Lui demander de revenir avec un indice.","Il en a donné un en partant : « il y a une dame, et un bateau ». Ça restreint à peine à deux mille titres. Mais je suis ravie.",null,"indice"]],{loc:["books"]}),
 L("Une pluie de miettes","Un livre rendu s’ouvre sur une pluie de miettes. Lily le tient à bout de bras, avec la solennité d’une archéologue.",
  "Le lecteur a écrit en marge : « excellent croissant, p. 112 ».",
  "C’est la première fois qu’un livre me revient avec un avis sur autre chose que son contenu. Vous diriez que c’est de la critique littéraire ou de la gourmandise ?",[
  ["De la critique. Il a juste changé de média.","Alors je l’archive. Rayon « critiques comestibles ». C’est une catégorie qui manquait.",null,"critique"],
  ["De la gourmandise. Soyons honnêtes.","Honnêtes, oui. Je lui ai répondu en marge : « page 113, le thé est meilleur ». Il est revenu vérifier.",null,"gourmandise"],
  ["Les deux. Il a lu avec appétit.","Lire avec appétit… je note la formule. Je la mettrai sur un marque-page, juste pour le plaisir de la voir.",null,"appetit"]],{loc:["books"]}),
 L("La guerre des marges",null,
  "Deux lecteurs s’écrivent dans les marges d’un même exemplaire d’occasion. Ils ne se connaissent pas. Hier : « Vous avez tort, p. 31 ». Aujourd’hui : « Vous ne comprenez rien, p. 31 ».",
  "C’est le plus beau débat de la librairie, et les deux protagonistes ne se sont jamais vus. Vous leur répondriez ?",[
  ["J’ajouterais une troisième voix.","J’ai déjà essayé. J’ai écrit : « Vous êtes tous les deux fascinants ». Ils ont chacun souligné le mot « fascinants », sans rien dire.",null,"troisieme-voix"],
  ["Je les présenterais l’un à l’autre.","Ce serait comme séparer deux orages. Mais je suis tentée de leur organiser une soirée, avec thé et passages cochés au crayon.",null,"presenter"],
  ["Je laisserais la discussion vivre sans moi.","Je crois que c’est ce que je fais. Ça demande de la discipline. Je ne regarde qu’une fois par jour.",null,"laisser-vivre"]],{loc:["books"]}),
 L("Une belle erreur",null,
  "Un client m’a cité « Être ou ne pas être, voilà la question » en l’attribuant à un philosophe grec. J’ai souri en prenant un air profond.",
  "Je me suis demandé si je devais le corriger. Parfois une belle erreur éclaire mieux que la bonne source. Quel est votre avis ?",[
  ["Corrigez-le gentiment.","Je l’ai fait, mais à la fin. Il a dit : « Alors c’est encore plus fort ». Je n’ai rien trouvé à répondre.",null,"corriger"],
  ["Laissez-lui sa belle erreur.","Il est reparti plus léger. Ça a plus de valeur que dix références exactes, ce soir.",null,"belle-erreur"],
  ["Citez-lui votre propre erreur.","J’en ai une. Longtemps, j’ai cru que « mélancolie » s’écrivait avec un « h ». Je me sens nettement moins seule maintenant.",null,"propre-erreur"]],{loc:["books","cafe"]}),
 L("Le renard et la théière","Un marque-page en forme de renard glisse d’un rayonnage et atterrit dans la tasse de thé de Lily.",
  "Il n’est pas mort. Seulement très humide.",
  "Je crois qu’il faisait semblant pour que je le range à côté de la théière. Vous croyez que les marque-pages ont une vie sociale ?",[
  ["Oui, et ils votent.","Alors j’ai eu une élection tacite, hier : trois marque-pages candidats, un panier qui a gagné. Je n’ai pas compté les bulletins.",null,"votent"],
  ["Non, mais vous leur en inventez une.","C’est possible. Mais j’aime mieux croire qu’ils s’ennuient quand on ne les ouvre pas.",null,"invente"],
  ["Ils sont plutôt discrets, je pense.","Discrets, oui. Ils ne parlent qu’aux lecteurs patients. Je crois que c’est un secret de métier.",null,"discrets"]],{loc:["books"],per:[0,1]}),
 L("Des silences qui comptent",null,
  "Il y a des silences que je ne comble pas. Je laisse faire, comme on laisse une page respirer.",
  "Un client est resté dix minutes sans parler, un livre à la main. Il a fini par dire « merci » et il est parti. Je ne saurai jamais ce qu’il a trouvé. Vous aimez les silences, vous ?",[
  ["Quand ils sont partagés.","C’est ce que je préfère aussi. Se taire ensemble, c’est une conversation qui n’a pas besoin de mots.",null,"silence-partage"],
  ["Je préfère les remplir un peu.","C’est une autre façon d’aimer l’autre : lui laisser de la place avec des mots. Vous avez de la chance, vous.",null,"remplir"],
  ["Ça dépend avec qui.","Oui. Avec certaines personnes, un silence est un cadeau. Avec d’autres, il faut parler vite. Je pense à qui est qui.",null,"selon-qui"]],{loc:["books","cafe","beach","garden"]}),
 L("Un manuscrit de mille pages",null,
  "Quelqu’un m’a proposé son manuscrit. Mille pages. Sans ponctuation. Avec une dédicace à son chien.",
  "Je lui ai promis de le lire avec attention. J’en suis à la troisième ligne depuis hier. Comment dit-on à quelqu’un qu’il a besoin d’un point ?",[
  ["Avec une virgule, pour commencer.","J’aime cette douceur. Une virgule, c’est un point qui n’a pas encore décidé de s’arrêter.",null,"virgule"],
  ["En lui offrant un guide de ponctuation.","J’en ai un, avec des couvertures qui ont l’air sérieuses. Je le glisserai dans le paquet comme un cadeau d’anniversaire.",null,"guide"],
  ["En lisant d’abord à haute voix.","Ce serait l’épreuve du souffle. Je pourrais lire sans reprendre ma respiration jusqu’à devenir bleue. Je vais essayer en petit.",null,"voix-haute"]],{min:"familiar",loc:["books"]}),
 L("La pile qui s’effondre","Une pile de cinquante romans s’effondre avec un grondement sourd. Lily reste immobile, un livre en équilibre sur la tête.",
  "Ne riez pas. Je compte jusqu’à dix, puis je ris la première.",
  "Vous croyez que les livres tombent pour qu’on les relise ?",[
  ["Oui. C’est leur façon de se faire remarquer.","Alors les cinquante ont bien joué. Je vais les relire dans l’ordre où ils sont tombés, ce sera une aventure.",null,"se-faire-remarquer"],
  ["Non. C’est de la gravité.","Une explication prévisible. Les livres ne suivent pas la gravité, ils suivent leur intrigue.",null,"gravite"],
  ["Je crois que vous avez besoin d’aide pour ranger.","Oui. Tenez celui-ci. Voilà. Il ne vous a pas fait de reproche. Vous êtes engagé.",null,"aide-ranger"]],{loc:["books"]}),
 L("Le thé qu’on oublie",null,
  "Je laisse toujours mon thé refroidir. J’appelle ça une méthode. C’est plutôt une distraction.",
  "Il y a un moment où le thé devient une rivière tiède et je le bois quand même, par politesse envers moi-même. Et vous, vous le buvez comment ?",[
  ["Brûlant. Je n’ai aucune patience.","Les brûlants m’intriguent. Vous gardez la langue en mauvais état et la conscience tranquille.",null,"brulant"],
  ["Tiède, comme vous.","Voilà qui nous rapproche. Deux personnes qui oublient leur tasse, ça fait une bibliothèque de plus.",null,"tiede"],
  ["Je m’en sers surtout pour réfléchir.","Alors on boit le même thé. Le mien est juste plus froid que le vôtre.",null,"reflechir"]],{loc:["books","cafe","garden"]}),
 L("Le quatrième livre",null,
  "Je t’ai mis de côté trois livres. Enfin, quatre. Le quatrième est un faux prétexte.",
  "Un prétexte pour que tu reviennes demain. Je te le dis pour que tu ne sois pas pris au piège.",[
  ["Je reviendrai sans prétexte.","Alors le quatrième livre n’a plus de raison d’être. Je le garde pour moi, il est très bien.",null,"sans-pretexte"],
  ["Le piège est charmant.","Je sais. J’ai pensé à la reliure.",null,"piege-charmant"],
  ["Quel est le titre du quatrième ?","Il n’en a pas encore. Je compte sur toi pour qu’on le baptise ensemble.",null,"quatrieme-titre"]],{min:"close",loc:["books"]})
];

export const sms=[
 M("livre-bleu","Un client cherche toujours « le livre bleu ». J’ai passé vingt minutes à comprendre qu’il parlait peut-être d’un dictionnaire. Vous croyez que j’ai le droit d’être fière ?",[
  ["Absolument.","Merci. Je vais m’autoriser une demi-heure de fierté, avec du thé."],
  ["Offrez-lui un dictionnaire.","Je l’ai fait. Il a ouvert à la lettre B. Il a eu l’air de comprendre quelque chose."]]),
 M("miettes","On m’a rendu un livre avec une trace de beurre à la page 112. J’ai décidé de la considérer comme une annotation.",[
  ["C’est une annotation gourmande.","Je vais la classer dans les marginalia. Avec une étiquette « sucrée »."],
  ["Rendez-lui le livre avec une facture.","Je ne sais pas faire les factures. Je lui offrirai un autre livre, avec un marque-page à croissant."]]),
 M("marges","La discussion dans les marges continue. Une troisième personne a écrit : « Vous êtes tous les deux fascinants ». J’en suis enchantée.",[
  ["Une bonne médiatrice, cette troisième personne.","Elle ne sait pas ce qu’elle a déclenché. Ils s’écrivent des lettres, maintenant."],
  ["C’est vous, la troisième personne ?",["Non.","…Peut-être. Je ne l’admettrai jamais."]]]),
 M("phrase-nuit","Je réécris la même phrase depuis une heure. Elle a trois versions. Aucune ne me plaît. Je les lis à haute voix à une pile de livres.",[
  ["Lisez-la-moi.",["Pas ce soir.","Mais merci de l’avoir demandé. Ça m’encourage."]],
  ["Dormez, la phrase reviendra.","Elle revient toujours. Elle me réveille à trois heures du matin avec un sourire insupportable."]],{per:[3]}),
 M("renard","J’ai acheté un nouveau marque-page en forme de renard. Il s’appelle Renard. Je sais, je manque d’originalité.",[
  ["Un nom qui ne se trompe pas.","Merci. Je le range à gauche du renard précédent. Ils font un petit musée."],
  ["Il vous porte bonheur ?","Je l’ai posé sur un livre que je n’arrive pas à finir. On verra."]]),
 M("the-froid","Mon thé est froid pour la troisième fois de la journée. Je le bois quand même, par politesse envers moi-même.",[
  ["Réchauffez-le.","Si je le réchauffe, je l’oublierai à nouveau. C’est un cercle vertueux."],
  ["Je vous en apporte un chaud.","Ce serait la plus belle attention de la semaine. Je serai là, pas trop loin de la théière."]],{per:[0,1]}),
 M("lecteur-voix","Un client lit à voix haute au fond de la librairie. Il n’y a personne d’autre. Il fait les voix. Je n’ai pas eu le cœur de l’interrompre.",[
  ["Écoutez-le.","C’est ce que je fais. Il est excellent dans le rôle du méchant."],
  ["Applaudissez à la fin.","J’y pense. J’ai peur de l’effrayer. Je ne sais pas qui des deux est le plus timide."]]),
 M("citation","Juste une phrase, sans rapport : « Il n’y a pas de hasard, il n’y a que des rendez-vous ». Je ne sais plus qui l’a écrite, mais elle est jolie.",[
  ["Elle est belle.","Merci. Je la glisse dans un livre, sans signature, pour la prochaine personne qui en a besoin."],
  ["Il faudra chercher la source.","Je le ferai. Mais je préfère garder le mystère une journée de plus."]],{repeat:20,p:1}),
 M("photo-vitrine","Esteban m’a envoyé une photo de la librairie vue depuis l’autre côté de la rue. On ne voit que la vitrine allumée. J’ai eu l’impression de regarder quelqu’un d’autre y vivre.",[
  ["C’est très beau.","Oui. Je vais l’afficher. En me demandant si c’est moi ou quelqu’un que j’imagine."],
  ["C’est vous, dans la vitrine.",["Peut-être.","Mais une version qui lit en regardant la pluie. Je suis plus bavarde que ça, normalement."]]],{min:"familiar",p:4}),
 M("melons","Raven m’a mise au défi d’aller seule dans un lieu bruyant. J’ai choisi le marché. J’ai tenu vingt minutes et acheté trois melons.",[
  ["Bravo pour les melons.","Merci. Je ne sais pas ce que je vais en faire. Je les ai nommés, déjà."],
  ["Vingt minutes, c’est un exploit.","Je l’ai écrit sur un marque-page : « vingt minutes, trois melons ». Je le relirai les jours de doute."]],{min:"familiar",p:4}),
 M("relire","J’ai relu ton dernier message quatre fois avant de répondre. Je trouve toujours la bonne phrase après avoir envoyé la mauvaise.",[
  ["Envoie celle-là aussi.",["La bonne ?","Alors la voilà : ça me fait plaisir que tu existes."]],
  ["Tu n’as pas à être parfaite.","Je sais. Mais j’aime bien essayer. Surtout avec toi, c’est drôle."]],{min:"close",p:5}),
 M("pluie-vitrine","Il pleut sur la vitrine. Trois clients sont entrés pour s’abriter, ils sont repartis avec des livres. La pluie est ma meilleure représentante.",[
  ["Remerciez-la.","Je lui ai laissé une tasse sur le rebord. Elle n’a pas bu, mais elle apprécie."],
  ["Vous devriez la payer.","Je lui verse un pourcentage en parapluies. Elle les prend toujours."]],{per:[0,1,2]})
];
