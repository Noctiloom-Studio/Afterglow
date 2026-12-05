// Noah Bennett — attentif aux autres, doux, drôle sans le vouloir ; il apprend à dire ce dont il a besoin.
import {L,M} from "./life-kit.mjs";

export const scenes=[
 L("La mouette créancière","Une tarte au citron refroidit sur le comptoir. Une mouette en observe la meringue avec une patience de créancier.",
  "Ne vous retournez pas. Elle est sur la rambarde depuis dix minutes.",
  "Elle m’a déjà volé trois madeleines ce matin. Je lui parle. Elle ne répond jamais, mais elle revient. Qu’est-ce qui marche avec les clients têtus ?",[
  ["La douceur.","C’est ce que je me dis. Ça marche, mais ça coûte des madeleines.",null,"douceur"],
  ["Une règle claire.","J’ai écrit « interdit aux mouettes » sur l’ardoise. Elle ne sait pas lire. Moi, j’ai honte de l’avoir écrit.",null,"regle-claire"],
  ["Lui ouvrir un compte.","Une pâtisserie par jour, au tarif de l’amitié. Elle doit déjà avoir des économies.","Je crois qu’elle a une carte de fidélité sur la patte.","compte-mouette"]],{loc:["cafe","beach"],per:[0,1]}),
 L("L’ardoise du matin",null,
  "J’écris le plat du jour sur l’ardoise. Depuis une semaine, quelqu’un ajoute une phrase en dessous pendant la nuit.",
  "Hier : « Merci pour la tarte, signé le fantôme du café ». Je trouve ça adorable. Je ne sais pas si je dois enquêter.",[
  ["Enquêtez. C’est trop mignon pour rester secret.","J’ai déjà posé un tabouret près de l’ardoise, avec un thermos. Une enquête sérieuse, avec ravitaillement.",null,"enqueter"],
  ["Laissez le fantôme tranquille.","Vous avez raison. Certains mystères sont meilleurs avec un peu de café et de silence.",null,"fantome"],
  ["Répondez-lui sur l’ardoise.","« Merci à vous, signé le propriétaire ». J’ai l’impression de parler à une étoile.",null,"repondre"]],{loc:["cafe"],per:[0,1]}),
 L("Comme en 1998",null,
  "Un habitué m’a demandé son café « comme en 1998 ». J’ai demandé ce que ça voulait dire. Il a répondu : « un peu moins bon ».",
  "Je lui ai servi un café tiède dans la tasse ébréchée de mon grand-père. Il a pleuré. Qu’est-ce qu’on dit à quelqu’un qui retrouve son passé dans une tasse ?",[
  ["Rien. On lui offre un biscuit.","Un biscuit, c’est ce que j’ai fait. Je n’avais pas de mots, mais j’avais de la pâtisserie. Ça sert.",null,"biscuit"],
  ["On le laisse parler.","Il a parlé une heure. Il m’a raconté un été, un ventilateur et une radio qui grésillait. J’avais l’impression d’y être.",null,"ecouter"],
  ["On lui laisse la tasse.","Je la lui ai prêtée jusqu’à demain. Il a promis de la rapporter. Une tasse, ça fait revenir les gens.",null,"tasse"]],{loc:["cafe"]}),
 L("La première fournée","Une odeur de sucre brûlé s’échappe de la cuisine. Noah en sort, un torchon sur l’épaule, l’air d’un capitaine qui a perdu son navire.",
  "Je vous demande de ne pas goûter la première fournée. Elle ressemble à un mauvais souvenir.",
  "Sept minutes de plus et c’était du charbon. Vous préférez que je vous dise la vérité sur mes ratés ou que je les cache sous de la crème ?",[
  ["La vérité. On rit mieux ensemble.","Alors voilà : j’ai confondu le sucre et le sel. Je le dis à voix haute pour que ça sorte.",null,"verite"],
  ["La crème. Tout se rattrape avec de la crème.","Vous avez compris le métier. Je monte la chantilly, vous goûtez, vous ne dites rien.",null,"creme"],
  ["Gardez-en une pour en rire plus tard.","Une relique de l’échec. Je l’accroche au mur, avec une étiquette : « n’y touchez pas ».",null,"relique"]],{loc:["cafe"],per:[0,1]}),
 L("Les commandes étranges",null,
  "J’ai un carnet de commandes étranges : « un café sans café », « un thé qui rappelle la pluie », « quelque chose de rond ».",
  "Aujourd’hui : « un gâteau qui ne fait pas grossir mais qui en a l’air ». Je ne sais pas quoi répondre sans froisser. Que feriez-vous ?",[
  ["Un gâteau de pure illusion.","Une meringue, donc. Beaucoup d’air, une promesse. Je vais l’appeler « Aérienne » et ne rien garantir.",null,"illusion"],
  ["Une toute petite part dans une grande assiette.","Voilà. Le doute dans l’assiette, la dignité dans le geste. Je note.",null,"petite-part"],
  ["Je lui offrirais un thé et une conversation.","Ça, c’est ma technique secrète. Les gens commandent un gâteau, ils repartent avec quelqu’un qui les a écoutés.",null,"the-conversation"]],{loc:["cafe"]}),
 L("Les plantes ont leur avis",null,
  "Les plantes de la terrasse ont l’air vexées. Je crois que je leur ai trop parlé de mes soucis de livraison.",
  "L’une d’elles a laissé tomber une feuille hier, juste quand je parlais de mes fournisseurs. Vous croyez que les plantes ont un avis sur le commerce ?",[
  ["Oui, et elles sont sévères.","Je m’y attendais. Celle du fond a toujours cet air d’inspecteur du fisc.",null,"inspecteur"],
  ["Non, mais elles écoutent.","Je préfère. Ça me rassure de croire qu’il y a quelqu’un qui m’entend sans me répondre.",null,"ecoutent"],
  ["Changez de sujet de conversation.","Je leur ai raconté votre dernière visite. Elles ont l’air de s’être redressées. Je n’y vois aucun lien.",null,"changer-sujet"]],{min:"familiar",loc:["cafe","garden"],per:[0,1]}),
 L("Un mardi sur deux","Une pile de soucoupes glisse lentement du plateau. Noah la rattrape de la main gauche, de la droite, puis du genou, avec la grâce d’un plongeur.",
  "Ça arrive les mardis.",
  "Un mardi sur deux, je renverse, je casse, je confonds les commandes. Les clients rient et moi, je continue de sourire. Que fait-on, un jour sans ?",[
  ["On rit avec eux.","C’est ce que je fais. Ça marche : une cliente m’a dit que j’étais son spectacle préféré.",null,"rire"],
  ["On demande de l’aide.","Demander de l’aide… c’est un mot que je ne prononce pas assez.","Une cliente vient de proposer de tenir le plateau. Je viens d’accepter sans m’excuser. Grand progrès.","aide"],
  ["On respire cinq minutes dehors.","Cinq minutes. Vous avez raison, je ne me l’autorise jamais. Je reviens plus calme et moins dangereux.",null,"respirer"]],{loc:["cafe"],per:[0,1]}),
 L("Un gâteau à son nom",null,
  "Une habituée m’a demandé de nommer un gâteau en son honneur. Je ne sais pas comment on honore quelqu’un avec de la farine.",
  "J’ai proposé « le Mireille ». Elle a répondu : « un peu court ». Quel nom donneriez-vous à un gâteau au café et aux noisettes ?",[
  ["Le Réconfort.","Le Réconfort… Je l’écris sur l’ardoise. Mireille va hésiter entre la fierté et la vexation, c’est bon signe.",null,"reconfort"],
  ["La Tempête de noisettes.","Ça claque. Les clients vont croire qu’ils commandent un événement météorologique.",null,"tempete"],
  ["Un nom ridicule, pour le plaisir.","Je pense à « Madame Noisette contre-attaque ». Elle va le prendre très au sérieux.",null,"nom-ridicule"]],{loc:["cafe","market"]}),
 L("La remarque du boulanger",null,
  "Le boulanger d’en face me livre le pain avec un commentaire sur ma mine. Ce matin : « Vous avez l’air d’un homme qui s’est couché avec les poules, mais pas les siennes ».",
  "Je n’ai pas su quoi répondre. Il avait l’air très fier. Comment répond-on poliment à une remarque sur sa mine ?",[
  ["Avec un sourire et une brioche.","C’est ce que j’ai fait. Il m’a dit que c’était la meilleure réponse qu’on lui ait faite depuis la guerre des baguettes.",null,"brioche"],
  ["En le complimentant à son tour.","Je l’ai félicité pour sa croûte. Il a rougi. Nous avons conclu un pacte de louanges mutuelles.",null,"compliment"],
  ["En ne répondant pas, avec dignité.","La dignité, ça se travaille. J’y arrive presque, quand je ne ris pas.",null,"dignite"]],{loc:["cafe","market"],per:[0]}),
 L("Rien à servir",null,
  "Tu as vu ? Je n’ai pas fait de dessert aujourd’hui. Je me suis assis. Je ne le fais jamais.",
  "Je voulais être là, sans rien servir. C’est nouveau. Tu me laisses faire ?",[
  ["Reste assis aussi longtemps que tu veux.","Merci. Je ne savais pas que c’était permis.",null,"rester-assis"],
  ["Je t’apporte un café, pour une fois.","Tu me fais un café, dans mon propre café. Je suis si ému que je vais le renverser.",null,"cafe-pour-lui"],
  ["Raconte-moi ta journée.","Ma journée ? Personne ne me demande jamais ça. D’habitude, c’est moi qui écoute. Alors voilà.",null,"sa-journee"]],{min:"close",loc:["cafe"],per:[2,3]})
];

export const sms=[
 M("mouette","La mouette est revenue. Elle a pris un croissant et m’a regardé comme si c’était un échange équitable.",[
  ["Elle a du culot.","Beaucoup. Je commence à l’admirer."],
  ["Vous lui devez un loyer.","Je lui ai proposé un contrat. Elle a pris le stylo."]]),
 M("fantome","Quelqu’un a écrit « merci » sur l’ardoise cette nuit. Je ne sais pas qui. Je souris depuis ce matin.",[
  ["Gardez le mystère.","Je le garde. Je lui laisserai du café le soir, au cas où."],
  ["Épinglez le mot.","Je l’ai épinglé. Il est maintenant sur le mur, entre la carte et une photo de ma grand-mère."]]),
 M("tarte-ratee","J’ai raté ma tarte. Visuellement, c’est un paysage lunaire. Gustativement, c’est délicieux. Vous venez la juger ?",[
  ["J’arrive.","Je vous garde la plus grosse crevasse."],
  ["Mon indulgence est notoire.","Alors je ne la jette pas. Je l’appelle « Cratère », je la sers avec une chantilly en guise de nuage."]]),
 M("mardi","Mardi. J’ai déjà renversé deux cafés et confondu deux clients. Vous voulez savoir comment ça se termine ?",[
  ["Donnez-moi le suspense.",["Je vous raconte demain.","Si je survis."]],
  ["Courage.","Merci. J’ai une serviette sur l’épaule, ça aide à se sentir professionnel."]],{per:[0,1]}),
 M("plantes-ecoute","Je viens de parler dix minutes à mes plantes. Une a changé de côté. Je crois que c’était un oui.",[
  ["Quelle était la question ?","Si elles voulaient plus de soleil. Elle a répondu, enfin, elle s’est tournée. Je n’ai pas insisté."],
  ["Les plantes savent écouter.","Elles sont meilleures que moi. Elles ne coupent jamais la parole."]]),
 M("fermeture-lune","Il est tard, je ferme. Les chaises sur les tables, la mer par la fenêtre. Je me demandais si quelqu’un d’autre était réveillé.",[
  ["Je suis là.","Je suis content. Je vais raconter ma journée au mur du fond, mais c’est moins agréable."],
  ["Allez dormir, vraiment.","D’accord. Vous avez raison. Je m’y mets. Je n’ai juste pas l’habitude qu’on me le dise."]],{per:[3]}),
 M("carnet-grand-mere","J’ai retrouvé le carnet de ma grand-mère. Elle écrivait « un peu de beurre » sans quantité. Je suis perdu, mais ému.",[
  ["Reproduisez-le au feeling.","J’essaie. Le résultat est plutôt bon, surtout pour une recette sans recette."],
  ["Montrez-moi la page.","Je vous la montrerai au café. Elle sent le beurre, la cannelle et le temps passé."]],{min:"familiar",p:4}),
 M("croissants","Je viens de sortir une fournée de croissants. Je voulais juste que quelqu’un sache que ça sent bon.",[
  ["Je suis déjà en route.","Je les garde au chaud. Ils vous attendent, ils sont très bien élevés."],
  ["Gardez-m’en un.","Fait. Il a déjà un petit nom, je ne vous le dis pas."]],{repeat:20,p:1}),
 M("oeufs","Le livreur a déposé mes œufs sur la plage, par erreur. Une mouette en a pris un. Je me demande si c’est du vol ou du commerce.",[
  ["Du commerce, avec une marge insolente.","Je crois bien. Elle est repartie avec l’air d’une cliente satisfaite."],
  ["Je viens vous aider à ramasser.","Merci. Vous ramassez, je surveille la mouette."]],{per:[0,1]}),
 M("dire-non","J’ai été trop gentil avec un client grossier. Raven dit que je devrais apprendre à dire non. Vous diriez quoi ?",[
  ["Dites-lui poliment que vous n’êtes pas d’accord.","Poliment… J’essaierai. Avec un croissant à la main, pour me protéger."],
  ["Soyez gentil, mais pas à vos dépens.","À mes dépens, oui. C’est à noter. Merci."]],{min:"familiar",p:4}),
 M("ardoise-aveu","Ce matin, j’ai écrit « ce café est meilleur quand tu viens » sur l’ardoise. Je l’ai effacé. Pardon.",[
  ["Écris-le de nouveau.",["…Je l’ai réécrit.","Je ne sais pas comment le regarder, maintenant."]],
  ["Ne t’excuse pas.","D’accord. Merci. C’est le plus beau « ne t’excuse pas » que j’aie reçu."]],{min:"close",per:[0,1],p:5}),
 M("patisserie-humaine","J’ai goûté dix fois ma recette aujourd’hui. Je crois que je suis devenu une pâtisserie.",[
  ["Ça vous va bien.","Merci. Je ne me suis jamais senti aussi bien décoré."],
  ["Il faut bien tester.","C’est ce que je me dis pour me donner bonne conscience. Je suis un artisan dévoué, pas un gourmand."]])
];
