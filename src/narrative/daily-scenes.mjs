// Each exchange has two authored replies and remembers what the player chose to say.
const topics = {
 esteban: [
  ["Les photos qu’on garde", "J’ai retrouvé une photo floue de la baie. Je crois que je vais la garder. Vous faites quoi, vous, de vos photos ratées ?",
   "Je garde celles qui me rappellent quelque chose.", "Il y a un vélo rouge dans ce flou. C’est la seule chose dont je me souviens de cette journée.", "souvenirs",
   "J’efface vite. Je préfère repartir de zéro.", "J’aimerais savoir faire ça. J’ai un tiroir entier qui ferme mal.", "tri"],
  ["Le même chemin", "Je passe devant le même mur chaque semaine. Le soleil n’arrive jamais dessus de la même façon. Vous avez déjà une rue préférée ici ?",
   "Je longe la mer dès que j’ai un moment.", "Essayez après la pluie. Les pavés gardent le ciel plus longtemps que la mer.", "bord-de-mer",
   "Je change encore de chemin tous les jours.", "Vous allez trouver les passages que j’ai oubliés. La prochaine fois, dites-moi où vous avez débouché.", "detours"],
  ["Deux cadrages", "Regardez cette porte. Je pourrais cadrer la poignée usée ou la lumière sous le seuil. Qu’est-ce que votre œil attrape en premier ?",
   "La poignée. J’aime voir les traces du passage des gens.", "Alors on garde aussi la peinture écaillée. C’est là que la main s’appuie.", "details",
   "La lumière. J’aime imaginer ce qu’il y a derrière.", "Je vais attendre qu’elle s’étire un peu. Vous avez raison, on a presque envie de frapper.", "imagination"],
  ["Poser pour quelqu’un", "On m’a demandé de poser pour une photo, hier. J’ai passé dix minutes à chercher quoi faire de mes mains. Ça vous arrive ?",
   "Je suis plus à l’aise quand je peux bouger.", "Je demanderai à la prochaine personne de me faire visiter la rue avec son appareil. Ça m’aurait aidé.", "en-mouvement",
   "J’aime qu’on m’explique ce qu’on cherche.", "C’est ce que je fais avec mes modèles. J’avais oublié de le demander pour moi.", "consignes"],
  ["Une heure à soi", "Quand je ferme l’atelier plus tôt, je marche sans appareil. Au début, je cherchais quand même des images. Et vous, vous décrochez comment ?",
   "Je sors marcher, même si je ne vais nulle part.", "Il y a un escalier derrière la galerie qui débouche sur la baie. Parfait pour marcher pour rien.", "marche",
   "Je préfère passer une heure au calme chez moi.", "Je comprends. Chez moi, c’est le seul endroit où je laisse mes tirages face contre table.", "chez-soi"],
  ["Ce qui reste hors cadre", "La plus jolie photo que j’ai prise hier coupait la main de la personne. J’ai gardé l’autre. C’était elle qui racontait le mieux le geste.",
   "J’aime les images qui me laissent chercher un peu.", "Alors je vais garder les deux quelque temps. Vous me donnez envie de revoir la première.", "mystere",
   "J’aime comprendre ce que la personne faisait.", "Elle rapiéçait sa manche, sans lever les yeux. C’est ce que j’aurais aimé qu’on voit.", "gestes"],
  ["Le tirage de trop", "J’ai tiré la même photo quatre fois. À la fin, j’ai appelé quelqu’un pour qu’on me dise d’arrêter. Vous savez vous arrêter, vous ?",
   "J’ai besoin de laisser passer une nuit.", "Je vais essayer. Demain, je regarderai les quatre à la lumière du jour.", "dormir-dessus",
   "Je demande l’œil de quelqu’un en qui j’ai confiance.", "C’est curieux, comme leur réponse compte moins que leur façon de regarder.", "second-regard"]
 ],
 raven: [
  ["Avant le premier morceau", "Je teste les morceaux à salle vide. Parfois ce qui marche à deux ne marche plus dès que vingt personnes parlent. Vous écoutez quoi quand vous rentrez ?",
   "Quelque chose de vif. Ça me fait changer d’air.", "Je fais ça avec les morceaux à batterie sèche. Il suffit que le batteur entre et je suis ailleurs.", "rythme",
   "Je coupe tout. J’ai besoin d’un peu de silence.", "Je garde cinq minutes sans musique avant d’ouvrir. Après ça, le premier morceau sonne toujours mieux.", "silence"],
  ["La table du fond", "La table derrière l’enceinte est la plus calme du bar. Un habitué m’a suppliée de garder ça pour moi. Vous vous placez où dans une salle ?",
   "Au fond, pour voir la salle entière.", "Je garde souvent un œil sur ce coin depuis le comptoir. On s’y comprend sans crier.", "au-fond",
   "Près de la scène, si je suis là pour écouter.", "Alors évitez la table de droite. Le plancher vibre bien, mais personne n’y pose un verre droit.", "pres-scene"],
  ["Une affiche raturée", "Une affiche de concert où on ne trouve même pas l’heure. J’en suis à mon troisième coup de feutre. Vous liriez quoi en premier ?",
   "L’heure. J’aime pouvoir prévoir ma soirée.", "Vingt heures, en gros. C’est toujours ce que je finis par chercher sur les affiches des autres.", "prevoir",
   "Le nom du groupe. Même inconnu, ça me donne envie d’écouter.", "D’accord, le nom au milieu. Et cette fois sans le dessin qui mange la moitié du papier.", "decouvrir"],
  ["Après la fermeture", "Après la fermeture, je m’assois enfin de l’autre côté du comptoir. Quand je vois la salle d’ici, ça ressemble presque à un autre bar.",
   "Moi aussi, j’aime rester un peu après le départ des gens.", "C’est l’heure où je décide des morceaux du lendemain. Le lieu fait moins de bruit dans ma tête.", "apres",
   "Quand c’est fini, j’aime rentrer directement.", "Je vous comprends. Il y a des soirs où le seul bon bruit, c’est celui de la porte en train de se fermer.", "rentrer"],
  ["Une chanson demandée", "Un client me demande le même morceau depuis des semaines. Il le chantonne très mal, mais il le demande gentiment. Je vais finir par céder.",
   "Chez moi, certaines chansons tournent en boucle aussi.", "Je fais ça avec les albums que je viens d’acheter. Au bout d’une semaine, ils me rappellent même les mauvais cafés.", "repetition",
   "Je préfère découvrir un morceau sur le moment.", "Alors restez à l’écoute de la transition. C’est là que je glisse mes petites surprises.", "surprise"],
  ["Le tabouret bancal", "Les gens choisissent toujours ce tabouret, même quand je leur dis qu’il bouge. Au bout d’un moment, j’ai arrêté de le déplacer.",
   "J’ai moi aussi mes places attitrées.", "Tant que vous ne me dissimulez pas une cale sous le pied, ça me va. J’en ai déjà retrouvé trois.", "habitudes",
   "Je change de place pour voir ce que ça donne.", "Par ici, alors. À côté du comptoir, on entend la salle et le retour de scène en même temps.", "changer-place"],
  ["La première répétition", "Quand quelqu’un répète ici pour la première fois, je lui propose d’essayer sans public. Je déteste qu’on me regarde chercher mes notes.",
   "J’ai aussi besoin d’essayer seul avant de montrer.", "Je garderai ça en tête si je vous demande un jour de me faire écouter ou lire quelque chose.", "essayer-seul",
   "Ça me rassure d’avoir quelqu’un dans la pièce.", "Une seule personne, sans commentaire ? Ça, je pourrais le supporter aussi.", "presence"]
 ],
 noah: [
  ["La tasse ébréchée", "J’ai une tasse que je ne sers plus. C’était celle de mon père. Elle est ébréchée depuis si longtemps que je sais où poser les lèvres. Vous gardez ce genre d’objet ?",
   "Oui, les objets un peu usés comptent pour moi.", "J’aime surtout qu’elle soit encore utile. Elle sert à mon premier café, avant que j’ouvre.", "objets-uses",
   "Je garde surtout des photos ou des lettres.", "Il glissait ses recettes au verso des factures. J’en ai gardé quelques-unes sans savoir encore quoi en faire.", "papiers"],
  ["Une cuillère au hasard", "On me demande combien de cannelle je mets dans ce gâteau. Mon carnet dit juste « une cuillère ». J’essaie de retrouver laquelle.",
   "Je cuisine souvent à l’œil.", "Alors vous comprenez le problème. La recette doit fonctionner aussi chez quelqu’un qui a d’autres cuillères.", "a-l-oeil",
   "Je suis les recettes à la lettre.", "Vous seriez une bonne personne pour relire mon carnet. Rien que « four assez chaud », je ne sais plus ce que ça veut dire.", "precis"],
  ["Le marché de bonne heure", "J’ai acheté des poires avant même de savoir quoi en faire. Elles sentaient bon de l’autre bout de l’étal. Vous choisissez comment, au marché ?",
   "Je prends ce qui me donne envie sur place.", "On pourrait imaginer le menu comme ça. Pour aujourd’hui, je pense à des poires juste poêlées.", "au-marche",
   "J’arrive avec une liste. Sinon, j’achète trop.", "Prenez-moi une liste, la prochaine fois. Ou venez m’aider à expliquer au primeur pourquoi j’ai dit oui à huit poires.", "liste"],
  ["La pause de cinq minutes", "Je suis allé regarder la mer pendant ma pause. Le café a tenu sans moi. J’ai dû me le rappeler deux fois avant de lâcher la poignée.",
   "Il m’arrive aussi de culpabiliser quand je fais une pause.", "Si le sujet revient entre nous, on n’aura pas besoin de se raconter toute l’histoire une seconde fois.", "culpabilite",
   "Je bloque du temps pour moi dès que je peux.", "Cinq minutes au calendrier, pour commencer. Dit comme ça, ça paraît faisable.", "temps-pour-soi"],
  ["Un goût d’ailleurs", "Je cherche un goût qui rappelle une ville sans l’écrire sur l’étiquette. Pour Lunéa, moi, je commencerais avec du citron. Et pour un endroit que vous connaissez ?",
   "Je penserais à une brioche encore chaude.", "La boulangerie qui chauffe toute la rue, je vois très bien. On pourrait partir de ça.", "brioche",
   "À une soupe qu’on mange quand il pleut.", "Ce sont les recettes où je me souviens le mieux de la personne qui me tendait le bol.", "soupe"],
  ["Les pages collées", "J’ai renversé du café sur une recette. En décollant les pages, j’ai retrouvé le premier essai au dos. Il était bien meilleur que dans mon souvenir.",
   "J’aime savoir comment les choses ont commencé.", "Je vais garder la première version à côté de la nouvelle. Il y a de la place pour les deux dans le carnet.", "origines",
   "Je préfère voir ce qu’on a réussi à améliorer.", "Alors cherchez le mot barré. J’ai fini par retirer la moitié du sucre. Ça a changé tout le reste.", "evolution"],
  ["Réserver une chaise", "Il y a une habituée qui arrive toujours avant sa sœur. Elle pose sa veste sur la chaise libre. J’ai appris à laisser cette place sans poser de question.",
   "Je suis plutôt du genre à arriver en avance aussi.", "Je sers son café dès qu’elle s’assoit. Dites-moi un jour si vous aimez aussi qu’on vous laisse attendre au chaud.", "en-avance",
   "J’aime qu’on me garde une place quand j’arrive.", "C’est tout bête, une chaise libre. Je crois que c’est devenu ce que je préfère dans mon travail.", "place-gardee"]
 ],
 lily: [
  ["Un livre plié", "J’ai récupéré un livre dont quelqu’un avait plié toutes les pages importantes. En le relisant, je me suis surprise à attendre ses marques. Vous en laissez, vous ?",
   "Je note parfois une phrase au crayon.", "Si elle vous suit encore dans la rue, elle mérite bien quelques mots dans la marge.", "annotations",
   "Je garde mes livres en bon état.", "Dans ce cas, je vous montrerai mes marque-pages. La moitié sont des tickets de caisse.", "marque-pages"],
  ["Le rayon de traverse", "Une lectrice voulait un polar. Elle est repartie avec un carnet de voyage parce que le héros traversait la même ville. Vous trouvez vos livres comment ?",
   "Je me fie à la première page.", "Je peux vous faire lire deux débuts, la prochaine fois. Sans vous montrer les couvertures.", "premiere-page",
   "Je demande conseil si quelqu’un connaît le rayon.", "Alors j’aimerais savoir ce que vous avez aimé dernièrement. Ça m’aidera à ne pas vous tendre mon favori par réflexe.", "conseils"],
  ["Lire à voix haute", "J’ai préparé une lecture pour la librairie. Lue à voix haute, une de mes phrases est tellement longue que j’ai dû m’arrêter au milieu.",
   "Je reconnais ce problème quand je raconte quelque chose.", "Et quelqu’un finit toujours par vous demander de revenir au début. Je vais poser un point là.", "recit-oral",
   "Je lis volontiers à voix haute quand je bloque.", "Je vais garder l’habitude. J’entends les passages trop serrés avant de les voir.", "lecture-voix"],
  ["La lettre dans le livre", "J’ai trouvé une liste de courses dans un roman d’occasion. « Pain, figues, appeler maman. » J’arrête pas de penser aux figues.",
   "J’aime inventer des histoires à partir de petits détails.", "Alors je vous laisse les figues. Moi, j’essaie encore de décider quand la personne a appelé.", "inventer",
   "Je conserve aussi des petits bouts de papier.", "J’en ai une boîte derrière le comptoir. Ce matin, elle a gagné une écriture que je ne connais pas.", "papier"],
  ["Une couverture rassurante", "Les soirs où j’ai du mal à choisir un livre, je relis le même chapitre. Il s’y passe à peine quelque chose. C’est pour ça que ça marche.",
   "J’ai aussi des histoires vers lesquelles je reviens.", "Ça me plaît de savoir qu’on peut revenir à un endroit qui tient dans quelques pages.", "relire",
   "Je préfère un récit qui m’emmène loin de ma journée.", "La prochaine fois, je vous montrerai le roman qui m’a fait rater mon arrêt de bus.", "ailleurs"],
  ["L’heure de fermeture", "À la fermeture, il reste souvent un livre sorti du rayon. J’aime deviner ce que quelqu’un y cherchait avant de le ranger.",
   "En librairie, je cherche souvent une idée à offrir.", "Voilà pourquoi certaines personnes lisent tout le résumé, et d’autres pensent déjà à la personne en regardant le titre.", "offrir",
   "Je feuillette pour le plaisir de tomber sur quelque chose.", "Alors je ne rangerai pas trop bien la table de devant. Un peu de désordre rend service.", "feuilleter"],
  ["Ce qu’on raconte", "Parfois, les gens me disent exactement quel livre ils veulent. Parfois, ils commencent par me raconter leur semaine. J’aime bien quand on a le temps pour les deux.",
   "J’ai besoin de temps avant de parler de moi.", "On pourra parler du livre. Et s’il y a autre chose un jour, on aura toujours une chaise disponible.", "prendre-temps",
   "Je parle plus facilement si la personne partage aussi.", "Alors je commencerai. Aujourd’hui, j’ai écrit trois lignes et j’en ai gardé une. C’est déjà mieux qu’hier.", "echanger"]
 ]
};

export const dailyScenes = Object.entries(topics).flatMap(([actor, entries]) =>
 entries.map(([title,text,replyA,reactionA,valueA,replyB,reactionB,valueB],i)=>{
  const id="daily."+actor+"."+(i+1);
  const answer=(text,value,dimension)=>({
   speaker:actor,text,end:true,effects:[
    {type:"memory",action:"record",actor,subject:"player",key:id,category:"preference",value,tone:"neutral",source:"told"},
    {type:"relation",actor,action:"score",dimension,delta:1}
   ]
  });
  return {
   id,title,kind:"talk",partner:actor,participants:[actor],priority:1,
   locations:["atelier","beach","jetty","gallery","restaurant","cafe","books","market","garden"],
   periods:[0,1,2,3],repeat:"cooldown",cooldown:4,
   requires:[{type:"completed",scene:"prologue.arrival"},{type:"met",actor}],
   start:"hello",nodes:{
    hello:{speaker:actor,text,choices:[{id:"a",text:replyA,next:"a"},{id:"b",text:replyB,next:"b"}]},
    a:answer(reactionA,valueA,"trust"),b:answer(reactionB,valueB,"affinity")
   }
  };
 })
);
