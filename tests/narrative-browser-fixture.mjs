// Layout fixture uses actual narrative scenes and appointment transitions.
export async function seedNarrative(page,{activeDate=false,dueDate=false}={}){
 await page.locator('[data-act="new"]').waitFor();
 await page.evaluate(({activeDate,dueDate})=>{
 s=N.start({...defaults(),started:true,focus:"noah"});
 function complete(choice,photo=null){while(!N.E.currentBeat(N.catalog,s.narrative).terminal){const b=N.E.currentBeat(N.catalog,s.narrative);s={...s,narrative:N.E.advanceScene(N.catalog,s.narrative,b.choices.length?choice:null)}}s=N.finish(s,{photo})}
 complete("coffee");complete("coffee");
 while(s.day<2)s=N.tick(s,N.workBlock(s)?"sleep":"work");
 s=N.visit(s,"cafe","return.noah.contact");complete("contact");
 const now=N.now(s),time=N.A.nextOptions(s.narrative,"seaside-break","friendly",now,{limit:7}).find(t=>N.M.canReceiveInvitationReply("noah",now,t));
 if(!time)throw Error("fixture has no appointment slot");
 s={...s,narrative:N.M.inviteByText(s.narrative,{activityId:"seaside-break",purpose:"friendly",time},now)};
 const id=N.A.appointmentList(s.narrative).at(-1).id;
 for(let i=0;i<28;i++){const a=N.A.appointmentList(s.narrative).find(x=>x.id===id);if(a.status==="accepted"&&a.slot===N.W.worldSlot(s.day,s.period))break;if(!["accepted","proposed"].includes(a.status))throw Error("fixture appointment "+a.status);s=N.tick(s,N.workBlock(s)?"sleep":"work")}
 if(dueDate){save();go("companion",true);return}
 s=N.attend(s,id);if(activeDate){save();go("scene",true);return}complete("talk",{frame:0,mode:"friendly"});s={...s,coins:1200};save();go("companion",true); // isolated layout/shop fixture, not the starting balance
 },{activeDate,dueDate});
}
