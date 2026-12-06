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

// Optional scenes between the five main chapters. The dates are measured from
// the same relationship milestone and the preceding chapter can be caught up later.
const intervalDays=[49,126,210,310];
const betweenChapters={
 esteban:[
  ["Le tirage gondolé","J’ai retrouvé une photo entre deux livres. Elle a pris l’humidité. Le coin s’est recourbé sur le seul visage que je reconnaissais.",
   "Je peux la remettre à plat, ou la laisser comme ça. J’ai envie de savoir ce que tu y vois avant de décider.",
   ["Je la garderais dans cet état. La photo a aussi vécu depuis qu’elle a été prise.","Alors je vais la sortir du livre. Elle pourra enfin gondoler au grand jour.","garder-tirage"],
   ["Essaie de la remettre à plat. J’aimerais voir tout le visage.","Je vais mettre une planche dessus. Si ça marche, je te montrerai ce que j’avais oublié de ce regard.","restaurer-tirage"],
   ["J’ai trouvé la photo en rangeant mon sac après une promenade improvisée. J’avais pris ce sac-là parce que je pouvais partir tout de suite.","Le tirage était dans le livre que j’avais prévu de te prêter jeudi. J’avais pourtant vérifié deux fois que j’apportais le bon."]],
  ["La fenêtre d’en face","Depuis mon premier atelier, je voyais une fenêtre où l’on déplaçait des plantes à chaque saison. À force, j’attendais ce petit changement.",
   "J’ai mis longtemps à m’apercevoir que je passais moi aussi devant la même fenêtre. Cette semaine, j’ai photographié mon reflet dedans pour la première fois.",
   ["J’aimerais voir ce que ça donne quand tu es dans le cadre.","Je te le montrerai. Je ne me tiens pas très droit, mais je reconnais enfin quelqu’un qui a le temps de regarder.","voir-reflet"],
   ["J’aime que tu aies eu un endroit à retrouver aussi loin de chez toi.","Il me manque un peu. J’ai arrêté de croire qu’il fallait choisir un seul endroit auquel tenir.","lieux-comptent"]],
  ["La valise qu’on ne défait pas","J’ai laissé ma valise fermée trois jours après mon retour. Je l’ouvrais juste assez pour attraper une chemise. On aurait dit que je me préparais encore à partir.",
   "Ce matin, j’ai tout rangé. L’appareil est sorti en dernier. J’ai pris une photo du lit sans la valise avant d’aller travailler.",
   ["Tu peux avoir envie de repartir et défaire ta valise quand même.","J’apprends. Je peux même laisser une chemise propre dans le tiroir pour le prochain retour.","defaire-valise"],
   ["Ça me fait plaisir de t’entendre parler de ton retour comme ça.","C’était presque jour pour jour la première fois où mon atelier m’a manqué sur la route. Ça m’est revenu en fermant le tiroir.","gout-retour"]],
  ["Le retard du modèle","J’ai attendu quelqu’un pour un portrait. Il est arrivé en courant, alors je lui ai donné le temps de se rasseoir. La meilleure photo est celle où il se met à regarder dehors.",
   "J’ai imprimé deux versions. Je vais lui laisser choisir celle qu’il veut montrer. Si sa préférée reste dans un tiroir, je lui ferai quand même un beau tirage.",
   ["J’aime l’idée que ce soit lui qui choisisse ce qu’il montre.","Je crois que j’aurais aimé qu’on me demande aussi. J’apprends à le faire avant de trouver l’image trop belle pour attendre.","choisir-image"],
   ["Je me demande ce qu’il regardait par la fenêtre.","Un chat sur le toit d’en face. Je l’avais complètement raté avant de voir la photo.","chat-toit"]]
 ],
 raven:[
  ["Les pièces de monnaie","On a trouvé des pièces dans la fente d’un vieux tabouret. La personne qui les y avait glissées devait aimer avoir du change à portée de main.",
   "J’en ai cassé une pour remettre le tabouret d’aplomb. Il en reste une que j’ai posée sur le comptoir. Quelqu’un m’a déjà demandé si c’était à nous de payer pour s’asseoir.",
   ["Garde-la. Ça a presque l’air d’un porte-bonheur.","D’accord. Si je la retrouve dans le tabouret la semaine prochaine, je saurai que le bar a ses propres idées.","garder-piece"],
   ["On pourrait laisser de quoi payer un verre à quelqu’un qu’on ne connaît pas.","Je vais en ajouter quelques-unes. La prochaine personne qui ne sait pas trop si elle peut rester aura le droit de prendre son temps.","verre-offert"],
   ["J’ai trouvé les pièces un lundi où je m’étais promis de ne passer que pour chercher ma veste. J’ai réparé un tabouret et, miracle, j’ai quand même réussi à sortir.","Je voulais te montrer pourquoi cette chaise ne bascule plus quand tu viens pour un concert. J’ai trouvé de la monnaie dedans avant de retrouver la vis."]],
  ["Au milieu du refrain","Un soir j’ai passé un morceau qui a fait taire deux habitués. Je pensais leur avoir gâché la soirée. Ils ont attendu la fin pour demander si je pouvais le remettre.",
   "J’ai mis la version qui grésille, celle que je connaissais avant de tenir le bar. Ils ont entendu le refrain autrement. Maintenant, j’ai deux façons d’aimer le même disque.",
   ["J’aimerais entendre la version qui grésille.","Je te la passerai un soir calme. Au début, on entend quelqu’un bouger une chaise. J’ai toujours attendu ce bruit avant de chanter.","version-grisaille"],
   ["J’aime aussi découvrir qu’un morceau compte pour d’autres gens.","La prochaine fois qu’ils viendront, je demanderai où ils ont entendu ça. Peut-être que j’aurai une troisième version à chercher.","morceaux-partages"]],
  ["Le dernier bus des Lanternes","J’ai couru après le dernier bus, et je l’ai raté. Avant, j’aurais rappelé quelqu’un pour me ramener. Hier j’ai décidé de rentrer à pied.",
   "J’ai traversé les Lanternes sans voir personne qui avait besoin de moi. Sur la place, quelqu’un répétait une chanson fenêtre ouverte. Je suis restée jusqu’à la fin.",
   ["Ça ressemble au genre de soirée qu’on ne sait pas prévoir.","Oui. J’ai même fermé mon appli d’horaires. J’aimerais apprendre à faire ça avant que le bus me parte sous le nez.","soir-imprevu"],
   ["Un autre soir, tu peux me dire que tu rentres à pied. Je peux marcher avec toi.","Je veux bien. On pourra décider si on coupe par la place. Je ne garantis pas que la fenêtre sera ouverte.","marcher-ensemble"]],
  ["Le groupe arrivé tôt","Le groupe de ce soir est arrivé avec une heure d’avance. J’ai dit qu’on pouvait prendre l’air avant les balances. L’un d’eux a voulu savoir qui gardait la porte.",
   "Je leur ai dit que la porte était fermée et qu’on avait tous le droit d’aller manger. Au retour, on a eu le meilleur début de concert depuis des mois.",
   ["J’aimerais les entendre rejouer un soir.","Je leur demanderai. J’aimerais bien les laisser revenir quand ils auront de nouveaux morceaux à risquer.","rejouer"],
   ["Tu te serais accordé la même pause il y a quelques mois ?","J’aurais probablement mangé debout à côté des câbles. C’était mieux d’avoir enfin quelqu’un à qui passer les frites.","pause-au-bar"]]
 ],
 noah:[
  ["Le sachet retrouvé","Quelqu’un a ramené un sachet que j’avais rempli de sablés. Il y restait une miette et un dessin d’un poisson avec des lunettes.",
   "J’ai accroché le dessin près des reçus. Maintenant je sais qui l’a fait, mais j’aime mieux la version où un poisson est venu payer son café.",
   ["Il lui faut une tasse à sa taille.","Je crois que j’ai la bonne. Celle qui s’est ébréchée ressemble déjà à une tasse sortie de l’eau.","tasse-poisson"],
   ["Je garderais surtout le sachet. On peut encore y offrir quelque chose.","Je vais le plier proprement. La prochaine fois qu’il voyagera, j’aimerais savoir ce que quelqu’un aura envie d’y mettre.","partager-sachet"],
   ["Je préparais ton sachet quand celui des sablés est revenu avec un dessin à l’intérieur. J’ai oublié une seconde ce que j’avais prévu de te donner.","J’avais prévu de remplir un sachet pour quelqu’un quand on m’en a rendu un avec un dessin. Il m’a fallu un instant pour comprendre qu’on m’avait aussi apporté quelque chose."]],
  ["La recette sur deux pages","Pour la première fois j’ai recopié une recette sur deux pages. Celle de gauche tient debout. Sur celle de droite, j’ai laissé les remarques de ceux qui l’ont goûtée.",
   "Une personne a dit que ça lui rappelait un plat qu’elle n’aimait pas. D’habitude je crois que j’aurais rayé sa phrase. Cette fois je l’ai laissée tout en haut.",
   ["Ça me plairait de goûter et de laisser ma propre remarque.","Je peux te donner une petite assiette et un crayon. Tu me rendras seulement ce que tu auras envie de montrer.","commenter-recette"],
   ["J’aime goûter sans chercher quoi en dire.","Alors on pourra manger. Je n’ai pas besoin de transformer chaque part en séance de travail.","gouter-calme"]],
  ["La sieste de vingt minutes","J’ai fait une sieste au lieu de ranger le placard. À mon réveil, le placard était toujours en désordre. Ça m’a presque vexé que mes inquiétudes aient si peu servi.",
   "Ensuite j’ai choisi une seule étagère. C’est la première fois que j’arrive à y poser un bol sans déplacer les autres.",
   ["J’aime bien choisir une petite chose quand tout paraît lourd.","Je vais essayer de m’en souvenir. Même assis, je peux choisir quelle étagère attendra demain.","une-chose"],
   ["J’espère que tu pourras faire une sieste même quand tout est rangé.","La prochaine, je la ferai avant d’avoir trouvé une raison. J’ai déjà de quoi me couvrir.","pause-simple"]],
  ["Le plat à rapporter","J’ai emporté un plat au déjeuner de quelqu’un. Au moment où tout le monde rangeait, j’ai demandé s’il restait de quoi m’en rapporter une part.",
   "On m’a tendu la boîte tout de suite. Toute la fin du trajet, elle m’a chauffé la main. Je ne pensais pas pouvoir me souvenir d’une demande si simple.",
   ["La prochaine fois, tu pourrais même demander une deuxième part.","Je vais commencer par vérifier que j’ai encore faim. Pour une fois, ce sera la seule chose qui décidera.","encore-une-part"],
   ["J’aime l’idée qu’il te reste un peu du repas en rentrant.","J’ai posé la boîte près de la fenêtre. J’avais l’impression que je pouvais retrouver la journée en l’ouvrant.","garder-repas"]]
 ],
 lily:[
  ["Le nom dans la marge","J’ai donné une page à relire et je l’ai récupérée avec juste un prénom dans la marge. La personne avait reconnu quelqu’un qui n’existait pas dans mon histoire.",
   "J’ai résisté à l’envie de lui demander qui c’était. J’aime que cette page puisse appartenir un moment à quelqu’un d’autre.",
   ["Je laisserais le prénom là. J’aimerais tomber dessus en relisant.","Alors je vais le recopier au crayon. Je saurai d’où il vient, même si je ne saurai jamais à qui il appartient.","garder-prenom"],
   ["J’aimerais savoir à quel passage la personne a pensé à ce prénom.","Je peux lui demander ça. Et si elle préfère garder l’histoire qui lui est venue, j’aurai au moins appris où la mienne s’est ouverte.","chercher-passage"],
   ["Je cherchais un papier pour te laisser un mot quand j’ai retrouvé cette page avec un prénom dans la marge. Quelqu’un l’avait lu à ma place pendant un moment.","En revenant d’une promenade, j’ai repris cette page pour retrouver ce dont j’avais envie de parler. J’y ai trouvé un prénom que je n’avais pas écrit."]],
  ["La phrase du libraire","Un libraire m’a dit un jour qu’il ne lisait jamais les dédicaces. Je lui ai demandé pourquoi. Il m’a répondu qu’il aimait pouvoir les découvrir par hasard après avoir fini le livre.",
   "J’ai pensé à lui en écrivant trois mots pour quelqu’un. Pour une fois, je n’ai pas eu besoin de décider du moment où ils seraient lus.",
   ["J’aime la surprise de découvrir un mot en rouvrant un livre.","Alors je vais essayer de ne pas t’indiquer le bon rayon la prochaine fois. Tu sauras très bien choisir où regarder.","surprise-page"],
   ["Je lirais tout de suite. J’aime savoir à qui j’ai affaire.","Alors tu verras sûrement avant moi si la personne qui a écrit le mot est encore la même à la fin.","lire-tout-suite"]],
  ["La marche après la pluie","La marche devant la librairie était mouillée d’un côté seulement. Je me suis assise sur l’autre. En me levant, j’ai vu que j’avais posé mon carnet exactement où coulait l’eau.",
   "L’encre a bougé sur un mot. J’ai attendu de me souvenir duquel avant de comprendre que j’aimais mieux ce qu’on ne pouvait plus lire.",
   ["Je ne devinerais même pas le mot. Je garderais la trace.","Je l’ai posée à sécher sur une pile de livres. Elle ressemble de plus en plus à une petite carte sans itinéraire.","garder-trace"],
   ["Je peux te tenir le carnet la prochaine fois qu’il pleut.","Avec plaisir. En échange, je tâcherai de choisir la moitié sèche de la marche avant de m’asseoir.","tenir-carnet"]],
  ["La dernière chaise","Il restait une chaise devant la librairie en fin de journée. J’allais la rentrer. Puis j’ai passé un moment à me demander quand j’avais commencé à considérer qu’il fallait toujours finir la journée en rangeant tout.",
   "Je l’ai gardée dehors. Au moment où je fermais, quelqu’un m’a fait signe depuis la rue. J’ai repoussé la chaise vers la porte.",
   ["Ça me plaît de pouvoir s’asseoir encore un peu après la fermeture.","Je vais la laisser jusqu’à ce qu’on ait envie de bouger. Ça me donne le droit de regarder la rue deux minutes de plus.","rester-chaise"],
   ["On peut la rentrer et aller finir la conversation en marchant.","D’accord. Je prendrai le chemin où on peut entendre chaque fenêtre se fermer l’une après l’autre.","finir-dehors"]]
 ]
};

for(const [actor,scenes] of Object.entries(betweenChapters)){
 const {loc,periods}=routes[actor],prefix="arc."+actor+".";
 const preferenceConfig=actor==="raven"
  ? {key:ravenPreference,values:["outside","bar"]}
  : annualPreferences[actor];
 for(const [i,[title,text,prompt,a,b,variants]] of scenes.entries()){
  const id=prefix+"between-"+(i+1),opening={speaker:actor,text,next:"choice"};
  if(variants) opening.textVariants=variants.map((line,j)=>({
   memory:{actor,key:preferenceConfig.key,test:"value",value:preferenceConfig.values[j]},text:line
  }));
  const ending=([,reply,value])=>({speaker:actor,text:reply,end:true,effects:[
   {type:"memory",action:"record",actor,subject:"player",key:id,category:"preference",value,tone:"neutral",source:"told"}
  ]});
  yearScenes.push({
   id,title,kind:"talk",partner:actor,participants:[actor],locations:[loc],periods,priority:6,
   requires:[
    {type:"relation",actor,test:"contact",value:true},
    {type:"relation",actor,test:"closenessAtLeast",value:"close"},
    {type:"relation",actor,test:"clearConflict",value:true},
    {type:"relation",actor,test:"clearBoundary",value:true},
    {type:"after",scene:prefix+"close",minSlots:4*intervalDays[i]},
    {type:"after",scene:prefix+"year-"+(i+1),minSlots:28}
   ],
   start:"opening",
   nodes:{opening,choice:{speaker:actor,text:prompt,choices:[{id:"a",text:a[0],next:"a"},{id:"b",text:b[0],next:"b"}]},a:ending(a),b:ending(b)}
  });
 }
}

// A couple returns to what happened in each interlude before its next main chapter.
const coupleChapters={
 esteban:[
  ["Le tirage pour deux regards",
   ["Le tirage a séché de travers. En l’éclairant, j’ai vu le relief du papier avant le visage. Je l’ai encadré avec assez de place pour qu’il garde sa forme.","Sous la planche, le papier s’est aplati. J’ai retrouvé les yeux d’une personne qui me regardait. J’avais passé des années à ne voir que les mains."],
   "Je voudrais t’emmener jusqu’à la fenêtre où je prenais ces photos. On peut emporter le tirage ou laisser l’enveloppe ici et voir ce que la rue nous rappelle.",
   ["Emportons-le. J’aimerais comparer avec la rue d’aujourd’hui.","D’accord. Sous la fenêtre, c’est toi qui tiendras la photo. Tu remarqueras peut-être un détail que j’ai oublié."],
   ["Laissons-le ici. J’aimerais découvrir le quartier comme il est maintenant.","Je range l’enveloppe. Si je te montre le cadre d’une fenêtre vide, rappelle-moi de regarder aussi celle d’à côté."],
   "Quand j’ai pris cette photo, je pensais surtout à ce que je pouvais sauver d’un endroit avant d’en partir. Cette fois, j’ai envie de revenir avec toi pour voir ce qui aura changé."],
  ["Une place sur le billet",
   ["J’ai apporté l’autoportrait dont on a parlé. J’ai laissé le reflet de la rue au premier plan. Je crois que je me reconnais mieux quand on voit où j’étais.","Je suis retourné à cette fenêtre en fin de journée. J’ai trouvé quelqu’un derrière, occupé à déplacer un pot. J’ai attendu d’avoir envie de rentrer ici."],
   "J’ai deux dates possibles pour le prochain travail. Je peux te les montrer avant de répondre. Tu as des choses que tu tiens à faire de ton côté ?",
   ["J’aimerais garder une date pour nous avant qu’on choisisse le reste.","Je note celle qu’on veut garder. Si j’ai besoin de la déplacer, je t’en parle avant de reprogrammer tout le reste."],
   ["Je garde mes propres plans. Dis-moi quand tu auras choisi le retour.","Ça me plaît de pouvoir te dire où j’en suis, même si on sait seulement qu’on rentrera chacun avec une histoire à raconter."],
   "J’avais peur qu’une conversation comme celle-là finisse par me faire renoncer à partir. Je viens de remarquer qu’elle me donne aussi envie de revenir."],
  ["Une étagère libre",
   ["J’ai mis une étiquette à l’endroit où je range ma valise. Je l’ai trouvée un peu ridicule jusqu’à ce que je retrouve l’étagère libre en rentrant.","J’ai défait ma valise le soir même cette fois. J’ai passé le lendemain à chercher une photo rangée si soigneusement que je l’avais perdue."],
   "Il reste une étagère libre. Je me demandais si tu aimerais y laisser quelque chose, ou si tu préfères emporter ce dont tu as besoin quand tu viens.",
   ["Ça me plairait d’avoir une place pour laisser quelques affaires.","Tu pourras choisir où elles vont. J’ai libéré l’étagère entière pour que tu n’aies pas à tout empiler dans un coin."],
   ["Je préfère apporter mes affaires. J’aime que mon chez-moi reste chez moi.","C’est entendu. Je garderai l’étagère ouverte pour le travail. Et si un jour tu oublies une écharpe, je pourrai te la rendre sans lui donner un sens particulier."],
   "Je ne pensais pas qu’on pouvait parler de partager un endroit aussi simplement. Ça me donne envie qu’on se demande plus souvent de quoi on a besoin."],
  ["Ce qui reste sur le papier",
   ["Mon modèle a choisi son portrait. Il voulait le garder pour lui. Je lui ai apporté un tirage et je n’ai emporté que l’enveloppe vide.","J’ai fini par photographier le chat qu’il regardait. Il a fait exactement la même tête que le modèle dès que je lui ai montré mon appareil."],
   "J’avais pensé faire un tirage pour marquer notre année. Je pourrais te montrer ce que j’ai en tête ou te donner l’appareil un moment. J’aimerais que tu choisisses comment on s’en souvient.",
   ["Montre-moi les images auxquelles tu as pensé.","J’en ai trois. La première est celle d’un jour où je n’ai pris aucune note, et pourtant je sais exactement ce que tu m’as dit."],
   ["Donne-moi l’appareil. J’aimerais choisir quelque chose moi aussi.","Tiens. Je te dirai où appuyer si tu me le demandes. Après, je te laisserai regarder aussi longtemps que tu veux."],
   "On a une année à raconter et on va forcément laisser des choses hors du cadre. On pourra toujours décider la prochaine fois de ce qu’on a envie d’y remettre."]
 ],
 raven:[
  ["La caisse des verres suspendus",
   ["J’ai gardé la pièce. Une cliente a cru que c’était à elle de me donner un pourboire pour la voir. Je lui ai dit qu’elle avait déjà payé le spectacle en tenant son tabouret debout.","On a commencé à laisser de la monnaie pour offrir un verre. Pendant une heure, j’ai essayé de deviner qui en aurait besoin. L’équipe m’a rappelé qu’on pouvait juste le proposer."],
   "J’ai envie de garder le geste simple. Tu me dis si tu préfères qu’on participe ensemble ou que je m’occupe de la caisse avec l’équipe.",
   ["J’aimerais qu’on offre le premier verre ensemble.","D’accord. Tu choisis qui va le proposer. Si je me mets à faire un discours, n’hésite pas à me montrer la file."],
   ["Je préfère que ça reste une idée de l’équipe.","Compris. Si je te raconte ce que ça donne, tu auras le droit de changer de sujet et de me demander comment s’est passée ma journée."],
   "Je commence à comprendre que tu peux avoir envie de faire des choses avec moi sans avoir signé pour tous les travaux du bar."],
  ["Avant la balance",
   ["Je t’ai laissé la version qui grésille dans la loge. J’ai remis le passage des chaises et l’équipe a cru qu’on avait oublié de fermer la porte.","J’ai demandé d’où venait le morceau. Un habitué m’a raconté qu’il l’écoutait en conduisant de nuit, et maintenant je n’entends plus le refrain de la même façon."],
   "Le groupe a proposé de me laisser choisir la reprise du soir. J’ai pensé à te demander ton avis. On peut se mettre à fond dedans, ou je peux terminer le travail et te retrouver dans la salle.",
   ["Choisissons ensemble. J’aimerais écouter ce qu’ils en font.","Viens avec moi. On leur dit ce qu’on aime dans le morceau et après, on leur laisse faire leur travail."],
   ["Je préfère découvrir le résultat quand je serai dans la salle.","Ça marche. Je te garderai une place à côté de moi pour le morceau. Ce rendez-vous-là, je peux le tenir même si le reste déborde."],
   "Je n’ai pas oublié le mot « ensemble ». La différence, c’est que j’essaie de te demander à quoi tu as envie qu’il ressemble ce soir."],
  ["Le retour à pied",
   ["Je suis rentrée à pied exprès après la fermeture. Pas de bus raté, pas de drame. La place était vide, et j’en ai enfin entendu la fontaine.","J’ai fait le même trajet en me demandant si tu serais de l’autre côté de la place. J’ai fini par te proposer le chemin la prochaine fois au lieu d’en faire une surprise."],
   "J’ai dit à quelqu’un de prendre la fermeture vendredi. Je pourrais passer chercher quelque chose à manger et te retrouver dehors. Tu peux aussi garder ta soirée, je marcherai de toute façon.",
   ["Je veux bien qu’on mange dehors, loin du bar.","Je prends quelque chose qui tient dans les mains. Si tu choisis où on s’assoit, je te laisse prendre la place à l’abri du vent."],
   ["Vendredi, garde la marche pour toi. Retrouvons-nous un autre soir.","D’accord. Je t’enverrai le nom de la chanson si la fenêtre est ouverte. Tu n’as pas besoin d’être là pour que ça me fasse penser à toi."],
   "Avant, j’attendais de savoir qui allait m’accompagner pour décider si j’avais le droit de sortir. Ça me fait bizarre d’avoir envie des deux possibilités."],
  ["La fermeture sans nous",
   ["Le groupe a accepté de rejouer. J’ai envoyé le message depuis le trottoir, juste après avoir fini mon repas au lieu de le laisser refroidir.","Je me suis offert la même pause avant les balances. Quand je suis rentrée, j’ai trouvé l’équipe en train de régler un problème sans que je leur demande rien."],
   "Ils ont proposé de fermer seuls le soir du concert. J’aimerais pouvoir rester dans la salle avec toi ou partir en plein milieu si on a envie d’autre chose.",
   ["Je veux te voir écouter le dernier morceau avec moi.","Je vais accepter leur proposition. Si je fais mine de retourner au comptoir, garde-moi juste une chaise et laisse-moi y revenir."],
   ["Partons quand on en a envie et faisons un tour dehors.","Entendu. Je n’écrirai « on revient » à personne. Si on a vraiment envie de rentrer, le bar aura fermé sans nous."],
   "Je croyais que j’aimerais moins cette salle en arrêtant de tout surveiller. Maintenant, j’ai surtout l’impression de savoir ce que je viens y chercher."]
 ],
 noah:[
  ["Une commande réciproque",
   ["J’ai trouvé une petite tasse pour le poisson. J’ai dessiné deux bulles sur le sachet neuf. Il faudrait surtout quelqu’un qui sache dessiner des lunettes.","J’ai réutilisé le sachet. Il est revenu avec deux bonbons dont un à la menthe. J’ai passé la journée à me demander si l’autre était pour moi."],
   "Il y a quelque chose que j’aime apporter et quelque chose que j’ai envie de recevoir. J’ai du mal à me rappeler que je peux dire les deux pendant la même conversation.",
   ["Dis-moi ce que je pourrais t’apporter la prochaine fois.","J’aimerais goûter quelque chose que tu prends d’habitude pour toi. Tu peux en garder la plus grosse part."],
   ["Aujourd’hui, j’aimerais juste qu’on prenne le café ensemble.","Ça me va. Je vais mettre deux tasses à table avant d’oublier que je peux déjà faire une pause."],
   "J’ai envie qu’on puisse se voir aussi les jours où personne n’a le temps de préparer quoi que ce soit. C’est souvent les jours où j’en ai le plus besoin."],
  ["Le déjeuner des essais",
   ["J’ai relu ta remarque en milieu de service et j’ai barré la portion que j’avais prévu de remplacer. J’ai commencé par demander à quelqu’un d’autre s’il la trouvait trop grande.","J’ai réservé deux parts du prochain essai sans mettre le carnet sur la table. J’avais surtout envie de voir si je pouvais attendre la fin du repas pour en parler."],
   "On m’a demandé si je pouvais apporter des parts à la place du repas que j’avais prévu avec toi. J’ai dit que je trouverais un autre jour.",
   ["On peut inviter du monde une prochaine fois, si tu en as envie.","Oui. J’aimerais le faire un jour où on le choisit tous les deux, et où je pourrai encore m’asseoir une fois que tout sera servi."],
   ["Ça me plaît qu’on ait parfois un repas juste à deux.","Je vais garder celui-ci. Si quelqu’un appelle, j’ai déjà de quoi lui répondre."],
   "Ce n’est pas grand-chose, un déjeuner. J’aime que ce soit assez important pour que je pense à le protéger."],
  ["Une heure de marge",
   ["J’ai encore rangé une étagère au lieu du placard entier. Celle de droite a tenu trois jours avant que quelqu’un y mette une boîte trop haute. J’ai réussi à en rire.","J’ai pris une pause avant même d’ouvrir le placard. À mon retour, j’avais une idée beaucoup plus simple que celles que j’avais trouvées en restant debout."],
   "Je voudrais garder une heure de temps libre samedi. Si je te demande ce qu’on pourrait en faire, est-ce que tu me diras aussi si tu préférerais la prendre de ton côté ?",
   ["J’aimerais passer une partie de l’heure avec toi, et garder le reste chacun pour soi.","On se garde un bout pour marcher ensemble. Je rentrerai ensuite, même si je n’ai rien prévu de spécial."],
   ["Je vais garder ce moment pour moi. Je te retrouverai plus tard.","Ça me va. Je peux préparer un thé pour moi et décider après si j’ai envie de sortir."],
   "Je me demande combien de fois j’ai proposé de remplir tout le temps qu’on aurait pu passer ensemble. J’apprends à te laisser le choix avant de trouver une autre activité."],
  ["Le repas qu’on partage autrement",
   ["J’ai demandé une deuxième part une autre fois. On m’a dit qu’il n’en restait pas. J’ai survécu, et on m’a proposé de venir plus tôt au prochain repas.","J’ai gardé une part du repas une fois de plus. Cette fois je l’ai emportée à ma pause. J’ai mangé en pensant à tout ce que je n’avais pas eu à faire pour qu’elle arrive."],
   "Pour notre prochain repas, j’aimerais qu’on dise chacun de quoi on a envie. Je tiens à pouvoir venir même si je n’ai pas le temps de cuisiner.",
   ["Retrouvons-nous au marché. On choisira sur place.","J’emporte seulement un panier. Je promets de te laisser le tenir si on le remplit vite."],
   ["On peut manger à la maison et chacun apporte ce qui lui plaît.","J’aime l’idée. Je préviendrai si ce que j’apporte vient du café et que je n’ai fait que le prendre en passant."],
   "Ce qui me plaît, c’est d’avoir envie de m’asseoir à cette table même si je ne suis plus celui qui a tout organisé."]
 ],
 lily:[
  ["Le passage sous le prénom",
   ["J’ai gardé le prénom au crayon. J’ai rouvert le livre et, pendant une seconde, j’ai eu l’impression que le personnage avait effectivement quelqu’un d’autre à appeler.","J’ai demandé où le prénom lui était venu. Elle a posé le doigt entre deux phrases. Elle n’a toujours pas dit qui c’était."],
   "J’ai pensé à t’écrire deux lignes sur ce que je n’arrive pas à savoir de toi. Mais je peux aussi te poser une seule question et te laisser choisir à quoi répondre.",
   ["J’aime mieux avoir le temps de lire ce que tu voulais demander.","Je te laisse la feuille. Elle commence par ce que j’ai aimé entendre avant même de connaître la réponse."],
   ["Pose-moi une question et on verra où ça nous mène.","D’accord. Qu’est-ce que j’ai très bien remarqué chez toi sans jamais t’en parler ? Tu as le droit de dire que je me suis trompée."],
   "Je commence à aimer les choses qu’on apprend à deux. Elles laissent souvent plus de marge que ce que j’avais préparé toute seule."],
  ["Une dédicace qu’on peut ouvrir",
   ["J’ai oublié dans quel livre j’avais glissé le mot. Je m’en suis souvenue à la fermeture, quand la personne m’a appelée pour me dire qu’elle l’avait trouvé.","On a lu le mot avant de partir, devant la librairie. Pendant un instant, tous les deux, on a oublié que le livre avait encore toute son histoire à raconter."],
   "Je repense à une chose que tu m’as dite et j’aimerais t’en parler avant de me fabriquer une autre version. Tu préfères qu’on se donne rendez-vous ou que je t’écrive les premiers mots ?",
   ["Écris les premiers mots. Je choisirai quand te rejoindre.","Je vais commencer par ce dont je suis certaine. Le reste pourra attendre qu’on ait chacun le texte sous les yeux."],
   ["Retrouvons-nous. Je préfère entendre ta voix avant de répondre.","Alors on ira où tu as envie de parler. Je peux même venir sans avoir trouvé la première phrase."],
   "Je suis plus tranquille depuis que je sais te demander ce qu’on fait d’une question au lieu d’essayer de la rendre parfaite."],
  ["Ce que l’eau a gardé",
   ["La feuille a séché avec la trace intacte. J’ai écrit la date derrière. Ça m’a semblé plus juste que de réécrire le mot que je croyais avoir perdu.","J’ai retrouvé la marche sèche, mais j’ai gardé le carnet fermé. J’ai passé dix minutes à te raconter ce que j’aurais aimé y écrire et je me souviens encore du début."],
   "Il va y avoir des jours où je n’aurai pas envie de raconter ce qui se passe tout de suite. Tu as appris à me laisser du temps. J’aimerais faire la même chose pour toi.",
   ["Quand j’ai besoin de temps, je préfère te le dire et revenir plus tard.","Je pourrai te croire sans relire toute la conversation dans ma tête. Et je peux te demander de me dire quand tu auras envie de reprendre."],
   ["Parfois je veux juste de la compagnie sans devoir expliquer.","Je peux rester avec toi. Je choisirai un livre que je peux interrompre sans avoir à retrouver la page."],
   "J’aime qu’on puisse finir une journée ensemble même quand il nous reste encore des phrases à trouver."],
  ["Deux façons de fermer la porte",
   ["J’ai laissé la chaise dehors un autre soir. Quelqu’un m’a demandé si la librairie était ouverte. Je lui ai dit que le magasin était fermé, et que je prenais encore un peu l’air.","On a repris le chemin que je t’avais montré. Il y avait une fenêtre éclairée de plus. Je n’ai pas écrit ce que j’imaginais derrière, j’avais déjà quelque chose à te raconter."],
   "Pour marquer l’année, tu aimerais laisser un mot qu’on retrouvera plus tard, ou te garder un moment pour en parler ensemble ?",
   ["Laissons chacun un mot. On peut les ouvrir quand on en aura envie.","Je vais prendre deux enveloppes. On pourra les garder séparées. Je n’ai pas besoin de connaître la tienne pour avoir envie de laisser la mienne."],
   ["Gardons un moment pour se raconter ce dont on se souvient.","J’aimerais ça. Si je commence par une toute petite chose, c’est sûrement celle dont j’ai le plus envie de te parler."],
   "J’ai déjà envie de voir ce qui changera quand on aura vécu d’autres choses ensemble. Pour aujourd’hui, on peut prendre le temps de fermer la porte."
  ]
 ]
};

for(const [actor,stories] of Object.entries(coupleChapters)){
 const {loc,periods}=routes[actor],prefix="arc."+actor+".";
 for(const [index,[title,openings,prompt,a,b,closing]] of stories.entries()){
  const n=index+1,id=prefix+"couple-story-"+n,previous=prefix+"between-"+n,following=prefix+"year-"+(n+1);
  const memoryValues=betweenChapters[actor][index].slice(3,5).map(answer=>answer[2]);
  const alternative=([,text],ending)=>({speaker:actor,text,next:ending});
  const end=value=>({speaker:actor,text:closing,end:true,effects:[
   {type:"memory",action:"record",actor,subject:"player",key:id,category:"moment",value,tone:"neutral",source:"experienced"}
  ]});
  const opening={speaker:actor,text:openings[0],next:"choice",textVariants:openings.map((text,i)=>({
   memory:{actor,key:previous,test:"value",value:memoryValues[i]},text
  }))};
  yearScenes.push({
   id,title,kind:"talk",partner:actor,participants:[actor],locations:[loc],periods,priority:7,
   requires:[
    {type:"relation",actor,test:"contact",value:true},
    {type:"relation",actor,test:"bonded",value:true},
    {type:"relation",actor,test:"clearConflict",value:true},
    {type:"relation",actor,test:"clearBoundary",value:true},
    {type:"after",scene:previous,minSlots:28}
   ],start:"opening",
   nodes:{opening,choice:{speaker:actor,text:prompt,choices:[{id:"a",text:a[0],next:"a"},{id:"b",text:b[0],next:"b"}]},
    a:alternative(a,"closing-a"),b:alternative(b,"closing-b"),"closing-a":end("first"),"closing-b":end("second")}
  });
  yearScenes.find(scene=>scene.id===following).requires.push({type:"after",scene:id,minSlots:28,whenBonded:true});
 }
}
