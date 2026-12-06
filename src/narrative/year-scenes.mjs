// The year's landmarks are measured from this particular relationship, not from arrival in Lunéa.
const chapterDays=[28,84,168,252,365];
const routes={
 esteban:{loc:"atelier",periods:[0,1,2],chapters:[
  ["Le trajet de retour","J’ai arrêté de répondre « bientôt » quand on me demande quand je reviens. J’ai donné l’heure de mon train à trois personnes. Deux avaient déjà prévu autre chose.",
   "Moi, j’avais prévu de faire une soupe. Elle est restée entière. Finalement, je l’ai emportée à l’atelier. L’important, c’est peut-être d’avoir dit quand je rentrais.",
   ["Ça me fait plaisir de savoir quand je peux te retrouver.","Alors je continuerai à te le dire. Tu pourras en faire ce que tu veux, même si c’est simplement me souhaiter bon retour."],
   ["J’aime que chacun garde ses plans.","Je commence à aimer ça aussi. Je peux rentrer pour retrouver des gens qui ont eu une journée entière sans moi."]],
  ["La photo restée au mur","On m’a demandé d’envoyer mes meilleures images pour un concours. J’ai laissé celle du marché au mur et j’ai choisi une autre photo.",
   "J’aimais trop appeler la marchande pour lui donner des nouvelles du tirage. Je crois qu’il y a des choses dont j’ai envie de continuer à parler ici.",
   ["J’aime qu’une œuvre reste liée à la personne qui l’a rendue possible.","Je lui ai demandé où elle voulait la voir un jour. Elle a dit « chez moi », et j’ai commencé à préparer un deuxième tirage."],
   ["Je serais curieux de savoir comment un inconnu la regarderait.","On pourra en parler avec elle. Qui sait, elle voudra peut-être être là le jour où quelqu’un d’autre la découvrira."]],
  ["Le départ déplacé","Un client voulait me faire avancer le départ d’une journée. Je lui ai dit que j’avais prévu de travailler ici ce jour-là.",
   "J’avais surtout prévu de déjeuner et d’amener une photo à quelqu’un. J’ai encore du mal à appeler ça un engagement, même quand je tiens autant à le faire.",
   ["Pour moi, se réserver du temps compte aussi.","Je vais le dire comme ça au prochain client. Il a besoin de savoir quand je suis libre, pas de recevoir une copie de mon agenda."],
   ["Il y a des jours où je n’ai aucune envie de prévoir.","Il m’en faut aussi. J’en ai gardé un après mon retour. Je sais seulement que j’aimerais rester à Lunéa."]],
  ["La clé de l’atelier","J’ai confié la clé de l’atelier à quelqu’un pour arroser une plante. Il a déplacé le rideau et je ne l’ai vu qu’en rentrant.",
   "La plante était en forme. J’ai mis deux jours à comprendre pourquoi j’avais envie de remettre le rideau exactement à sa place. Avant, je partais sans avoir à compter sur quelqu’un.",
   ["Tu peux avoir envie qu’on touche le moins possible à tes affaires.","Je lui dirai pour le rideau. Et je lui demanderai de revenir arroser la plante. Elle se porte mieux avec lui."],
   ["Ça peut aussi faire du bien de retrouver un lieu un peu différent.","Je l’ai laissé comme ça cet après-midi. À cette heure, la lumière tombe sur la chaise où je voulais que quelqu’un puisse s’asseoir."]],
  ["Une année sans légende","J’ai retrouvé le premier tirage que je t’ai montré. Je me souviens de la lumière. Pour une fois, je me souviens aussi de l’endroit où tu as décidé de te tenir.",
   "J’ai pensé écrire quelque chose au dos, mais j’ai juste mis la date. La prochaine photo, j’aimerais la prendre un jour ordinaire.",
   ["Gardons la date. Elle suffit pour aujourd’hui.","Entendu. Je laisse le tirage là où on pourra le retrouver."],
   ["J’aimerais bien qu’on retourne au même endroit.","Volontiers. J’aimerais que tu me dises ce que tu y vois maintenant."]]
 ]},
 raven:{loc:"restaurant",periods:[2,3],chapters:[
  ["La table du fond","J’ai laissé la table du fond vide un soir où elle aurait pu servir trois fois. Une collègue m’a demandé si je réservais pour quelqu’un.",
   "J’avais juste envie de m’y asseoir quand elle aurait pris la relève. Je me suis entendue dire « oui, pour moi ». Elle a débarrassé le verre qui restait.",
   ["J’aime quand tu t’accordes un moment au milieu du bruit.","Je vais tâcher d’en garder d’autres. Si je te fais signe, tu sauras qu’il y a de la place."],
   ["Je préfère sortir quand j’ai besoin de respirer.","Je peux essayer. Si je fais le tour du bâtiment sans faire la tournée des poubelles, ce sera une première."]],
  ["Le morceau trop tôt","J’ai ressorti un disque d’un carton que je n’ouvrais plus. La dernière fois que je l’ai écouté, je connaissais la personne à côté de moi par cœur. Enfin, je le croyais.",
   "Aujourd’hui j’ai entendu le batteur entrer trop tôt. Je n’avais jamais remarqué. Ça m’a fait rire au milieu d’un souvenir où je ne riais pas.",
   ["Je connais ce mélange. Parfois un souvenir change sans prévenir.","Alors je vais laisser le disque dans la pile. Je ne lui promets rien pour la prochaine soirée."],
   ["Je comprends que tu veuilles encore choisir quand l’écouter.","Oui. Pour l’instant, je vais le retourner dans sa pochette. J’aime que ce soit moi qui le décide."]],
  ["Le lundi fermé","On a fermé un lundi. J’ai reçu un message disant que le quartier avait l’air triste. J’ai failli retourner ouvrir.",
   "À la place je suis allée danser ailleurs. On m’a demandé ce que je faisais dans la vie et j’ai dit que ce soir, j’étais venue danser.",
   ["J’espère que tu pourras remettre ça.","J’ai gardé le billet d’entrée. Il y a une date au dos pour la prochaine fois. Je l’ai entourée avant de me trouver une excuse."],
   ["J’aime aussi les endroits où personne ne me connaît.","Alors tu sais le plaisir de commander un verre et de ne pas se demander qui devra le laver."]],
  ["La porte entrebâillée","J’avais décidé de réparer seule le ferme-porte. Quelqu’un m’a vue sur l’escabeau et m’a demandé si j’avais besoin d’un coup de main.",
   "J’ai dit oui avant d’expliquer comment il fallait s’y prendre. À deux, ça a pris dix minutes. Je n’ai pas encore trouvé comment me vanter de ce résultat.",
   ["Tu pourrais simplement dire que la porte ferme.","C’est vrai. Et quand le prochain truc cassera, je saurai que je peux appeler avant de sortir l’escabeau."],
   ["J’aurais adoré entendre la version où tu as tout fait seule.","J’aurais mentionné le vent et une vis impossible à trouver. Tu aurais été libre de me croire jusqu’à la deuxième bière."]],
  ["Chacun son morceau","J’ai demandé à l’équipe de choisir un morceau pour la fin de soirée. Ils ont passé le mien sans me demander, puis ils ont ajouté les leurs.",
   "Je connais maintenant le moment où j’ai envie de quitter le comptoir. Pour entendre le dernier, je vais m’asseoir du bon côté.",
   ["Je peux écouter le dernier avec toi.","Viens. J’ai laissé un siège libre, et cette fois, la chaise ne grince même pas."],
   ["Garde ce dernier morceau pour ton équipe. J’aimerais te retrouver après.","Ça me plaît. Je vais l’écouter en entier et je te rejoindrai quand la salle se rallumera."]]
 ]},
 noah:{loc:"cafe",periods:[0,1],chapters:[
  ["Deux couverts","Je suis rentré avec deux portions alors que je n’avais invité personne. D’habitude, je cherche aussitôt à qui donner la deuxième.",
   "J’ai mis une étiquette « demain ». Ça m’a fait l’effet étrange de mettre la table pour quelqu’un que j’avais oublié d’inviter depuis longtemps.",
   ["J’aime l’idée de mettre quelque chose de côté pour soi.","J’essaie de me rappeler que demain j’aurai aussi faim, même si personne ne vient manger."],
   ["Si je passe, on peut choisir ensemble de cuisiner autre chose.","Ça me ferait plaisir. J’aurais le droit de venir au marché sans avoir déjà décidé ce qu’on mangera."]],
  ["Le trou dans la recette","Il manque un mot dans la recette de mon père. J’ai essayé le vinaigre, le citron et rien du tout. À chaque fois, ça ressemblait à son plat autrement.",
   "Je crois que j’espérais trouver la bonne version et entendre sa voix en même temps. Je vais noter les trois essais et laisser le lecteur décider.",
   ["Il y a des plats que j’aime refaire à ma façon.","J’aimerais goûter un de ceux-là chez toi un jour. Je te demanderai ce que tu as choisi de garder."],
   ["Je comprends que tu aies eu envie de retrouver le goût exact.","Je l’aurais aimé aussi. Je vais garder l’original, avec le trou, près de ce que j’ai réussi à écrire."]],
  ["La promenade sans service","J’ai demandé à quelqu’un de prendre le service pour aller marcher. Une fois dehors, j’ai encore cherché un raccourci pour rentrer vite.",
   "Au bout du quai, je suis resté regarder un bateau manœuvrer. Pendant un moment, j’ai perdu le compte des minutes et je n’ai pas cherché à le reprendre.",
   ["J’aimerais faire un de ces tours à ton rythme.","D’accord. Si je marche trop vite, on pourra s’arrêter au premier banc sans même inventer une raison."],
   ["Je préfère les promenades où chacun peut se perdre un peu.","C’est une bonne idée. On pourra se retrouver au quai et se raconter ce qu’on a vu chacun de notre côté."]],
  ["La main levée","Aujourd’hui j’ai attendu qu’on me serve. J’avais la main à moitié levée et j’essayais déjà de deviner si la personne avait besoin d’aide.",
   "Elle est venue avec deux tasses. On a discuté de ce que j’avais envie de boire. J’avais oublié le plaisir que ça fait de pouvoir mettre du temps à choisir.",
   ["Ça me ferait plaisir de choisir quelque chose pour toi une prochaine fois.","Je veux bien. Je tâcherai de te dire ce que j’aime si tu me le demandes. Et je peux aussi me laisser surprendre."],
   ["Tu peux aussi me demander d’attendre avec toi.","J’aimerais bien. On pourra rester à la table et laisser quelqu’un d’autre être pressé pour une fois."]],
  ["Une table qui a de la place","J’ai fait une petite table pour marquer le coup. J’ai mis deux assiettes de côté, puis j’ai arrêté de compter les gens qui risquaient de passer.",
   "Je voulais me rappeler les gens avec qui j’ai appris à rester à table après avoir fini de manger. J’ai envie que ça continue l’année prochaine.",
   ["Je peux prendre une chaise et rester un moment.","Prends celle-là. Elle est près de la fenêtre. Cette fois je m’assois aussi."],
   ["Je préfère t’aider à ranger quand il sera temps.","Alors je frotterai les tables et tu me diras où remettre les chaises. On aura encore le temps de finir notre discussion."]]
 ]},
 lily:{loc:"books",periods:[0,1,2],chapters:[
  ["Le livre mal remis","J’ai remis ton livre dans le mauvais rayon. J’étais en train de penser à quelque chose que tu avais dit et je l’ai rangé avec les cartes de la ville.",
   "Il a fallu qu’une cliente me le demande pour que je me rappelle où j’avais eu cette pensée. Je crois qu’on va finir par avoir des souvenirs rangés un peu partout.",
   ["J’aime bien retrouver une pensée par le hasard d’un objet.","Alors je vais laisser le marque-page à cet endroit. Si tu le retrouves, tu pourras décider à quoi ça te fait penser."],
   ["Si je t’ai dit quelque chose d’important, je préfère qu’on en reparle.","Tu as raison. Je pourrai commencer par te demander si je me souviens bien."]],
  ["Une fin qu’on laisse","J’ai retiré trois phrases d’une histoire. Dans chacune, j’expliquais pourquoi quelqu’un était parti. En relisant, j’ai su que j’avais écrit trois excuses pour la même personne.",
   "J’ai laissé le personnage devant la porte. La lectrice à qui j’ai montré la page m’a dit qu’elle aurait frappé une dernière fois. J’ai envie de lui laisser cette idée.",
   ["J’aime quand on laisse les gens imaginer leur manière d’agir.","Moi aussi. La prochaine fois que je voudrai expliquer toute une scène, je vais relire celle-là avant d’ajouter une ligne."],
   ["J’aurais voulu savoir si quelqu’un ouvrait.","J’y ai pensé toute la nuit. Je crois que je garde la réponse pour une autre histoire."]],
  ["La lettre qu’on envoie","J’ai écrit à quelqu’un à qui j’avais promis de donner des nouvelles. J’attendais depuis des mois d’avoir une bonne nouvelle à annoncer.",
   "Finalement je lui ai décrit le plat que j’avais brûlé la veille. Elle m’a envoyé une photo de sa casserole. Je crois qu’elle attendait juste que j’écrive.",
   ["J’aime recevoir des nouvelles ordinaires.","Alors, la prochaine fois que j’aperçois quelque chose qui me fait penser à toi, je n’attendrai pas que ça devienne une histoire entière."],
   ["Je préfère écrire quand j’ai vraiment quelque chose à dire.","Je comprends. Tu peux aussi garder la casserole pour la prochaine fois qu’on se voit."]],
  ["Les mots qu’on corrige à deux","On a essayé de décider où mettre une virgule. Chacun a lu la phrase, puis l’autre a fini par entendre ce qu’elle disait à voix haute.",
   "J’aimerais réussir à faire pareil dans une discussion. Dire une phrase, écouter comment elle arrive. J’ai tendance à préparer la suivante trop vite.",
   ["Je sais apprécier quand quelqu’un reprend sa phrase.","Alors tu pourras me laisser recommencer si tu sens que je suis partie avec les mauvais mots."],
   ["Moi, je préfère qu’on parle même quand la phrase est maladroite.","Je vais essayer. La virgule peut attendre mon prochain manuscrit."]],
  ["Le carnet presque plein","Je suis arrivée à la dernière page du carnet. J’avais le choix entre écrire tout petit ou commencer le suivant. J’ai acheté le suivant.",
   "Il reste de la place pour deux phrases dans l’ancien. J’en ai écrit une sur nous et j’ai laissé l’autre ligne blanche.",
   ["J’aimerais qu’on laisse la deuxième ligne comme elle est.","D’accord. On pourra revenir la regarder quand on aura envie de se souvenir de ce moment."],
   ["On peut commencer autre chose dans le nouveau.","Oui. Je vais le laisser à portée de main. Je ne sais pas encore de quoi on aura envie de parler."]]
 ]}
};

export const yearScenes=Object.entries(routes).flatMap(([actor,{loc,periods,chapters}])=>
 chapters.map(([title,opening,prompt,a,b],i)=>{
  const prefix="arc."+actor+".year-",id=prefix+(i+1);
  const requires=[
   {type:"relation",actor,test:"contact",value:true},
   {type:"relation",actor,test:"closenessAtLeast",value:"close"},
   {type:"relation",actor,test:"clearConflict",value:true},
   {type:"relation",actor,test:"clearBoundary",value:true},
   {type:"after",scene:"arc."+actor+".close",minSlots:4*chapterDays[i]}
  ];
  if(i) requires.push({type:"after",scene:prefix+i,minSlots:28});
  const ending=(text,value)=>({speaker:actor,text,end:true,effects:[
   {type:"memory",action:"record",actor,subject:"player",key:id,category:"moment",value,tone:"neutral",source:"experienced"}
  ]});
  return {id,title,kind:"talk",partner:actor,participants:[actor],locations:[loc],periods,priority:7,requires,start:"opening",nodes:{
   opening:{speaker:actor,text:opening,next:"choice"},
   choice:{speaker:actor,text:prompt,choices:[{id:"a",text:a[0],next:"a"},{id:"b",text:b[0],next:"b"}]},
   a:ending(a[1],"first"),b:ending(b[1],"second")
  }};
 })
);

// Raven remembers what the player wanted more of. Existing completed chapters keep
// their original memories and receive the default dialogue until a new choice is made.
const ravenPreference="raven-time-together";
const preference=value=>({
 type:"memory",action:"record",actor:"raven",subject:"player",key:ravenPreference,
 category:"preference",value,tone:"neutral",source:"told"
});
const ravenChapters=yearScenes.filter(scene=>scene.partner==="raven");
const [first,second,third,fourth,last]=ravenChapters.map(scene=>scene.nodes);
first.choice.text="J’aime te retrouver même quand je travaille. Mais dis-moi un truc : est-ce que tu aimerais qu’on se voie plus ailleurs, ou est-ce que ça te plaît qu’on se retrouve ici ?";
first.choice.choices[0].text="J’aimerais te voir ailleurs de temps en temps, juste tous les deux.";
first.choice.choices[1].text="J’aime te retrouver ici. J’aimerais découvrir davantage tes soirées.";
first.a.text="Je peux essayer de garder un lundi. Si j’ai du mal à quitter le bar, ce sera à moi de trouver comment faire.";
first.b.text="Ça me fait plaisir. La prochaine fois que je programme une soirée un peu bizarre, je t’en parle avant d’en parler aux habitués.";
first.a.effects.push(preference("outside"));
first.b.effects.push(preference("bar"));

function remembered(line,outside,bar){
 line.textVariants=[
  {memory:{actor:"raven",test:"value",key:ravenPreference,value:"outside"},text:outside},
  {memory:{actor:"raven",test:"value",key:ravenPreference,value:"bar"},text:bar}
 ];
}

remembered(second.opening,
 "Tu voulais qu’on se voie ailleurs. J’ai enfin gardé un lundi. J’avais prévu de faire une course en passant par le bar et j’ai dû m’écouter dire ça pour comprendre ce que je faisais.",
 "Tu voulais entendre les groupes dont je te parle. J’en ai trouvé un qui joue presque sans ampli. J’ai commencé à te garder le meilleur siège avant de me demander ce que tu avais envie d’entendre.");
remembered(second.choice,
 "Le kiosque du quai fait encore des cafés quand le soleil se couche. On peut aller jusque-là ou commencer par marcher et décider après.",
 "On peut les écouter à cette table, ou je peux te présenter l’équipe avant la balance. Tu as le droit de venir pour le concert, sans finir à porter des caisses.");
remembered(second.choice.choices[0],"Le café au bout du quai me tente.","J’aimerais entendre le groupe depuis la salle, avec toi.");
remembered(second.choice.choices[1],"Marchons sans décider où on s’arrête.","Présente-moi l’équipe. Ça m’intéresse de voir comment ça se prépare.");
remembered(second.a,"Alors je garde les mains libres et je laisse la clé ici. Je te rejoins devant la porte.","Je te garde la chaise à côté de la mienne. Si quelqu’un veut me parler du travail entre deux morceaux, il attendra.");
remembered(second.b,"Je te suis. Et si je me mets à donner des horaires, demande-moi ce que je compte ouvrir exactement.","D’accord. Si je te tends une caisse sur le trajet, tu me la rends. Tu viens voir, et je tiens à ce que tu puisses profiter de ta soirée.");

remembered(third.opening,
 "J’ai bien aimé qu’on parle d’autre chose que du Raven. Ça m’a fait bizarre de découvrir combien de choses j’avais remises à plus tard sous prétexte qu’il fallait ouvrir.",
 "J’ai failli te demander d’arriver tôt pour m’aider pendant les balances. J’ai arrêté d’écrire au milieu du message. Tu commençais à apparaître dans mon planning comme si je pouvais compter ton temps.");
remembered(third.choice,
 "L’équipe a mis un message pendant mon jour de repos et je n’ai pas répondu jusqu’au soir. J’ai besoin d’apprendre à faire ça sans te rendre responsable de me changer les idées.",
 "J’aime bien t’avoir ici. Je veux savoir si tu aimes toujours y venir quand je suis occupée, et si je te demande trop quand tu passes.");
remembered(third.choice.choices[0],"Ça me plaît de se retrouver ailleurs. On peut aussi garder certains soirs chacun de son côté.","Je viens pour te voir. Je préfère que tu me demandes franchement si tu as besoin d’aide.");
remembered(third.choice.choices[1],"J’aimerais qu’on se demande avant de réserver une soirée entière.","Il m’arrive d’aimer aider. Je veux pouvoir choisir quand.");
remembered(third.a,"D’accord. La prochaine fois, je te proposerai un soir. Tu pourras dire que tu as déjà des plans, même si le plan c’est d’être tranquille.","Tu as raison. Je vais te dire le jour où j’ai besoin d’aide et te demander séparément quand tu as envie de me voir.");
remembered(third.b,"Tu peux compter là-dessus. Je vais déjà commencer par arrêter d’appeler le lundi « notre lundi » sans t’en avoir parlé.","Alors je poserai la question. Si tu dis non, je peux encore avoir envie que tu restes pour le dernier morceau.");

remembered(fourth.opening,
 "J’ai fermé le bar un lundi et je me suis rendu compte que je n’avais pas encore parlé de notre prochaine sortie. Ça m’a plu de pouvoir la proposer sans d’abord négocier avec mon planning.",
 "Je vais demander à quelqu’un de prendre le comptoir avant le dernier morceau. J’ai envie de m’asseoir avec toi. Tout le bar a l’air de trouver ça faisable, à part moi quand je me mets à y réfléchir.");
fourth.choice.text="Ça peut changer, tu sais. En ce moment, tu as plutôt envie qu’on se retrouve loin du bar ou qu’on partage un peu plus ce qui s’y passe ?";
fourth.choice.choices[0].text="J’ai surtout envie de garder du temps à deux hors du bar.";
fourth.choice.choices[1].text="J’ai envie de continuer à partager certaines de tes soirées au bar.";
fourth.a.text="Alors je poserai la question plus tôt cette fois. J’ai même une idée, et je n’ai besoin d’ouvrir aucune porte pour la mettre en route.";
fourth.b.text="D’accord. Je peux te laisser choisir la soirée qui te plaît. Je m’arrangerai pour en écouter une partie avec toi.";
fourth.a.effects.push(preference("outside"));
fourth.b.effects.push(preference("bar"));

remembered(last.opening,
 "L’équipe a trouvé une table au calme sur le quai. J’ai demandé comment ils savaient que je cherchais ça. Ils ont dit que j’en avais parlé assez souvent pour que tout le monde soit au courant.",
 "J’ai fait mettre deux chaises près de la scène. J’en ai vu une troisième et j’ai failli la retirer. Finalement, je l’ai repoussée vers l’équipe. Il y a de la place pour chacun ce soir.");
remembered(last.choice,
 "J’aimerais qu’on y aille un de ces soirs. Si on a envie de se retrouver ailleurs après, on aura toute la soirée pour le décider.",
 "Je vais écouter le dernier morceau avec toi avant de revenir au comptoir. Je me souviens très bien du genre de soirée que tu m’as dit vouloir partager.");
remembered(last.choice.choices[0],"J’aimerais qu’on retourne au quai ensemble.","Gardons ces places pour le dernier morceau.");
remembered(last.choice.choices[1],"Pour la prochaine fois, j’aimerais te montrer un endroit que j’aime.","On peut aussi laisser une soirée au hasard et voir quel groupe on découvre.");
remembered(last.a,"Je ferai fermer sans moi. Et si j’arrive quand le café est déjà froid, tu auras le droit de me le faire remarquer.","Viens. Je te laisse choisir la chaise. Cette fois je connais le nom du groupe, mais je vais attendre qu’on l’ait entendu avant de commencer à en parler.");
remembered(last.b,"Ça me dit. J’aime que tu aies aussi des coins à me montrer. Je viendrai sans avoir besoin de connaître la rue à l’avance.","Marché conclu. Quelqu’un d’autre choisit le programme, et pour une fois je pourrai te demander ce que tu penses de la musique pendant qu’elle joue.");

// Each pair is specific to the history of this character and can be revised later.
const annualPreferences={
 esteban:{
  key:"esteban-shared-time",values:["spontaneous","planned"],review:2,
  opening:[
   "Le train arrive à dix-sept heures. J’ai envie de te revoir quand je descends, mais je ne sais pas si tu préfères que je t’écrive en arrivant ou qu’on se garde un soir.",
   "Écris-moi en arrivant. J’aime décider sur le moment quand c’est possible.",
   "J’aime bien l’idée de savoir que je pourrai te demander si tu veux marcher. S’il pleut, on pourra même changer d’idée ensemble.",
   "Réservons un moment. Ça me plaît d’avoir quelque chose à attendre.",
   "Je garde le jeudi. Je vais l’écrire avant d’ouvrir mes mails, sinon le travail va gagner par habitude."
  ],
  reviewText:[
   "Mon prochain séjour va durer plus longtemps que prévu. J’aimerais savoir ce que tu attends de moi quand je reviens. Ça a peut-être changé depuis la dernière fois.",
   "Dis-moi quand tu rentres. On verra sur le moment pour se revoir.",
   "D’accord. Tu auras quand même la date de retour. J’ai appris à faire la différence entre garder une soirée libre et disparaître du calendrier.",
   "J’aimerais qu’on choisisse un moment, même si on doit le déplacer ensuite.",
   "Je te propose le premier soir où j’aurai vraiment le temps. Si ça bouge, j’essaierai de te le dire avant d’avoir trouvé une solution parfaite."
  ],
  branches:{
   1:[
    ["J’ai attendu d’être sur le quai pour t’écrire. À la descente du train, je n’avais encore rien décidé. J’avais pris deux sandwichs au buffet, au cas où.",
     "Après ton message, j’ai repéré un escalier qui descend vers la mer. Ça me plaît de pouvoir changer mes plans en sortant de la gare.",
     "Allons voir où il mène.", "Je laisse mon sac ici ? J’ai suffisamment fait le tour de la ville avec lui.",
     "Je préfère passer mon tour aujourd’hui.", "D’accord. Je garderai l’escalier pour une autre promenade. Je suis content de t’avoir écrit."],
    ["J’ai vu le jeudi sur mon agenda en préparant mon retour. Pour faire rentrer un client, j’ai commencé par déplacer sa demande au vendredi.",
     "Ça m’a étonné que ce soit aussi simple. J’ai encore envie de garder le jeudi pour nous. On peut décider ensemble ce qu’on en fait.",
     "On se retrouve à la sortie du train ?", "Volontiers. J’aurai de quoi te montrer deux tirages avant la nuit.",
     "Je préfère qu’on se retrouve plus tard dans la soirée.", "Alors je rentrerai me changer et je t’attendrai devant l’atelier. J’ai déjà pensé à laisser la lampe allumée."]
   ],
   3:[
    ["Je savais que je pouvais t’écrire en rentrant. Je ne t’ai rien demandé pendant le trajet. J’ai retrouvé le plaisir de me demander ce que j’allais faire une fois ici.",
     "Un client a essayé de me garder un soir de plus. J’ai pris le train quand même. J’avais envie de revoir la baie, caser quelque chose ou simplement passer chez moi.",
     "J’aime savoir que tu avais envie de rentrer pour toi aussi.", "Moi aussi. Cette fois, le retour faisait partie du voyage dans ma tête.",
     "Tu as envie de marcher maintenant ?", "Oui. Je pourrais te montrer l’endroit où je ralentis quand je reviens avec mon sac."],
    ["Mon client a proposé de me garder un jour de plus. Je lui ai dit qu’on avait déjà choisi de se retrouver à Lunéa. Il a regardé son agenda, puis déplacé sa demande.",
     "Ça m’a fait rire de voir qu’on pouvait tous les deux bouger une case. Avant, j’aurais annoncé après coup que je rentrais le lendemain.",
     "Ça compte pour moi que tu aies tenu ce moment.", "Je vais essayer de le faire aussi les semaines où je manque de marge. C’est souvent là que j’oublie le plus facilement.",
     "Si tu dois un jour déplacer un rendez-vous, dis-le-moi tôt.", "Je peux faire ça. On pourra décider ensemble de ce qui tient encore."]
   ],
   4:[
    ["J’ai trouvé deux billets de train dans la poche de la même veste. L’un date d’avant notre première promenade imprévue. Je reconnais les heures sans avoir à lire le mois.",
     "Maintenant, quand je rentre, je regarde d’abord où j’ai envie d’aller. Certaines fois je t’écris, certaines fois je me promène seul et je te raconte après.",
     "On verra où nous mène ton prochain retour.", "Oui. J’espère juste que j’aurai pensé à manger avant de descendre du train.",
     "J’aimerais garder le souvenir de l’un de ces trajets.", "Alors prends le billet du soir. Ce jour-là, j’ai pris l’escalier dont je t’avais parlé."],
    ["Il y a encore un jeudi barré sur mon agenda. C’est celui où mon train n’est jamais arrivé. J’ai retrouvé ton message qui disait qu’on avait encore le vendredi.",
     "J’aime que nous ayons commencé à nous réserver du temps. Ça m’a appris qu’on pouvait le déplacer sans le perdre.",
     "Gardons une date pour notre prochaine promenade.", "Je te propose le jeudi en fin d’après-midi. Je vérifierai les horaires de train aujourd’hui, pour une fois.",
     "J’aimerais qu’on choisisse aussi un jour où personne ne travaille.", "Oui. J’en vois un sur le mois qui vient. Je vais le garder ouvert jusqu’à ce qu’on se décide."]
   ]
  }
 },
 noah:{
  key:"noah-care-together",values:["attentions","reciprocal"],review:3,
  opening:[
   "Je t’ai laissé une part. En la coupant, je me suis demandé si ce que j’apporte te fait du bien ou si ça prend parfois toute la place.",
   "Ces petites attentions me touchent. J’aime quand tu penses à moi comme ça.",
   "Alors je continuerai quand ça me vient. Et je te demanderai peut-être quelle part tu veux au lieu de choisir la plus grosse pour toi.",
   "J’aimerais pouvoir prendre soin de toi aussi, à ma façon.",
   "Tu peux commencer en me demandant ce que j’ai envie de manger. J’ai l’habitude de répondre pour la table entière."
  ],
  reviewText:[
   "J’ai encore préparé le repas en avance. Je peux le ranger et te laisser choisir ce dont tu as envie. Qu’est-ce qui te ferait plaisir pour les prochaines fois ?",
   "J’aime que tu aies préparé un petit quelque chose. Tu peux continuer si ça te fait plaisir.",
   "Oui. Je vais en profiter aussi. J’ai déjà sorti de quoi m’asseoir avec toi.",
   "J’aimerais prendre le relais de temps en temps. Dis-moi ce qui te ferait du bien.",
   "Un repas où quelqu’un d’autre choisit le menu. Si tu veux, je mets simplement la table."
  ],
  branches:{
   1:[
    ["J’ai préparé une petite boîte pour toi. Il y a de quoi manger et une pomme. J’avais commencé à prévoir le reste de la journée avant de fermer le couvercle.",
     "Si tu en veux, elle est là. Je vais m’asseoir pour manger la mienne pendant qu’elle est encore chaude.",
     "On ouvre les deux ensemble ?", "Oui. Je ne me suis pas rappelé à temps que la mienne avait aussi droit à une part de tarte, alors on partagera la tienne si tu veux.",
     "Je vais la garder pour plus tard.", "Je te laisse choisir le moment. La pomme attendra très bien sans nous."],
    ["Je t’ai gardé une chaise à la table, sans rien poser devant. Quand tu m’as dit que tu voulais aussi t’occuper de moi, j’ai commencé à chercher comment t’en donner l’occasion.",
     "Aujourd’hui j’aimerais sortir pendant qu’il fait encore clair. Si tu veux décider où on va, je me laisse guider.",
     "On peut aller marcher et acheter quelque chose en route.", "Je vais prendre seulement ma veste. Si je reviens avec un panier, tu peux me le rappeler.",
     "Restons là un moment. Je peux te servir quelque chose.", "Un thé, alors. Je vais essayer de ne pas me lever pendant que tu le prépares."]
   ],
   2:[
    ["J’ai failli te faire livrer un repas le jour où tu avais surtout envie de dormir. J’ai relu ton message et j’ai finalement laissé le téléphone sur la table.",
     "J’ai envie que mes attentions te fassent plaisir quand elles arrivent. Si je me trompe d’idée, tu peux me le dire.",
     "Une petite chose me touche, même si je ne la prends pas tout de suite.", "Alors la prochaine fois, je te dirai qu’elle est là. Tu n’as rien à en faire dans l’instant.",
     "Quand j’ai besoin de repos, je préfère que tu me laisses venir à toi.", "Je ferai ça. En attendant je peux aussi manger le repas que j’ai préparé."],
    ["J’ai essayé de demander de l’aide un mardi où j’étais vraiment fatigué. Je me suis entendu commencer par « si ça ne t’ennuie pas trop », puis je suis revenu au début de la phrase.",
     "J’ai dit qu’il me fallait une heure. Je l’ai eue. Ensuite je ne savais plus quoi faire avec mes mains pendant les dix premières minutes.",
     "Qu’est-ce que tu as fait quand tu as arrêté de regarder l’heure ?", "J’ai dormi un peu, puis j’ai mangé du pain directement sur la planche. C’était une bonne heure.",
     "La prochaine fois, je peux prendre le relais si tu le souhaites.", "J’aimerais bien. Je vais essayer de t’appeler avant d’avoir déjà tiré sur la corde toute la journée."]
   ],
   4:[
    ["J’ai ressorti la petite boîte. Elle ferme toujours mal. Je sais maintenant quels jours tu aimes emporter quelque chose et quand tu préfères choisir sur place.",
     "Aujourd’hui j’ai de quoi manger pour deux. Je vais te demander si ça te tente avant de chercher à remplir ton assiette.",
     "Je veux bien. On choisit ce qu’on partage ?", "Oui. J’ai coupé deux morceaux du gâteau. J’espère que tu ne seras pas à cheval sur la symétrie.",
     "Gardons-la pour une autre fois et restons simplement ici.", "D’accord. Je peux la mettre au frais, puis je reviens. Je n’ai rien d’autre à préparer."],
    ["Je t’ai demandé ce que tu voulais apporter, et j’ai attendu ta réponse avant d’aller acheter quoi que ce soit. Tu ne peux pas imaginer le nombre de fois où j’ai rouvert mon téléphone.",
     "J’ai maintenant envie d’une soirée où chacun peut faire sa part s’il le souhaite. Et où on a aussi le droit de venir les mains vides.",
     "Je choisis le repas cette fois, et toi tu choisis où on s’assoit.", "Alors près de la fenêtre. Je vais la nettoyer et m’arrêter là, promis.",
     "Prenons quelque chose en chemin, à deux.", "Oui. Je vais laisser mon sac de provisions ici. On a réussi à décider de manger avant même d’avoir préparé quoi que ce soit."]
   ]
  }
 },
 lily:{
  key:"lily-shared-words",values:["written","spoken"],review:3,
  opening:[
   "J’ai commencé à t’écrire ce que j’avais envie de te dire. Puis je me suis demandé sous quelle forme tu aimerais recevoir ce genre de choses.",
   "J’aime pouvoir relire tes mots au calme.",
   "Alors je t’écrirai. Si je laisse une phrase ouverte, tu pourras choisir quand tu veux y répondre.",
   "J’aime mieux quand on peut se parler. Même si on cherche un peu nos mots.",
   "On pourrait aller marcher. J’ai déjà de quoi me perdre dans une phrase, il me faut juste une rue assez longue."
  ],
  reviewText:[
   "J’ai la même chose à te dire trois fois, et j’ai commencé par l’écrire. J’aimerais te demander ce qui te conviendrait aujourd’hui.",
   "Écris-la-moi. Je préfère avoir le temps de relire.",
   "Je te laisse l’enveloppe. Si tu veux que je sois là quand tu la liras, tu pourras revenir me chercher.",
   "Dis-le-moi maintenant. Je peux attendre que tu trouves comment commencer.",
   "D’accord. Je replie ce que j’ai écrit. Si je cale, je te dirai où au lieu de chercher une autre phrase."
  ],
  branches:{
   1:[
    ["J’ai glissé un mot dans ton livre et je l’ai retiré avant que tu partes. Je m’étais rendu compte que je n’avais pas envie qu’il te tombe dessus par surprise.",
     "Je l’ai gardé dans cette enveloppe. C’est une chose assez simple que j’avais envie de te dire. Tu pourras l’ouvrir quand tu en auras envie.",
     "Je vais le lire tranquillement chez moi.", "Prends ton temps. Je l’ai écrit un dimanche et je n’ai pas besoin de savoir tout de suite quel jour tu l’auras lu.",
     "J’aimerais bien le lire ici, si tu es d’accord.", "Bien sûr. Je vais me mettre à ranger cet étalage, histoire de ne pas regarder tes sourcils."],
    ["J’ai été jusqu’au pont pour répéter la première phrase. Sur le retour, je me suis rappelé que tu m’avais proposé qu’on parle ensemble.",
     "J’aimerais te raconter un souvenir que j’essaie toujours d’arranger quand j’écris. Je ne vais pas te demander d’en faire une histoire.",
     "Marchons. Je t’écoute quand tu voudras commencer.", "Merci. Je vais probablement commencer au milieu. Tu pourras m’arrêter si tu veux savoir ce qui s’est passé avant.",
     "On peut rester ici si c’est plus simple.", "Oui. J’avais prévu toute une promenade parce que je croyais devoir occuper mes mains. Je peux aussi tenir ma tasse."]
   ],
   2:[
    ["J’ai retrouvé le brouillon de la lettre que je t’ai donnée. J’avais rayé une question sur la fin. Pendant quelques semaines, je me suis demandé si elle te serait venue quand même.",
     "La question est encore là. J’aimerais te demander si tu veux que je l’écrive pour toi, ou que je la garde un peu plus longtemps.",
     "Écris-la-moi quand tu en auras envie.", "Je vais la mettre sur une feuille à part. Tu n’auras pas besoin de relire tout le reste pour savoir où je voulais en venir.",
     "Tu as le droit de garder ce brouillon pour toi.", "C’est vrai. Et si j’en ai vraiment besoin un autre jour, je peux encore te poser la question."],
    ["Je me suis rappelée le silence que tu m’as laissé sur le pont. Dans ma tête, je devais enchaîner tout de suite, et puis j’ai vu que tu regardais le fleuve.",
     "Depuis, j’arrive à laisser un peu plus de place quand j’ai quelque chose de difficile à te dire. Est-ce que ça te va toujours, de chercher les mots en marchant ?",
     "Oui. Tu peux aussi changer de sujet et y revenir.", "Je crois que j’aurais aimé qu’on me dise ça bien plus tôt. On peut commencer par aller voir où mène cette rue.",
     "J’aimerais aussi pouvoir prendre mon temps quand c’est à moi de parler.", "D’accord. Je ferai attention à ne pas compléter tes phrases. Même si je crois savoir comment je les finirais."]
   ],
   4:[
    ["J’ai gardé les mots déjà échangés dans mon carnet. Ils font une drôle d’histoire quand on les consulte dans le désordre. On peut croire qu’il nous a fallu six mois pour nous dire bonjour.",
     "La page suivante, j’aimerais te la laisser. Tu peux y écrire quelque chose demain ou y glisser un papier qu’on a déjà partagé.",
     "Je vais garder une place pour une phrase qui me viendra plus tard.", "Le carnet ferme encore très bien même s’il reste des pages blanches. Je te le laisse pour le temps qu’il faudra.",
     "J’aimerais qu’on relise un de nos mots ensemble.", "Oui. Choisis lequel. Je me demande si je me souviens davantage de l’écriture ou du jour où je l’ai reçu."],
    ["J’ai ouvert le carnet et j’ai voulu écrire quelque chose sur les conversations qu’on a eues. Ce que j’ai retrouvé le plus vite, c’est le son de ta voix quand tu m’as demandé de recommencer.",
     "J’aimerais faire un tour avec toi après la fermeture. J’ai une chose à te dire et, pour une fois, ce ne sera pas la première phrase que j’aurai répétée.",
     "Allons marcher. On peut garder le carnet fermé.", "Je prends juste ma veste. Si je commence en parlant de la vitrine, laisse-moi faire, je trouverai mon chemin.",
     "J’aimerais te raconter quelque chose aussi.", "Alors je t’écoute d’abord. Je connais déjà ce que j’avais envie de te dire. Ce que tu me réserves, je ne le sais pas encore."]
   ]
  }
 }
};

for(const [actor,route] of Object.entries(annualPreferences)){
 const chapters=yearScenes.filter(scene=>scene.partner===actor).map(scene=>scene.nodes);
 for(const [index,lines] of [[0,route.opening],[route.review,route.reviewText]]){
  const n=chapters[index];
  const [prompt,a,replyA,b,replyB]=lines;
  n.choice.text=prompt;
  n.choice.choices[0].text=a;
  n.choice.choices[1].text=b;
  n.a.text=replyA;
  n.b.text=replyB;
  for(const [i,id] of ["a","b"].entries()){
   n[id].effects.push({
    type:"memory",action:"record",actor,subject:"player",key:route.key,
    category:"preference",value:route.values[i],tone:"neutral",source:"told"
   });
  }
 }
 for(const [index,alternatives] of Object.entries(route.branches)){
  const n=chapters[index];
  const lines=[n.opening,n.choice,n.choice.choices[0],n.a,n.choice.choices[1],n.b];
  for(const [i,line] of lines.entries()){
   line.textVariants=alternatives.map((texts,j)=>({
    memory:{actor,key:route.key,test:"value",value:route.values[j]},text:texts[i]
   }));
  }
 }
}
