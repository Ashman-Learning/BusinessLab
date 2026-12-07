// Business Lab — app engine (student version)
(function(){
// PROTOTYPE ONLY: set to false (or delete the skip code) for the real app.
var PROTOTYPE_SKIP=false;
var KEY="businesslab_v1", INTERVALS=[1,3,7,14,30], REVIEW_CAP=20, MASTERY=0.8;
var S=load();
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.lessons)return s;}catch(e){}return {lessons:{},review:{},teacher:false,contentVersion:CONTENT_VERSION};}
function save(){S.contentVersion=CONTENT_VERSION;try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function today(){var d=new Date();d.setHours(0,0,0,0);return d.getTime();}
var DAY=86400000;
var $=function(id){return document.getElementById(id);};
var ITEMS={};LESSONS.forEach(function(L){L.steps.forEach(function(s){if(s.id)ITEMS[s.id]={step:s,lesson:L};});});
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function scored(s){return s.t==="mcq"||s.t==="word"||s.t==="sort";}

/* ---------- HOME ---------- */
function unlocked(i){if(i===0)return true;var p=S.lessons[LESSONS[i-1].id];return !!(p&&p.mastered);}
function dueItems(){var t=today();return Object.keys(S.review).filter(function(id){return ITEMS[id]&&S.review[id].due<=t;});}
function home(){
  var due=dueItems();
  var h='<div class="hero"><h1>Business Lab</h1><p>VCE Business Management · Units 3 &amp; 4</p></div>';
  h+='<div class="card rev"><div><b>Daily review</b><br><span class="sm">'+(due.length?Math.min(due.length,REVIEW_CAP)+' item'+(due.length===1?'':'s')+' due':'Nothing due today')+'</span></div>'+
     '<button class="btn" '+(due.length?'':'disabled')+' id="goRev">Start</button></div>';
  var mastered=LESSONS.filter(function(L){var p=S.lessons[L.id];return p&&p.mastered;});
  h+='<div class="card rev"><div><b>Extra practice</b><br><span class="sm">'+(mastered.length?'Mixed questions from mastered lessons':'Unlocks after your first mastered lesson')+'</span></div>'+
     '<button class="btn ghost" '+(mastered.length?'':'disabled')+' id="goX">Practise</button></div>';
  var UNITS={"U3 AOS1":"Unit 3 · Area of Study 1: Business foundations","U3 AOS2":"Unit 3 · Area of Study 2: Human resource management","U3 AOS3":"Unit 3 · Area of Study 3: Operations management","U4 AOS1":"Unit 4 · Area of Study 1: Reviewing performance – the need for change","U4 AOS2":"Unit 4 · Area of Study 2: Implementing change"},lastU=null;
  LESSONS.forEach(function(L,i){
    if(L.unit!==lastU){lastU=L.unit;h+='<h2 class="sec">'+(UNITS[L.unit]||L.unit)+'</h2>';}
    var p=S.lessons[L.id]||{},u=unlocked(i);
    var st=p.mastered?'<span class="tag ok">Mastered '+Math.round(p.best*100)+'%</span>':(p.best!=null?'<span class="tag warn">Best '+Math.round(p.best*100)+'%, needs '+MASTERY*100+'%</span>':(u?'<span class="tag">~'+L.mins+' min</span>':'<span class="tag lock">Locked</span>'));
    h+='<button class="lesson'+(u?'':' locked')+'" data-i="'+i+'" '+(u?'':'disabled')+'><span class="ln">'+(i+1)+'</span><span class="lt"><b>'+esc(L.title)+'</b><br><span class="sm">Command terms: '+L.terms.join(', ')+'</span></span>'+st+'</button>';
  });
  h+='<div class="foot-tools"><button class="btn ghost sm2" id="sReset">Reset my progress</button>'+
     '<p class="sm muted">Business Lab v'+CONTENT_VERSION+' · VCE Business Management Units 3 and 4</p></div>';
  render(h,null);
  document.querySelectorAll(".lesson").forEach(function(b){b.onclick=function(){startLesson(+b.dataset.i);};});
  if($("goRev"))$("goRev").onclick=startReview;
  if($("goX"))$("goX").onclick=startExtra;
  $("sReset").onclick=function(){
    if(confirm("Reset ALL your progress? Every lesson will be locked again and your review history will be deleted. This can't be undone.")&&
       confirm("Are you sure? This really can't be undone.")){S={lessons:{},review:{}};save();home();}};
}
/* ---------- SESSION ENGINE ---------- */
var Q; // {mode, steps, i, lesson, first:{}, requeued:{}}
function startLesson(i){var L=LESSONS[i];Q={mode:"lesson",lesson:L,steps:L.steps.slice(),i:0,first:{},requeued:{}};show();}
function startReview(){var ids=shuffle(dueItems()).slice(0,REVIEW_CAP);Q={mode:"review",steps:ids.map(function(id){return ITEMS[id].step;}),i:0,first:{},requeued:{}};show();}
function startExtra(){var pool=[];LESSONS.forEach(function(L){var p=S.lessons[L.id];if(p&&p.mastered)L.steps.forEach(function(s){if(scored(s))pool.push(s);});});
  Q={mode:"extra",steps:shuffle(pool).slice(0,10),i:0,first:{},requeued:{}};show();}
function progressBar(){return '<div class="pbar"><div style="width:'+Math.round(Q.i/Q.steps.length*100)+'%"></div></div>';}
function header(){var t=Q.mode==="lesson"?'Lesson '+(LESSONS.indexOf(Q.lesson)+1)+': '+esc(Q.lesson.title):(Q.mode==="review"?'Daily review':'Extra practice');
  return '<div class="top"><button class="x" id="quit" aria-label="Quit">✕</button><span>'+t+'</span>'+(PROTOTYPE_SKIP?'<button class="skip" id="skip" title="Skip this screen (prototype only)" aria-label="Skip">Skip ›</button>':'')+'</div>'+progressBar();}
function show(){
  if(Q.i>=Q.steps.length)return finish();
  var s=Q.steps[Q.i],h=header();
  if(s.t==="teach"){h+='<h2>'+s.h+'</h2>'+s.body;render(h,{label:"Continue",fn:next});}
  else if(s.t==="mcq")mcq(s,h);
  else if(s.t==="word")word(s,h);
  else if(s.t==="sort")sort(s,h);
  else if(s.t==="write")write(s,h);
  if($("skip"))$("skip").onclick=function(){Q.skipped=true;next();};
  $("quit").onclick=function(){if(Q.mode!=="lesson"||confirm("Leave this lesson? Progress in this lesson won't be saved."))home();};
}
function next(){Q.i++;show();}
function result(s,ok){
  if(!(s.id in Q.first))Q.first[s.id]=ok;
  if(!ok&&Q.mode==="lesson"&&!Q.requeued[s.id]){Q.requeued[s.id]=1;Q.steps.push(s);}
  if(Q.mode==="review"&&!Q.requeued[s.id]){Q.requeued[s.id]=1;var r=S.review[s.id];if(r){r.box=ok?Math.min(r.box+1,INTERVALS.length-1):0;r.due=today()+INTERVALS[r.box]*DAY;save();}}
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
function norm(t){return t.toLowerCase().replace(/[^a-z0-9 ]/g,"").trim();}
function word(s,h){
  h+='<p class="q">'+s.q+'</p><input id="wa" class="wa" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type one word"><div id="fb"></div>';
  render(h,{label:"Check",fn:check});var inp=$("wa");inp.focus();inp.onkeydown=function(e){if(e.key==="Enter")check();};
  function check(){if(!inp.value.trim())return;var ok=s.answers.map(norm).indexOf(norm(inp.value))>=0;result(s,ok);inp.disabled=true;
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
    $("fb").innerHTML='<div class="model"><b>Model answer</b><p>'+s.model+'</p><b>Check your answer. Did it:</b>'+s.checklist.map(function(c,i){return '<label class="ck"><input type="checkbox"> '+c+'</label>';}).join('')+'<p class="sm muted">This written task is self-checked and does not count towards mastery. Typed answers will later be marked by AI.</p></div>';
    setFoot({label:"Continue",fn:next});scrollEnd();}
}
function finish(){
  var ids=Object.keys(Q.first),n=ids.length,c=ids.filter(function(k){return Q.first[k];}).length,pc=n?c/n:1,h;
  if(Q.skipped){
    h='<div class="done"><h2>End of '+(Q.mode==="lesson"?'lesson':'session')+'</h2><p class="big">'+c+' / '+n+'</p><p>answered on first try</p><p class="sm muted">You skipped some screens, so this session was not saved. Use Teacher tools → Unlock all lessons to move on.</p></div>';
    return render(h,{label:"Home",fn:home});
  }
  if(Q.mode==="lesson"){
    var p=S.lessons[Q.lesson.id]||{};p.best=Math.max(p.best||0,pc);if(pc>=MASTERY)p.mastered=true;S.lessons[Q.lesson.id]=p;
    if(pc>=MASTERY)ids.forEach(function(id){if(!S.review[id])S.review[id]={box:0,due:today()+DAY};});
    save();
    h='<div class="done"><h2>'+(pc>=MASTERY?'Lesson mastered':'Not yet mastered')+'</h2><p class="big">'+c+' / '+n+'</p><p>first-try score ('+Math.round(pc*100)+'%)</p>'+
      (pc>=MASTERY?'<p>These questions will now come back in your daily review, spaced out over the coming weeks.</p>':'<p>You need '+MASTERY*100+'% on first tries to unlock the next lesson. Take the lesson again. It will be a little different next time.</p>')+'</div>';
  } else h='<div class="done"><h2>'+(Q.mode==="review"?'Review complete':'Practice complete')+'</h2><p class="big">'+c+' / '+n+'</p></div>';
  render(h,{label:"Home",fn:home});
}

/* ---------- RENDER ---------- */
function render(html,foot){$("main").innerHTML=html;$("main").scrollTop=0;setFoot(foot);}
function setFoot(f){var ft=$("foot");if(!f){ft.innerHTML="";ft.style.display="none";return;}ft.style.display="block";
  ft.innerHTML='<button class="btn wide" id="fbtn" '+(f.disabled?'disabled':'')+'>'+f.label+'</button>';$("fbtn").onclick=f.fn;}
function scrollEnd(){var m=$("main");setTimeout(function(){m.scrollTop=m.scrollHeight;},30);}
home();
})();
