// Afterglow — « Lunéa vit » : outils d'écriture pour les scènes du quotidien animées et les SMS.
// Texte français uniquement, écrit à la main, sans génération externe. Vouvoiement tant que le lien reste « connu » ;
// le tutoiement n'apparaît que dans les contenus réservés aux liens proches (option min:"close").
const DIM=["affinity","trust","complicity"];
const CLOSENESS=["known","familiar","close"];
const HOME=["atelier","beach","jetty","gallery","restaurant","cafe","books","market","garden"];

// L(titre, narration|null, réplique d'ouverture|null, question, [[réponse joueur, réaction, coda|null, souvenir]×2-3], options)
export const L=(title,nar,setup,hello,answers,o={})=>({title,nar,setup,hello,answers,...o});
// Priorité des SMS vivants : (p/10), donc toujours sous les SMS de base (1 et 10).
// M(id, texte entrant, [[réponse joueur, réponse du personnage (texte ou liste de bulles), souvenir?]×2-3], options)
export const M=(id,incoming,options,o={})=>({id,incoming,options,...o});

// Ordre d'histoire : les scènes sans condition d'abord, puis celles réservées aux liens « familiers », puis « proches »
// (à rang égal, l'ordre d'écriture). Chaque scène exige la précédente de la chaîne : une seule est proposée à la fois,
// et elle ne se rejoue pas (repeat:"once"). Les identifiants restent liés à l'ordre d'écriture.
const RANK={undefined:0,familiar:1,close:2};
export function lifeChain(actor,list){
 return list.map((sp,i)=>[RANK[sp.min],i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>"life."+actor+"."+(x[1]+1));
}
export function buildLifeScenes(actor,list){
 const chain=lifeChain(actor,list);
 return list.map((sp,i)=>{
  const id="life."+actor+"."+(i+1);
  const nodes={},ids=["a","b","c"];
  const start=sp.nar?"nar":sp.setup?"setup":"hello";
  if(sp.nar)nodes.nar={speaker:"narrator",text:sp.nar,next:sp.setup?"setup":"hello"};
  if(sp.setup)nodes.setup={speaker:actor,text:sp.setup,next:"hello"};
  nodes.hello={speaker:actor,text:sp.hello,choices:sp.answers.map((a,k)=>({id:ids[k],text:a[0],next:ids[k]}))};
  sp.answers.forEach(([,react,coda,value],k)=>{
   const end={speaker:actor,end:true,effects:[
    {type:"memory",action:"record",actor,subject:"player",key:id,category:"preference",value,tone:"neutral",source:"told"},
    {type:"relation",actor,action:"score",dimension:DIM[k%3],delta:1}
   ]};
   if(coda){nodes[ids[k]]={speaker:actor,text:react,next:ids[k]+"2"};nodes[ids[k]+"2"]={...end,text:coda}}
   else nodes[ids[k]]={...end,text:react};
  });
  const requires=[{type:"completed",scene:"prologue.arrival"},{type:"met",actor}];
  const rank=chain.indexOf(id);if(rank>0)requires.push({type:"completed",scene:chain[rank-1]});
  if(sp.min)requires.push({type:"relation",actor,test:"closenessAtLeast",value:sp.min});
  return {id,title:sp.title,kind:"talk",partner:actor,participants:[actor],priority:3,
   locations:sp.loc??HOME,periods:sp.per??[0,1,2,3],repeat:"once",requires,start,nodes};
 });
}

// Même principe pour les SMS : une chaîne par personnage (sans condition, « familier », « proche »), chaque sujet
// n'arrive qu'après le précédent et une seule fois ; le moteur n'en ouvre qu'un par personnage et par jour.
export function buildLifeMessages(actor,list){
 const order=list.map((sp,i)=>[RANK[sp.min],i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[1]);
 return list.map((sp,i)=>{
  const rank=order.indexOf(i),prev=rank>0?list[order[rank-1]].id:null;
  return {
   id:"sms-"+actor+"-"+sp.id,actor,priority:(sp.p??3)/10,repeat:null,
   ...(sp.min?{relation:[{test:"closenessAtLeast",value:sp.min}]}:{}),
   // sp.per (moment de la journée) n'est plus une condition : avec une chaîne stricte, une période jamais disponible bloquerait tout.
   ...(prev?{after:"sms-"+actor+"-"+prev}:{}),
   incoming:sp.incoming,
   options:sp.options.map(([text,reply,value],k)=>({
    id:["a","b","c"][k],text,reply,
    ...(value?{memory:{key:"sms-"+actor+"-"+sp.id,value}}:{})
   }))
  };
 });
}
export {CLOSENESS};
