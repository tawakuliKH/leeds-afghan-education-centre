import {timetables} from '../data/officialTimetable.js';
export const prayers=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'];
export const londonDate=(now=new Date())=>(()=>{const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(p=>[p.type,p.value]));return `${parts.year}-${parts.month}-${parts.day}`})();
export const londonClock=(now=new Date())=>new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(now);
export const shiftDate=(date,n)=>{const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
export const timeOnly=s=>String(s||'').match(/^([01]\d|2[0-3]):[0-5]\d/)?.[0]||null;
export function instant(date,time){const target=Date.parse(date+'T'+time+':00Z');let guess=target;for(let i=0;i<3;i++){const d=new Date(guess);const local=Date.parse(londonDate(d)+'T'+londonClock(d)+'Z');guess+=target-local;}return guess;}
export async function monthData(month){return {rows:timetables[month]||[],available:!!timetables[month]};}
export function nextPrayer(rows,now){const today=londonDate(now);for(const d of [today,shiftDate(today,1)]){const row=rows.find(r=>r.date===d);if(!row)continue;for(const p of prayers.filter(p=>p!=='Sunrise')){const at=instant(d,row.times[p]);if(at>+now)return {name:p,date:d,time:row.times[p],at};}}return null;}
