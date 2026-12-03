/* Data and branching functions, shared by the interface and checks. */
(function(root){
'use strict';
function id(){return typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);}
function fresh(){const d=new Date();return {schemaVersion:1,recordId:id(),createdAt:d.toISOString(),updatedAt:d.toISOString(),mode:'all',student:'',date:'',sessionConfirmed:false,project:'',answers:{}};}
function parseDateParts(day,month,year){
 if(!/^\d{2}$/.test(day)||!/^\d{2}$/.test(month)||!/^\d{2}$/.test(year))return '';
 const y=2000+Number(year),m=Number(month),d=Number(day),date=new Date(Date.UTC(y,m-1,d));
 if(date.getUTCFullYear()!==y||date.getUTCMonth()!==m-1||date.getUTCDate()!==d)return '';
 return y+'-'+month+'-'+day;
}
function dateParts(iso){
 const m=/^(20\d{2})-(\d{2})-(\d{2})$/.exec(iso||'');
 if(!m||parseDateParts(m[3],m[2],m[1].slice(2))!==iso)return {day:'',month:'',year:''};
 return {day:m[3],month:m[2],year:m[1].slice(2)};
}
function displayDate(iso){const p=dateParts(iso);return p.day?p.day+'/'+p.month+'/'+p.year:'';}
function validSession(s){return !!(s.student&&s.student.trim()&&displayDate(s.date));}
function active(q,state){return !q.when||(state.answers[q.when.id]||{}).choice===q.when.equals;}
function selected(bank,state){return bank.questions.filter(q=>active(q,state));}
function answered(q,state){const a=state.answers[q.id]||{};return q.type==='choice'?!!a.choice:!!(a.answer||'').trim();}
function cleanString(v,max=50000){return typeof v==='string'?v.slice(0,max):'';}
function validate(raw,bank){
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||raw.schemaVersion!==1)throw Error('This is not a supported answer file.');
 if(raw.questionnaireId&&raw.questionnaireId!==bank.id)throw Error('This answer file belongs to a different questionnaire.');
 const s=fresh();for(const k of ['recordId','createdAt','student','date','project'])if(typeof raw[k]==='string')s[k]=cleanString(raw[k],1000);
 s.mode='all'; // Ignore legacy starting/full selections when restoring older records.
 s.sessionConfirmed=raw.sessionConfirmed===true&&validSession(s);
 if(!raw.answers||typeof raw.answers!=='object'||Array.isArray(raw.answers))throw Error('The answer file is missing its answers object.');
 for(const q of bank.questions){const a=raw.answers[q.id];if(!a||typeof a!=='object'||Array.isArray(a))continue;
 const b={answer:cleanString(a.answer),evidence:cleanString(a.evidence),revision:cleanString(a.revision),confidence:['unsure','partly','confident'].includes(a.confidence)?a.confidence:''};
 if(q.type==='choice')b.choice=q.options.some(o=>o.value===a.choice)?a.choice:'';
 s.answers[q.id]=b;}
 return s;
}
function snapshot(state,bank){return {...state,dateDisplay:displayDate(state.date),questionnaireId:bank.id,questionnaireVersion:bank.version,exportedAt:new Date().toISOString(),questions:bank.questions.map(q=>({id:q.id,section:q.section,title:q.title,prompt:q.prompt,active:active(q,state),options:q.options||undefined})),sectionTitles:bank.sections};}
const api={fresh,parseDateParts,dateParts,displayDate,validSession,active,selected,answered,validate,snapshot};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WorksheetModel=api;
})(typeof window!=='undefined'?window:globalThis);
