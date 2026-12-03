(function(){
'use strict';
const bank=window.QUESTIONNAIRE,M=window.WorksheetModel,KEY='mt-supervision-draft-v1';
const $=id=>document.getElementById(id);
let state=M.fresh(),section=bank.sections[0].id,mathReady=false,queue=Promise.resolve(),timer;
try{const stored=localStorage.getItem(KEY);if(stored)state=M.validate(JSON.parse(stored),bank);}catch(e){$('saveStatus').textContent='Could not restore a local draft. Load a downloaded answer file if you have one.';}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function save(){if($('printRecord').children.length){if(mathReady&&MathJax.typesetClear)MathJax.typesetClear([$('printRecord')]);$('printRecord').replaceChildren();}state.updatedAt=new Date().toISOString();try{localStorage.setItem(KEY,JSON.stringify(state));$('saveStatus').textContent='Saved in this browser';}catch(e){$('saveStatus').textContent='Browser saving unavailable — use Save answers';}updateProgress();}
function answer(id){if(!state.answers[id])state.answers[id]={answer:'',evidence:'',revision:'',confidence:''};return state.answers[id];}
function availableSections(){return bank.sections.filter(s=>M.selected(bank,state).some(q=>q.section===s.id));}
function updateProgress(){const qs=M.selected(bank,state),count=qs.filter(q=>M.answered(q,state)).length;$('progressText').textContent=count+' of '+qs.length+' questions answered';$('progress').max=qs.length||1;$('progress').value=count;}
function typeset(node){
 if(!mathReady)return Promise.resolve(false);
 const job=queue.catch(()=>{}).then(async()=>{
  if(!node.isConnected)return false;
  if(MathJax.typesetClear)MathJax.typesetClear([node]);
  await MathJax.typesetPromise([node]);return true;
 }).catch(()=>{
  $('mathStatus').hidden=false;
  $('mathStatus').textContent='An equation could not be rendered. Its source is still saved; check the LaTeX syntax.';
  return false;
 });
 queue=job;return job;
}
function typesetPrompts(){
 // Only question text is automatic. Never reprocess an answer preview here.
 document.querySelectorAll('#questions .prompt, #questions h3').forEach(node=>typeset(node));
}
function labelInput(container,label,id,node){const lab=el('label','',label);lab.htmlFor=id;node.id=id;container.append(lab,node);}
function editor(card,q,key,label){
 const grid=el('div','answer-grid'+(key==='revision'?' revision':''));
 const inputArea=el('div'),output=el('div','answer-preview'),ta=el('textarea');
 ta.value=answer(q.id)[key]||'';
 ta.placeholder=key==='answer'?'Explain your reasoning. Use $...$ or $$...$$ for equations.':'What changed in your understanding, and why?';
 labelInput(inputArea,label,q.id+'-'+key,ta);
 const controls=el('div','render-controls'),button=el('button','render-button','Render');
 const hideButton=el('button','hide-preview-button','Hide preview'),status=el('span','render-status');
 button.type='button';button.disabled=!ta.value.trim();hideButton.type='button';hideButton.hidden=true;
 status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const p=el('div','preview'),previewLabel=el('div','preview-label','Rendered answer');
 output.id=q.id+'-'+key+'-rendered';output.hidden=true;
 button.setAttribute('aria-controls',output.id);button.setAttribute('aria-expanded','false');
 hideButton.setAttribute('aria-controls',output.id);
 p.setAttribute('role','region');p.setAttribute('aria-label',label+' rendered answer');
 output.append(previewLabel,p);controls.append(button,hideButton,status);
 let request=0;
 function hidePreview(){
  request++;output.hidden=true;hideButton.hidden=true;
  button.setAttribute('aria-expanded','false');button.disabled=!ta.value.trim();
  status.textContent='';button.removeAttribute('aria-busy');
 }
 // Editing hides the previous rendered snapshot without changing or typesetting it.
 ta.addEventListener('focus',hidePreview);
 ta.addEventListener('input',()=>{hidePreview();answer(q.id)[key]=ta.value;save();});
 hideButton.addEventListener('click',hidePreview);
 button.addEventListener('click',async()=>{
  if(!ta.value.trim())return;
  hidePreview();
  if(!mathReady){status.textContent='Equation renderer is not ready. Check the message above, then try Render again.';return;}
  const ticket=request,source=ta.value;
  button.disabled=true;button.setAttribute('aria-busy','true');status.textContent='Rendering…';
  // Keep the output concealed while MathJax transforms the LaTeX source.
  if(MathJax.typesetClear)MathJax.typesetClear([p]);
  p.textContent=source;
  const success=await typeset(p);
  // Never reveal a result if writing resumed while it was rendering.
  if(ticket!==request||source!==ta.value)return;
  button.removeAttribute('aria-busy');
  button.disabled=!ta.value.trim();
  if(!success){status.textContent='Preview could not be rendered. Your answer is saved; check the equation syntax and try again.';return;}
  output.hidden=false;hideButton.hidden=false;
  button.setAttribute('aria-expanded','true');status.textContent='';
 });
 grid.append(inputArea,controls,output);card.append(grid);return p;
}
function questionCard(q){const a=answer(q.id),card=el('article','question'+(q.when?' conditional':''));card.id='question-'+q.id;
 const tag=el('div','question-id',q.id);if(q.when)tag.append(el('span','branch-label','Follow-up to your choice'));card.append(tag,el('h3','',q.title),el('p','prompt',q.prompt));
 if(q.type==='choice'){const fs=el('fieldset','choice'),legend=el('legend','sr-only','Select one answer');legend.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden';fs.append(legend);for(const option of q.options){const lab=el('label'),input=el('input');input.type='radio';input.name=q.id;input.value=option.value;input.id=q.id+'-'+option.value;input.checked=a.choice===option.value;input.addEventListener('change',()=>{a.choice=option.value;save();renderQuestions();document.getElementById(input.id)?.focus();});lab.append(input,document.createTextNode(option.label));fs.append(lab);}card.append(fs,el('p','branch-help',a.choice?'The relevant follow-up is displayed below. Switching choices keeps earlier answers.':'Choose an option to reveal the relevant follow-up.'));return card;}
 const panel=el('details','response-panel');panel.open=!!(a.answer||a.revision||a.evidence);panel.append(el('summary','','Write or review your answer'));const response=el('div','response-fields');panel.append(response);card.append(panel);editor(response,q,'answer','Initial answer / reasoning');
 const evidence=el('textarea','evidence');evidence.value=a.evidence||'';evidence.placeholder='Figure names, run IDs, calculations, or links. No file upload is needed.';const ew=el('div');labelInput(ew,'Evidence / figure and file references',q.id+'-evidence',evidence);evidence.addEventListener('input',()=>{a.evidence=evidence.value;save();});response.append(ew);
 const fs=el('fieldset','confidence');fs.append(el('legend','','How confident are you?'));const radios=el('div','radios');for(const [v,t] of [['unsure','Unsure'],['partly','Partly confident'],['confident','Confident']]){const lab=el('label'),input=el('input');input.type='radio';input.name=q.id+'-confidence';input.value=v;input.checked=a.confidence===v;input.addEventListener('change',()=>{a.confidence=v;save();});lab.append(input,document.createTextNode(t));radios.append(lab);}fs.append(radios);response.append(fs);editor(response,q,'revision','Revised explanation after discussion');return card;}
function renderNav(){const nav=$('sections');nav.replaceChildren();const sections=availableSections();for(const s of sections){const groups={'1':'Foundations & observations','5':'Planning the inversion','10':'Appraisal & interpretation'};if(groups[s.id])nav.append(el('div','nav-group',groups[s.id]));const b=el('button',s.id===section?'active':'',s.id+'. '+s.title);b.disabled=!sessionAllowed();if(s.id===section)b.setAttribute('aria-current','page');b.addEventListener('click',()=>go(s.id));nav.append(b);}const idx=sections.findIndex(s=>s.id===section);$('previous').disabled=idx<=0;$('next').disabled=idx<0||idx===sections.length-1;}
function renderToc(qs,s){const toc=$('question-toc');if(!toc)return;toc.replaceChildren(el('div','toc-chapter',s.title));for(const q of qs){const a=el('a','',q.title);a.href='#question-'+q.id;toc.append(a);}}
function renderQuestions(){const host=$('questions');if(mathReady&&MathJax.typesetClear)MathJax.typesetClear([host]);host.replaceChildren();const qs=M.selected(bank,state).filter(q=>q.section===section),s=bank.sections.find(s=>s.id===section);const head=el('div','section-heading');head.append(el('h2','',s.title),el('span','',qs.length+' questions'));host.append(head);for(const q of qs)host.append(questionCard(q));renderToc(qs,s);renderNav();updateProgress();updateSessionGate();typesetPrompts();}
function go(id){if(!sessionAllowed()){$('session-details').scrollIntoView({behavior:'smooth',block:'start'});$('student').focus();return;}section=id;renderQuestions();$('questions').scrollIntoView({behavior:'smooth',block:'start'});}
function sessionAllowed(){return state.sessionConfirmed===true&&M.validSession(state);}
function updateSessionGate(){
 const ready=sessionAllowed();
 $('questions').hidden=!ready;$('questionProgress').hidden=!ready;$('questionActions').hidden=!ready;
 $('question-toc').hidden=!ready;$('sessionGate').hidden=ready;
 $('download').disabled=!ready;$('print').disabled=!ready;
 $('sessionName').textContent=state.student.trim()||'Session details required';
 $('sessionDate').textContent=M.displayDate(state.date)||'DD/MM/YY';
 $('sessionStatus').textContent=ready?'Name and date confirmed.':'';
}
function fillMeta(){
 $('student').value=state.student;$('project').value=state.project;
 const p=M.dateParts(state.date);$('date-day').value=p.day;$('date-month').value=p.month;$('date-year').value=p.year;
 $('sessionError').hidden=true;updateSessionGate();
}
function changedSession(){
 state.student=$('student').value;
 state.date=M.parseDateParts($('date-day').value,$('date-month').value,$('date-year').value);
 state.sessionConfirmed=false;save();updateSessionGate();renderNav();
}
$('student').addEventListener('input',changedSession);
$('project').addEventListener('input',()=>{state.project=$('project').value;save();});
const dateIds=['date-day','date-month','date-year'];
for(let i=0;i<dateIds.length;i++){
 const input=$(dateIds[i]);
 input.addEventListener('input',event=>{
  input.value=input.value.replace(/[^0-9]/g,'').slice(0,2);changedSession();
  if(input.value.length===2&&!(event.inputType||'').startsWith('delete')){
   if(i<2){$(dateIds[i+1]).focus();$(dateIds[i+1]).select();}else $('sessionContinue').focus();
  }
 });
 input.addEventListener('keydown',event=>{
  if(event.key==='Backspace'&&!input.value&&i>0){event.preventDefault();$(dateIds[i-1]).focus();$(dateIds[i-1]).select();}
 });
 input.addEventListener('paste',event=>{
  const text=event.clipboardData.getData('text').trim();
  const match=/^(\d{1,2})[/. -](\d{1,2})[/. -](\d{2})$/.exec(text)||/^(\d{2})(\d{2})(\d{2})$/.exec(text);
  if(!match)return;event.preventDefault();
  $('date-day').value=match[1].padStart(2,'0');$('date-month').value=match[2].padStart(2,'0');$('date-year').value=match[3];
  changedSession();$('sessionContinue').focus();
 });
}
$('session-details').addEventListener('submit',event=>{
 event.preventDefault();changedSession();
 if(!state.student.trim()){
  $('sessionError').textContent='Please enter your name.';$('sessionError').hidden=false;$('student').focus();return;
 }
 if(!M.validSession(state)){
  $('sessionError').textContent='Please enter a valid session date as DD/MM/YY, for example 03/12/26.';$('sessionError').hidden=false;
  const missing=dateIds.find(id=>$(id).value.length!==2);$(missing||'date-day').focus();return;
 }
 state.student=state.student.trim();$('student').value=state.student;state.sessionConfirmed=true;$('sessionError').hidden=true;
 save();updateSessionGate();renderNav();$('questions').scrollIntoView({behavior:'smooth',block:'start'});
});
$('previous').addEventListener('click',()=>{const ss=availableSections(),i=ss.findIndex(s=>s.id===section);if(i>0)go(ss[i-1].id);});$('next').addEventListener('click',()=>{const ss=availableSections(),i=ss.findIndex(s=>s.id===section);if(i<ss.length-1)go(ss[i+1].id);});
$('download').addEventListener('click',()=>{if(!sessionAllowed())return;save();const data=JSON.stringify(M.snapshot(state,bank),null,2),url=URL.createObjectURL(new Blob([data],{type:'application/json'})),a=el('a');a.href=url;const name=(state.student||'participant').replace(/[^a-zA-Z0-9_-]+/g,'-').slice(0,50);a.download='mt-answers-'+name+'-'+(state.date||'undated')+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);$('saveStatus').textContent='Answer file downloaded';});
$('load').addEventListener('click',()=>$('file').click());$('file').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>3000000)throw Error('This file is too large. Please select a worksheet answer JSON file.');const raw=JSON.parse(await f.text()),next=M.validate(raw,bank);if(!confirm('Replace the current browser draft with this answer record? Download your current answers first if needed.'))return;state=next;section=availableSections()[0].id;fillMeta();save();renderQuestions();if(raw.questionnaireVersion&&raw.questionnaireVersion!==bank.version)alert('This record was made with questionnaire version '+raw.questionnaireVersion+'. Recognised question IDs have been loaded into version '+bank.version+'.');}catch(err){alert('Could not load answers: '+err.message);}finally{e.target.value='';}});
$('reset').addEventListener('click',()=>{if(!confirm('Start a new record and replace this browser draft? Download your answers first if you want to keep them.'))return;state=M.fresh();section=bank.sections[0].id;fillMeta();save();renderQuestions();});
function buildPrint(){const host=$('printRecord');if(mathReady&&MathJax.typesetClear)MathJax.typesetClear([host]);host.replaceChildren(el('h1','','MT supervision answer record'),el('p','', 'Student: '+(state.student||'Not entered')+' | Session: '+M.displayDate(state.date)+' | Project: '+(state.project||'Not entered')),el('p','print-note','Questionnaire '+bank.version+' | Record '+state.recordId+' | '+new Date().toLocaleString()));
 const active=M.selected(bank,state),hidden=bank.questions.filter(q=>!M.active(q,state)&&Object.values(state.answers[q.id]||{}).some(v=>typeof v==='string'&&v.trim()));
 for(const [list,isHidden] of [[active,false],[hidden,true]]){if(isHidden&&list.length)host.append(el('h2','','Saved answers from other branches'));for(const q of list){const a=state.answers[q.id]||{},item=el('article','print-question');item.append(el('h3','',q.id+' · '+q.title),el('p','',q.prompt));if(q.type==='choice'){const o=q.options.find(o=>o.value===a.choice);item.append(el('p','','Selected: '+(o?o.label:'Not answered')));}else{for(const [key,title] of [['answer','Initial answer'],['evidence','Evidence'],['confidence','Confidence'],['revision','Revised explanation']]){item.append(el('strong','',title),el('p','preview',a[key]||'Not entered'));}}if(isHidden)item.append(el('small','','Retained answer; not on the currently selected route.'));host.append(item);}}
 return typeset(host);}
$('print').addEventListener('click',async()=>{if(!sessionAllowed())return;await buildPrint();window.print();});
window.addEventListener('beforeprint',()=>{if(!$('printRecord').children.length)buildPrint();});
fillMeta();renderQuestions();
const start=Date.now();timer=setInterval(()=>{if(window.MathJax&&MathJax.startup&&MathJax.startup.promise){clearInterval(timer);MathJax.startup.promise.then(()=>{mathReady=true;$('mathStatus').hidden=true;typesetPrompts();}).catch(()=>{$('mathStatus').textContent='Equation preview is unavailable. Your plain-text answers can still be saved.';});}else if(window.mathLoadFailed||Date.now()-start>20000){clearInterval(timer);$('mathStatus').textContent='Equation preview could not load. Check your internet connection and reload; your saved draft will remain. You can still write and download answers.';}},300);
})();
