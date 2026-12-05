// Afterglow — « Lunéa vit » : scènes du quotidien animées (humour, situations, vécu propre à chacun).
// Les identifiants life.<personnage>.<n> sont nouveaux : aucune sauvegarde existante n'est touchée.
import {buildLifeScenes,buildLifeMessages} from "./life-kit.mjs";
import * as esteban from "./life-esteban.mjs";
import * as raven from "./life-raven.mjs";
import * as noah from "./life-noah.mjs";
import * as lily from "./life-lily.mjs";
import * as more from "./life-more.mjs";
const cast={esteban,raven,noah,lily};
export const lifeScenes=Object.entries(cast).flatMap(([actor,c])=>buildLifeScenes(actor,[...c.scenes,...more[actor].scenes]));
export const lifeMessages=Object.entries(cast).flatMap(([actor,c])=>buildLifeMessages(actor,[...c.sms,...more[actor].sms]));
