'use strict';
const dateStory='丁未年　七月十四';
function invitePage(){
 return `<div class="invite-page"><div class="inv-head">${a('hotel',icon('ArrowLeft')+' 暮云归酒店','link',null)}<div>${topControls()}</div></div>
 <main class="invite-content"><article class="cardstock"><div class="card-border"><div class="love-knot">囍</div><div class="invite-date">白 汀　·　柳 桥 巷</div>
 <div class="pair-portrait">${img('bride','捧花的女子，面容留在曝光的白光中')}<i></i></div>
 <h1>沈砚舟 <small>与</small> 林晚</h1><p>${dateStory}　酉时</p><p>暮云归酒店 · 白汀厅</p><div class="seal-text">百年好合</div></div></article>
 <section class="invite-letter"><span class="line-label">女方家属 · 亲启</span>
 <h2>林秋先生，</h2>
 ${passage('谨定于农历七月十四，为沈砚舟先生与林晚女士举行婚典。敬备喜筵，专候您一席。')}
 <p class="from">暮云归酒店婚宴组　谨邀</p>
 <div class="letter-note"><small>旧手机　/　我</small><p>照片是我亲手挑的。三年前的四月，我把它放在姐姐的灵堂上。</p><p>可刚刚，她给我发来一张结婚请柬。</p></div>
 ${state.started?`<div class="button-line">${a(resume(),'继续调查','solid','ArrowRight')}${btn('journal','翻开手记','BookOpen','outline')}</div>`:
 `<div class="button-line">${btn('begin','拆开请柬','MailOpen','solid')+btn('settings','声音与存档','Settings2','link')}</div>
 <div class="disclaimer">虚构中式恐怖 ARG　·　约 2 至 2.5 小时<br>含冥婚、死亡与短暂惊吓。<label><input type="checkbox" data-setting="scares" ${state.scares?'checked':''}> 保留突然惊吓</label></div>`}
 ${state.started?`<div class="folio-links">${leadLinks(trail.filter(q=>q.site==='invite'&&ready(q)))}${a('album','婚礼跟拍相册')}</div>`:''}
 </section></main></div>`
}
function siteNav(key){
 const [title,sub,kind,ic]=bureaus[key];
 return `<header class="file-head"><a class="site-label" href="#${key}">${icon(ic,25)}<span>${title}<small>${sub}</small></span></a><div class="file-actions">${topControls()}${a('hotel',icon('Home'),'i-btn home-ico',null)}</div></header>`
}
const infoTexts={shift:['前厅夜班','交接记录以当日凌晨六时为界。宿舍钥匙请勿带出值班室，北廊来电只转分机。'],inn:['白汀水院改造项目','2016 年，回澜第一次走进白汀。修缮图上的旧宅占了整条巷子，东边是客房，西边是码头。西街十四号一直不肯卖。'],news:['白汀数字报刊馆','白汀晚报创刊于民国四年，铅字自排，日日午后出报。地方文献馆从一九八七年开始为原纸做数字翻印。'],archive:['沈宅专题展','柳桥巷旧址构件、沈氏登记簿、遇难者家人捐赠物件。馆内实物暂停出借。'],film:['水印照相馆','西街十四号。老相馆从一九二二年开到今天，后面临河，水从暗房底下过。周师傅说冲洗相片要用井水，河水留不住人。'],home:['旧手机备份','我换过两次手机，一直舍不得清空姐姐的语音。手机壳底下还夹着一张白汀到家的车票。'],chat:['白汀街坊 · 旧站迁移','往日的几位版主一直说，当年删掉的帖子又都自己回来了。这里是本版保留至今的本地寻人档案。']};
function bureauIndex(k){
 const title=infoTexts[k],leads=trail.filter(q=>q.site===k&&ready(q));
 return `<div class="bureau ${bureaus[k][2]}">${siteNav(k)}<main class="site-index"><div class="file-kicker">${bureaus[k][1]}</div><h1>${title[0]}</h1><p>${title[1]}</p>${k==='inn'||k==='news'||k==='film'?img(k==='inn'?'court':k==='news'?'town':'bride',title[0],'index-img'):''}
 ${leads.length?leadLinks(leads):`<p class="small">没有与您关联的公开记录。</p>${a(state.started?resume():'invite',state.started?'返回正在查阅的记录':'核对宾客身份')}`}
 <div class="desk-tail">${a('hotel','回酒店','link','Home')}${a('invite','电子请柬','link','Mail')}</div></main></div>`
}
const stages=[['guest','迎亲','bride','摄影师迟到了。桥头只剩一盏灯和一只空杯。'],['seat','入门','ballroom','每个人都坐在镜头的同一边。'],['view','试衣','room','袖子垂到了地上。镜子里的那只手还抬着。'],['knots','拜堂','canopy','这场礼被拍了七遍，门框上的结越系越多。'],['album','合卺','feast','杯子里没有酒。'],['call','送入洞房','suite','领头的人穿着我出门前换上的那件衣服。'],['receipt','回门','town','我认得那把伞，歪掉的那根伞骨是我爸用铁丝接上的。']];
function weddingAlbum(){
 const now=stages.filter(([id])=>done(id));
 return `<div class="bureau film">${siteNav('film')}<main class="site-index"><div class="file-kicker">白汀厅　·　林 / 沈</div><h1>当日跟拍</h1>
 ${now.length?`<div class="contact-grid">${now.map(([id,t,p,n],i)=>`<button type="button" data-act="show-photo" data-n="${i}">${img(p,t)}<span>${pad(i+1)}　${t}</span></button>`).join('')}</div>`:'<p>尚无冲洗完成的照片。相馆在等送亲回执。</p>'}${a('invite','电子请柬')}</main></div>`
}
function groupTitle(q){return q.side?'灯下夹页':'第 '+'一二三四五六七'[q.n]+' 章　/　'+chapters[q.n][0]}
function scene(q){
 const b=bureaus[q.site],finished=done(q.id);
 const refs=q.needs.map(id=>records[id]).filter(r=>r&&done(r.id));
 const next=openLeads().filter(t=>t.id!==q.id&&!t.side);
 return `<div class="bureau ${b[2]}" data-scene="${q.id}">${siteNav(q.site)}
 <main class="case-grid"><aside class="context-rail"><div class="rail-inner">
 <div class="file-kicker">${groupTitle(q)}</div><h1>${q.title}</h1>
 <p>${q.lead}</p>
 <div class="button-line">${!finished?btn('hints','页边提示','Lightbulb','outline'):btn('journal','查阅手记','NotebookPen','outline')}</div>
 <div class="rail-tail">
 ${refs.length?`<small>相关记录</small>${refs.map(r=>foldOut(r.title,passage(r.proof)+a(leadPath(r),'回看原件','link','ArrowUpRight'))).join('')}`:a('invite','请柬原件','link','Mail')}
 ${next.length&&!finished?`<small>另一处线索</small>${next.map(r=>a(leadPath(r),r.title,'rail-go','ArrowUpRight')).join('')}`:''}
 ${q.id!=='calendar'?a('album','婚礼跟拍','rail-go','Images'):''}</div>
 </div></aside>
 <article class="evidence">
 ${finished?`<div class="filed"><div>${icon('CheckCheck')} 已收入手记</div><p>${q.proof}</p>
 ${done('receipt')?a('sign','返回婚书'):a(resume(),'继续调查')}</div>`:''}
 ${finished||q.id==='calendar'?recordingFor(q.id):''}
 <form id="solve" autocomplete="off" novalidate>${contentOf(q)}<p id="answer-error" role="alert" hidden></p></form>
 <div class="base-tools">${btn('journal','手记','NotebookPen','link')+btn('journal-notes','记一笔','Pencil','link')}
 ${finished?a(resume(),'继续调查','link','ArrowRight'):btn('hints','提示','Lightbulb','link')}</div></article></main></div>`
}
function locked(q){
 return `<div class="bureau archive">${siteNav('archive')}<main class="site-index"><div class="file-kicker">白汀县　/　查阅登记</div><h1>此页暂未归档</h1>
 <p>${!state.started?'先拆开送到林家的那封请柬。':'档案里还缺少几件互相印证的原件。'}</p>${state.started?leadLinks((q?.needs||[]).map(k=>records[k]).filter(t=>t&&ready(t)&&!done(t.id))):''}
 ${a(resume(),state.started?'返回待查记录':'查收请柬','solid','ArrowRight')}</main></div>`
}
function signing(){
 return `<div class="bureau inv signing">${siteNav('invite')}<main class="sign-file">
 <div class="file-kicker">白汀　·　七月十四</div><h1>这一笔，谁来签？</h1>
 <p>铺在杯底的婚书慢慢洇了水。红纸上有一道从内向外推的手印，刚好和我的手掌一样大。</p>
 <div class="ink-lamps" aria-label="已点亮 ${lamps()} 盏灯">${folios.map(q=>`<a href="#${leadPath(q)}" class="${done(q.id)?'burning':''}">${icon(done(q.id)?'Sun':'Moon',26)}<span>${q.title.split(' · ')[1]}</span></a>`).join('')}</div>
 <div class="last-choices">${endings.map(([t,l],i)=>i===4&&lamps()<3?`<span>${icon('LockKeyhole')} 还缺 ${3-lamps()} 盏低灯</span>`:
 `<button data-act="choose-end" data-end="${i}"><span>${l}</span>${state.ends.includes(i)?'「'+t+'」':icon('ArrowRight')}</button>`).join('')}</div>
 ${btn('journal','再看看手记','BookOpen','link')}</main></div>`
}
function endScreen(n){
 const [title,,...lines]=endings[n];
 return `<main class="end-screen end-${n}">${img(['ballroom','bride','town','room','hills'][n],title,'ending-photo')}
 <article><small>暮云归酒店　 /　结局　${pad(n+1)}</small><h1>${title}</h1>
 ${lines.slice(0,-1).map(t=>`<p>${t}</p>`).join('')}<div class="ending-line">${lines.at(-1)}</div>
 <div class="button-line">${a('sign','回到落笔前','outline','RotateCcw')+btn('all-ends','结局 '+state.ends.length+' / 5','BookOpen','link')+a('hotel','返回酒店','link','Home')}</div></article></main>`
}
function render(keep=false){
 const y=window.scrollY;
 closeDesk();tidy();active=null;
 const name=route(),[key,id]=name.split('/');let markup,title='暮云归酒店';
 const q=name==='film/cabinet'?records.negative:Object.hasOwn(records,id)?records[id]:null;
 if(name==='hotel'||name==='settings'){markup=homeHotel();title='暮云归酒店 · 白汀古镇'}
 else if(Object.hasOwn(sections,name)){markup=hotelPage(name);title=sections[name][0]+' · 暮云归酒店'}
 else if(name==='member')markup=member();
 else if(name==='tour')markup=quietTour();
 else if(name==='invite'){markup=invitePage();title='沈砚舟与林晚 · 电子请柬'}
 else if(name==='album'){markup=weddingAlbum();title='当日跟拍 · 水印照相馆'}
 else if(name==='sign')markup=done('receipt')?signing():locked(records.receipt);
 else if(key==='ending'&&state.ends.includes(+id)&&endings[+id]){markup=endScreen(+id);title=endings[+id][0]+' · 暮云归酒店'}
 else if(id==='source'){const [, ,qname,num]=name.split('/');markup=signedSource(key,qname,Number(num));title=(doclib[qname]?.[num]?.title||'查阅原件')+' · 白汀'}
 else if(q&&key===q.site){
  if(ready(q)){active=q;if(!done(q.id))state.last=q.id;save();
  if(name==='film/negative'&&!done('negative')){finish('negative');return}
  markup=scene(q);title=q.title+' · '+bureaus[key][0]
  }else markup=locked(q)
 }
 else if(Object.hasOwn(infoTexts,key)){markup=bureauIndex(key);title=bureaus[key][0]}
 else {markup=locked()}
 document.title=title;root.innerHTML=markup;if(name==='settings')preferences();
 if(active&&done(active.id)){$$('.submit,#solve button[type="submit"]').forEach(x=>x.hidden=true)}
 const home=$('.home-ico');if(home){home.setAttribute('title','酒店首页');home.setAttribute('aria-label','酒店首页')}
 const focused=$('.hero');if(focused){
  let start;
  bind(focused,'touchstart',e=>start=[e.touches[0].pageX,e.touches[0].pageY],{passive:true});
  bind(focused,'touchend',e=>{if(!start)return;const dx=e.changedTouches[0].pageX-start[0],dy=e.changedTouches[0].pageY-start[1];if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy))changeSlide(slide+(dx<0?1:-1));start=null},{passive:true})
 }
 applySettings();window.scrollTo({top:keep?y:0,left:0,behavior:'instant'});
 if(!localOK&&state.started)notify('浏览器存储不可用，可从设置导出手记。');
}
const fieldSave=el=>{if(active&&el.name&&el.closest('#solve')){if(el.type==='radio'&&!el.checked)return;jot(el.name,el.value)}};
function flipChoice(key,code,cap){
 const v=arr(key).slice();if(v.includes(code))v.splice(v.indexOf(code),1);else if(v.length<cap)v.push(code);else{notify('数量已满，点已选项可以撤回。');return}jot(key,v);tone('tap')
}
document.addEventListener('input',e=>{
 const el=e.target;fieldSave(el);
 if(el.id==='replay')changeFrame(el.value);
 if(active?.id==='expose'&&el.type==='range'){$('#plate').innerHTML=exposure();el.nextElementSibling.textContent=el.value}
});
document.addEventListener('change',e=>{fieldSave(e.target);if(e.target.id==='replay')changeFrame(e.target.value)});
document.addEventListener('submit',e=>{
 e.preventDefault();
 if(e.target.id==='solve'&&active){
 for(const field of $$('input,select',e.target))fieldSave(field);
 if(active.id==='guest'&&guestStage()<2){notify('婚礼管家还在等您的答复。');return}
 if(active.id==='album'&&$('#album-contact').hidden){loadFilm();return}
 checkScene()
 }
 if(e.target.id==='staydate'){
 const data=new FormData(e.target),day=data.get('date'),key=data.get('which');
 if(!day)return;
 stay[key]=day;if(key==='inside'&&stay.inside>=stay.outside)stay.outside=dayAfter(day);refreshStay()
 }
});
function loadFilm(){if(norm(value('answer'))==='5241'){$('#album-contact').hidden=false;$('#album-contact').scrollIntoView({block:'nearest'})}else fail('取照号不对。风铃的第一声最高。')}
function shelfUpdate(){const map=$('#map-here');if(map)map.innerHTML=makePlan()}
function toggleSetting(k){
 state[k]=!state[k];save();applySettings();
 if(k==='sound'&&state.sound)tone('bell')
}
function honorClick(e){
 const b=e.target.closest('button,a');if(!b)return;
 const d=b.dataset,k=d.act;
 if(b.tagName==='A'){
 const href=b.getAttribute('href')||'';if(href.startsWith('#')){closeDesk();if(href.slice(1)===route()){e.preventDefault();render()}}
 return
 }
 if(b.closest('[data-seq]')){seqAction(b);return}
 if(Object.hasOwn(d,'chair')){flipChoice('chairs',d.chair,2);$$('[data-chair]').forEach(el=>el.setAttribute('aria-pressed',String(arr('chairs').includes(el.dataset.chair))));$('#neighbors').textContent=chairSummary();return}
 if(Object.hasOwn(d,'map')){flipChoice('lots',d.map,4);shelfUpdate();return}
 switch(k){
 case 'menu':hotelMenu();break;
 case 'next-slide':changeSlide(slide+1);break;case 'prev-slide':changeSlide(slide-1);break;case 'slide':changeSlide(+d.index);break;
 case 'down':$('#booking').scrollIntoView({behavior:state.calm?'instant':'smooth'});break;
 case 'settings':preferences();break;
 case 'sound':toggleSetting('sound');break;
 case 'stay':stayChoose(d.key);break;
 case 'less':case 'more':adjustStay(d.count,k==='more'?1:-1);break;
 case 'accept-count':refreshStay();break;
 case 'search-stay':searchStay();break;
 case 'hold':hold=stay.inside+'　'+d.room+'　'+stay.count+' 间 · '+stay.persons+' 位';sheet('客房已暂留',passage(esc(hold),'本次模拟订单仅在此页暂留。')+a('member','查看订单','solid','ArrowRight'));break;
 case 'concierge':concierge();break;case 'tell':concierge(d.topic);break;
 case 'begin':state.started=true;state.last='calendar';save();tone('open');go('hotel/calendar');break;
 case 'close':closeDesk();break;
 case 'export':exportGame();break;
 case 'restart':sheet('重新拆信',`<p>本机的调查记录、笔记和已收集结局会被清空。</p><div class="button-line">${btn('export','先导出','Download','outline')+btn('confirm-restart','清空并重开','RotateCcw','solid')+btn('close','取消',null,'link')}</div>`);break;
 case 'confirm-restart':state={...fresh(),sound:state.sound,calm:state.calm,scares:state.scares};hold='';save();go('invite');break;
 case 'recover':if(importing){state=importing;importing=null;save();go(resume())}break;
 case 'journal':journal(d.tab||'leads');break;case 'journal-notes':journal('notes');break;
 case 'hints':hints();break;
 case 'reveal':if(active){state.hints[active.id]=Math.min(3,(state.hints[active.id]||0)+1);save();hints()}break;
 case 'all-ends':journal('ends');break;
 case 'choose-end':{
 const i=+d.end;if(i===4&&lamps()<3)return;
 sheet('最后一笔',passage(endings[i][1]+'。')+`<div class="button-line">${btn('accept-end','落笔','Pencil','solid','data-end="'+i+'"')+btn('close','再想一想',null,'outline')}</div>`);break}
 case 'accept-end':{const i=+d.end;if(!done('receipt')||i===4&&lamps()<3||!endings[i])return;if(!state.ends.includes(i))state.ends.push(i);save();tone('open');go('ending/'+i);break}
 case 'turn-lens':jot(d.key,(Number(value(d.key,0))+Number(d.direction)+8)%8);$('#lens-mount').innerHTML=rings();break;
 case 'zero-lens':for(const key of ['rim','mid','core'])jot(key,0);$('#lens-mount').innerHTML=rings();break;
 case 'show-photo':{const [id,t,p,n]=stages.filter(([key])=>done(key))[+d.n];sheet(t,img(p,n,'album-full')+passage(n)+a(leadPath(records[id]),'翻回当天记录'));break}
 case 'page':{const host=b.closest('[data-pages]');$$('[data-page]',host).forEach(el=>el.hidden=el.dataset.page!==d.index);$$('button[data-index]',host).forEach(el=>el.classList.toggle('chosen',el===b));break}
 case 'speak':if(d.say==='cancel')jot('stage',1);else if(d.say==='brother'){if(value('cup')!=='2'){notify('请先核对担保订单，选出正确的杯子。');return}jot('stage',2);tone('no')}else{notify(d.say==='meet'?'她已经在房里住了三年。':'失礼了。麻烦您再确认一下身份。');return}$('#guest-chat').innerHTML=guestTalk();break;
 case 'chairs-reset':jot('chairs',[]);$$('[data-chair]').forEach(el=>el.setAttribute('aria-pressed','false'));$('#neighbors').textContent=chairSummary();break;
 case 'rotate-plan':jot('turn',(+value('turn',0)+90)%360);shelfUpdate();break;
 case 'overlay':jot('layer',value('layer','both')==='both'?'new':'both');shelfUpdate();break;
 case 'look':lookAt(d.view);break;
 case 'pan-l':pan(-1);break;case 'pan-r':pan(1);break;
 case 'channel':changeFrame(d.channel,true);break;
 case 'backframe':case 'forwardframe':changeFrame(+value('tape',0)+(k==='backframe'?-1:1));break;
 case 'digit':{const v=String(value('number'));if(v.length>=4){notify('四位内线已填满。');return}jot('number',v+d.digit);tone(320+'123456789*0#'.indexOf(d.digit)*64);$('#called').textContent=value('number');break}
 case 'dial-clear':jot('number','');$('#called').textContent='····';break;
 case 'listen':playRecording(b);break;
 case 'load-film':loadFilm();break;
 case 'flip':jot('flip',value('flip',0)?0:1);$('#lamp').innerHTML=lampPanel();break;
 case 'light':jot('position',d.light);$('#lamp').innerHTML=lampPanel();break;
 case 'step':{
 const n=+value(d.step,+d.base)+Number(d.amt);
 if(n<Number(d.min??-100)||n>Number(d.max??100))return;
 jot(d.step,n);$('#step-'+d.step).textContent=n;if($('#waves'))$('#waves').innerHTML=combined();if($('#last-word'))$('#last-word').hidden=n!==-3;break
 }
 }
}
document.addEventListener('click',honorClick);
window.addEventListener('hashchange',()=>render());
if('scrollRestoration' in history)history.scrollRestoration='manual';
restoreProgress();
render();
