// Business Lab — app engine (student version) v1.1.0
// Progress is stored on the student's device under "businesslab_v1" (unchanged since v1.0.0).
(function(){
var PROTOTYPE_SKIP=false;
var KEY="businesslab_v1", BKEY="businesslab_backups", SCHEMA=2;
var INTERVALS=[1,3,7,14,30], REVIEW_CAP=20, MASTERY=0.8, DAY=86400000;
var SAVE_OK=true, LOAD_ERR=null, LOAD_RAW=null;

/* ---------- STATE: safe load, versioned, never silently overwritten ---------- */
function fresh(){return {schema:SCHEMA,lessons:{},review:{},vocab:{},att:{},teacher:false,contentVersion:CONTENT_VERSION};}
function snapshot(reason,raw){try{var a=JSON.parse(localStorage.getItem(BKEY)||"[]");a.unshift({at:new Date().toISOString(),reason:reason,data:raw});localStorage.setItem(BKEY,JSON.stringify(a.slice(0,3)));}catch(e){}}
function valid(s){if(!s||typeof s!=="object"||Array.isArray(s))throw new Error("not an object");
  if(!s.lessons||typeof s.lessons!=="object")throw new Error("no lesson records");
  if(s.review&&typeof s.review!=="object")throw new Error("review is not an object");return s;}
function upgrade(s){var f=fresh();for(var k in f)if(s[k]===undefined)s[k]=f[k];
  ["review","vocab","att"].forEach(function(k){if(!s[k]||typeof s[k]!=="object")s[k]={};});return s;}
function load(){
  var raw=null;try{raw=localStorage.getItem(KEY);}catch(e){return fresh();}
  if(!raw)return fresh();
  var s;try{s=valid(JSON.parse(raw));}catch(e){SAVE_OK=false;LOAD_RAW=raw;LOAD_ERR="Your saved progress could not be read ("+e.message+"). Nothing has been changed or deleted.";return fresh();}
  if(s.schema!==SCHEMA){snapshot("before v"+CONTENT_VERSION+" update",raw);upgrade(s);s.schema=SCHEMA;
    s.upgraded={from:s.contentVersion||"1.0.0",at:Date.now(),mastered:Object.keys(s.lessons).filter(function(id){return s.lessons[id].mastered;}).length};s.notice="upgraded";
    try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}}
  return upgrade(s);
}
var S=load();
function save(){if(!SAVE_OK)return;S.contentVersion=CONTENT_VERSION;try{var t=JSON.stringify(S);JSON.parse(t);localStorage.setItem(KEY,t);}catch(e){}}
function today(){var d=new Date();d.setHours(0,0,0,0);return d.getTime();}
var $=function(id){return document.getElementById(id);};
var ITEMS={};LESSONS.forEach(function(L){L.steps.forEach(function(s,i){if(s.id)ITEMS[s.id]={step:s,lesson:L,i:i};});});
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function scored(s){return s.t==="mcq"||s.t==="word"||s.t==="sort";}
function num(L){return L.cp?"◆":L.id.slice(1);}
function lname(L){return L.cp?"Checkpoint":"Lesson "+L.id.slice(1);}
function isM(id){var p=S.lessons[id];return !!(p&&p.mastered);}
function lessonOf(id){for(var i=0;i<LESSONS.length;i++)if(LESSONS[i].id===id)return LESSONS[i];return null;}

/* ---------- HOME ---------- */
// A lesson is open if it is the first, the one before it is mastered, or the student has already worked on it.
// (So inserting the checkpoint never locks a lesson a student has already done.)
function unlocked(i){if(i===0)return true;if(S.lessons[LESSONS[i].id])return true;return isM(LESSONS[i-1].id);}
function nextLesson(){for(var i=0;i<LESSONS.length;i++)if(!isM(LESSONS[i].id))return LESSONS[i];return null;}
function dueItems(){var t=today();return Object.keys(S.review).filter(function(id){return ITEMS[id]&&S.review[id].due<=t;});}
function knownTerms(){return GLOSSARY.filter(function(g){return isM(g.lesson);});}
function vDue(){var t=today();return knownTerms().filter(function(g){var v=S.vocab[g.term];return !v||v.due<=t;});}
function banner(){
  if(LOAD_ERR)return '<div class="banner err"><b>Progress not loaded.</b> '+esc(LOAD_ERR)+' Saving is switched off so nothing is overwritten.<div style="margin-top:8px"><button class="btn ghost sm2" id="dlRaw">Download the saved data</button><button class="btn ghost sm2" id="goTools">Restore from a backup</button></div></div>';
  if(S.notice==="upgraded"){var u=S.upgraded||{},nl=nextLesson(),cpNote="";
    if(nl&&nl.cp&&LESSONS.slice(LESSONS.indexOf(nl)+1).some(function(L){return isM(L.id);}))cpNote=' <b>Your next lesson is the new Checkpoint</b>, because it pulls together command terms you have already met. Lessons you have already mastered stay open.';
    return '<div class="banner"><b>Business Lab has been updated to v'+CONTENT_VERSION+'.</b> Your progress was kept: '+(u.mastered||0)+' mastered lesson'+(u.mastered===1?'':'s')+' and your review schedule. A copy of your old data was saved on this device. New: a command-terms checkpoint, Vocabulary practice, more Extra practice options, a reteach when a lesson isn\'t mastered, and backup.'+cpNote+'<div><button class="link" id="dismiss">Dismiss</button></div></div>';}
  return '';
}
function home(){
  var due=dueItems(),mastered=LESSONS.filter(function(L){return isM(L.id);}),kt=knownTerms();
  var h='<div class="hero"><h1>Business Lab</h1><p>VCE Business Management · Units 3 &amp; 4</p></div>'+banner();
  h+='<div class="card rev"><div><b>Daily review</b><br><span class="sm">'+(due.length?Math.min(due.length,REVIEW_CAP)+' item'+(due.length===1?'':'s')+' due':'Nothing due today')+'</span></div>'+
     '<button class="btn" '+(due.length?'':'disabled')+' id="goRev">Start</button></div>';
  h+='<div class="card rev"><div><b>Vocabulary</b><br><span class="sm">'+(kt.length?kt.length+' key terms learned · '+vDue().length+' due or new':'Unlocks after your first mastered lesson')+'</span></div>'+
     '<button class="btn ghost" '+(kt.length?'':'disabled')+' id="goV">Practise</button></div>';
  h+='<div class="card rev"><div><b>Extra practice</b><br><span class="sm">'+(mastered.length?'Mixed, trickiest, or by lesson':'Unlocks after your first mastered lesson')+'</span></div>'+
     '<button class="btn ghost" '+(mastered.length?'':'disabled')+' id="goX">Choose</button></div>';
  var UNITS={"U3 AOS1":"Unit 3 · Area of Study 1: Business foundations","U3 AOS2":"Unit 3 · Area of Study 2: Human resource management","U3 AOS3":"Unit 3 · Area of Study 3: Operations management","U4 AOS1":"Unit 4 · Area of Study 1: Reviewing performance – the need for change","U4 AOS2":"Unit 4 · Area of Study 2: Implementing change"},lastU=null;
  LESSONS.forEach(function(L,i){
    if(L.unit!==lastU){lastU=L.unit;h+='<h2 class="sec">'+(UNITS[L.unit]||L.unit)+'</h2>';}
    var p=S.lessons[L.id]||{},u=unlocked(i),need=Math.round((L.cp?L.cp.overall:MASTERY)*100);
    var st=p.mastered?'<span class="tag ok">Mastered '+Math.round(p.best*100)+'%</span>':(p.best!=null?'<span class="tag warn">Best '+Math.round(p.best*100)+'%, needs '+need+'%</span>':(u?'<span class="tag">~'+L.mins+' min</span>':'<span class="tag lock">Locked</span>'));
    h+='<button class="lesson'+(u?'':' locked')+(L.cp?' cpl':'')+'" data-i="'+i+'" '+(u?'':'disabled')+'><span class="ln">'+num(L)+'</span><span class="lt"><b>'+esc(L.title)+'</b><br><span class="sm">Command terms: '+L.terms.join(', ')+'</span></span>'+st+'</button>';
  });
  h+='<div class="foot-tools"><h2 class="sec">Your progress</h2><p class="sm muted">Progress is saved only in this browser on this device. Keep a backup in case the browser data is cleared or you change phone.</p>'+
     '<button class="btn ghost sm2" id="bkDl">Download backup file</button><button class="btn ghost sm2" id="bkShow">Show backup code</button>'+
     '<textarea id="bk" rows="3" class="bk" placeholder="Backup code appears here. To restore, paste a code and press Restore from code."></textarea>'+
     '<button class="btn ghost sm2" id="bkCode">Restore from code</button><label class="btn ghost sm2 filebtn">Restore from file<input type="file" id="bkFile" accept=".json,application/json"></label><p class="sm" id="bkMsg"></p>'+
     '<button class="btn ghost sm2" id="sReset">Reset my progress</button>'+
     '<p class="sm muted">Business Lab v'+CONTENT_VERSION+' · VCE Business Management Units 3 and 4</p></div>';
  render(h,null);
  document.querySelectorAll(".lesson").forEach(function(b){b.onclick=function(){startLesson(+b.dataset.i);};});
  if($("goRev"))$("goRev").onclick=startReview;
  if($("goX"))$("goX").onclick=extraMenu;
  if($("goV"))$("goV").onclick=startVocab;
  if($("dismiss"))$("dismiss").onclick=function(){S.notice=null;save();home();};
  if($("dlRaw"))$("dlRaw").onclick=function(){download("business-lab-unread-data.json",LOAD_RAW);};
  if($("goTools"))$("goTools").onclick=function(){$("bk").focus();};
  bindBackup();
  $("sReset").onclick=function(){
    if(confirm("Reset ALL your progress? Every lesson will be locked again and your review history will be deleted.")&&
       confirm("Are you sure? A copy is kept on this device, but you would need to restore it.")){snapshot("before reset",JSON.stringify(S));S=fresh();SAVE_OK=true;LOAD_ERR=null;save();home();}};
}

/* ---------- BACKUP / RESTORE ---------- */
function download(name,text){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"application/json"}));a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
function backupText(){return JSON.stringify({app:"business-lab",kind:"progress-backup",exported:new Date().toISOString(),version:CONTENT_VERSION,state:S});}
function restoreFrom(text){var o;try{o=JSON.parse(text);}catch(e){throw new Error("That is not a Business Lab backup (not valid JSON).");}
  var st=o&&o.kind==="progress-backup"?o.state:o;valid(st);snapshot("before restore",JSON.stringify(S));S=upgrade(st);S.schema=SCHEMA;S.notice=null;SAVE_OK=true;LOAD_ERR=null;save();}
function bindBackup(){
  var msg=function(t){$("bkMsg").textContent=t;};
  var go=function(t){try{if(!t.trim())throw new Error("Paste a backup code first.");restoreFrom(t);msg("Restored.");setTimeout(home,600);}catch(e){msg(e.message);}};
  $("bkDl").onclick=function(){download("business-lab-backup-"+new Date().toISOString().slice(0,10)+".json",backupText());};
  $("bkShow").onclick=function(){$("bk").value=backupText();$("bk").select();};
  $("bkCode").onclick=function(){go($("bk").value);};
  $("bkFile").onchange=function(e){var f=e.target.files&&e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){go(String(r.result));};r.readAsText(f);};
}

/* ---------- SESSION ENGINE ---------- */
var Q; // {mode, steps, i, lesson, first:{}, requeued:{}}
function startLesson(i){var L=LESSONS[i];Q={mode:"lesson",lesson:L,steps:L.steps.slice(),i:0,first:{},requeued:{}};show();}
function startReview(){var ids=shuffle(dueItems()).slice(0,REVIEW_CAP);Q={mode:"review",steps:ids.map(function(id){return ITEMS[id].step;}),i:0,first:{},requeued:{}};show();}
function masteredPool(filter){var pool=[];LESSONS.forEach(function(L){if(isM(L.id)&&(!filter||filter(L)))L.steps.forEach(function(s){if(scored(s))pool.push(s);});});return pool;}
function startExtra(pool,label){Q={mode:"extra",label:label,steps:shuffle(pool).slice(0,10),i:0,first:{},requeued:{}};if(!Q.steps.length)return home();show();}
function trickiest(){ // items you have missed most, then those in the lowest review box
  var ids=Object.keys(S.review).filter(function(id){return ITEMS[id];});
  ids.sort(function(a,b){var A=S.review[a],B=S.review[b];return (B.lapses||0)-(A.lapses||0)||A.box-B.box;});
  return ids.slice(0,10).map(function(id){return ITEMS[id].step;});}
function extraMenu(){
  var m=LESSONS.filter(function(L){return isM(L.id);});
  var h='<div class="top"><button class="x" id="quit" aria-label="Back">✕</button><span>Extra practice</span></div>'+
   '<p class="sm muted">Optional. It never changes your lessons or your review schedule, and only uses lessons you have mastered.</p>'+
   '<button class="lesson" id="xMix"><span class="lt"><b>Mixed</b><br><span class="sm">10 questions from everything you have mastered</span></span></button>'+
   '<button class="lesson" id="xHard"><span class="lt"><b>Trickiest</b><br><span class="sm">The questions you have found hardest in review</span></span></button>'+
   '<h2 class="sec">By lesson</h2>'+m.map(function(L){return '<button class="lesson xl" data-id="'+L.id+'"><span class="ln">'+num(L)+'</span><span class="lt"><b>'+esc(L.title)+'</b></span></button>';}).join('');
  render(h,null);$("quit").onclick=home;
  $("xMix").onclick=function(){startExtra(masteredPool(),"Extra practice · mixed");};
  $("xHard").onclick=function(){var t=trickiest();if(!t.length)return startExtra(masteredPool(),"Extra practice · mixed");startExtra(t,"Extra practice · trickiest");};
  document.querySelectorAll(".xl").forEach(function(b){b.onclick=function(){startExtra(masteredPool(function(L){return L.id===b.dataset.id;}),"Extra practice · "+lname(lessonOf(b.dataset.id)));};});
}
function progressBar(){return '<div class="pbar"><div style="width:'+Math.round(Q.i/Q.steps.length*100)+'%"></div></div>';}
function header(){var t=Q.mode==="lesson"?lname(Q.lesson)+': '+esc(Q.lesson.title):(Q.mode==="review"?'Daily review':(Q.label||'Extra practice'));
  return '<div class="top"><button class="x" id="quit" aria-label="Quit">✕</button><span>'+t+'</span>'+(PROTOTYPE_SKIP?'<button class="skip" id="skip" title="Skip this screen (prototype only)" aria-label="Skip">Skip ›</button>':'')+'</div>'+progressBar();}
function curiousHTML(s){var c=Q.mode==="lesson"&&CURIOUS[Q.lesson.id+"|"+s.h];return c?'<details class="cur"><summary>Curious? '+c[0]+'</summary><div>'+c[1]+'</div></details>':'';}
function show(){
  if(Q.i>=Q.steps.length)return finish();
  var s=Q.steps[Q.i],h=header();
  if(s.t==="teach"){h+='<h2>'+s.h+'</h2>'+s.body+curiousHTML(s);render(h,{label:"Continue",fn:next});}
  else if(s.t==="mcq")mcq(s,h);
  else if(s.t==="word")word(s,h);
  else if(s.t==="sort")sort(s,h);
  else if(s.t==="write")write(s,h);
  else if(s.t==="vt")vtype(s,h);
  if($("skip"))$("skip").onclick=function(){Q.skipped=true;next();};
  $("quit").onclick=function(){if(Q.mode!=="lesson"||confirm("Leave this lesson? Progress in this lesson won't be saved."))home();};
}
function next(){Q.i++;show();}
function result(s,ok){
  if(!(s.id in Q.first))Q.first[s.id]=ok;
  if(!ok&&Q.mode==="lesson"&&!Q.requeued[s.id]){Q.requeued[s.id]=1;Q.steps.push(s);}
  if(Q.mode==="review"&&!Q.requeued[s.id]){Q.requeued[s.id]=1;var r=S.review[s.id];if(r){r.box=ok?Math.min(r.box+1,INTERVALS.length-1):0;if(!ok)r.lapses=(r.lapses||0)+1;r.due=today()+INTERVALS[r.box]*DAY;save();}}
  if(Q.mode==="vocab"&&!Q.requeued[s.id]){Q.requeued[s.id]=1;var v=S.vocab[s.term]||(S.vocab[s.term]={box:0,due:0,n:0});v.n++;v.box=ok?Math.min(v.box+1,INTERVALS.length-1):0;v.due=today()+INTERVALS[v.box]*DAY;save();
    if(!ok){var again=vItem(GLOSSARY.filter(function(g){return g.term===s.term;})[0],"mcq");again.id=s.id+"r";Q.steps.splice(Math.min(Q.i+3,Q.steps.length),0,again);}}
}
function fbBox(ok,txt){return '<div class="fb '+(ok?'good':'bad')+'"><b>'+(ok?'Correct.':'Not quite.')+'</b> '+(txt||'')+'</div>';}
function mcq(s,h){
  var order=shuffle(s.opts.map(function(o,i){return i;}));
  h+='<p class="q">'+s.q+'</p><div class="opts">'+order.map(function(i){return '<button class="opt" data-i="'+i+'">'+s.opts[i]+'</button>';}).join('')+'</div><div id="fb"></div>';
  render(h,null);
  document.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){
    var ok=+b.dataset.i===s.a;result(s,ok);
    document.querySelectorAll(".opt").forEach(function(o){o.disabled=true;if(+o.dataset.i===s.a)o.classList.add("right");});
    if(!ok)b.classList.add("wrong");
    $("fb").innerHTML=fbBox(ok,s.fb+(ok||Q.mode!=="lesson"?'':' <i>You will see this again later in the lesson.</i>'));
    setFoot({label:"Continue",fn:next});scrollEnd();
  };});
}
function norm(t){return String(t).toLowerCase().replace(/[^a-z0-9 ]/g,"").replace(/\s+/g," ").trim();}
function word(s,h){
  h+='<p class="q">'+s.q+'</p><input id="wa" class="wa" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type one word"><div id="fb"></div>';
  render(h,{label:"Check",fn:check});var inp=$("wa");inp.focus();inp.onkeydown=function(e){if(e.key==="Enter")check();};
  function check(){if(!inp.value.trim()||inp.disabled)return;var ok=s.answers.map(norm).indexOf(norm(inp.value))>=0;result(s,ok);inp.disabled=true;
    $("fb").innerHTML=fbBox(ok,ok?s.fb:'The answer is <b>'+s.answers[0]+'</b>. '+s.fb);setFoot({label:"Continue",fn:next});scrollEnd();}
}
function sort(s,h){
  var items=shuffle(s.items.map(function(it,i){return i;})),pick={};
  h+='<p class="q">'+s.q+'</p><p class="sm muted">Choose a category for each one.</p>'+items.map(function(i){
    return '<div class="srt" data-i="'+i+'"><div class="st">'+s.items[i][0]+'</div><div class="bk">'+s.buckets.map(function(b,j){return '<button class="chip" data-j="'+j+'">'+b+'</button>';}).join('')+'</div></div>';}).join('')+'<div id="fb"></div>';
  render(h,{label:"Check",fn:check,disabled:true});
  document.querySelectorAll(".srt").forEach(function(r){r.querySelectorAll(".chip").forEach(function(c){c.onclick=function(){
    r.querySelectorAll(".chip").forEach(function(x){x.classList.remove("on");});c.classList.add("on");pick[r.dataset.i]=+c.dataset.j;
    setFoot({label:"Check",fn:check,disabled:Object.keys(pick).length<s.items.length});};});});
  function check(){var all=true;document.querySelectorAll(".srt").forEach(function(r){var i=+r.dataset.i,ok=pick[i]===s.items[i][1];if(!ok)all=false;
      r.classList.add(ok?"right":"wrong");r.querySelectorAll(".chip").forEach(function(c){c.disabled=true;if(+c.dataset.j===s.items[i][1])c.classList.add("ans");});
      if(!ok)r.insertAdjacentHTML("beforeend",'<div class="sm">Answer: <b>'+s.buckets[s.items[i][1]]+'</b></div>');});
    result(s,all);$("fb").innerHTML=fbBox(all,all?'':'Check the corrections above.');setFoot({label:"Continue",fn:next});scrollEnd();}
}
function write(s,h){
  h+='<p class="q">'+s.q+'</p><textarea id="wr" rows="6" placeholder="Write your answer here"></textarea><div id="fb"></div>';
  render(h,{label:"Compare with model",fn:reveal});
  function reveal(){if($("wr").value.trim().length<15){alert("Write an answer first: at least a sentence.");return;}$("wr").disabled=true;
    $("fb").innerHTML='<div class="model"><b>Model answer</b><p>'+s.model+'</p><b>Check your answer. Did it:</b>'+s.checklist.map(function(c){return '<label class="ck"><input type="checkbox"> '+c+'</label>';}).join('')+'<p class="sm muted">This written task is self-checked and does not count towards mastery. Typed answers will later be marked by AI.</p></div>';
    setFoot({label:"Continue",fn:next});scrollEnd();}
}

/* ---------- VOCABULARY PRACTICE ---------- */
function near(g,field){var same=GLOSSARY.filter(function(x){return x!==g&&x.g===g.g;}),known=knownTerms().filter(function(x){return x!==g&&x.g!==g.g;}),rest=GLOSSARY.filter(function(x){return x!==g;});
  var out=[],seen={};shuffle(same).concat(shuffle(known),shuffle(rest)).forEach(function(x){if(out.length<3&&!seen[x[field]]&&x[field]!==g[field]){seen[x[field]]=1;out.push(x[field]);}});return out;}
function vItem(g,kind){
  if(kind==="type")return {t:"vt",id:"v:"+g.term+":t",term:g.term,q:'Type the key term:<br><span class="defq">'+g.def+'</span>',acc:g.acc,ans:g.term,fb:'<b>'+g.term+'</b>: '+g.def+'.'};
  if(kind==="t2d")return {t:"mcq",id:"v:"+g.term+":d",term:g.term,q:'What does <b>'+g.term+'</b> mean?',opts:[g.def].concat(near(g,"def")),a:0,fb:'<b>'+g.term+'</b>: '+g.def+'.'};
  return {t:"mcq",id:"v:"+g.term+":m",term:g.term,q:'Which key term is this?<br><span class="defq">'+g.def+'</span>',opts:[g.term].concat(near(g,"term")),a:0,fb:'<b>'+g.term+'</b>: '+g.def+'.'};
}
function startVocab(){
  var kt=knownTerms();if(!kt.length)return home();
  var t=today(),due=shuffle(kt.filter(function(g){var v=S.vocab[g.term];return v&&v.due<=t;})),nw=shuffle(kt.filter(function(g){return !S.vocab[g.term];})),
      later=kt.filter(function(g){var v=S.vocab[g.term];return v&&v.due>t;}).sort(function(a,b){return S.vocab[a.term].due-S.vocab[b.term].due;});
  var pick=due.concat(nw,later).slice(0,12),typed=0;
  var steps=pick.map(function(g,i){var b=(S.vocab[g.term]||{box:0}).box,kind;
    if(b===0)kind=i%2?"t2d":"m";else if(b===1)kind="t2d";else kind="type";
    if(kind!=="type"&&typed<Math.floor((i+1)*0.4)&&S.vocab[g.term])kind="type";if(kind==="type")typed++;return vItem(g,kind);});
  Q={mode:"vocab",label:"Vocabulary",steps:steps,i:0,first:{},requeued:{}};show();
}
function vtype(s,h){
  h+='<p class="q">'+s.q+'</p><input id="wa" class="wa" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the term"><p class="sm muted">Spelling must be close; capitals and hyphens don\'t matter.</p><div id="fb"></div>';
  render(h,{label:"Check",fn:check});var inp=$("wa");inp.focus();inp.onkeydown=function(e){if(e.key==="Enter")check();};
  function check(){if(!inp.value.trim()||inp.disabled)return;var v=norm(inp.value).replace(/ /g,""),ok=s.acc.some(function(a){return norm(a).replace(/ /g,"")===v;});
    result(s,ok);inp.disabled=true;$("fb").innerHTML=fbBox(ok,(ok?'':'You typed “'+esc(inp.value.trim())+'”. ')+s.fb);setFoot({label:"Continue",fn:next});scrollEnd();}
}

/* ---------- FINISH, with reteach when a lesson isn't mastered ---------- */
function cpResult(L){var g={};Object.keys(Q.first).forEach(function(id){var st=ITEMS[id]&&ITEMS[id].step;if(!st||!st.g)return;g[st.g]=g[st.g]||[0,0];g[st.g][1]++;if(Q.first[id])g[st.g][0]++;});
  return Object.keys(g).filter(function(k){return g[k][1]>=3&&g[k][0]/g[k][1]<L.cp.group;});}
var CP_CARD={what:"Rule of thumb: how far to go",how:"Rule of thumb: how far to go",side:"Rule of thumb: two things side by side",weigh:"Rule of thumb: weighing up and recommending",rec:"Rule of thumb: weighing up and recommending"};
function reteachCards(L){ // the teaching card just before each question missed on its first try
  if(L.cp){var hs=["Five families"];Object.keys(Q.first).forEach(function(id){var st=ITEMS[id]&&ITEMS[id].step;if(!Q.first[id]&&st&&st.g&&hs.indexOf(CP_CARD[st.g])<0)hs.push(CP_CARD[st.g]);});
    return L.steps.filter(function(s){return s.t==="teach"&&hs.indexOf(s.h)>=0;});}
  var idx=[];Object.keys(Q.first).forEach(function(id){if(Q.first[id]||!ITEMS[id])return;var i=ITEMS[id].i;for(var j=i;j>=0;j--)if(L.steps[j].t==="teach"){if(idx.indexOf(j)<0)idx.push(j);break;}});
  return idx.sort(function(a,b){return a-b;}).map(function(j){return L.steps[j];}).filter(function(s){return !/^Why a checkpoint|^Now on your own|^Checkpoint done/.test(s.h);});}
function finish(){
  var ids=Object.keys(Q.first),n=ids.length,c=ids.filter(function(k){return Q.first[k];}).length,pc=n?c/n:1,h;
  if(Q.skipped){
    h='<div class="done"><h2>End of '+(Q.mode==="lesson"?'lesson':'session')+'</h2><p class="big">'+c+' / '+n+'</p><p>answered on first try</p><p class="sm muted">You skipped some screens, so this session was not saved.</p></div>';
    return render(h,{label:"Home",fn:home});
  }
  if(Q.mode==="lesson"){
    var L=Q.lesson,need=L.cp?L.cp.overall:MASTERY,weak=L.cp?cpResult(L):[],pass=pc>=need&&!weak.length;
    var p=S.lessons[L.id]||{};p.best=Math.max(p.best||0,pc);if(pass)p.mastered=true;S.lessons[L.id]=p;
    if(pass){ids.forEach(function(id){if(!S.review[id])S.review[id]={box:0,due:today()+DAY};});delete S.att[L.id];}
    else S.att[L.id]=(S.att[L.id]||0)+1;
    save();
    if(pass){
      h='<div class="done"><h2>'+(L.cp?'Checkpoint passed':'Lesson mastered')+'</h2><p class="big">'+c+' / '+n+'</p><p>first-try score ('+Math.round(pc*100)+'%)</p>'+
        (CAN_NOW[L.id]?'<div class="can"><b>You can now</b> '+CAN_NOW[L.id]+'</div>':'')+
        '<p>These questions will now come back in your daily review, spaced out over the coming weeks.</p></div>';
      return render(h,{label:"Home",fn:home});
    }
    var why=weak.length?'Your total was '+Math.round(pc*100)+'%, but this part isn\'t secure yet: <b>'+weak.map(function(k){return CP_GROUPS[k];}).join('; ')+'</b>. A good total shouldn\'t hide a weak spot.'
      :'You need '+Math.round(need*100)+'% on first tries to unlock the next lesson.';
    var cards=reteachCards(L);
    h='<div class="done"><h2>Not yet mastered</h2><p class="big">'+c+' / '+n+'</p><p>first-try score ('+Math.round(pc*100)+'%)</p><p>'+why+'</p></div>'+
      (cards.length?'<p>Repeating the same questions won\'t fix this on its own. First, look again at the teaching for the questions you missed. Then take the lesson again.</p><button class="btn" id="rt">Look again ('+cards.length+' card'+(cards.length>1?'s':'')+')</button>':'')+
      (S.att[L.id]>=3?'<p class="sm muted">You have tried this '+S.att[L.id]+' times. It may help to ask your teacher about it.</p>':'');
    render(h,{label:"Try the lesson again",fn:function(){startLesson(LESSONS.indexOf(L));}});
    if($("rt"))$("rt").onclick=function(){reteach(L,cards,0);};
    return;
  }
  if(Q.mode==="review"){
    var shaky=[];Q.steps.forEach(function(s){var r=S.review[s.id];if(r&&(r.lapses||0)>=2&&Q.first[s.id]===false){var L2=ITEMS[s.id].lesson;if(shaky.indexOf(L2)<0)shaky.push(L2);}});
    h='<div class="done"><h2>Review complete</h2><p class="big">'+c+' / '+n+'</p></div>'+
      (shaky.length?'<div class="watch"><b>Worth another look:</b> you have missed questions from '+shaky.map(function(L2){return L2.cp?'the Checkpoint (command terms)':lname(L2)+' ('+esc(L2.title)+')';}).join(', ')+' more than once. Re-reading the lesson will help more than more questions. Your progress is kept.<br>'+shaky.map(function(L2){return '<button class="btn ghost sm2 rl" data-i="'+LESSONS.indexOf(L2)+'">Open '+lname(L2)+'</button>';}).join('')+'</div>':'');
    render(h,{label:"Home",fn:home});document.querySelectorAll(".rl").forEach(function(b){b.onclick=function(){startLesson(+b.dataset.i);};});return;
  }
  h='<div class="done"><h2>'+(Q.mode==="vocab"?'Vocabulary done':'Practice complete')+'</h2><p class="big">'+c+' / '+n+'</p><p class="sm muted">'+(Q.mode==="vocab"?'Each term\'s next practice date has been updated.':'Extra practice doesn\'t change your lessons or review schedule.')+'</p></div>';
  render(h,{label:"Home",fn:home});
}
function reteach(L,cards,k){
  var s=cards[k],h='<div class="top"><button class="x" id="quit" aria-label="Quit">✕</button><span>Look again · '+lname(L)+'</span></div>'+
    '<p class="sm muted">Card '+(k+1)+' of '+cards.length+'</p><h2>'+s.h+'</h2>'+s.body;
  render(h,{label:k<cards.length-1?"Next":"Try the lesson again",fn:function(){if(k<cards.length-1)reteach(L,cards,k+1);else startLesson(LESSONS.indexOf(L));}});
  $("quit").onclick=home;
}
/* ---------- RENDER ---------- */
function render(html,foot){$("main").innerHTML=html;$("main").scrollTop=0;setFoot(foot);}
function setFoot(f){var ft=$("foot");if(!f){ft.innerHTML="";ft.style.display="none";return;}ft.style.display="block";
  ft.innerHTML='<button class="btn wide" id="fbtn" '+(f.disabled?'disabled':'')+'>'+f.label+'</button>';$("fbtn").onclick=f.fn;}
function scrollEnd(){var m=$("main");setTimeout(function(){m.scrollTop=m.scrollHeight;},30);}
window.__BL={get S(){return S;},get Q(){return Q;},home:home,startLesson:startLesson,startReview:startReview,startVocab:startVocab,extraMenu:extraMenu,restoreFrom:restoreFrom,backupText:backupText,get SAVE_OK(){return SAVE_OK;}};
home();
})();
