'use strict';
const mapCell=(i)=>String.fromCharCode(65+i%5)+(Math.floor(i/5)+1);
const gridMark=(i,old)=>{
 if(i===11)return ['井','well'];
 if(i===18)return ['榴','tree'];
 if([1,2,6,7].includes(i))return old?['厢','built']:['院','open'];
 if([0,3,4,5,8,9,10,14,15,19].includes(i))return ['舍','built'];
 return ['院','open']
};
function makePlan(){
 const degree=Number(value('turn',0))%360;
 const overlay=value('layer','both');
 const turn=i=>{const x=i%5,y=Math.floor(i/5);return degree===180?i:degree===90?x*4+3-y:degree===270?(4-x)*4+y:19-i};
 const oldonly=overlay==='old'||degree%180===90;
 return `<div class="blueprint"><div class="plan-tools">${btn('rotate-plan','顺时针转动旧图','RotateCw','outline')}<span>旧图　${degree}°</span></div>
 <div class="plan-layout"><div class="plan"><h4>2019　交付实测　　北 ↑</h4><div class="plan-grid">
 ${Array.from({length:20},(_,i)=>{
 const [text,style]=gridMark(i,false);const changed=!oldonly&&overlay==='both'&&gridMark(turn(i),true)[1]!==style;
 return `<button type="button" class="${style} ${changed?'diff':''}" data-map="${i}" aria-pressed="${arr('lots').includes(String(i))}"><i>${mapCell(i)}</i>${text}</button>`
 }).join('')}</div></div>
 <div class="plan"><h4>1927　宅图　　北 ${['↓','←','↑','→'][degree/90]}</h4><div class="plan-holder"><div class="plan-grid oldgrid" style="transform:rotate(${degree}deg) scale(${degree%180?.76:1})">
 ${Array.from({length:20},(_,i)=>{const [t,s]=gridMark(19-i,true);return `<div class="${s}"><span style="transform:rotate(-${degree}deg)">${t}</span></div>`}).join('')}</div></div></div></div>
 <div class="order-line">${btn('overlay',overlay==='both'?'隐藏差异':'显示差异','Files','outline')}<span>${arr('lots').map(mapCell).join(' · ')||'每格 3 m × 3 m'}</span></div></div>`
}
const vantages=[['bed','床头',69],['window','窗边',30],['glass','镜面',93]];
function tourStage(){
 const d=draft(),angle=vantages.find(v=>v[0]===d.look)||vantages[0],turns=Number(d.tour)||0;
 const ghost=turns>=5,robe=turns>=3&&turns<5;
 const mirror=angle[0]==='glass'&&ghost;
 const desc=(mirror?'铜镜内侧一排绣字，从上往下，井、灯，还有一个反着的门。':ghost?'床又空了。右墙的镜子里，多了一片红色。':robe?'床上多出一件红嫁衣。袖口朝着窗。':angle[0]==='window'?'玻璃结了薄薄的雾。有人用手指在上面画了一条朝床铺去的箭头。':turns?'枕头旁的白瓷杯还冒着热气，去看看窗上有些什么。':'房里没有人。先到床头看一看。');
 return `<div class="tour-wrap"><div class="room-pan ${ghost?'gloom':''} ${mirror?'mirror-facing':''}" data-pan="${angle[2]}" tabindex="0" role="group" aria-label="水院房间环视，水平拖动或用左右方向键切换">
 <div class="tour-track" style="--angle:${angle[2]}%">${img('room','水院房间，窗、床和镜子')}
 ${robe?'<img class="carmine" src="assets/robe.svg" alt="床沿压着一件红色嫁衣">':''}
 <div class="looking-glass">${ghost?'<img src="assets/veil.svg" alt="红盖头下的人影">':''}</div></div>
 <div class="pan-tag">水院 302　/　${angle[1]}</div>
 ${mirror?'<div class="embroidery">井<br>灯<br><span>门</span></div>':''}
 ${btn('pan-l','向左看','ChevronLeft')+btn('pan-r','向右看','ChevronRight')}</div>
 <div class="pan-row">${vantages.map(([name,t])=>btn('look',t,'Eye','outline '+(angle[0]===name?'cur':''),'data-view="'+name+'"')).join('')}</div>
 <p class="pan-narr">${desc}</p></div>`
}
function lookAt(key){
 const seq=['bed','window','bed','window','bed','glass'];
 if(!active||active.id!=='view'){
 const p=$('.room-pan'),v=vantages.find(t=>t[0]===key);
 if(p&&v){p.dataset.pan=v[2];$('.tour-track').style.setProperty('--angle',v[2]+'%');$('.pan-tag').textContent='水院 302　/　'+v[1];$$('.pan-row button').forEach(b=>b.classList.toggle('cur',b.dataset.view===key));$('.pan-narr').textContent=({bed:'水院大床 · 定制棉麻床品',window:'落地窗 · 独立小院',glass:'衣柜 · 黄铜试衣镜'})[key]}
 return
 }
 const turns=Number(value('tour',0));jot('look',key);
 if(seq[turns]===key){jot('tour',turns+1);if(turns===2||turns===4)tone('rustle')}
 $('.tour-wrap').outerHTML=tourStage();
 if(value('tour')===6&&key==='glass'&&allowScare('glass'))visit('glass')
}
function pan(delta){
 const v=[vantages[1],vantages[0],vantages[2]],cur=Number($('.room-pan').dataset.pan);const idx=Math.max(0,v.findIndex(x=>x[2]===cur));
 lookAt(v[(idx+3+delta)%3][0])
}
let dragStart=null;
document.addEventListener('pointerdown',e=>{const pane=e.target.closest('.room-pan');if(!pane||e.target.closest('button'))return;dragStart={x:e.clientX,y:e.clientY,p:pane,base:Number(pane.dataset.pan),id:e.pointerId};pane.setPointerCapture?.(e.pointerId)});
document.addEventListener('pointermove',e=>{if(!dragStart)return;const {x,p,base}=dragStart;const next=Math.min(100,Math.max(0,base+(x-e.clientX)/p.clientWidth*85));$('.tour-track',p).style.setProperty('--angle',next+'%')});
document.addEventListener('pointerup',e=>{if(!dragStart)return;let {x,y,p,base}=dragStart;dragStart=null;if(Math.abs(x-e.clientX)>34&&Math.abs(x-e.clientX)>Math.abs(y-e.clientY)){pan(Math.sign(x-e.clientX))}else $('.tour-track',p).style.setProperty('--angle',base+'%')});
document.addEventListener('pointercancel',()=>{dragStart=null});
document.addEventListener('keydown',e=>{if(e.target.matches('.room-pan')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();pan(e.key==='ArrowLeft'?-1:1);$('.room-pan').focus({preventScroll:true})}});
function quietTour(){
 return `<div class="hotel">${header()}<main class="tour-public shell"><div class="eyebrow">水院　 /　 302</div><h1>客房环视</h1><div class="tour-wrap"><div class="room-pan" data-pan="69" tabindex="0"><div class="tour-track" style="--angle:69%">${img('room','庭院客房')}<div class="looking-glass"></div></div><div class="pan-tag">水院 302　/　床头</div>${btn('pan-l','向左看','ChevronLeft')+btn('pan-r','向右看','ChevronRight')}</div><div class="pan-row">${vantages.map(([key,t])=>btn('look',t,'Eye','outline '+(key==='bed'?'cur':''),'data-view="'+key+'"')).join('')}</div><p class="pan-narr">水院大床 · 定制棉麻床品</p></div>
 ${ready(records.view)?a('hotel/view','恢复婚宴当日照片','solid'):a('rooms','查看客房')+a('invite','婚宴宾客入口')}</main>${foot()}</div>`
}
const times=['23:22','23:28','23:30','23:32','23:38','23:42','23:45','23:47','23:49','23:53','23:57','00:01'];
const addClock=(str,delay)=>{const [h,m]=str.split(':').map(Number),t=(h*60+m+delay+1440)%1440;return pad(Math.floor(t/60))+':'+pad(t%60)};
function recorder(){
 const i=Math.min(11,Math.max(0,Number(value('tape',0))));const ch=Number(value('chan',0))?1:0;
 const shots0=['值夜员从进深处出来，撑开一柄黑伞。','走廊灯自动亮起。','三次短闪。前厅校时器启动。','服务员把伞抖干，贴墙放好。','灯灭了两盏。','玻璃里出现一条黑色的绳子。','暗处有一片红绸。','空轿跨过门槛。地上只有一双朝后的绣鞋。','轿子停住，四只轿杠慢慢抬起。','画面右边有什么东西往回走。','一柄黑伞从里面撑开。','值夜员从进深处出来，撑开一柄黑伞。'];
 const shots1=['轿厢门关闭。','停在三楼，门没有开。','三次短闪。电梯播报「北京时间二十三点三十分」。','镜子里的楼层跳成了零。','抱花的客人画面模糊。','服务灯熄灭。','屏幕显示开门。','门前无人，有水滴声。','关门键长亮。','未收到呼叫。','显示一人超载。','电梯里只剩一只空杯。'];
 return `<div class="cctv"><div class="monitor ${i===2?'pulse-mark':''}">${img(ch?'suite':'room','监控画面','feed feed-'+ch)}
 ${i>=6&&i<=9&&!ch?`<span style="--cur:${[4,28,53,76][i-6]}%" class="lit-carriage"><i>囍</i></span>`:''}
 <div class="caminfo"><span>●　CH 0${ch+1} · ${ch?'电梯厅':'北廊'}</span><time>${addClock(times[i],ch?-3:7)}:00</time></div><small>MYG　/　REC　${pad(i+1)} · 12</small></div>
 <div class="pan-row">${['北廊','电梯厅'].map((s,j)=>btn('channel',s,'Camera','outline '+(ch===j?'cur':''),'data-channel="'+j+'"')).join('')}</div>
 <div class="replay">${btn('backframe','上一帧','ChevronLeft')}<input type="range" aria-label="回放帧" min="0" max="11" value="${i}" id="replay"> ${btn('forwardframe','下一帧','ChevronRight')}</div>
 <p class="pan-narr">${ch?shots1[i]:shots0[i]}</p></div>`
}
function changeFrame(idx,channel=false){
 const key=channel?'chan':'tape';jot(key,Math.max(0,Math.min(11,Number(idx))));
 const old=$('.cctv'),box=document.createElement('div');box.innerHTML=recorder();
 if(channel){old.outerHTML=box.innerHTML}else{for(const c of ['.monitor','.pan-narr'])$(c,old).outerHTML=$(c,box).outerHTML;$('#replay').value=value('tape')}
 if(!channel&&value('tape')===7&&!Number(value('chan')))tone('rustle')
}
const numberPad=()=>`<div class="intercom"><div class="phone-display"><span>NIGHT　/　总机</span><b id="called">${esc(value('number',''))||'····'}</b></div><div class="dialpad">${['1','2','3','4','5','6','7','8','9','*','0','#'].map(n=>btn('digit',n,null,'digit','data-digit="'+n+'"')).join('')}</div><div class="call-control">${btn('dial-clear','清空','RotateCcw','outline')}<button type="submit" class="solid">${icon('Phone')} 呼叫</button></div></div>`;
function roomScenes(q){
 switch(q.id){
 case 'plan':return scratch('测绘员的铅笔记号',['树和井都没动过。将旧北与新北合拢，再在交付图上用墨标出整间失踪的屋子。舍是屋，院是天井。'])+`<div id="map-here">${makePlan()}</div>`+submit('登记选区','Map');
 case 'view':return scratch('水院房卡夹层',['看床。去窗边听一遍。回来，别出声。再到窗边听一遍。回来。最后去看镜子。'])+
 tourStage()+caption('按袖口绣字的先后在房卡上描出三枚纹样。')+ordered('marks',['桥','灯','梳','门','井','杯'],3)+submit('描下绣字','Pencil');
 case 'tape':return recorder()+scratch('保安室 · 交接',['录像是事件截帧，间隔不一。两台机各走各的钟。只有校时器的那三下灯和电梯里播的报时是可信的。','前厅要的是轿子越过北廊门槛那刻的北京时间。'])+formField('过门时刻 · 24 小时制','时分，共四位','answer','text','inputmode="numeric"')+submit('校准记录','Clock');
 case 'switch':return proofNote('白汀 07-14 · 夜间转接表',table(['时段','井','门','桥','灯','杯'],[['亥 21:00 至 22:59',5,1,3,9,8],['子 23:00 至 00:59',6,3,1,7,2],['丑 01:00 至 02:59',9,2,8,3,6]])+passage('衣上纹样定前三位。末一位按方位分机，北厢 2、东廊 6、南院 4、西厢 1。','若听见翻账本的声音，切勿先开口。'))+numberPad()+caption('内线模拟 · 不接通任何真实电话');
 case 'cards':return proofNote('沈宅老账 · 夹进来的值夜簿',table(['值夜人','签领字据'],[['冯禾','我在林泉右手边，跟他共用一堵墙。'],['林泉','沈裕在我右边。我们中间正好隔一间。'],['周四娘','我不领有数字的铜牌。'],['沈裕','我的两边，一个是冯禾，一个是周四娘。']])+passage('房号向右递增，北厢在走廊最尽头。数字牌都发完了，还剩一把光溜溜的。'))+
 `<div class="rack-label">301　→　302　→　303　→　北厢</div>`+ordered('cards',['沈裕','周四娘','冯禾','林泉'],4,'brass')+submit('挂回房卡','KeyRound')
 }
}
let context=null,rainNode=null,playing=null,rainGain=null,clipTimer=null;
function soundContext(){
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 if(!context)context=new C();if(context.state==='suspended')context.resume().catch(()=>{});return context
}
function ambience(){
 if(!state.sound||document.hidden){
 if(rainNode){try{rainNode.stop()}catch{}rainNode=null}return
 }
 if(rainNode)return;
 const ac=soundContext();if(!ac)return;
 const src=ac.createBufferSource(),buf=ac.createBuffer(1,4*ac.sampleRate,ac.sampleRate),track=buf.getChannelData(0);
 let y=0;for(let i=0;i<track.length;i++){y=y*.91+.09*(Math.random()*2-1);track[i]=y+(Math.random()-.5)*.18}
 src.buffer=buf;src.loop=true;rainGain=ac.createGain();rainGain.gain.value=.076;src.connect(rainGain);rainGain.connect(ac.destination);src.start();rainNode=src
}
function tone(type){
 if(!state.sound||document.hidden)return;
 const ac=soundContext();if(!ac)return;let f=Number(type);
 const sounds={paper:[392,523.25],no:[156,146],tap:[460],rustle:[124,121,59],alarm:[72,193,118,83],bell:[660,990],open:[294,440,587]};
 const notes=Number.isFinite(f)?[f]:sounds[type]||[370];
 notes.forEach((hz,i)=>{
 const s=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+.07*i,life=type==='alarm'?1.4:type==='rustle'?1.9:type==='tap'?.12:.6;
 s.type='sine';s.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(type==='alarm'?.09:.048,t+.019);g.gain.exponentialRampToValueAtTime(.0001,t+life);
 s.connect(g);g.connect(ac.destination);s.start(t);s.stop(t+life+.02)
 })
}
function stopSound(){
 clearInterval(clipTimer);if(playing){playing.pause();playing=null}
 $$('.clip-btn').forEach(x=>{x.innerHTML=icon('Play')+' 播放';x.setAttribute('aria-pressed','false')});
 $$('.track-fill').forEach(x=>x.style.width='0%')
}
const listen=(file,title,sub)=>`<div class="clip"><button type="button" class="clip-btn" data-act="listen" data-file="${file}" aria-pressed="false">${icon('Play')} 播放</button><div><b>${title}</b><div class="track-rail"><div class="track-fill"></div></div></div></div>${foldOut('文字记录',passage(sub))}`;
function playRecording(b){
 const stop=b.getAttribute('aria-pressed')==='true';stopSound();if(stop)return;
 const sound=playing=new Audio('assets/'+b.dataset.file+'.m4a');sound.volume=.78;
 sound.onended=()=>{if(sound===playing)stopSound()};
 sound.ontimeupdate=()=>{if(sound===playing&&isFinite(sound.duration))$('.track-fill',b.closest('.clip')).style.width=(sound.currentTime/sound.duration*100)+'%'};
 b.innerHTML=icon('Square')+' 停止';b.setAttribute('aria-pressed','true');
 sound.play().catch(()=>{if(playing===sound){stopSound();notify('音频暂不可用，可以打开文字记录。')}})
}
let hideTimer;
function visit(when){
 const overlay=$('#visitation');overlay.innerHTML=`<img src="assets/veil.svg" alt=""><span>${when==='glass'?'你看见我了。':'弟弟，开一下门。'}</span>`;overlay.classList.add('here');tone('alarm');
 clearTimeout(hideTimer);hideTimer=setTimeout(()=>overlay.classList.remove('here'),980)
}
