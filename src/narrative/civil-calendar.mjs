// 12-10.1 — fixed civil calendar; no Date(), real clock or timezone.
export const YEAR_DAYS=365;
export const DAY_PERIODS=4;
const MONTH_LENGTHS=[31,28,31,30,31,30,31,31,30,31,30,31];
const MONTHS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const WEEKDAYS=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];
const PERIODS=["Matin","Après-midi","Soirée","Nuit"];
const MAX_DAY=1000000;
const assert=(ok,msg)=>{if(!ok)throw Error("Civil calendar: "+msg)};
export function monthLength(month){
 assert(Number.isInteger(month)&&month>=1&&month<=12,"invalid month");
 return MONTH_LENGTHS[month-1];
}
export function civilDay(year,month,dayOfMonth){
 assert(Number.isSafeInteger(year)&&year>=1&&year<=Math.ceil(MAX_DAY/YEAR_DAYS),"invalid year");
 assert(Number.isInteger(dayOfMonth)&&dayOfMonth>=1&&dayOfMonth<=monthLength(month),"invalid day of month");
 const day=(year-1)*YEAR_DAYS+MONTH_LENGTHS.slice(0,month-1).reduce((a,b)=>a+b,0)+dayOfMonth;
 assert(day<=MAX_DAY,"day outside supported range");return day;
}
export function civilDate(day){
 assert(Number.isSafeInteger(day)&&day>=1&&day<=MAX_DAY,"invalid day");
 const year=Math.floor((day-1)/YEAR_DAYS)+1,dayOfYear=(day-1)%YEAR_DAYS+1;
 let month=1,dayOfMonth=dayOfYear;
 while(dayOfMonth>MONTH_LENGTHS[month-1])dayOfMonth-=MONTH_LENGTHS[month++-1];
 const weekdayIndex=(day-1)%7;
 const season=month>=3&&month<=5?"spring":month>=6&&month<=8?"summer":month>=9&&month<=11?"autumn":"winter";
 const seasonStart=season==="spring"?60:season==="summer"?152:season==="autumn"?244:335;
 const dayOfSeason=season==="winter"&&month<=2?dayOfYear+31:dayOfYear-seasonStart+1;
 return {year,dayOfYear,month,monthName:MONTHS[month-1],dayOfMonth,weekdayIndex,weekday:WEEKDAYS[weekdayIndex],season,dayOfSeason};
}
export function formatCivilDate(day,{capitalize=false}={}){
 const d=civilDate(day),text=d.weekday+" "+(d.dayOfMonth===1?"1er":d.dayOfMonth)+" "+d.monthName+" — année "+d.year;
 return capitalize?text[0].toUpperCase()+text.slice(1):text;
}
export function formatCivilTime(day,period,{capitalize=false}={}){
 assert(Number.isInteger(period)&&period>=0&&period<DAY_PERIODS,"invalid period");
 return formatCivilDate(day,{capitalize})+" · "+PERIODS[period];
}
