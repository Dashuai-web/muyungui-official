'use strict';
const draft=()=>state.drafts[active.id]??={};
const value=(key,fallback='')=>draft()[key]??fallback;
const arr=key=>Array.isArray(value(key))?value(key):[];
const jot=(key,v)=>{draft()[key]=v;save()};
const norm=v=>String(v).normalize('NFKC').toLowerCase().replace(/[\s。:：，、·.\-]/g,'');
const formField=(label,placeholder='',key='answer',type='text',options='')=>`<label class="field"><span>${label}</span><input type="${type}" name="${key}" value="${esc(value(key))}" placeholder="${esc(placeholder)}" autocomplete="off" ${options}></label>`;
const pick=(key,label,options)=>`<label class="field"><span>${label}</span><select name="${key}"><option value="">请选择</option>${options.map(t=>`<option ${value(key)===t?'selected':''}>${t}</option>`).join('')}</select></label>`;
const fields=(...content)=>`<div class="fields">${content.join('')}</div>`;
const proofNote=(source,body,title='')=>`<section class="origin"><div class="stamp">${source}</div>${title?`<h3>${title}</h3>`:''}${body}</section>`;
const passage=(...text)=>text.map(s=>`<p>${s}</p>`).join('');
const foldOut=(heading,body,open=false)=>`<details class="foldout" ${open?'open':''}><summary>${heading}${icon('ChevronDown',17)}</summary><div>${body}</div></details>`;
const table=(cols,rows)=>`<div class="tabwrap"><table><thead><tr>${cols.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(line=>`<tr>${line.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const legacy=(person,text,which='')=>`<div class="post ${which}"><small>${person}</small><p>${text}</p></div>`;
const telex=(names,msgs)=>`<div class="thread">${msgs.map(([n,t])=>legacy(names[n],t,n?'mine':'')).join('')}</div>`;
const submit=(s,iconName='ArrowRight')=>`<button type="submit" class="solid submit">${s}${icon(iconName,18)}</button>`;
function ordered(key,labels,length=labels.length,style='',allowRepeat=false){
 const v=arr(key);
 return `<div class="seq ${style}" data-seq="${key}" data-length="${length}" data-repeat="${+allowRepeat}"><div class="seq-rack">${labels.map((e,i)=>`<button type="button" data-code="${i}" aria-pressed="${v.includes(String(i))}"><span>${e}</span><b>${v.includes(String(i))?v.indexOf(String(i))+1:''}</b></button>`).join('')}</div>
 <div class="order-line"><span class="picked">${v.length?'已选 '+v.length+' / '+length:'尚未选择　0 / '+length}</span>${btn('seq-back','退一步','RotateCcw')+btn('seq-clear','清空选择','Trash2')}</div></div>`
}

const eventCards=['悬镜','三十七灯','井水响','空轿到门','镜里应声','喜盏碎地'];
const scarf=[['月','云'],['叶','山'],['山','黑'],['白','叶'],['云','叶'],['叶','月']];
const watchRows=[
 ['抬轿的学徒 · 口供节本','我只送到正门。轿子里没人，空的。放轿时院子里说了句，把杯子递过去。我刚下台阶，身后就是一声瓷器响。我吓得一直跑到桥上。'],
 ['石桥老更夫 · 第二次询问','二更才过去一半。女人跑到井边。她那双鞋，一只留在碎瓷片里，一只掉下去。先是水响，过了一会儿才听见井架吱呀。'],
 ['修井架的章木工 · 交工小笺','小满托我把铜镜背后打个活结，说路黑，好借上头的灯。悬下去要让镜面朝井口。把绳拉到底，木头就吱呀叫。'],
 ['西街伙计 · 相馆留声','绳声停了，院里才一道一道地点亮。我爬到二楼看，一共三十七盏。屋里人争着管她叫媳妇。最后一盏亮，井里应了一声。那一刻，连水面都没动。']
];
const archives=[
 ['甲 · 喜房封条','七月十四喜房封。房里枕头一对，蜡一双，未点。'],
 ['乙 · 女工契存根','又一块纸被剪走了。接缝严丝合缝，剪走的是祝小满签工钱时按下的手印。'],
 ['丙 · 门房工牌','程阿福，沈宅门房，外借湖蓝礼服，扮娘舅。坐席一夜折月钱二百文。'],
 ['丁 · 马车行收据','柳桥巷至码头，四只箱子，无随行人。'],
 ['戊 · 暗房证词','八月十一日夜，井底退水。祝小满从西街暗房活动地板下爬出来，我拿毯子裹着她。她说最怕别人喊她一声新娘。落款，水印照相馆第一任掌柜。'],
 ['己 · 入殓账','棺木一具，沈氏独子砚舟，八月八日巳时。']
];
const lateSelections=['请伞','熄喜灯','揭门签','覆铜镜','倾白茶','点红蜡'];
function lampPanel(){
 const rev=Number(value('flip',0)),lit=value('position','高');
 const text=['风勿入堂','花入梦认','门外沉香','灯下亲来'];
 const pos=[1,3,0,2];
 return `<div class="window-tool"><div class="lattice ${rev?'reverse':''}">${text.map((s,n)=>`<div>${s.split('').map((x,m)=>`<span class="${(lit==='低'?pos[n]:lit==='中'?(pos[n]+1)%4:(pos[n]+2)%4)===m?'lamp-lit':''}">${x}</span>`).join('')}</div>`).join('')}</div>
 <div class="lamps">${btn('flip',rev?'转回正面':'翻到背面','RotateCw','outline')}${['高','中','低'].map(t=>btn('light',t+'灯',null,'outline '+(lit===t?'cur':''),'data-light="'+t+'"')).join('')}</div></div>`
}
const jigsaw=(side,shape)=>`<span class="tear ${side}">${shape.map(s=>`<i class="${s}"></i>`).join('')}</span>`;
const waypoints=['井台','祠堂','相馆','渡埠','石桥','林家'];
function mapRoute(){
 return `<div class="paths"><svg viewBox="0 0 560 298" role="img" aria-label="手绘单行路线图">
 <defs><marker id="arrowhead" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path fill="#79572b" d="M0 0L5 2.5 0 5Z"/></marker></defs>
 <path d="M250 -12Q295 100 265 140T283 320" fill="none" stroke="#9bc5c4" stroke-width="49"/>
 <path d="M250 -12Q295 100 265 140T283 320" fill="none" stroke="#538583" stroke-width="2" stroke-dasharray="6 6"/>
 <g fill="none" stroke="#79572b" stroke-width="2.6" marker-end="url(#arrowhead)"><path d="M100 46H219"/><path d="M70 66V218"/><path d="M322 47H434"/><path d="M103 247H236"/><path d="M294 244H435"/><path d="M473 70V221"/><path d="M274 218V65"/></g>
 <g font-size="20" fill="#233e37" text-anchor="middle">${[['井台',70,52],['石桥',273,52],['相馆',472,52],['祠堂',70,251],['林家',266,251],['渡埠',472,251]].map(([t,x,y])=>`<text x="${x}" y="${y}">${t}</text>`).join('')}</g>
 <path d="M226 30v31m91-31v31m-91-27h91m-91 25h91" stroke="#8b6339" stroke-width="3"/></svg></div>`
}
function lateScenes(q){
 switch(q.id){
 case 'name':return proofNote('婚书留存半页 · 女家',passage('今将所生女许配沈姓，生死凭媒。两家情愿，当面为凭。','本人生辰、身份、父母名讳诸栏均用浓墨涂去。仅余一枚从旁处剪下、以米浆贴牢的指印。'), '合卺婚书')+
 `<div class="scrap">${jigsaw('top',['sq','dot','tri'])}<span>指　印</span></div>`+
 caption('缺口对着原来的齿形。每张存根只可朝上拼。')+
 flight('contract',['甲　方一枝','乙　祝小满','丙　徐嫂'].map((s,i)=>jigsaw('bottom',[['dot','tri','sq'],['sq','dot','tri'],['tri','dot','sq']][i])+s))+
 foldOut('女佣名簿与剪痕抄件',passage('甲契厨下，圆、三角、方。乙契账房，方、圆、三角。丙契洒扫，三角、圆、方。','婚书残纸上从左至右是直边凹口、弧口、尖角口。'))+
 ordered('shapes',['三角','方','圆'])+submit('接合指印','Check');
 case 'lamp':return scratch('祝小满的灯谱',['我把一盏灯搁在地上，站到窗纸另一面，才看清守门人写的那四个字。','从右向左，一列只读一点亮处。要是有人自称是你的家人，记住这句话。'])+
 `<div id="lamp">${lampPanel()}</div>`+
 foldOut('窗纸背面的拓字',passage('竖排四列，由右至左分别为「风勿入堂」「花入梦认」「门外沉香」「灯下亲来」。','低灯的孔眼各自在第二、四、一、三格。'))+
 formField('守门人的禁令','四个字')+submit('拓到纸上','Pencil');
 case 'hours':return proofNote('白汀晚报 · 未刊审讯底稿',passage('编者的蓝字批语，抬轿者并未入院，另三人口供互有缺漏。先拼合各人的时间，再看谁从来没有在正门出去过。'))+watchRows.map(([title,body])=>foldOut(title,passage(body))).join('')+
 caption('把六件事按当晚真实的先后排回去。')+ordered('events',eventCards)+submit('还原那晚的事','History');
 case 'case':return proofNote('白汀晚报 · 总编退回',passage('一、祝氏自愿为沈氏独子结冥婚。','二、娘家舅父依礼在场送亲。','三、女方于喜宴散席前溺死。','逐条勘正。每项后须附一件直接证物。'),'本报三则疏漏')+
 archives.map(([n,t])=>foldOut(n,passage(t))).join('')+
 fields(...['自愿成亲','娘舅在场','新娘溺亡'].map((k,i)=>pick('exhibit'+i,k+' · 反证',archives.map(a=>a[0]))))+submit('刊登更正','Newspaper');
 case 'call':return foldOut('林家的旧短信 · 2014 年 6 月',telex(['姐','阿秋'],[[0,'今天回来怎么不走井边啦？'],[1,'你怕。我贴着墙走，你就不用靠水那么近。'],[0,'好。以后要是黑灯瞎火你找不到我怎么办？'],[1,'把那盏小灯放地上。你说光太高会照花你的眼。'],[0,'嗯。低低的，姐姐就看得见。']]))+
 [
 ['call1','第一条 · 00:03','弟弟，他们不让我走。把院子里的灯都点起来，举高一点，好让我看见。'],
 ['call2','第二条 · 00:07','阿秋，还有一件事。走到井边去，低头叫我的名字。咱们小时候一直这样。'],
 ['call3','第三条 · 00:12','阿秋，你怎么还靠着墙走。灯放低一点。我早就到家了。别替一栋房子开门。']
 ].map(x=>listen(...x)).join('')+
 fields(pick('voice','留下哪条',['第一条','第二条','第三条']),pick('height','灯的高度',['举过头顶','把灯放低','全部点亮']),pick('walk','那条路',['牵手过桥','靠墙走','贴着井台']))+submit('只留下她的声音','Headphones');
 case 'doors':return scratch('旧水道的信封背面',['从井台出发，第四个停靠点抵达渡埠，只过一次桥。千万别让他们知道我们住在哪里。','图上每一条箭头都只能顺着走。'])+
 mapRoute()+foldOut('车队口述线路',passage('井台可到石桥、祠堂。祠堂只到林家。林家可到渡埠，也可上石桥。石桥只到相馆。相馆只到渡埠。'))+ordered('road',waypoints,4)+submit('划出返程路线','MapPin');
 case 'ledger':return proofNote('回澜旅业行车簿',table(['验票时间','停靠点','累计公里'],[['04:18','渡埠','0421'],['03:03','井台','0398'],['03:44','相馆','0409'],['03:19','石桥','0402']]))+foldOut('常规里程表',table(['区间','公里'],[['井台至石桥','4'],['石桥至相馆','7'],['相馆至渡埠','4'],['相馆至林家再到渡埠','12']]))+
 fields(pick('leg','多跑的区间',['井台至石桥','相馆至渡埠','石桥至相馆']),formField('比寻常多出多少公里','整数','answer','text','inputmode="numeric"'))+submit('上报绕行','Map');
 case 'unseal':return proofNote('白汀 · 迎亲四仪',`<div class="ritual-text">奉白茶，开喜镜。<br>录灯名，贴门亲。</div>`+passage('管家交代，奉茶给长辈，揭帕见镜中人，点喜灯记下名，门牌一贴便认作亲家。'))+
 scratch('背面的小字',['你当年跟着我学打绳结。我说，最后压进去的那一股，要第一个抽出来。','桌上的东西一样一样给它还回去。'])+ordered('undo',lateSelections,4)+submit('倒行四仪','RotateCcw');
 case 'receipt':return proofNote('女方回执 · 无碳复写',passage('家属称谓以百年前的原始签名为据。请核还当时新娘、代家属落座者、旧喜房和最后一站回邮商号。','原件一经签收，请交回两边媒人各一份。不要留在宅里。'))+
 fields(pick('bride','原婚书的女方',['林晚','祝小满','罗瑛','方一枝']),pick('proxy','代家属签收',['沈宏斋','沈砚舟','程阿福','林秋']),pick('hall','旧喜房',['东廊','西厢','北厢','南院']),pick('return','旧照寄回',['柳桥茶室','回澜旅业','白汀晚报','水印照相馆']))+submit('展开婚书','ScrollText');
 case 'witness':return proofNote('白汀晚报 · 读者信箱',passage('四封信的寄件人都是阿福的妻子。她不认字，每次都找桥头看相的先生代笔。排字工把来信的最后一个字圈上，说把日子理顺便能看见。'))+
 [['十七日收 · 十一日寄','你说一夜，当记得归。'],['初八收 · 初三寄','我只念着你阿。'],['廿一日收 · 十九日寄','让他也听一声，回来。'],['十一日收 · 初七寄','点盏小灯，给你积福。']].map(([s,p])=>legacy(s,p)).join('')+
 formField('代笔人圈出了什么','按落款早晚')+submit('补登一盏灯','Sun');
 case 'thread':return scratch('围巾碎样',['白色起头，黑色收针。两块相接的位置一定是同一个花样。每块都只有一面，不能反着缝。'])+
 ordered('pieces',scarf.map(([l,r],i)=>`<small>第 ${i+1} 片</small><em>${l}　┄　${r}</em>`),6,'swatches')+submit('收针','Check');
 case 'lullaby':return scratch('录音机 · 旧相机盒底',['生日那天林晚把自己那半段话藏进了回声。我只要把那四下铃声一道一道接起来，就能知道我说过的最后一句话。'])+
 `<div id="waves">${combined()}</div>`+stepper('shiftb','回声偏移',-5,5)+
 `<div id="last-word" ${Number(value('shiftb'))===-3?'':'hidden'}>${listen('goodnight','林晚，二十三岁','阿秋，你说的那句明天见，我听到了。真的。')}</div>`+formField('当年我说了什么','三个字')+submit('听完这一面','Headphones')
 }
}
function contentOf(q){if(q.investigation)return detective(q);return earlyScenes(q)??roomScenes(q)??yearsScenes(q)??lateScenes(q)}
const valid={
 calendar:d=>d.inside==='2027-08-14'&&d.outside==='2027-08-15'&&d.people==='1 位',
 guest:d=>d.cup==='2'&&d.stage===2,
 print:d=>d.frame==='5'&&norm(d.answer)==='0417',
 notice:d=>norm(d.answer)==='砚祝福',
 block:d=>['柳桥巷十七号','柳桥巷17号'].includes(norm(d.answer)),
 seat:d=>d.chairs?.join(',')==='34,32',
 missing:d=>norm(d.answer)==='程阿福'&&d.job==='门房'&&d.seat==='井七',
 deed:d=>norm(d.answer).replace(/平米|平方米|m2/i,'')==='36',
 plan:d=>d.turn===180&&[...(d.lots||[])].sort().join(',')==='1,2,6,7',
 view:d=>d.tour>=6&&d.marks?.join('')==='413',
 tape:d=>norm(d.answer)==='2347',
 switch:d=>d.number==='6732',
 cards:d=>d.cards?.join('')==='3201',
 dates:d=>d.roll?.map(i=>galleryDates[i]).join()===trueDates.join(),
 seam:d=>[3,5,2,1,0,4].every((k,i)=>d['pack'+i]===things[k]),
 parcel:d=>d.route?.join('')==='240531'&&d.address==='西街 14 号',
 knots:d=>norm(d.answer)==='去暗房洗背面',
 negative:d=>/^\/?#?film\/negative\/?$/i.test((d.answer||'').trim()),
 expose:d=>+d.r===6&&+d.g===3&&+d.b===8&&norm(d.answer)==='门后有井',
 echo:d=>norm(d.answer)==='5241',
 mix:d=>d.shiftb===-2&&d.shiftc===1&&d.place==='暗房',
 album:d=>norm(d.answer)==='5241'&&d.photo==='2'&&d.place==='井底',
 name:d=>d.contract==='1'&&d.shapes?.join('')==='120',
 lamp:d=>+d.flip===1&&d.position==='低'&&norm(d.answer)==='勿认门亲',
 hours:d=>d.events?.join('')==='352014',
 case:d=>[1,2,4].every((x,i)=>d['exhibit'+i]===archives[x][0]),
 call:d=>d.voice==='第三条'&&d.height==='把灯放低'&&d.walk==='靠墙走',
 doors:d=>d.road?.join('')==='0423',
 ledger:d=>d.leg==='相馆至渡埠'&&norm(d.answer).replace(/公里|km/,'')==='8',
 unseal:d=>d.undo?.join('')==='2134',
 receipt:d=>d.bride==='祝小满'&&d.proxy==='程阿福'&&d.hall==='北厢'&&d.return==='水印照相馆',
 witness:d=>norm(d.answer)==='阿福归来',
 thread:d=>d.pieces?.join('')==='350412',
 lullaby:d=>d.shiftb===-3&&norm(d.answer)==='明天见'
};
function checkScene(){
 const id=active.id,d=draft();
 if(done(id)){notify('原件已收录，可以在手记中回看。');return}
 if(!valid[id](d)){
  const msg={
  switch:'您拨的分机无人接听。请检查班次和尾号。',plan:'图幅还没对齐，或院落选区有误。',calendar:'没有匹配的婚宴担保订单。请核实礼期、入住晚数和人数。',view:d.tour<6?'镜子里没有绣字。照便笺的顺序再看一遍。':'绣字的方向不对。',name:'纸边没有完全贴平。还要按从左到右依次点出三种齿形。',lamp:'纸上还有墨渍。请翻到背面，以合适的灯位照亮题字。',tape:'这是北廊的表盘时间吗？要用北京时间上报。',album:'冲印铺说，拍这张的人不可能站在院子里。',mix:'校准脉冲要同时亮起，接着再比较第二个脉冲。',negative:'底稿末尾留着旧柜的地址。请原样填入 # 后的部分。'
  };fail(msg[id]);return
 }
 if(id==='call'&&allowScare('call'))visit('door');
 finish(id)
}
function seqAction(target){
 const host=target.closest('[data-seq]'),{seq:key,length,repeat}=host.dataset;
 let v=arr(key).slice(),code=target.dataset.code;
 if(target.dataset.act==='seq-back')v.pop();
 else if(target.dataset.act==='seq-clear')v=[];
 else if(v.includes(code)&&repeat!=='1')v.splice(v.indexOf(code),1);
 else if(v.length<Number(length))v.push(code);
 else{notify('已选满，可以先撤回一项。');return}
 jot(key,v);tone('tap');
 $$('[data-code]',host).forEach(el=>{const on=v.includes(el.dataset.code);el.setAttribute('aria-pressed',String(on));$('b:last-child',el).textContent=on?v.indexOf(el.dataset.code)+1:''});
 $('.picked',host).textContent='已选 '+v.length+' / '+length;
}
const flight=(key,choices)=>`<div class="choice-set">${choices.map((v,i)=>`<label class="radio-tile"><input type="radio" name="${key}" value="${i}" ${String(value(key))===String(i)?'checked':''}><span>${v}</span></label>`).join('')}</div>`;
const caption=(text)=>`<p class="caption">${text}</p>`;
const stepper=(key,label,lo,hi,base=0)=>`<div class="stepper"><span>${label}</span>${btn('step','减少 '+label,'Minus','i-btn',`data-step="${key}" data-amt="-1" data-min="${lo}" data-base="${base}"`)}<output id="step-${key}">${value(key,base)}</output>${btn('step','增加 '+label,'Plus','i-btn',`data-step="${key}" data-amt="1" data-max="${hi}" data-base="${base}"`)}</div>`;
const scratch=(title,items)=>`<div class="slip"><b>${title}</b>${passage(...items)}</div>`;
const allNames=['沈宏斋','柳玉桂','方一枝','徐嫂','徐旺','卢盛','钱金来','沈云岚','颜婆','许平生','沈裕','梁四海','邓春桃','高记','高娟','冯禾','祝来喜','何福生','罗师傅','程青','张小山','吴兴','韩素','黄依','齐方','章远','沈年','刘美','赵燕','葛三','林泉','郑锡','周四娘','女方家属','苏成','徐小炉','陶宝'];
const seatGroups=['梅','竹','兰','井'];
function seating(answer=true){
 const roster=allNames.map((name,i)=>({name,i,x:seatGroups[Math.floor(i/9)],p:i%9+1}));
 return `<div class="seatmap">${seatGroups.map((g,n)=>{
 const guests=roster.slice(n*9,n===3?37:n*9+9);
 return `<section class="round-table"><div class="seat-core"><small>北 ↑</small>${g}<small>${guests.length} 席</small></div>${guests.map(({name,i,p},j)=>{
 const x=j/guests.length*2*Math.PI;
 return `<button type="button" class="chair ${i===33?'vacant':''}" data-chair="${i}" style="left:${50+41*Math.sin(x)}%;top:${50-41*Math.cos(x)}%" aria-pressed="${arr('chairs').includes(String(i))}" aria-label="${g+pad(j+1)+name}" ${answer?'':'disabled'}><small>${pad(j+1)}</small><span>${name}</span></button>`
 }).join('')}</section>`}).join('')}</div>`
}
const obituary=()=>`<div class="name-roll">${[...allNames.filter(t=>t!=='女方家属'),'程阿福'].sort((a,b)=>a.localeCompare(b,'zh-Hans')).map(n=>`<span>${n}</span>`).join('')}</div>`;
const lunarYears=[['2021','八月廿一','21'],['2022','八月十一','11'],['2023','八月廿九','29'],['2024','八月十七','17'],['2025','九月初五','05'],['2026','八月廿六','26'],['2027','八月十五','15']];
const guestStage=()=>Number(value('stage',0));
function guestQuestion(){
 const labels=['<i class="porcelain blue"></i>青瓷 · 空杯','<i class="porcelain sprig"></i>白瓷 · 栀子','<i class="porcelain"></i>白瓷 · 空杯','<i class="porcelain red"></i>朱砂 · 空杯'];
 return proofNote('白汀厅 · 桌面陈设',caption('每张席签由一只茶盏压着。请选你的。')+flight('cup',labels))+
 `<div id="guest-chat">${guestTalk()}</div>`
}
function guestTalk(){
 const n=guestStage(),posts=[[0,'您好，婚宴组小祝。请问您找哪位？']];
 if(n>=1)posts.push([1,'我要取消婚礼。'],[0,'请问您是新郎，还是新娘？']);
 if(n>=2)posts.push([1,'我是她弟弟。'],[0,'好的，林秋先生。已为您确认送亲人身份。'],[0,'谢谢。去年我们等了他一晚上。']);
 return telex(['前厅 · 祝','我'],posts)+(n===0?`<div class="button-line">${btn('speak','我要取消婚礼。',null,'outline','data-say="cancel"')+btn('speak','我想见林晚。',null,'outline','data-say="meet"')}</div>`:n===1?`<div class="button-line">${btn('speak','我是她弟弟。',null,'outline','data-say="brother"')+btn('speak','你弄错了。',null,'outline','data-say="wrong"')}</div>`:submit('取回送亲回执','MailOpen'))
}
function filmStrip(){
 return `<div class="negatives">${['01','02','03','04','05','06'].map((n,i)=>`<label><input type="radio" name="frame" value="${i}" ${String(value('frame'))===String(i)?'checked':''}><span class="strip-frame notch-${i}">${img(['room','feast','bride','flower','bride','bride'][i],'底片 '+n)}<i></i><b>SY 24　${n}</b></span></label>`).join('')}</div>`
}
const tabsHTML=(id,names,parts)=>`<div class="item-tabs" data-pages="${id}"><nav class="sub-tabs">${names.map((s,i)=>`<button type="button" data-act="page" data-index="${i}" class="${!i?'chosen':''}">${s}</button>`).join('')}</nav>${parts.map((s,i)=>`<section data-page="${i}" ${i?'hidden':''}>${s}</section>`).join('')}</div>`;
function earlyScenes(q) {
 switch(q.id){
 case 'calendar':return `<div class="hotel-res">${img('room','水院大床房')}<div><small>女方客房担保 · 仅留一席</small><h3>水院 · 送亲房</h3><p>新娘过门的前一天，为独自送亲的家人备好房，翌日午前交还钥匙。</p></div></div>`+
 foldOut('请柬存根 · 丁未年',passage('七月十四，酉时开席。弟林秋亲启。','我在姐姐的旧日历上找到一个红圈，旁边写着「初一不算零」。'))+
 foldOut('白汀节令历 · 2027',table(['阳历','节令','农历'],[['07.18','入伏后','六月十五'],['08.02','朔','七月初一'],['08.08','立秋','七月初七'],['08.16','望','七月十五'],['09.01','朔','八月初一']]))+
 fields(formField('入住日期','','inside','date','min="2027-01-01" max="2027-12-31"'),formField('离店日期','','outside','date','min="2027-01-01" max="2027-12-31"'),pick('people','宾客',['1 位','2 位','3 位']))+submit('查找担保订单','Search');
 case 'guest':return scratch('订单底联 · W-08',['瓷白，不插花。客人来问，先问她想取消哪件事。'])+guestQuestion();
 case 'print':return proofNote('水印 · 二〇二四年四月旧单',telex(['相馆周师傅','林秋'],[[1,'右边的人是我。请裁掉。就留姐姐捧着花的那半张。'],[0,'底片右上碰了个月牙口，没伤到脸。我明天来替你放大，可以吗？'],[1,'好。'],[0,'4 月 16 日　22:41']] ))+
 filmStrip()+caption('冲印单号由实际放大那天的月日组成，共四位。')+formField('原相纸袋编号','MMDD','answer','text','inputmode="numeric" maxlength="4"')+submit('申请复印','Copy');
 case 'notice':return `<div class="newsprint"><div class="paper-mast"><strong>白汀晚报</strong><small>中华民国十六年八月十二日<br>白汀埠头　第四版　两铜元</small></div><h2>柳桥夜宴　全宅无人生还</h2>
 <div class="cols">${passage('本埠讯　昨夜沈宅为独子沈彦舟〔甲〕娶亲。新郎病殁已有三日，婚轿竟仍从南门抬入。跑堂者见朱漆轿帘垂下，轿杠却不见弯。','女工竺小满〔乙〕据称自甘结亲，过门后下落不明。清晨查得三十七人殒命厅中。守门的程阿富〔丙〕身穿湖蓝长衫，坐于娘舅席，口中含着一小片账纸。','街坊作证，三更后只听见落椅子声，并无逃出门的脚步。沈氏宗亲托本报代收失物。')}</div></div>`+
 foldOut('排字房 · 收回的三枚原签',`<div class="signs"><strong>祝小满<br><small>西厢账房</small></strong><strong>程阿福<br><small>门房</small></strong><strong>沈砚舟<br><small>独子</small></strong></div>`)+
 formField('校样勘正 · 按甲乙丙写下正确的单字','共三个字')+submit('刊登勘误');
 case 'seat':return scratch('回执背面的图',['最矮的那张是井桌，靠北的起一，绕着桌子顺时针排。家里人都往里坐。','请替我记好，空椅坐下去，左手一位、右手一位。按这个顺序替我叫他们。'])+
 seating()+`<div class="order-line"><span id="neighbors">${chairSummary()}</span>${btn('chairs-reset','清空选座','RotateCcw')}</div>`+submit('核对邻座','Users');
 case 'block':return proofNote('铅字排印所 · 缺字寻物启事',passage('本号于旧宅门前拾铜牌一块，失主请至下址申领。铅条尚未着墨，首字在最右。', '只誊地名和门牌，遇到十和七要写汉字。'))+
 `<div class="typecase">丁五　乙三　戊一　丙四　丁二　甲三</div>`+
 table(['左','五','四','三','二','一'],[['甲','堂','房','柳','街','井'],['乙','三','南','七','庄','灯'],['丙','号','巷','路','方','门'],['丁','号','花','四','桥','青'],['戊','北','十','桥','巷','十']])+
 caption('行以天干，列从右起数。行首有姓名的铅条不在柜内。')+formField('启事的门牌','用汉字写全地址')+submit('抄送门牌');
 case 'missing':return proofNote('馆藏 1927 · 验尸名簿',obituary(),'柳桥巷殒命三十七人')+foldOut('对照今年的婚宴座次',seating(false))+foldOut('门房工牌与旧报',passage('柳桥巷十七号 · 门房一名，领青布短褂一件。','旧报勘误后写着，守门的程阿福穿了本该由娘舅穿的长衫。'))+
 fields(formField('死者中缺席的人','姓名'),pick('job','生前差事',['少东家','更夫','女工','门房','郎中']),pick('seat','空椅席签',['井六','兰七','梅三','井七','竹五']))+submit('核验原簿');
 case 'deed':return tabsHTML('contract',['沈宅房契','竣工复测','换算笺'],[
 proofNote('民国九年　原件节录',passage('柳桥巷十七号，一进向河，北厢临井。墙内房屋共捌间，阔三丈，进深二丈，间间如一。回廊、井台另计，不入室内。','原契纸角有一处水痕，好像有人在这里按过湿手指。'),'沈宅旧契'),
 proofNote('竣工登记　第 302 号',table(['收购范围','面积 / ㎡'],[['复测总面积（含廊、井台）','476'],['室外回廊','24'],['井台','8'],['备注','另有房卡一枚，不入库']]),'改造后结算表'),
 proofNote('测绘组工作笺',passage('本地一平方丈折十平方米。差额项只报室内，陆地和水面不可混算。','技术员签名处被一张 302 水院房贴纸盖住。'))
 ])+formField('未交付室内面积 / ㎡','整数','answer','text','inputmode="numeric"')+submit('核算差额','Check')
 }
}
function chairSummary(){return arr('chairs').map((j,i)=>(i?'右手 ':'左手 ')+allNames[+j]).join('　')||'等候点名'}

const trueDates=['2021.08.21','2022.08.11','2023.08.29','2024.08.17','2025.09.05','2026.08.26'];
const galleryDates=['2025.08.06','2023.08.29','2021.08.21','2026.08.25','2022.08.11','2026.08.26','2024.08.17','2021.07.14','2025.09.05','2023.08.15','2024.09.17','2022.07.14'];
const women=['闻笛','陶青','江沅','罗瑛','许灯','丁禾'];
const things=['灯芯','玉扣','纸船','红穗','麦粒','竹叶'];
const profiles=[
 ['余香棉铺','2023 / 09 / 10','想请下游的人家帮着看一眼','沅沅说放完最后一只就回来。她把喜帖折成船，一张一张从柳桥这边丢到河里。第三天，打捞队把纸捞上来，一只都没湿。出门时她穿蓝布衫。'],
 ['小禾有两亩田','2026 / 08 / 28','寻找丁禾，二十七岁','我姐从乡下带了今年新打的第一把粮食，说拿来给我煮粥。我在旅店找着她丢下的布兜，底下还有几粒。警察说她没住过店。'],
 ['罗家外婆','2024 / 08 / 20','把包送来的人，再回来一趟','我给阿瑛缝的小包，口上是我嫁衣拆下来的绿扣子。摸起来凉，是整块玉磨的。谁把包挂在门上了？小姑娘在不在你那里？'],
 ['白汀乐社','2021 / 08 / 24','寻人 · 乐社笛手','闻老师的乐器还在盒里。她嫌演出时绳子总绞住袖子，所以把笛尾那截红丝解下来塞在口袋里。七月十四以后，没人再见她。'],
 ['一盏','2025 / 09 / 06','西街绣坊有没有人还醒着','灯灯替我值夜，拿一卷棉芯去换祠堂的油灯。一夜过去了，照理油都烧干了。我去看，那盏灯没点过。请帮忙找许灯。'],
 ['青竹画社','2022 / 08 / 13','陶青，你的画没签名','她只画竹，画到最后就从河边摘一片叶，夹进绣袋里当作记号。我把这页翻开一看，有一道水印，像个女人侧着身子站在里面。']
];
const stampTiles=['桂花','雨燕','折扇','梳子','平安锁','井栏'];
const courierRows=[['甲','桂花','井栏','竹巷 8 号'],['乙','雨燕','交讫','西街 14 号'],['丙','折扇','平安锁','南埠 2 号'],['丁','梳子','雨燕','纸坊街 71 号'],['戊','平安锁','桂花','老街 24 号'],['己','井栏','梳子','柳巷 17 号']];
const stitchBands=[['闻笛','红',2,'手去西门看山'],['陶青','白',3,'有人守暗灯时'],['江沅','红',4,'虞美人房东窗'],['罗瑛','白',2,'花影上墙洗月'],['许灯','白',4,'凉风背我来过'],['丁禾','红',3,'一别面前无路']];
const frequencies=[990,660,880,550];
function spectral(){
 return `<div class="fft" aria-label="从左到右四声风铃的峰值频率图">${[990,880,770,660,550,440].map((hz,r)=>`<div><span>${hz} Hz</span>${frequencies.map((p,j)=>`<i class="${p===hz?'loud':hz===440?'hiss':''}"></i>`).join('')}</div>`).join('')}<footer>CH · 01　　　0 s　　　 2 s　　　 4 s　　　 6 s</footer></div>`
}
function exposure(){
 const rgb=['r','g','b'].map(k=>Number(value(k,0))),dist=Math.abs(rgb[0]-6)+Math.abs(rgb[1]-3)+Math.abs(rgb[2]-8);
 return `<div class="glassplate" style="--light:${Math.max(.15,1-dist*.09)};--blur:${Math.min(dist*1.05,14)}px;--hue:${rgb[0]*25+rgb[1]*10+rgb[2]*5}deg">${img('town','被药水泡过的街景')}<div aria-live="polite">${dist===0?'门 后 有 井':dist<3?'门 ▧ 有 ▧':'░ ▒ ▓ ░'}</div></div>`
}
function combined(){
 const a=Number(value('shiftb',0)),b=Number(value('shiftc',0));
 const lull=active.id==='lullaby';
 const points=lull?[[2,5,8,11],[5,8,11,14].map(x=>x+a)]:[[3,8,14],[5,14,16].map(x=>x+a),[2,10,13].map(x=>x+b)];
 return `<div class="sample-grid">${points.map((set,i)=>`<div><b>${(lull?['风铃','回声']:['甲 · 主线','乙 · 井台','丙 · 暗房'])[i]}</b><span class="samples">${Array.from({length:18},(_,j)=>`<i class="${set.includes(j+1)?'peak':''} ${set[0]===j+1?'sync':''}">${j+1}</i>`).join('')}</span></div>`).join('')}</div>`;
}
function yearsScenes(q){
 switch(q.id){
 case 'dates':return proofNote('婚宴组 · 样片退库',passage('每年的礼期相同。管家说，去六场实拍，照片上都印了日期。把试妆和摆拍留在架子上。'))+
 foldOut('历书摘抄 · 七月朔日',table(['年份','七月初一对应阳历','记'],[['2021','8.08','白露前'],['2022','7.29','月末转八月'],['2023','8.16','七夕后有雨'],['2024','8.04','宜出行'],['2025','8.23','闰六月已过'],['2026','8.13','晚晴']])+caption('初一之后十三日为十四。七月、八月各有三十一天。'))+
 ordered('roll',galleryDates.map((t,i)=>img(['bride','ballroom','canopy','flower','bride','feast','flower','canopy','ballroom','feast','bride','canopy'][i],'', '','loading="lazy"')+`<em>${t}</em>`),6,'date-order')+submit('装回影集','Images');
 case 'seam':return proofNote('版主置顶 · 寻亲合集',passage('这六帖我都加了精华。搬站以后片子丢了，谁手上有当年的东西，请帮她们分好。去年夜里，六个账号一起亮了两分钟。'))+
 profiles.map(([person,day,title,story],i)=>foldOut(title,legacy(person+'　'+day,story)+legacy('管理员　'+(i+1)+' 楼','已收入白汀未结寻人档案。'))).join('')+
 fields(...women.map((n,i)=>pick('pack'+i,(2021+i)+' · '+n,things)))+submit('归还绣袋','Archive');
 case 'parcel':return proofNote('白汀车队 · 六笔代投',passage('总单从折扇铺出。交给下一户时在右边盖印，那一户把同一枚章盖在自己单子的左边。最后一笔请店家签字收下。'), '沿河驳运回单')+
 table(['联','发件印','到件印','经停'],courierRows)+caption('按车辆到站的次序，收齐左边的发件印。')+ordered('route',stampTiles)+pick('address','最后一处回邮地址',courierRows.map(t=>t[3]))+submit('登记回程');
 case 'knots':return scratch('绣坊小掌柜给六位家人的话',['红头从左，白头从右。数几个结，认第几个字。不要把红头和白头也当成字。','按六个人当年失踪的顺序缝好，替我把那行没发出去的话带给照相馆。'])+
 `<div class="stitches">${stitchBands.map(([n,c,k,line])=>`<div><span>${n}</span><span aria-label="${c}色 ${k} 个结" class="stitch ${c==='红'?'rouge':''}">${Array.from({length:k},()=>'<i></i>').join('')}</span><span class="stitchtext">${line.split('').map(ch=>`<span>${ch}</span>`).join('')}</span></div>`).join('')}</div>`+
 caption('绣线记号（从上到下）　红二、白三、红四、白二、白四、红三。')+formField('她们留下的话','六个字')+submit('拆信','MailOpen');
 case 'negative':return proofNote('旧店铺 · 冲洗登记',passage('周师傅把店面交给了儿子，旧网址也改了。儿子说，父亲有时会在网页的源文件里夹几句话，和以前把纸条藏在底片袋里一样。','照片只留了一份，旧柜的地址写在这间店的网页批注里。'))+
 foldOut('网页存底 · 旧版底稿',`<pre class="source">${esc('<address>白汀西街十四号</address>\n<!-- 柜台已撤，底片另存 -->\n<a href="#film">水印照相馆</a>\n<!-- 白汀摄影社 · 相册修复记录在 /#film/negative ；有人把第七格洗反了。 -->')}</pre>`)+formField('水印照相馆 · 店内地址','从 # 后面填起')+submit('前往旧柜','ArrowUpRight');
 case 'expose':return proofNote('水印 · 三色曝光条',passage('每格计两秒。先做红版一打秒，绿版比它少六秒；蓝版一次八秒，需重曝一次。三版正合，方能看见乳剂下的字。'))+
 `<div id="plate">${exposure()}</div><div class="channels">${[['r','红'],['g','绿'],['b','蓝']].map(([key,n])=>`<label><b>${n}</b><input type="range" min="0" max="10" name="${key}" value="${value(key,0)}" aria-label="${n}版曝光"><output>${value(key,0)}</output></label>`).join('')}</div>`+
 formField('显出的四个字','誊写题字')+submit('定影','Camera');
 case 'echo':return listen('chime','林家录音 04 · 06.5 s','风铃连着响了四声，各一秒。频率依次是 990、660、880、550 Hz。底噪从头到尾维持在 440 Hz。')+
 spectral()+foldOut('门楣下的五音刻度',table(['音标','宫','商','角','徵','羽'],[['簧片编号','1','2','3','4','5'],['实测 Hz','550','660','770','880','990']]))+
 formField('风铃留下的四位取照号码','按声音的先后排列','answer','text','inputmode="numeric"')+submit('回拨','Phone');
 case 'mix':return proofNote('水印 · 线路检查',passage('在校时脉冲之后，主线会先响一声。把每轨的第一个亮点对上，再判断哪路副线先收到了那一声。','甲为原始信号，不计回声。每把一条副轨向前移动一格，偏移记作 -1。'))+
 `<div id="waves">${combined()}</div>`+stepper('shiftb','乙轨偏移',-4,4)+stepper('shiftc','丙轨偏移',-4,4)+pick('place','最先响起回声的副线',['井台','暗房','同时响起'])+submit('同步分轨','AudioLines');
 case 'album':return scratch('相机维修记录',['玻璃片上那四个字，指的是喜房旧门和水井。那口井早被填平了。三脚架只能摆在实地上，四张里偏有一张拍自不该有人的地方。'])+
 formField('取照号','风铃留下的四位数','answer','text','inputmode="numeric"')+btn('load-film','提取相片','Images','outline')+
 `<div id="album-contact" ${value('answer')==='5241'?'':'hidden'}>${flight('photo',['甲 · 院门外的街道','乙 · 床里望向院子','丙 · 圆井沿上一圈俯视的人脸','丁 · 席间的花'].map((t,i)=>`<div class="anglepic scene-${i}">${img(['town','room','court','feast'][i],t)}${i===2?wellScene():''}</div><em>${t}</em>`))}
 ${pick('place','异常照片的拍摄位置',['井底','厅门','西街','婚床'])}${submit('交给文献馆','ArrowUpRight')}</div>`
 }
}
function wellScene(){
 return `<div class="well-scene">${Array.from({length:9},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div>`
}
