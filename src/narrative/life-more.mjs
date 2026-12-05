// Afterglow — « Lunéa vit », second souffle : de quoi parler, demander et rire en plus, propre à chaque voix.
// Même règles que life-kit.mjs : vouvoiement tant que le lien est « connu », tutoiement seulement avec min:"close".
import {L,M} from "./life-kit.mjs";

export const esteban={
 scenes:[
  L("La lumière de quinze heures",null,
   "À quinze heures dix, la baie fait quelque chose que je n’ai jamais réussi à photographier. J’essaie depuis trois ans.",
   "Le bon moment dure quatre minutes, parfois cinq quand la chance s’en mêle. Que feriez-vous de quatre minutes pareilles ?",[
   ["Je les regarderais sans rien faire d’autre.","C’est la seule méthode qui marche, et la seule que j’oublie. Je note : cet après-midi, appareil dans le sac.",null,"regarder"],
   ["Je prendrais cent photos, au cas où.","Cent photos, quatre minutes. J’en garderais une. Les quatre-vingt-dix-neuf autres servent à rassurer la main.",null,"cent-photos"],
   ["Je viendrais vous les raconter.","Alors je vous demanderai de décrire sans adjectifs. Ce sera plus dur que de photographier, je vous préviens.",null,"raconter"]],{loc:["atelier","jetty","beach"],per:[1,2]}),
  L("Le cadre qui ne passe pas","Esteban tient un cadre immense, coincé en diagonale dans l’embrasure de l’atelier. Lui à l’intérieur, le cadre à moitié dehors.",
   "J’ai mesuré le tirage. J’ai mesuré le mur. J’ai oublié de mesurer la porte.",
   "Je songe à démonter la porte, ou le mur, ou ma réputation. Quel est le maillon le plus fragile selon vous ?",[
   ["La porte. Elle n’a rien à perdre.","Raisonnement net. Je la dévisse. Elle sera sans doute vexée, mais elle n’a pas de portrait à défendre.",null,"porte"],
   ["Votre réputation, de loin.","Elle tient bon depuis des années, grâce à un petit mensonge : je dis toujours que c’était voulu.",null,"reputation"],
   ["Passez le cadre par la fenêtre.","La fenêtre fait trois centimètres de moins. J’ai déjà essayé hier. Je n’ai pas encore tout avoué à la fenêtre.",null,"fenetre"]],{loc:["atelier","gallery"]}),
  L("Une carte sans message",null,
   "Mon père m’envoyait une carte postale de chaque pays. Jamais un mot, seulement mon adresse et un timbre.",
   "J’ai toutes les cartes, rangées par pays. Pendant longtemps, j’ai pris ce silence pour de l’indifférence. Aujourd’hui je me dis que le timbre était le message. Gardez-vous des choses comme ça, vous ?",[
   ["Oui, des objets qui disent sans parler.","Alors vous savez que ce sont les plus bavards. Je les relis rarement, mais je sais où elles sont à la minute près.",null,"objets"],
   ["Pas vraiment, je garde peu.","C’est une forme de légèreté que j’envie. Moi, je garde, et je photographie ce que je ne peux pas garder.",null,"peu"],
   ["Un timbre peut dire beaucoup, en effet.","Merci de ne pas hausser les épaules. La plupart des gens me demandent s’il aurait pu écrire. Il aurait pu. Il a choisi le timbre.",null,"timbre"]],{min:"familiar",loc:["atelier","gallery"]}),
  L("La commande du client pressé","Un client agite son téléphone sous le nez d’Esteban : « Comme ça, mais en mieux. » Esteban sourit avec une patience visiblement entraînée.",
   "J’ai demandé ce qu’il entendait par « mieux ». Il a répondu : « Plus de tout. »",
   "Je réfléchis encore à ce que « plus de tout » donne en photographie. Une idée pour m’aider ?",[
   ["Un portrait avec tout le monde dedans.","Une famille, trois chiens, un cousin lointain et un ballon. Je lui propose la formule « tout compris ». Il a signé.",null,"tout-compris"],
   ["Un flou artistique, il y a plus de tout dedans.","Ce serait de la mauvaise foi, mais une mauvaise foi très bien éclairée. J’y songe, honnêtement.",null,"flou"],
   ["Demandez-lui de définir « tout ».","J’ai essayé. Il a réfléchi quatre secondes, puis il a dit : « Vous voyez ». Je ne voyais pas, mais j’ai pris des notes.",null,"definir"]],{loc:["atelier","gallery"],per:[0,1,2]}),
  L("L’orage sur la jetée",null,
   "Je guette cet orage depuis ce matin. Les nuages font enfin ce qu’ils ont promis, et je n’ai ni imperméable ni sens commun.",
   "Les meilleures photos arrivent quand on a déjà décidé de rentrer. Vous êtes plutôt de ceux qui restent ou de ceux qui rentrent ?",[
   ["Je reste, quitte à être trempé.","Voilà une réponse que mon appareil respecte. Le mien est étanche, pas moi, ça nous fait un problème sur deux.",null,"rester"],
   ["Je rentre, je fais confiance aux souvenirs.","Les souvenirs sont de bons photographes, mais ils retouchent beaucoup. Je ne les laisse jamais signer.",null,"rentrer"],
   ["Je resterais, mais avec un parapluie.","Un parapluie, c’est une excellente excuse pour que l’autre reste aussi. Prévoyez-en un grand.",null,"parapluie"]],{loc:["jetty","beach"],per:[1,2]})
 ],
 sms:[
  M("cadre-porte","Bonne nouvelle : le grand cadre est entré dans l’atelier. Mauvaise nouvelle : j’ai dû en sortir la porte. Ils ne se parlent plus.",[
   ["La porte reviendra.","Elle revient toujours, avec trois jours de retard et une nouvelle poignée."],
   ["Qui a gagné ?",["Le cadre.","Mais c’est un match nul, honnêtement. Il fait nuit et j’ai froid."]]]),
  M("orage-photo","Il a plu, il a tonné. J’ai pris quarante photos, trente-neuf floues. La quarantième est la seule qui me regarde.",[
   ["Montrez-la-moi plus tard.","Je la mettrai de côté. Je ne la montre jamais tout de suite, il faut qu’elle prenne un peu d’avance sur moi."],
   ["Les floues ont du charme.","Ne le dites pas à mes floues, elles se prennent déjà pour des maîtresses."]]),
  M("carte-postale","Une carte vient d’arriver, sans expéditeur. Un timbre, un nom de ville, rien d’autre. J’ai pensé à mon père, cinq minutes, puis à la poste, dix.",[
   ["C’est peut-être un clin d’œil.","Peut-être. Je la mets avec les autres, au cas où l’histoire n’est pas terminée."],
   ["La poste, c’est plus rassurant.","Oui. Elle a son tampon, sa couleur, ses excuses. Ça rassure plus qu’un père."]],{min:"familiar",p:4}),
  M("modele-timide","Mon modèle de cet après-midi a peur de l’objectif. Je lui ai promis de ne photographier que ses mains. Il en a deux, c’est déjà beaucoup.",[
   ["Les mains disent beaucoup.","Les siennes disent « s’il vous plaît, ne regardez pas ». J’en ferai un portrait délicat."],
   ["Photographiez-le de dos.","Excellente idée. Il sera plus à l’aise, et moi aussi, honnêtement."]],{per:[1,2]}),
  M("atelier-silence","Il y a des soirs où l’atelier est trop silencieux. Je mets une musique, je l’éteins, je remets le silence. Il revient, plus poli.",[
   ["Je pourrais passer.","Ce serait une bonne surprise. Le silence adore les visiteurs, il se tient mieux."],
   ["Gardez le silence, il vous tient compagnie.","Il est bon compagnon, vous avez raison. Il ne raconte jamais mes secrets."]],{per:[3]}),
  M("lettre-tiroir","Je suis retombé sur une photo du tiroir. J’ai failli la sortir. Je me suis contenté de la regarder à travers la poignée.",[
   ["Vous n’êtes pas obligé de la montrer.","Merci. Ça fait du bien de l’entendre dire sans reproche."],
   ["Un jour, peut-être.","« Un jour » est l’heure la plus honnête que je connaisse."]],{min:"close",p:5})
 ]};

export const raven={
 scenes:[
  L("Le tabouret du fond",null,
   "Le tabouret du fond bascule. Il le fait depuis trois ans. Les habitués disent qu’il détecte les mensonges.",
   "Je l’ai testé hier avec un client : il a basculé quand il a dit qu’il rentrait tôt. Vous voulez essayer ?",[
   ["Oui, je m’assois.","Bonne âme. Dites quelque chose de faux, juste pour la science. Ensuite on regardera ensemble.",null,"assis"],
   ["Je préfère garder mes secrets.","Respect. Le tabouret ne juge pas, mais il enregistre. Il a une mémoire d’éléphant et le dos d’un flamant.",null,"secrets"],
   ["Réparez-le, avant un drame.","Le réparer, c’est lui enlever son métier. Il a une carrière, ce tabouret. Je ne casse pas les carrières.",null,"reparer"]],{loc:["restaurant"]}),
  L("Le cocktail sans nom","Raven pose un verre devant vous : un liquide ambré, une écorce d’orange, aucune étiquette. Elle croise les bras, très sérieuse.",
   "Il n’a pas de nom. Je n’en trouve pas, ça m’énerve. Goûtez et dites-moi ce qu’il vous évoque.",
   "Premier verdict, sans réfléchir. Je prends tout, même les bêtises.",[
   ["Un dimanche de pluie, avec quelqu’un.","C’est mieux que tout ce que j’avais en tête. Je l’appelle « Dimanche ». Vous aurez droit à une ristourne à vie, elle est symbolique.",null,"dimanche"],
   ["Un peu fort, pour une première fois.","Parfait. C’est exactement l’effet que je cherchais, sauf que je n’ai pas osé me l’avouer.",null,"fort"],
   ["Je n’ai pas de mot, mais j’en veux un autre.","La seule critique qui m’intéresse. Je vous le prépare tout de suite, sans nom, avec fierté.",null,"un-autre"]],{loc:["restaurant"],per:[2,3]}),
  L("La caisse qui chante",null,
   "La caisse enregistreuse s’est mise à jouer un air tout à l’heure. Personne n’y a touché. Elle l’a joué trois fois, avec conviction.",
   "J’ai fini par reconnaître la chanson : c’est celle que j’ai fredonnée toute la journée. Elle m’écoute depuis le début, j’en suis certaine. Elle vous inspire quoi, cette caisse ?",[
   ["Elle veut une augmentation.","Elle l’aura. Un ticket de plus sur la pile et un mot gentil. Ça coûte moins cher que d’admettre que c’est moi.",null,"augmentation"],
   ["Elle est amoureuse du frigo.","Vous avez remarqué. Ils partagent la même prise, c’est un drame de longue haleine.",null,"frigo"],
   ["C’est vous qui avez appuyé sur un bouton.","Calomnie. Mais j’ai appuyé sur « total » avec un peu de rythme, c’est possible.",null,"bouton"]],{loc:["restaurant"],per:[1,2]}),
  L("Une ville, une autre vie",null,
   "J’ai passé dix ans dans une grande ville, à servir des gens qui ne m’ont jamais demandé mon prénom. J’y ai appris le métier, pas à y rester.",
   "Parfois, je reprends la playlist de ces années-là. Elle est à moitié triste, à moitié géniale. Si vous en aviez une, vous la mettriez ou vous la cacheriez ?",[
   ["Je la mettrais, très fort.","Très fort, avec un verre à la main. Ça se défend. Je vais en mettre une, ce soir, et ne rien dire à personne.",null,"fort"],
   ["Je la cacherais, tout au fond.","Pareil, longtemps. Maintenant je la garde dans la poche, pour la sortir de temps en temps et vérifier qu’elle ne mord plus.",null,"cacher"],
   ["Je la ferais écouter à quelqu’un.","Alors vous êtes plus courageux que moi. Je vous demanderai juste de ne pas faire de commentaire sur le goût des années passées.",null,"faire-ecouter"]],{min:"familiar",loc:["restaurant","cafe"]}),
  L("Une échelle, deux bras",null,
   "Je dois te demander quelque chose. Ça m’écorche la gorge, alors laisse-moi aller vite.",
   "L’enseigne du bar penche. J’ai une échelle, un marteau, et personne en qui avoir confiance pour tenir l’échelle. Voilà. Je l’ai dit.",[
   ["Je tiens l’échelle, et vous montez.","Tu vois, ce n’était pas si dur. Sauf que « vous » et « tu » dans la même phrase, je ne sais pas qui tient quoi.",null,"tenir-echelle"],
   ["Je monte, tu tiens l’échelle.","Toi, sur une échelle, avec un marteau. Je prends un extincteur au cas où. Ça me rassure, bizarrement.",null,"monter"],
   ["On demande à Noah, il a un escabeau.","L’escabeau de Noah ! Il le fait polir chaque semaine, c’est un objet de culte. Je lui demanderai demain, avec une excuse en forme de pâtisserie.",null,"escabeau"]],{min:"close",loc:["restaurant"]})
 ],
 sms:[
  M("tabouret","Le tabouret du fond a basculé avec un client sérieux. Il a juré qu’il n’avait rien dit de faux. Je l’ai regardé jusqu’à ce qu’il avoue : il n’avait pas payé son café de lundi.",[
   ["Un bon détecteur.","Le meilleur. Je ne l’échange pas contre un videur."],
   ["Il a payé ?",["Il a payé.","Avec les intérêts, sous forme d’une tournée pour le comptoir."]]]),
  M("glacons","Panne de glaçons. Le bar a la tête d’un désert, et les clients, celle de touristes perdus. Je vends de l’eau tiède à prix d’or avec un grand sourire.",[
   ["Un prix d’or, vraiment ?","À peine. Je suis honnête, je ne vends que du charme."],
   ["Je vous en apporte.","Merci. Ça me coûte de le dire : oui, s’il vous plaît. Apportez-en beaucoup."]],{per:[2,3]}),
  M("poeme-habitue","Un habitué m’a laissé un poème sur une serviette, à propos de mon bar. Il y est question d’un oiseau et de whisky. C’est vulgaire, c’est joli, je l’ai encadré.",[
   ["Encadrez aussi l’habitué.","Il est déjà encadré : il a sa place près de la fenêtre. Ça revient au même."],
   ["Lisez-le-moi un jour.","Peut-être. Il rime « corbeau » avec « plateau », il est temps que quelqu’un pose des limites."]]),
  M("ville-ticket","J’ai retrouvé un vieux ticket de métro de la grande ville, au fond d’un manteau. Il est encore valable, ce qui est bizarre : on dirait que la ville espérait mon retour.",[
   ["Vous y retourneriez ?","Non. Je le garde pour la valeur symbolique. Et pour faire croire à la ville que j’y pense."],
   ["C’est peut-être un signe.","Un signe qui coûte un euro cinquante. Je le prends comme un compliment."]],{min:"familiar",p:4}),
  M("ampoule","Il m’a fallu quarante minutes pour changer une ampoule. L’ampoule était neuve, la douille aussi. J’ai juste oublié d’éteindre l’interrupteur.",[
   ["Vous avez survécu ?","Oui, avec un cheveu dressé sur la tête. Les clients ont cru à une nouvelle coiffure."],
   ["Je vous aurais tenu l’échelle.","Je sais. Ça me fait plaisir de le savoir, même si ça ne m’aurait pas évité l’interrupteur."]]),
  M("demande-aide","J’ai failli t’écrire « j’ai besoin de toi » trois fois, et j’ai effacé trois fois. Tu vois mon problème. La quatrième, je l’envoie, et je pars aux toilettes.",[
   ["Je suis là. Dis-moi.",["Merci.","Les toilettes attendront. C’est juste une crise, je te raconte tout à l’heure."]],
   ["Tu as le droit de demander.","Ça me fait bizarre de l’entendre. Mais c’est agréable. Reste dans le coin, je reviens."]],{min:"close",p:5})
 ]};

export const noah={
 scenes:[
  L("La recette en hiéroglyphes","Noah brandit un vieux carnet ouvert à une page tachée de beurre. Il le tient comme un parchemin sacré, ou une facture.",
   "La recette de ma grand-mère. Elle écrivait comme elle cuisinait : vite, avec des sous-entendus. Il y a un ingrédient noté « une poignée de… ». La suite ressemble à « lune ».",
   "Je penche pour « lune », mais mon boulanger défend « prune ». Qui a raison, selon vous ?",[
   ["La lune. Il faut faire confiance aux poètes.","C’est ce qu’elle aurait voulu entendre. J’ai déjà mis de la lune dans le gâteau, de la poudre d’amande, mais dans mon cœur c’est de la lune.",null,"lune"],
   ["La prune. Elle fait mieux au four.","Ça tombe sous le sens, et c’est exactement ce qui m’inquiète. Elle n’aurait jamais fait quelque chose de raisonnable.",null,"prune"],
   ["Mettez les deux, on verra bien.","Je vous soupçonne de faire de moi un hérétique, mais je me laisse tenter.",null,"les-deux"]],{loc:["cafe"],per:[0,1]}),
  L("Comme d’habitude",null,
   "Un client est entré en disant : « Comme d’habitude. » Je ne l’avais jamais vu. J’ai sorti une tasse, hésité, prononcé « bien sûr » avec un aplomb qui m’a surpris moi-même.",
   "Il a bu, reposé la tasse, dit « Parfait », et il est parti. J’ignore ce qu’était son habitude, mais je l’ai accomplie avec brio. Vous trouvez ça honnête ?",[
   ["C’est de l’hospitalité, pas du mensonge.","C’est ce que je me dis. Dans le doute, j’ai noté « comme d’habitude, tasse moyenne, silence » sur l’ardoise.",null,"hospitalite"],
   ["Vous auriez dû demander.","Oui. Mais il y a un côté très beau à ne pas demander. Je le rappellerai la prochaine fois, avec une question gentille.",null,"demander"],
   ["Cet aplomb force le respect.","Merci. Il est encore tout chaud dans ma poitrine. Je n’en aurai plus avant mardi.",null,"aplomb"]],{loc:["cafe"],per:[0,1,2]}),
  L("L’enseigne qui perd des lettres","L’enseigne du café penche de côté. Il manque une lettre, qui pendille, retenue par un fil. Noah la regarde, un pinceau à la main.",
   "On dit maintenant « Café de la P ge ». Les clients croient à un jeu de mots. Je ne démens pas.",
   "Je n’arrive pas à décider si je répare ou si je profite de la poésie du manque. Votre verdict ?",[
   ["Réparez-la, la poésie reviendra autrement.","Raisonnable. La lettre attendra jusqu’à demain, mais je lui promets une couche de peinture toute neuve.",null,"reparer"],
   ["Gardez-la ainsi, c’est mieux.","Vous venez de sauver ma journée. Je laisse l’enseigne comme elle est et j’installe un banc dessous.",null,"garder"],
   ["Ajoutez une lettre de plus, au hasard.","« Café de la Pluge ». C’est gentil comme une idée, et inquiétant comme un nom. J’y réfléchis sérieusement.",null,"hasard"]],{loc:["cafe","beach"],per:[0,1]}),
  L("Le camion de mes rêves",null,
   "Avant ce café, je voulais ouvrir un salon de thé itinérant, dans un vieux camion. J’en ai dessiné les plans sur trois cahiers.",
   "J’ai mis ce projet de côté pour reprendre l’établissement familial, et je ne regrette rien, presque. Parfois le camion me manque. Je fais mon possible pour ne pas lui répondre. Vous avez, vous aussi, un camion quelque part ?",[
   ["Oui, un projet que je n’ai jamais lancé.","Alors il existe quelque part, un jour peut-être. Le mien roule sans moi, dans un coin de ma tête, avec la musique qu’il faut.",null,"projet"],
   ["Non, je suis plutôt de ceux qui restent.","Rester, c’est un art. Je commence à le comprendre. Mon camion aurait pu être un café qui reste, je crois.",null,"rester"],
   ["Montrez-moi les plans un jour.","Ils sont dans le tiroir du comptoir. Je ne les ai montrés à personne. Je vous les prêterai, avec une serviette pour protéger le papier.",null,"plans"]],{min:"familiar",loc:["cafe","beach"]}),
  L("Deux fois non",null,
   "Aujourd’hui, j’ai dit non. Deux fois. Une fois à un fournisseur, une fois à un client qui voulait un croissant à minuit.",
   "Ensuite je suis allé me cacher dans la réserve pour respirer, avec un sac de farine comme confident. Tu sais que je ne fais jamais ça. Tu crois que je suis en train de devenir quelqu’un d’autre ?",[
   ["Quelqu’un de plus honnête avec toi-même.","Honnête, oui. Ça fait peur et ça fait du bien en même temps. Le sac de farine n’a rien dit, il a juste neigé un peu.",null,"honnete"],
   ["Non, tu deviens plus toi.","C’est ce qu’il me semble aussi. Mais je voulais l’entendre dire, de préférence par quelqu’un qui n’a pas de farine sur le visage.",null,"plus-toi"],
   ["J’ai envie de t’applaudir.","Merci. Je vais m’asseoir. Je crois que ça me remue plus que les deux « non » réunis.",null,"fier"]],{min:"close",loc:["cafe"]})
 ],
 sms:[
  M("enseigne-p","L’enseigne a perdu une deuxième lettre. On lit « Café de la P g ». Les clients prennent des photos, je prends des notes.",[
   ["C’est devenu une attraction.","Une attraction minuscule, qui fait vivre une pâtisserie. Je prends."],
   ["Ajoutez des lettres de secours.","J’y songe. Il me faut du carton, des feutres, et du courage."]]),
  M("comme-habitude","Mon « comme d’habitude » est revenu. J’ai servi la même chose que la dernière fois, il a souri. Je me sens enfin fidèle à quelque chose.",[
   ["Bravo, vous avez deviné.","Je n’ai rien deviné, j’ai juste reproduit. C’est peut-être la même chose."],
   ["Demandez-lui son prénom.","Je viens de le faire. Il s’appelle Armand. Je me sens plus riche d’un prénom."]]),
  M("camion-reve","Je suis passé devant un vieux camion garé près du port. Il ressemble à celui de mes cahiers. Je suis resté dix minutes à le regarder, avec un sachet de brioches.",[
   ["Allez lui parler.","Je lui ai dit bonjour à voix basse. Il n’a pas répondu, ça m’a rassuré."],
   ["Offrez-lui une brioche.","Je l’ai fait. Il ne l’a pas mangée, mais je suis sûr qu’il a apprécié."]],{min:"familiar",p:4}),
  M("farine-rire","J’ai éternué dans la farine. Il y en a partout. Les mouettes sont entrées pour inspecter. On dirait qu’il a neigé sur le comptoir.",[
   ["Ça doit être joli.","C’est très joli, et très glissant. J’ai écrit « Attention : météo » sur l’ardoise."],
   ["Les mouettes ont remarqué ?","Elles ont voté pour la farine. À l’unanimité, sans me demander mon avis."]]),
  M("quatre-minutes","Dans quatre minutes, je ferme. J’ai trois clients qui viennent de commander des cafés, et un chat dans l’entrée. Je ne sais pas qui est le plus pressé.",[
   ["Le chat, probablement.","Il a eu droit à du lait. Je ferme dans cinq minutes, il ne m’a pas contredit."],
   ["Servez tout le monde, je passe vous aider.","Vous êtes adorable. Je garde une tasse propre pour vous, derrière le comptoir."]],{per:[2]}),
  M("besoin-moi","Aujourd’hui j’ai demandé de l’aide. Pour porter un sac de farine. J’ai l’impression d’avoir gravi une montagne, avec un sac de farine, au sommet.",[
   ["Tu as bien fait, Noah.",["Merci.","Je note en rouge : « demander est permis ». Ça servira un autre jour."]],
   ["Je peux porter les prochains.","Je te prends au mot. Je compte quatre sacs la semaine prochaine, sans pression."]],{min:"close",p:5})
 ]};

export const lily={
 scenes:[
  L("Le rayon qui voyage",null,
   "Je n’ai jamais rangé la section voyage au même endroit deux fois. Les livres changent d’avis dès que je tourne le dos.",
   "Hier, le guide de Lisbonne s’est retrouvé à côté d’un livre de cuisine. Il avait l’air content. Vous diriez que c’est un hasard ou une rencontre ?",[
   ["Une rencontre, évidemment.","Alors je les laisse ensemble. Je mettrai une carte : « Lisbonne dîne ce soir ». Ça fera jaser un peu.",null,"rencontre"],
   ["Un hasard, qu’on a bien arrangé.","C’est probable. Mais c’est toujours à nous de décider quel hasard on laisse rester.",null,"hasard"],
   ["Le guide a dû faire un malaise.","Il est très solide, ce guide. Mais je lui ai posé une tasse sous le nez, par prudence.",null,"malaise"]],{loc:["books"]}),
  L("Le lecteur qui sent les pages","Un client entre, ferme les yeux et renifle un livre pendant une bonne minute. Lily le regarde, impassible, le bras plein de romans.",
   "Il a dit : « C’est celui-là. Je le reconnais à l’odeur. » C’était un dictionnaire de mots croisés.",
   "Je n’ai pas osé lui dire qu’il avait choisi un dictionnaire. Il avait l’air si certain. Que feriez-vous à ma place ?",[
   ["Vous lui auriez dit la vérité, avec douceur.","Je l’ai fait. Il a répondu : « Alors c’est celui que je cherchais depuis le début. » Je n’ai plus rien trouvé à objecter.",null,"verite"],
   ["Vous l’auriez laissé repartir content.","C’est ce que j’ai fait aussi. Il m’a laissé un pourboire en pastilles de menthe. Je suis riche.",null,"content"],
   ["Vous auriez reniflé le livre à votre tour.","J’ai essayé. Ça sent la poussière, l’encre et un espoir assez modeste. Je comprends mieux le client.",null,"renifler"]],{loc:["books"],per:[0,1,2]}),
  L("La dédicace mystérieuse",null,
   "Un livre d’occasion est arrivé avec une dédicace : « Pour celle qui lira cela en pensant à moi. » Il n’y a pas de signature.",
   "J’ai passé la soirée à imaginer qui avait écrit cela, pour qui. Je finis toujours par me dire que la dédicace parle de moi. Vous croyez que c’est un tort ?",[
   ["Non, un livre est fait pour ça.","Alors je garde la page ouverte un moment. Je lirai le livre dans l’ordre qu’il voudra, et j’en parlerai avec la dédicace.",null,"fait-pour-ca"],
   ["Peut-être qu’elle parle de quelqu’un d’autre.","C’est probable, et c’est précieux aussi. Les dédicaces sont des lettres qui cherchent un facteur.",null,"quelquun-d-autre"],
   ["Écrivez-lui une réponse en marge.","Une très bonne idée. J’écrirai au crayon, pour qu’on puisse l’effacer si elle revient.",null,"reponse-marge"]],{loc:["books"]}),
  L("Une lettre dans un livre",null,
   "J’ai trouvé une lettre glissée dans un roman. Jamais envoyée, jamais lue. Elle commence par « Je ne sais pas comment vous dire ».",
   "Je n’ai pas osé aller plus loin. Je l’ai remise à sa place, entre les pages quarante et quarante et un. J’y repense. Vous l’auriez lue jusqu’au bout ?",[
   ["Non. Elle ne m’était pas destinée.","Voilà un scrupule qui me ressemble. Je m’en veux déjà de vous avoir demandé, et de ne pas l’avoir lue.",null,"ne-pas-lire"],
   ["Oui, avec précaution.","Alors nous sommes plus curieux que délicats. Je vais regarder la première phrase demain, juste la première.",null,"lire"],
   ["Je la rendrais à celui qui l’a écrite.","Ce serait superbe. Si je retrouve l’auteur un jour, j’aurai déjà préparé une enveloppe toute neuve.",null,"rendre"]],{min:"familiar",loc:["books","cafe"]}),
  L("Lire à voix haute",null,
   "Tu sais ce que je n’ai jamais fait ? Lire à voix haute devant quelqu’un qui ne soit pas un livre.",
   "Ce soir, je voudrais essayer. Un seul chapitre, un seul auditeur : toi. Si ma voix tremble, tu fais semblant de regarder la pluie.",[
   ["Je regarderai la pluie, promis.","Merci. Je commence par le début, et si je m’arrête, ce n’est pas grave.",null,"pluie"],
   ["Je préfère te regarder, toi.","Alors je lirai plus vite, pour que ça passe. Non, au contraire : je lirai lentement, pour que ça reste.",null,"te-regarder"],
   ["Choisis ta page préférée.","La page quarante-deux. Elle est un peu embarrassante, mais je crois que je suis prête.",null,"page-preferee"]],{min:"close",loc:["books"],per:[2,3]})
 ],
 sms:[
  M("rayon-voyage","Le guide de Lisbonne a encore changé de place. Je crois qu’il fait la tournée des rayons. J’ai laissé une tasse de thé à sa place, au cas où il reviendrait.",[
   ["Il a bon goût.","Il est bavard, à sa manière. Je dirais même un peu prétentieux, pour un guide."],
   ["Surveillez-le de près.","Impossible, il est plus rapide que moi. Surtout les jours de pluie."]]),
  M("menthe","Le client au dictionnaire est revenu avec un sachet de pastilles de menthe. Il a dit qu’elles « favorisent la lecture ». J’en ai mangé quatre en rangeant.",[
   ["Elles marchent ?","Je n’ai rien lu de plus, mais j’ai respiré mieux. C’est déjà un début."],
   ["Il vous récompense, c’est charmant.","Je vais classer les pastilles dans la rubrique « honoraires ». Il y en aura bientôt un rayon."]]),
  M("dedicace","Je cherche à qui appartenait la dédicace mystérieuse. J’ai écrit à trois libraires, un notaire, un facteur. Personne ne sait. Je suis ravie.",[
   ["Un mystère de plus à votre collection.","Il rejoint les autres sur l’étagère du fond. Ils s’entendent bien."],
   ["Peut-être que le facteur sait.","Il m’a regardée avec compassion. Il m’a dit : « Les lettres n’ont pas de mémoire. » J’ai pris des notes."]]),
  M("lettre-quarante","J’ai relu la première phrase de la lettre. « Je ne sais pas comment vous dire » : c’est la seule phrase que j’ose lire. Je la dis à voix haute, seule, dans la réserve.",[
   ["C’est déjà beaucoup.","Oui. Une phrase par jour, comme un médicament. Je finirai peut-être le mois prochain."],
   ["Vous pourriez la dire à quelqu’un.","À qui ? Je ne sais pas. J’y réfléchis tard, entre deux rayonnages."]],{min:"familiar",p:4}),
  M("pluie-chapitre","Il pleut sur le toit comme une conversation interminable. Je lis un chapitre à l’envers pour voir si l’histoire change de sens. Elle ne change pas, mais elle me tient compagnie.",[
   ["À l’envers, elle doit être drôle.","Très. Le héros commence par mourir de joie et finit par apprendre à ne plus attendre personne."],
   ["Lisez-la plutôt à l’endroit demain.","Promis. Elle mérite un peu de dignité, comme nous tous."]],{per:[3]}),
  M("voix-haute","J’ai lu à voix haute dans la réserve, pour m’entraîner. Un livre n’a rien dit, mais il s’est affaissé un peu, comme s’il écoutait.",[
   ["Lis-le-moi, demain.",["Demain.","Je commencerai par le début. Ou par le milieu, si je perds le courage."]],
   ["Tu as de la voix, Lily.","Merci. Elle tremble, mais elle sait où elle va. Je crois que c’est comme ça qu’on apprend."]],{min:"close",p:5})
 ]};
