// Three optional conversations per protagonist, available in friendship as well as romance.
const characters = {
 esteban: {
  place: "atelier", periods: [0,1,2], scenes: [
   ["Le cadre retourné",
    "Je retourne cette photo chaque fois que je range l’atelier. Hier, j’ai oublié et un client m’a demandé si je la vendais. Il a proposé un prix avant que j’aie ouvert la bouche.",
    "Ma mère est au bord du cadre. On ne voit presque rien d’elle, juste la main qui me retient par le manteau. Je croyais que ça se voyait tout de suite que cette image comptait pour moi.",
    [
     ["Vous pouvez tenir à une image que personne d’autre ne comprend.", "Ça me soulage de l’entendre. J’ai eu le réflexe de lui expliquer toute la photo pour qu’il me croie.", "image-pour-soi"],
     ["J’aurais probablement demandé qui était sur la photo.", "Ça, j’aurais pu te le dire. Je ne lui en veux pas d’avoir aimé l’image. J’aurais voulu qu’il pose d’abord une question.", "demander"],
     ["Je préfère vous laisser choisir ce que vous avez envie de me raconter.", "Je vais remettre le cadre à l’endroit. Je peux commencer par ça aujourd’hui.", "laisser-choisir"]
    ]],
   ["La réponse du quai",
    "J’ai laissé un message sans réponse jusqu’à monter dans le train. Je me suis dit que j’y verrais plus clair au retour. Au retour, il n’y avait plus de question.",
    "J’ai toujours dit que cette histoire s’était perdue à force de voyages. C’est confortable, comme version. Elle m’avait demandé ce que je voulais et j’ai choisi de ne pas lui répondre.",
    [
     ["Je sais ce que c’est d’attendre une réponse qui ne vient pas.", "Je suis désolé que tu connaisses ça. À l’époque, j’appelais ça gagner du temps. C’est surtout l’autre personne qui me le donnait.", "attente"],
     ["J’ai déjà laissé quelqu’un dans le flou, moi aussi.", "Je ne sais pas ce qui t’a fait hésiter. Moi, j’avais peur que dire « je ne sais pas » suffise à ce qu’elle parte. Ça aurait au moins été une réponse.", "silence-partage"],
     ["J’aurais du mal à te faire confiance si tu faisais ça avec moi.", "Je comprends. Tu ne peux pas me croire sur une conversation. Si je ne sais pas quoi te répondre, j’essaierai au moins de te dire ça.", "franchise"]
    ]],
   ["Une photo franchement ratée",
    "Je t’ai laissé un tirage sur la table. Le sujet est flou et j’ai coupé ma propre chaussure à gauche. C’est un bel échec.",
    "Je l’ai pris en revenant d’une commande, juste après avoir écrit que j’étais de retour. J’ai baissé l’appareil pour regarder la réponse. Voilà comment je me suis retrouvé avec la moitié d’un pied dans le cadre.",
    [
     ["Je garderais celle-là. Je me souviendrais de la réponse avant de regarder la photo.", "C’est exactement ce qui m’arrive. Je l’ai imprimée sans la recadrer, pour voir si je pouvais aimer la journée entière.", "garder"],
     ["Le pied ruine tout. Tu me la dédicaces ?", "Bien sûr. Au dos, j’écrirai « étude de chaussure en mouvement ». Si elle prend de la valeur, on s’arrangera.", "rire"],
     ["Je préfère que tu la gardes pour toi.", "Alors je vais la garder. Je sais même où la mettre pour la retrouver la prochaine fois que je me plaindrai de rater un cadrage.", "laisser"]
    ]]
  ]
 },
 raven: {
  place: "restaurant", periods: [2,3], scenes: [
   ["La reprise du mardi",
    "La serveuse a commencé à chanter en essuyant les tables. Très juste, très bas. Au deuxième refrain, j’ai fait les chœurs et elle a tourné le dos pour rire.",
    "Ça m’a rappelé pourquoi j’aime ce bar un mardi sans clients. Le public arrive après et croit que c’est lui qui fait commencer la soirée.",
    [
     ["Chez moi, je chante quand je crois que personne n’écoute.", "Alors si je vous surprends, je continuerai à essuyer les verres. Pour les chœurs, je ne promets rien.", "chanter"],
     ["J’aime mieux écouter les autres se lancer.", "Bon réflexe. Je commence justement à apprendre qu’il y a des chansons où mon intervention peut attendre.", "ecouter"],
     ["Je crois que j’aurais ri avec elle.", "Ça va. J’ai les noms. La prochaine fois, c’est vous deux que je mets au premier micro.", "rire"]
    ]],
   ["La mauvaise cible",
    "J’ai fait une blague sur une collègue devant l’équipe. Tout le monde a ri. Elle est restée jusqu’à la fermeture pour me dire qu’elle avait ri aussi parce qu’elle travaillait pour moi.",
    "J’ai failli lui expliquer ma blague. J’avais déjà ouvert la bouche. Puis je me suis entendue dire « pardon » et j’ai découvert qu’on pouvait s’arrêter à ce mot.",
    [
     ["Je t’arrêterais si une blague me blessait.", "J’espère que tu le feras. Si je t’explique pourquoi c’était drôle, rappelle-moi que je sais déjà très bien me taire.", "dire-stop"],
     ["Moi, je ris parfois pour qu’on me laisse tranquille.", "Alors je ne prendrai pas ton rire pour une réponse automatique. Je peux aussi poser la question sans avoir toute la salle derrière moi.", "rire-pour-sortir"],
     ["J’ai besoin de temps avant de savoir si je veux en parler.", "Ça me va. Tu peux revenir sur un truc le lendemain. Il n’y a pas d’heure de fermeture pour ça.", "revenir"]
    ]],
   ["La deuxième clé",
    "Il y a une deuxième clé du bar dans un tiroir. Je dis à tout le monde que c’est une clé de secours. La vérité, c’est que j’ai du mal à reconnaître qu’il faut que quelqu’un d’autre puisse ouvrir.",
    "L’autre jour, une collègue a ouvert sans moi. Elle avait mis une playlist que je n’aurais jamais choisie. J’ai détesté deux morceaux. Le troisième, je lui ai demandé le titre.",
    [
     ["Tu peux lui faire confiance et trouver sa musique affreuse.", "Merci. Je vais mettre exactement ça dans le règlement. Et laisser le troisième morceau jusqu’au bout.", "faire-place"],
     ["J’ai aussi peur que les choses tournent sans moi.", "J’avais surtout peur de découvrir que ça me faisait du bien. Maintenant j’ai un soir de libre et je n’ai aucune idée de ce que j’aime en faire.", "tourner-sans-moi"],
     ["Tu peux dire que ça t’a fait quelque chose, même si ça s’est bien passé.", "Ça m’a fait quelque chose. Tiens, je le dis ici et personne ne me retire les clés. C’est un début.", "admettre"]
    ]]
  ]
 },
 noah: {
  place: "cafe", periods: [0,1], scenes: [
   ["Le gâteau à trois bougies",
    "On a fêté un anniversaire au café. Ils étaient trois et personne n’avait pensé à prendre des bougies. J’en ai trouvé une entière et deux qui avaient déjà servi.",
    "Ils ont chanté pour chacun, même pour la personne dont ce n’était pas l’anniversaire. J’ai apporté une quatrième assiette et je suis resté manger debout à leur table.",
    [
     ["J’aime quand quelqu’un m’invite à partager sans cérémonie.", "C’est la première fois depuis longtemps que j’ai eu envie d’apporter une assiette pour moi. Je vais essayer de le refaire avant le prochain anniversaire.", "partager"],
     ["J’aime mieux les anniversaires tranquilles, en petit comité.", "Je comprends. On a entendu les trois voix, et chacune s’est un peu trompée à un moment différent. C’était parfait comme ça.", "petit-comite"],
     ["Chanter pour moi, c’est le meilleur moyen de me faire disparaître.", "Je retiens. On pourra vous apporter du gâteau. Vous aurez même le droit de vous sauver avec.", "sans-chanson"]
    ]],
   ["Je ne peux pas aujourd’hui",
    "Une amie a demandé si je pouvais la dépanner. J’ai dit oui et j’ai passé l’après-midi à lui en vouloir. Elle ne pouvait rien deviner : elle m’avait même demandé si j’étais sûr.",
    "J’ai fini par lui dire que j’aurais voulu garder mon après-midi. Elle m’a répondu qu’elle aurait trouvé autrement. J’avais préparé des excuses pour elle. En fait, c’est moi que j’avais laissé tomber.",
    [
     ["Je préfère un refus clair à un service rendu à contrecœur.", "Alors je vais tâcher de te répondre avant de réfléchir à ce que tu risques de penser de moi. Ça devrait déjà me prendre moins de temps.", "non-clair"],
     ["Je dis oui trop vite aussi. Après, je ne sais pas comment revenir dessus.", "On pourrait essayer une phrase simple : j’ai répondu trop vite, est-ce qu’on peut en reparler ? J’aimerais pouvoir la dire et l’entendre.", "revenir-oui"],
     ["J’aime aider, mais j’ai du mal quand on décide à ma place de ce dont j’ai besoin.", "Je te crois. Je vais essayer de demander avant d’arriver avec un plan, même quand j’ai déjà pensé à trois solutions.", "avant-aide"]
    ]],
   ["La première part",
    "J’ai refait le gâteau que mon père préparait quand il manquait quelqu’un à table. La recette disait de couper six parts. J’en ai coupé quatre. On est quatre aujourd’hui.",
    "Ça m’a fait du bien de manger la première part sans attendre de savoir qui allait venir. Si tu en veux, j’ai laissé le couteau. Tu peux choisir la taille.",
    [
     ["Je veux bien partager la moitié de la mienne avec toi.", "Volontiers. J’en avais déjà pris une part. J’ai mis longtemps à comprendre que je pouvais en avoir envie deux fois.", "deux-parts"],
     ["Je veux bien une part, et j’aimerais entendre un souvenir de lui.", "Il laissait toujours le bord un peu plus épais parce que je le mangeais en premier. Je l’ai trouvé trop cuit ce matin. C’est exactement comme il le faisait.", "souvenir"],
     ["Je vais te tenir compagnie, le gâteau peut attendre.", "Très bien. Je peux rester assis avec toi. J’avais presque oublié qu’il n’y avait rien à préparer pour ça.", "compagnie"]
    ]]
  ]
 },
 lily: {
  place: "books", periods: [0,1,2], scenes: [
   ["Le droit de ne pas aimer",
    "J’ai recommandé mon livre préféré à une lectrice. Elle est revenue pour me dire qu’elle avait détesté la fin. J’ai commencé une défense en trois points avant de me rappeler que je n’étais pas au tribunal.",
    "Elle me l’a prêté ensuite, mon propre livre, avec un marque-page là où elle avait cessé d’y croire. On a passé un très bon quart d’heure à ne pas être d’accord.",
    [
     ["J’aime quand je peux dire que je n’ai pas aimé quelque chose.", "Alors dites-le-moi quand ça arrive. J’essaierai de vous demander à quelle page avant de faire la liste de mes objections.", "desaccord"],
     ["Je garde parfois mon avis pour ne pas gâcher le plaisir de l’autre.", "Gardez-le pour vous si vous préférez. Ce qui me ferait de la peine, ce serait de vous entendre dire que c’était bien par politesse.", "garder-avis"],
     ["Je voudrais lire ce passage avant de choisir mon camp.", "Je vous l’ouvre à la bonne page. Je vais faire un effort héroïque pour ne pas observer votre visage.", "lire-passage"]
    ]],
   ["Une phrase qui décide trop",
    "J’avais écrit que mon personnage se taisait parce qu’il avait peur. Plus tard, une amie m’a demandé pourquoi je décidais toujours de ce que voulaient dire les silences.",
    "Elle m’avait laissé sans réponse sur une question un peu difficile. Je lui avais imaginé toutes les raisons sauf celle qu’elle m’a donnée : elle cherchait une façon honnête de me répondre.",
    [
     ["Quand je me tais, il m’arrive juste d’avoir besoin de réfléchir.", "Demande-moi de te laisser finir, même si tu n’as encore rien dit. Ça me rappellera que le silence aussi peut t’appartenir.", "reflechir"],
     ["Il m’arrive de me taire parce que je ne veux pas répondre.", "Je peux entendre ça. Tu peux me dire que la question s’arrête là, et je n’ai pas besoin de lui inventer une autre fin.", "refuser"],
     ["Je préfère qu’on me demande ce que je pense plutôt que d’imaginer.", "Alors je te poserai la question. Une fois, je veux dire. Il me faudra peut-être me le rappeler.", "demander"]
    ]],
   ["Quelqu’un d’autre avait commencé",
    "J’ai retrouvé deux listes dans un carnet. La première disait tout ce que je voulais écrire. La deuxième, tout ce que je devais oser montrer. J’avais fait plus de cases dans la deuxième.",
    "J’ai barré « montrer le chapitre entier » et j’ai pris une page. Il y a un endroit où le personnage rit à un enterrement. C’est le passage que j’ai le plus longtemps voulu enlever.",
    [
     ["Je comprends qu’on puisse rire même quand on a du chagrin.", "Je voulais lui laisser ce rire. La personne qu’il avait perdue serait la première à comprendre pourquoi il n’avait pas réussi à se retenir.", "rire-chagrin"],
     ["Je préfère entendre ce qui te fait rire, toi.", "Le bruit d’une chaise qu’on croyait pouvoir déplacer en silence. J’ai ri en écrivant le passage. C’est pour ça que ça m’a pris trois jours de l’assumer.", "rire-lily"],
     ["Si tu veux garder cette page pour toi, je peux rester quand même.", "Merci. Je vais la replier pour aujourd’hui. Ça me plaît qu’on puisse rester dans la même pièce et que je n’aie rien à prouver.", "rester"]
    ]]
  ]
 }
};

export const characterScenes = Object.entries(characters).flatMap(([actor,{place,periods,scenes}])=>
 scenes.map(([title,opening,question,answers],index)=>{
  const id="arc."+actor+".character-"+(index+1);
  const requires=[
   {type:"completed",scene:"prologue.arrival"},
   {type:"relation",actor,test:"contact",value:true},
   {type:"relation",actor,test:"clearConflict",value:true},
   {type:"relation",actor,test:"clearBoundary",value:true}
  ];
  if(index===0) requires.push({type:"after",scene:"return."+actor+".contact",minSlots:4});
  else requires.push(
   {type:"relation",actor,test:"closenessAtLeast",value:"close"},
   {type:"after",scene:"arc."+actor+".character-"+index,minSlots:index===1?8:12}
  );
  const nodes={
   opening:{speaker:actor,text:opening,next:"choice"},
   choice:{speaker:actor,text:question,choices:answers.map(([text],i)=>({id:["a","b","c"][i],text,next:["a","b","c"][i]}))}
  };
  answers.forEach(([,text,value],i)=>{
   nodes[["a","b","c"][i]]={speaker:actor,text,end:true,effects:[
    {type:"memory",action:"record",actor,subject:"player",key:id,category:"preference",value,tone:"neutral",source:"told"}
   ]};
  });
  return {id,title,kind:"talk",partner:actor,participants:[actor],locations:[place],periods,priority:4,requires,start:"opening",nodes};
 })
);
