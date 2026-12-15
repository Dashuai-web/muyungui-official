'use strict';
const root = document.getElementById('site'), desk=document.getElementById('desk');
const $=(selector,parent=document)=>parent.querySelector(selector);
const $$=(selector,parent=document)=>Array.from(parent.querySelectorAll(selector));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const icon=(id,size=19)=>`<svg width="${size}" height="${size}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" class="ico">${GLYPHS[id]||''}</svg>`;
const img=(name,alt='',classes='',extra='')=>`<img class="${classes}" src="assets/${name}.webp" alt="${esc(alt)}" ${extra}>`;
const btn=(action,label,ic,style='i-btn',args='')=>`<button type="button" class="${style}" data-act="${action}" aria-label="${esc(label)}" title="${esc(label)}" ${args}>${ic?icon(ic):''}${style.includes('i-btn')?'':esc(label)}</button>`;
const a=(route,label,cl='jump',ic='ArrowUpRight')=>`<a href="#${route}" class="${cl}">${label}${ic?icon(ic,17):''}</a>`;
const go=id=>{if(route()===id){closeDesk();render()}else location.hash=id};
function route(){return location.hash.slice(1).replace(/^\/+|\/+$/g,'')||'hotel'}
const STORAGE='muyungui.2027.baiting.2';
function fresh(){return {version:2,started:false,done:[],hints:{},drafts:{},attempts:{},notes:'',ends:[],sound:false,scares:true,calm:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,heard:[],seen:[],clock:0,last:'calendar',stamp:0}}
function safeState(d){
 if(!d||d.version!==2||!Array.isArray(d.done)||!Array.isArray(d.ends)||typeof d.notes!=='string')throw Error('存档版本或格式不匹配');
 const b=fresh();
 for(const k of ['started','scares','sound','calm'])if(typeof d[k]==='boolean')b[k]=d[k];
 b.done=trail.filter(q=>d.done.includes(q.id)).map(q=>q.id);
 b.ends=d.ends.filter(n=>Number.isInteger(n)&&n>=0&&n<endings.length);
 for(const k of ['heard','seen'])b[k]=(Array.isArray(d[k])?d[k]:[]).filter(t=>typeof t==='string').slice(0,100);
 for(const k of ['attempts','hints'])for(const q of trail)if(Number.isInteger(d[k]?.[q.id]))b[k][q.id]=Math.max(0,Math.min(1000,d[k][q.id]));
 b.notes=d.notes.slice(0,15000); b.last=trail.some(q=>q.id===d.last)?d.last:'calendar';
 if(d.drafts&&typeof d.drafts==='object'){
  for(const q of trail){
   const dict=d.drafts[q.id];
   if(!dict||typeof dict!=='object')continue;
   const out=b.drafts[q.id]={};
   for(const [k,v] of Object.entries(dict)){
    if(!/^[a-z][a-z0-9_-]{0,32}$/i.test(k)||k==='constructor')continue;
    if(typeof v==='string')out[k]=v.slice(0,100);
    else if(typeof v==='number'&&Number.isFinite(v))out[k]=Math.max(-1000,Math.min(99999,v));
    else if(Array.isArray(v))out[k]=v.filter(x=>typeof x==='string'&&/^[\w\-]{1,18}$/.test(x)).slice(0,48);
   }
  }
 }
 b.stamp=Number(d.stamp)||0;b.clock=Math.max(0,Number(d.clock)||0);return b
}
let state=fresh(),localOK=true,lastTick=Date.now(),msgTimer;
function restoreProgress(){
 try{const s=localStorage.getItem(STORAGE);if(s)state=safeState(JSON.parse(s))}catch{localOK=false}
}
function save(){
 const now=Date.now();
 if(!document.hidden&&state.started&&now-lastTick<90000&&active?.id&&!done(active.id))state.clock+=Math.max(0,now-lastTick);
 lastTick=now;state.stamp=now;
 try{localStorage.setItem(STORAGE,JSON.stringify(state))}catch{
 if(localOK){localOK=false;notify('此浏览器未能保存，请在设置中导出进度。')}
 }
}
const done=id=>state.done.includes(id);
const ready=q=>!!q&&state.started&&q.needs.every(done);
const current=()=>mainLine.find(q=>ready(q)&&!done(q.id));
const mainCount=()=>mainLine.filter(q=>done(q.id)).length;
const lamps=()=>folios.filter(q=>done(q.id)).length;
const openLeads=()=>trail.filter(q=>ready(q)&&!done(q.id));
const leadPath=q=>q.id==='negative'?'film/cabinet':q.site+'/'+q.id;
const resume=()=>!state.started?'invite':done('receipt')?'sign':leadPath(ready(records[state.last])&&!done(state.last)?records[state.last]:current()||records.calendar);
let active=null,activeDialog='',cleanups=[];
function bind(target,type,fn,opts){
 if(!target)return;
 target.addEventListener(type,fn,opts);cleanups.push(()=>target.removeEventListener(type,fn,opts))
}
function tidy(){cleanups.forEach(f=>f());cleanups=[];stopSound()}
function notify(text){const n=$('#notice');n.textContent=text;n.classList.add('on');clearTimeout(msgTimer);msgTimer=setTimeout(()=>n.classList.remove('on'),3250)}
function sheet(title,body,kind=''){
 if(!desk.open)desk.showModal();
 activeDialog=kind;desk.className=kind;
 desk.innerHTML=`<header class="desk-head"><h2 id="desk-title">${title}</h2>${btn('close','关闭','X')}</header><section class="desk-body">${body}</section>`;
 desk.scrollTop=0;document.body.classList.add('writing');
 desk.querySelector('button')?.focus({preventScroll:true})
}
function closeDesk(){if(desk.open){stopSound();desk.close()}document.body.classList.remove('writing');activeDialog=''}
desk.addEventListener('cancel',()=>{stopSound();document.body.classList.remove('writing')});
desk.addEventListener('click',e=>{if(e.target===desk){const b=desk.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeDesk()}});
const statLine=()=>`<div class="stat-line"><span>${done('receipt')?'已备妥回执':'第 '+'一二三四五六七'[current()?.n||0]+' 章 · '+chapters[current()?.n||0][0]}</span><span>记录 ${mainCount()} / ${mainLine.length}　灯 ${lamps()} / 3</span></div><progress value="${mainCount()}" max="${mainLine.length}"></progress>`;
function leadLinks(list,cl=''){
 return `<div class="lead-list ${cl}">${list.map(q=>`<a href="#${leadPath(q)}">${icon(done(q.id)?'Check':bureaus[q.site][3],22)}<span><small>${bureaus[q.site][0]}</small><b>${q.title}</b></span>${icon('ArrowUpRight')}</a>`).join('')}</div>`
}
function journal(tab='leads'){
 const found=trail.filter(q=>done(q.id));
 const next=openLeads().filter(q=>!q.side),secret=openLeads().filter(q=>q.side);
 const notes=`<label class="memo">随手记<textarea id="memo" maxlength="15000" placeholder="座次、破损的字、听见的名字……">${esc(state.notes)}</textarea></label>`;
 const log=found.length?`<div class="found-list">${found.slice().reverse().map(q=>`<details><summary>${q.title} <small>${bureaus[q.site][0]}</small></summary><p>${q.proof}</p>${a(leadPath(q),'回看原件')}</details>`).join('')}</div>`:'<p>合上请柬后，我摸到口袋里还装着那张没送出去的照片。</p>';
 const nav=`<nav class="sub-tabs">${[['leads','待查'],['facts','证据 '+found.length],['notes','笔记'],['ends','结局 '+state.ends.length]].map(([id,name])=>`<button type="button" data-act="journal" data-tab="${id}" class="${id===tab?'chosen':''}">${name}</button>`).join('')}</nav>`;
 const results=`<div class="found-list">${endings.map((v,i)=>state.ends.includes(i)?a('ending/'+i,pad(i+1)+'　'+v[0],'jump','Eye'):`<p>${pad(i+1)}　尚未抵达</p>`).join('')}</div>`;
 const list=(done('receipt')?a('sign','回到最后的婚书','solid','ScrollText'):`<p>${chapters[current()?.n||0][1]}</p>`)+leadLinks(next)+(secret.length?'<h3>散落的夹页</h3>'+leadLinks(secret):'')+`<div class="desk-tail">${a('invite','婚宴请柬','link','MailOpen')}${a('hotel','酒店首页','link','Home')}</div>`;
 sheet('林秋的手记',statLine()+nav+({leads:list,facts:log,notes,ends:results}[tab]||list),'journal')
}
function hints(q=active){
 if(!q)return;
 const n=Math.min(3,state.hints[q.id]||0);
 sheet('页边批注 · '+q.title,`<p>${q.lead}</p>${q.hints.slice(0,n).map((h,i)=>`<div class="hint"><small>${['方向','推理','答案'][i]}</small><p>${h}</p></div>`).join('')}${n<3?btn('reveal',['看一条提示','再给一点线索','直接查看答案'][n],'Lightbulb',n===2?'outline':'solid'):'<p class="small">这一页已经翻到底了。</p>'}`,'hints')
}
function preferences(){
 sheet('随身物品',`<p class="setting-meta">暮云归酒店　/　互动悬疑作品</p>
 ${[['sound','环境声与音效','雨声、电话与回声。录音可单独播放。'],['scares','突然惊吓','短暂的近景和撞击声，关闭后线索照常出现。'],['calm','减少动效','关闭位移、过渡和持续动画。']].map(([key,name,note])=>`<label class="setting"><span><b>${name}</b><small>${note}</small></span><input role="switch" type="checkbox" data-setting="${key}" ${state[key]?'checked':''}></label>`).join('')}
 <h3>存档</h3><p class="small">${localOK?'进度仅保存在本机当前浏览器。':'浏览器未开放存储，请导出存档。'} 主线 ${mainCount()} / ${mainLine.length}　已发现 ${state.ends.length} 个结局</p>
 <div class="button-line">${btn('export','导出','Download','outline')}<label class="outline filepick">${icon('Upload')} 导入<input type="file" id="importfile" accept=".json,application/json"></label>${btn('restart','重开','RotateCcw','link')}</div>
 <hr><p class="small">故事、人物、民俗、机构及预订服务均为虚构。含冥婚、死亡和惊吓描写。不收取费用，也无需向站外提供个人信息。</p><a href="credits.txt" class="link" target="_blank" rel="noopener">素材署名 ${icon('ExternalLink',15)}</a>`,'preferences')
}
function exportGame(){
 save();const url=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'})),el=document.createElement('a');
 el.href=url;el.download='暮云归-手记-'+mainCount()+'.json';el.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
let importing=null;
async function readGame(f){
 try{if(!f||f.size>500000)throw Error();importing=safeState(JSON.parse(await f.text()));
 sheet('恢复手记',`<p>导入的存档有 ${mainLine.filter(q=>importing.done.includes(q.id)).length} 条主线记录，将替代本机的手记。</p><div class="button-line">${btn('recover','恢复','Upload','solid')}${btn('settings','取消',null,'outline')}</div>`)
 }catch{notify('这份文件不是可用的暮云归手记。')}
}
function applySettings(){
 document.documentElement.classList.toggle('calm',state.calm);
 document.documentElement.dataset.depth=done('hours')?3:done('view')?2:done('print')?1:0;
 $$('.sound-button').forEach(el=>{el.innerHTML=icon(state.sound?'Volume2':'VolumeX');el.title=el.ariaLabel=state.sound?'关闭环境声':'开启环境声';el.setAttribute('aria-pressed',String(state.sound))});
 ambience()
}
document.addEventListener('input',e=>{const el=e.target;if(el.id==='memo'){state.notes=el.value;save()}});
document.addEventListener('change',e=>{const el=e.target,k=el.dataset.setting;if(['sound','scares','calm'].includes(k)){state[k]=el.checked;save();applySettings()}if(el.id==='importfile'&&el.files[0])readGame(el.files[0])});
const topControls=()=>btn('sound',state.sound?'关闭环境声':'开启环境声',state.sound?'Volume2':'VolumeX','i-btn sound-button')+btn('settings','偏好与存档','Settings2')+(state.started?btn('journal','手记','NotebookPen','book-btn'):'');
function finish(id){
 if(!ready(records[id])||done(id))return;
 const q=records[id];state.done.push(id);save();stopSound();
 const next=openLeads().filter(t=>!t.side);
 const side=openLeads().filter(t=>t.side&&t.needs.includes(id));
 const links=(done('receipt')?a('sign','核对最后的婚书','solid','ScrollText'):leadLinks(next))+(side.length?'<h3>夹页</h3>'+leadLinks(side):'');
 const status=q.side?'点亮第 '+'一二三'[lamps()-1]+' 盏灯':'笔记 '+pad(mainCount());
 render(true);
 sheet(status,`<div class="proof"><h3>${q.title}</h3><p>${q.proof}</p></div>${id==='calendar'?'':recordingFor(id)}${links}<div class="desk-tail">${btn('journal','打开手记','NotebookPen','link')}${btn('close','留在这里','Eye','link')}</div>`,'success');
 tone('paper');receiveNotice(q)
}
function fail(text='有一处对不上，再核一次原件。'){
 if(active){state.attempts[active.id]=(state.attempts[active.id]||0)+1;save()}
 const output=$('#answer-error');
 if(output){output.textContent=text;output.hidden=false;output.scrollIntoView({block:'nearest'})}else notify(text);
 tone('no')
}
function allowScare(key){
 if(state.seen.includes(key))return false;state.seen.push(key);save();
 return state.scares&&!state.calm
}
document.addEventListener('visibilitychange',()=>{save();ambience();if(document.hidden)stopSound()});
window.addEventListener('pagehide',save);
setInterval(()=>{if(!document.hidden&&active&&!done(active.id))save()},45000);
