// Raven Moreau — elle plaisante quand elle se sent exposée et dit son attachement par des gestes (un verre, une chaise gardée).
import {L,M} from "./life-kit.mjs";

export const scenes=[
 L("Un truc bleu","Un client fixe la carte depuis dix minutes pendant que Raven le regarde faire, un citron dans chaque main, comme deux preuves à charge.",
  "Il me demande « un truc bleu ». Sans précision. Sans aucune.",
  "Je peux lui servir un curaçao, de l’eau colorée ou une leçon de vie. Qu’est-ce qui rend un client heureux, selon vous ?",[
  ["Le curaçao. On ne discute pas avec le bleu.","Le bleu, c’est une religion. Je le sers avec une ombrelle qu’il ne méritera pas.",null,"curacao"],
  ["Demandez-lui d’abord ce que « bleu » veut dire.","J’ai essayé. Il a répondu : « bleu, comme dans bleu ». Je n’ai pas insisté.","Il est parti avec un gin-tonic et la sensation d’avoir été compris. C’est ça, mon métier.","definir-bleu"],
  ["Une leçon de vie, avec des glaçons.","Je prépare la leçon pendant que le shaker travaille. Je reconnais la fatigue d’un client à la façon dont il dit « merci ».",null,"lecon-vie"]],{loc:["restaurant"],per:[2,3]}),
 L("Le karaoké interdit",null,
  "J’ai écrit à la craie derrière le comptoir : « Pas de karaoké, pas de pitié ». Un habitué vient de la raturer.",
  "Il prétend que sa chanson est un cri de l’âme. Moi, je dirais plutôt un cri de gorge. Vous défendriez qui ?",[
  ["La règle. Une règle, c’est une règle.","Merci. Je gagne rarement les débats, sauf contre ceux qui chantent.",null,"la-regle"],
  ["Sa chanson. Laissez-le une fois.","Une fois. Une seule. Si le mot « éternité » apparaît, je coupe le courant.","Il l’a chantée deux fois. J’ai coupé le courant deux fois. Voilà, l’équilibre.","une-fois"],
  ["Chantez avec lui, pour vous venger.","Je chante faux avec conviction. Ce serait un duo historique, au sens judiciaire du terme.",null,"duo"]],{loc:["restaurant"],per:[2,3]}),
 L("La guerre des machines",null,
  "Noah m’a offert une cafetière italienne « pour que je sache enfin faire un vrai café ». Je lui ai offert un shaker « pour qu’il apprenne à s’énerver ». Match nul, pour l’instant.",
  "Il a utilisé le shaker comme pot de fleurs. Moi, j’ai fait du café avec la cafetière. Qui gagne ?",[
  ["Lui. Les plantes y gagnent.","Je sais. Il a mis une plante grasse dedans. Elle s’appelle Raven. Je trouve ça vexant et touchant.",null,"plante-grasse"],
  ["Vous. Le café y gagne.","Je ne m’avance pas. Mais j’ai bu mon propre café sans rien dire. L’honneur est sauf.",null,"cafe-raven"],
  ["Personne. Vous êtes aussi têtus l’un que l’autre.","Têtue, moi ? Je suis constante.","Lui, il est têtu avec le sourire. C’est la pire espèce.","tetus"]],{loc:["restaurant","cafe"]}),
 L("Sept groupes, une salle","Un camion bloque la rue. Un contrebassiste en sort une contrebasse plus haute que lui en jurant en italien.",
  "Sept groupes ont répondu à mon appel. Un seul a lu qu’il fallait venir à vingt heures.",
  "J’ai une salle pour cinquante personnes, une contrebasse dans l’entrée et un batteur qui négocie avec la pluie. On fait quoi ?",[
  ["On accueille tout le monde, quitte à jouer serré.","Serré, oui. Huit mètres carrés de scène, des tabourets déplacés, personne ne s’assoit et tout le monde danse.",null,"jouer-serre"],
  ["On trie. Qui sait vraiment jouer ?","J’ai déjà trié : le contrebassiste passe, le batteur attend sous l’auvent. L’art, c’est surtout une question de météo.",null,"trier"],
  ["On improvise un festival de rue.","On a la rue, la pluie et la contrebasse. Il manque seulement un permis. Je ne le demande pas.",null,"festival-rue"]],{loc:["restaurant"],per:[2]}),
 L("Une plante qui ne dit rien",null,
  "Un habitué m’a offert une plante en pot. J’ai dit que je ne savais pas m’en occuper. Il a répondu : « tant mieux, ça vous apprendra ».",
  "Elle est sur le comptoir depuis ce matin. Je lui parle un peu. Je ne vous l’avais pas dit.",[
  ["Elle a un nom ?","Pas encore. La dernière a été baptisée « Tragédie ». Je cherche plus optimiste.",null,"nom-plante"],
  ["Dites-lui de ne pas mourir.","J’ai tenté la menace, ça n’a pas marché. Je suis passée à la musique.","Elle préfère le jazz. Le rock la fait pencher.","menace-plante"],
  ["Je viendrai la voir, de temps en temps.","Vous parlez de la plante. Évidemment que vous parlez de la plante.",null,"visite-plante"]],{min:"familiar",loc:["restaurant"]}),
 L("L’inventaire",null,
  "Je fais l’inventaire. J’ai trouvé trente-sept citrons, une paire de lunettes et une lettre d’amour pliée en quatre. Je ne l’ai pas ouverte.",
  "Les lunettes, je les rends. Les citrons, ça fera du sirop. La lettre… je ne sais pas qui la mérite. Vous en feriez quoi ?",[
  ["La rendre sans la lire.","Voilà de la droiture. Je ne m’y attendais pas, ça me met mal à l’aise.",null,"lettre-rendre"],
  ["La lire, par curiosité.","Moi aussi, j’ai failli. Je l’ai remise dans le tiroir, à l’envers, pour me punir.",null,"lettre-lire"],
  ["La garder, au cas où l’auteur revienne.","Ça, c’est la voix du comptoir. On garde. On attend. Parfois quelqu’un finit par se pointer.",null,"lettre-garder"]],{loc:["restaurant"],per:[3]}),
 L("Le toast","Un client lève son verre pour porter un toast, puis perd le fil au bout de cinq mots et se rassoit, très digne.",
  "Il a commencé par « Aux amis » et fini par « aux ratés ». La salle s’est mise à applaudir. Je l’ai raccompagné jusqu’à la porte.",
  "On dit quoi à quelqu’un qui est à la fois triste et drôle ?",[
  ["Rien. On lui offre de l’eau.","De l’eau et une table au fond. Ça, je sais faire.",null,"eau-fond"],
  ["Qu’il reviendra avec de meilleures raisons de trinquer.","Je ne l’aurais pas mieux dit. Il a ri, puis pleuré, puis commandé un thé.",null,"meilleures-raisons"],
  ["Qu’il a du talent pour lever le verre aussi haut.","Parfois il suffit de reconnaître la hauteur du verre. Il est parti plus droit.",null,"hauteur-verre"]],{loc:["restaurant"],per:[2,3]}),
 L("Deux playlists",null,
  "J’ai deux playlists : une pour les soirs qui se tiennent bien, l’autre pour ceux qui dérapent. Hier, je me suis trompée.",
  "Trois couples se sont séparés, un homme a demandé en mariage la serveuse d’à côté. Je ne sais toujours pas qui j’ai influencé. Quelle serait votre playlist du jour ?",[
  ["Quelque chose de lent, pour tout adoucir.","Un slow. Je vois. Vous êtes du genre à réconcilier les tables.",null,"lent"],
  ["Du rock, à fond, pour tout décoiffer.","C’est la playlist de mon jeudi. Les voisins ont déposé une pétition.","Je l’ai signée.","rock"],
  ["Un morceau surprise, sans l’annoncer.","Une bonne playlist ne s’annonce pas. Elle laisse les gens se demander pourquoi ils sourient.",null,"surprise"]],{loc:["restaurant","cafe","atelier"]}),
 L("Un croissant au cas où",null,
  "Noah m’a apporté un croissant au bar à neuf heures du soir, « au cas où ». Au cas où quoi ?",
  "J’ai vingt-neuf ans, un bar, une cuisine. Je ne suis pas à l’abri de la faim, mais je ne suis pas non plus en péril.",[
  ["Il s’inquiète pour vous.","Il s’inquiète pour le monde entier. Je ne suis qu’une partie du périmètre.",null,"inquiet"],
  ["Mangez-le, il a bien fait.","Je l’ai mangé. Il était excellent. Ne le lui dites pas, il reviendrait avec des quiches.",null,"croissant"],
  ["C’est sa façon de dire qu’il vous aime.","Je sais. C’est ce qui me gêne. Je ne sais jamais quoi répondre à une pâtisserie.",null,"patisserie"]],{loc:["restaurant","cafe"],per:[2,3]}),
 L("Le verre propre",null,
  "Tu as remarqué que je pose toujours un verre propre devant la même chaise, au bout du comptoir ? J’ai dit que c’était pour la symétrie.",
  "J’ai menti. Dis-moi que ça ne t’embête pas, sans un mot de trop.",[
  ["Ça ne m’embête pas.","Parfait. Voilà. C’est réglé. Je n’en parle plus.","…Je te servirai un verre propre demain. Pour la symétrie.","pas-embete"],
  ["C’est la plus belle symétrie que je connaisse.","Arrête. Je rougis mal, ça se voit dans toute la salle.",null,"symetrie"],
  ["Je prendrai la chaise d’à côté, pour voir.","Tu veux me tester. Je sais exactement ce que tu fais. Continue.",null,"chaise-a-cote"]],{min:"close",loc:["restaurant"],per:[2,3]})
];

export const sms=[
 M("mojito","Un client a commandé un mojito sans menthe, sans rhum, sans glace et sans sucre. Je lui ai servi un verre d’eau. Il a dit que c’était délicieux.",[
  ["Vous êtes un génie du marketing.","Un génie du recyclage de comptoir. Je lui ai même demandé s’il voulait une paille."],
  ["Il vous a remerciée ?",["Oui.","Avec un regard de fidèle. Je n’ai jamais été aussi inquiète."]]]),
 M("lave-vaisselle","Mon lave-vaisselle a rendu l’âme en pleine soirée. J’ai lavé trois cents verres à la main en chantant. Quelqu’un a filmé. Dites-moi que ça ne se retrouve pas.",[
  ["Rien n’est irréparable, sauf le lave-vaisselle.","Il est mort en pleine gloire. Je l’enterre demain avec les honneurs."],
  ["Chanter quoi ?",["Un truc de 1987.","Je ne le répéterai pas."]]]),
 M("temps-existe-pas","Un habitué vient de m’expliquer pendant vingt minutes que le temps n’existe pas. Il a payé sa note au tarif de l’année dernière.",[
  ["Prenez-le au mot.","Je l’ai prévenu qu’à l’heure de la fermeture, le temps existait très bien."],
  ["Il n’a pas tort.","Ne l’encouragez pas. Il sera là demain, à la même heure qui n’existe pas."]]),
 M("groupe-annule","Un groupe annule dix minutes avant. Je jette une affiche et je cherche un remplaçant. Vous chantez ?",[
  ["Absolument pas.","Parfait, c’est la réponse que préfèrent mes tympans."],
  ["Je peux jouer du triangle.",["Ça existe encore ?","J’ai un tabouret pour vous. Pas de triangle."]]],{per:[2]}),
 M("citrons","J’ai coupé quarante citrons. Mes mains sentent l’agrume jusqu’à la prochaine éclipse.",[
  ["Gardez un citron pour moi.","Je vous en mets un de côté. Il aura tenu bon."],
  ["Je vous envoie du savon ?","Un savon neutre. N’envoyez surtout pas de parfum, je finirai par m’en servir pour désinfecter."]]),
 M("silence-beau","Les chaises sur les tables. Silence. Il y a un soir par mois où je me dis que le bar est beau. Pas le jour. Ce soir.",[
  ["Il est beau.","Merci. Ne le dites pas aux clients, ils voudraient que ce soit gratuit."],
  ["Profitez du silence.","C’est ce que je fais. Je viens de me servir un verre. Je me l’offre."]],{per:[3]}),
 M("plante-prenom","Mon habitué m’a laissé une plante. Elle s’appelle encore « Rien ». Je dois lui trouver un prénom.",[
  ["Plantagenêt.","Ça a de la tenue. Je le garde."],
  ["Raven Junior.","Ne m’obligez pas à la jeter."]],{min:"familiar",after:"citrons"}),
 M("ping","Rien d’important. Juste pour tester que mon téléphone marche encore. Il marche.",[
  ["Je confirme que le mien aussi.","Bien. Le monde tient encore par les fils."],
  ["Bravo pour cette performance.","Merci. Je suis rodée. Je le teste tous les jours."]],{repeat:20,p:1}),
 M("esteban-comptoir","Esteban a passé deux heures au comptoir à me raconter une idée de photo. Je n’ai servi personne d’autre. Vous pouvez m’expliquer pourquoi je laisse faire ça ?",[
  ["Parce que vous l’aimez bien.",["Ne dites pas de bêtises.","Disons que je le tolère. Beaucoup."]],
  ["Parce que c’est un bon client.","Un excellent client. Il boit lentement, il ne casse rien et il écoute quand on lui coupe la parole."]],{min:"familiar",p:4}),
 M("rentrer","Tu rentres comment ? À pied ? Envoie-moi un mot quand tu seras chez toi, que je sache que la ville ne t’a pas avalé.",[
  ["Je te préviens.",["Merci.","Ne dis à personne que j’ai écrit ça."]],
  ["Tu t’inquiètes ?","Non. Oui. Un peu. N’en fais pas un monde."]],{min:"close",per:[3],p:5}),
 M("karaoke-silence","Ce soir, quelqu’un a demandé le karaoké. Il y a eu un silence si dense qu’on aurait pu le servir en shot.",[
  ["Pitié pour les oreilles.","Je vous ai fait un porte-voix en carton. C’est tout ce que je tolère."],
  ["Je viendrai chanter.","Je vous préviens : je mets le volume à zéro."]]),
 M("nouveau-serveur","Mon nouveau serveur m’a demandé si le shaker se lavait. Sérieusement.",[
  ["Soyez patiente.","Je le suis. Je compte jusqu’à trente avant de répondre."],
  ["Il apprend.","Oui. Je l’ai mis à la plonge. Il va apprendre très vite."]])
];
