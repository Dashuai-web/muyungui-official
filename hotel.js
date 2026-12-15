'use strict';
const badge=`<svg viewBox="0 0 62 58" class="brand-mark" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M7 34C2 15 20 3 31 3s29 12 24 31M14 39v-8m34 8v-8M19 28C12 31 8 30 3 26c11 2 21-5 28-14 7 9 17 16 28 14-5 4-9 5-16 2H19zM4 40h54M8 44h46M18 48c10-4 16 5 27 0M24 53c7-2 9 2 15 0M11 32h40M20 32v7m7-7v7m8-7v7m7-7v7M31 9v5"/></svg>`;
const logo=()=>`<a href="#hotel" class="brand" aria-label="暮云归酒店 首页">${badge}<span>暮云归酒店<small>MU YUN GUI HOTEL</small></span></a>`;
const navItems=[['hotel','首页'],['about','酒店概览'],['rooms','客房与套房'],['dining','餐饮'],['weddings','婚礼与宴会'],['guide','在地体验']];
const hotelNav=()=>navItems.map(([url,name])=>a(url,name,route()===url?'here':'',null)).join('');
function header(clear=false){
 return `<header class="hotel-head ${clear?'transparent':''}">${logo()}<nav aria-label="主导航">${hotelNav()}</nav><div class="hotel-actions">
 ${btn('sound',state.sound?'关闭环境声':'开启环境声',state.sound?'Volume2':'VolumeX','i-btn sound-button')}
 ${state.started?btn('journal','手记','NotebookPen','book-btn'):a('member',icon('UserRound')+'<span>会员中心</span>','member',null)}
 ${a('book','立即预订','head-book',null)}
 ${btn('menu','站点导航','Menu','i-btn burger')}
 </div></header>`
}
function hotelMenu(){
 sheet('暮云归酒店',`<nav class="moblinks">${hotelNav()}${a('invite','电子请柬')+a('book','客房预订')+a('member','会员中心')}${btn('settings','声音与存档','Settings2','link')}</nav>`,'mobilemenu')
}
function foot(){
 return `<footer class="hotel-foot"><div class="shell"><div class="foot-top"><div>${logo()}<p>${icon('MapPin',16)} 江南 · 白汀古镇　柳桥巷十七号</p></div>
 <div class="foot-nav"><div><b>入住</b>${a('rooms','选择客房','',null)+a('book','预订查询','',null)+a('member','会员中心','',null)}</div><div><b>欢聚</b>${a('weddings','婚宴礼遇','',null)+a('invite','电子请柬','',null)+a('film','水印照相馆','',null)}</div><div><b>联系</b>${a('inn','回澜旅业','',null)+a('shift','员工通道','',null)}${btn('concierge','礼宾服务',null,'link')}</div></div></div>
 <div class="foot-end"><span>© 2027 MU YUN GUI HOTEL · 白汀</span>
 ${btn('settings','作品说明与存档','Settings2','link')}<span>虚构互动作品 · 无真实交易</span></div></div></footer>`
}
const slides=[
 ['court','水院暮色','暮云归酒店','于一方水院，候一人归来','白汀古镇 · 水院夜景'],
 ['room','水院大床房','临水而居','推窗见绿，隔帘听雨','水院 · 庭景客房'],
 ['feast','花园宴席','庭院婚礼','落座花影，举杯良辰','长庭 · 私享宴席']
];
let slide=0;
function slideCopy(n){
 const deep=done('hours')&&n===0;
 return `<div class="hero-label"><i></i>${deep?'柳桥巷 · 十七号':'中国 · 江南 · 白汀古镇'}<i></i></div><h1>${deep?'沈家大院':slides[n][2]}</h1><p>${deep?'三十七位宾客，恭候您入席':slides[n][3]}</p>`
}
function changeSlide(n){
 slide=(n+slides.length)%slides.length;
 $$('.hero-image').forEach((el,i)=>{el.classList.toggle('current',i===slide);el.setAttribute('aria-hidden',String(i!==slide))});
 $$('.slide-tick').forEach((el,i)=>el.classList.toggle('lit',i===slide));
 $('.hero-type').innerHTML=slideCopy(slide);$('.hero-number').textContent=pad(slide+1);$('.slide-caption').textContent=slides[slide][4]
}
const sedan=()=>`<a class="red-letter" href="#${state.started?resume():'invite'}" aria-label="${state.started?'继续调查':'查收电子请柬'}"><span class="envelope"><span class="envelope-lines"></span><span class="fold"></span><span class="wax">囍</span><strong>${state.started?'接续手记':'电子请柬'}</strong><span class="cord"></span></span></a>`;
function homeHotel(){
 return `<div class="hotel">${header(true)}
 <main><section class="hero" aria-label="酒店画廊">
 <div class="hero-stack">${slides.map(([name,alt],i)=>img(name,alt,'hero-image '+(i===slide?'current':''),i?'fetchpriority="low"':'fetchpriority="high"')).join('')}</div>
 <div class="hero-type" aria-live="polite">${slideCopy(slide)}</div>
 ${sedan()}
 <div class="bottom-hero"><div class="slide-tool">
 ${btn('prev-slide','上一张','ChevronLeft')}
 <span class="hero-number">${pad(slide+1)}</span><div class="slide-lines">${slides.map((s,i)=>btn('slide','第 '+(i+1)+' 张',null,'i-btn slide-tick '+(slide===i?'lit':''),'data-index="'+i+'"')).join('')}</div><span class="slide-count">03</span>
 ${btn('next-slide','下一张','ChevronRight')}</div>
 ${btn('down','下移至预订','ArrowDown','i-btn downward')}
 <div class="slide-caption">${slides[slide][4]}</div></div></section>
 ${reserveStrip()}
 <div class="shell"><section class="opening" id="about"><div class="opening-photo">${img('room','木饰客房通向独立水院','','loading="lazy"')}<span>01　/　水院</span></div><div>
 <div class="eyebrow">关于暮云归　 /　 THE HOTEL</div>
 <h2>一座旧宅，<br>三进江南。</h2><p>过了柳桥，沿石板路向河埠走。门廊尽头的灯影，就是暮云归。白汀沈氏旧宅在 2019 年重新开门，留下三进院落、一池水和三十六间客房。</p>
 ${a('about','走进酒店','text-link','ArrowRight')}</div></section></div>
 <section class="experience"><div class="shell"><div class="eyebrow">留在白汀　 /　 STAY WITH US</div><h2>在暮云归的一天</h2><div class="photos">${[
 ['rooms','room','住进水院','夜雨落在芭蕉叶上'],['dining','breakfast','白汀早茶','趁竹笼还冒着热气'],['weddings','feast','小院喜宴','把好日子留在老宅']].map(([r,im,title,note])=>`<a href="#${r}">${img(im,title,'','loading="lazy"')}<span>${title}${icon('ArrowUpRight')}</span><p>${note}</p></a>`).join('')}</div></div></section>
 <section class="guestbook shell"><div class="eyebrow">宾客手札　 /　 GUESTBOOK</div>${reviews()}</section></main>${foot()}${btn('concierge','联系礼宾','MessageCircle','i-btn floating-service')}</div>`
}
const reviews=()=>`<blockquote>「雨很大。走廊里每隔几米就有一把伞，回来的时候，伞竟然都干了。」</blockquote>
 <div class="review-meta">周女士　 ·　2027 年 5 月　 ·　水院大床房</div>
 <details class="hotel-detail"><summary>更多宾客手札 ${icon('Plus')}</summary>
 <p>许女士　/　2025 年 9 月</p><p>白瓷杯请收走。小灯她不喝茶，也不用给她留位置。我们来了六个大人，照片里为什么站了七个人？</p>
 <p>前厅回复　/　您的来信已转至婚宴组处理。请凭原请柬到相馆复核。</p>
 ${done('dates')?a('chat/seam','她还在论坛留过一段话'):a('invite','查看电子请柬')}</details>`;
let stay={inside:'2027-08-14',outside:'2027-08-15',persons:2,count:1};
const formatStay=str=>{const [y,m,d]=str.split('-');return y+' 年 '+m+' 月 '+d+' 日'};
function reserveStrip(){
 return `<section class="booking-band" aria-label="查询客房"><div class="booking" id="booking">
 ${[['inside','入住日期','CalendarDays'],['outside','离店日期','CalendarDays'],['count','客房及宾客','Users']].map(([key,label,ic])=>`<button class="stay-choice" data-act="stay" data-key="${key}">${icon(ic,23)}<span><small>${label}</small><b>${key==='count'?stay.count+' 间客房，'+stay.persons+' 位宾客':formatStay(stay[key])}</b></span>${icon('ChevronDown',16)}</button>`).join('')}
 ${btn('search-stay','查询空房','Search','solid reserve')}</div></section>`
}
const dayAfter=(str,days=1)=>new Date(new Date(str+'T00:00:00Z').getTime()+days*86400000).toISOString().slice(0,10);
function stayChoose(key){
 const count=key==='count';
 sheet(count?'客房及宾客':key==='inside'?'入住日期':'离店日期',
 count?`<div class="count-pickers">${[['count','客房'],['persons','宾客']].map(([k,n])=>`<div><span>${n}</span>${btn('less','减少'+n,'Minus','i-btn','data-count="'+k+'"')}<b id="num-${k}">${stay[k]}</b>${btn('more','增加'+n,'Plus','i-btn','data-count="'+k+'"')}</div>`).join('')}</div>${btn('accept-count','确认','Check','solid')}`:
 `<form id="staydate"><label class="field">客房日历 · 2027<input name="date" type="date" value="${stay[key]}" min="2027-01-01" max="2027-12-31" required></label><input name="which" type="hidden" value="${key}"><button type="submit" class="solid">${icon('Check')} 确认日期</button></form>`,'staydesk')
}
function adjustStay(key,d){stay[key]=Math.max(1,Math.min(key==='count'?4:8,stay[key]+d));$('#num-'+key).textContent=stay[key]}
function refreshStay(){closeDesk();const band=$('.booking-band');if(band)band.outerHTML=reserveStrip()}
function searchStay(){
 if(stay.inside>=stay.outside){notify('离店应晚于入住日期。');return}
 if(stay.persons<stay.count||stay.persons>stay.count*2){notify('每间客房可接待一至两位宾客。');return}
 if(state.started&&stay.inside==='2027-08-14'&&stay.outside==='2027-08-15'&&stay.persons===1&&stay.count===1){
 if(!done('calendar'))finish('calendar');else go('hotel/calendar');return
 }
 const nights=Math.round((Date.parse(stay.outside)-Date.parse(stay.inside))/86400000);
 sheet('可订客房',`<p>${formatStay(stay.inside)} 起　·　${nights} 晚　·　${stay.persons} 位</p>${stay.inside<='2027-08-14'&&stay.outside>='2027-08-15'?`<div class="proof"><h3>婚宴包场</h3><p>8 月 14 日晚，女方只预留了单人入住的担保房。</p>${a(state.started?'hotel/calendar':'invite','婚宴专属查询')}</div>`:
 roomList.map(([im,title,desc,price])=>`<div class="rate">${img(im,title)}<span>${title}<small>合计 ￥${price*stay.count*nights}</small></span>${btn('hold','选房',null,'outline','data-room="'+title+'"')}</div>`).join('')}<small>仅供故事体验，无需付款。</small>`,'rates')
}
const roomList=[['room','水院大床房','独享小院 · 42 平方米',1680],['studio','听雨庭景房','东廊二层 · 36 平方米',1380],['suite','归云套房','独立会客厅 · 78 平方米',2680]];
const sections={
 about:['酒店概览','白汀古镇 · 柳桥巷十七号','court','暮云归，旧院新客','旧宅是三进的格局。临街一面做了茶室，过一重月洞门是前台，穿过深进的回廊，便到了客人住的水院。逢雨天，门房替每位客人备一把黑柄伞。','原址为沈宅，院中最早的门牌可追溯到 1927 年。回澜旅业从 2016 年起接手修缮，经三年整备，于 2019 年仲夏开业。','inn','回澜旅业 · 改造档案'],
 rooms:['客房与套房','三进庭院 · 三十六间客房','room','与水院只隔一扇窗','木色、棉麻、白瓷。每间房保留手工雕过的窗框，庭院房能听见檐下的风铃。','客房入住 15:00 后，次日 12:00 前离店。婚宴贵宾可凭请柬登记。','tour','全景看房'],
 dining:['餐饮','从晨茶到晚席','breakfast','柳桥茶室','清晨六点，第一笼汤包刚好出锅。去码头看过早市的客人，喜欢带一把刚剥的莲子过来，交给周师傅煮粥。','早茶 06:00 至 10:30　／　午市 11:30 至 14:00　／　晚市 17:00 至 21:00。私宴当晚，散客席移至西厢。','weddings','长庭宴会厅'],
 weddings:['婚礼与宴会','长庭 · 水院 · 白汀厅','feast','为两家人，留一座院子','从迎亲到合卺，婚礼管家会提前一天为送亲的家人留宿。十七号院可以包场，一桌至四桌，最多三十七位。','本季婚宴将于七月十四傍晚开席。请柬上的照片由西街水印照相馆承印，席间原片由家属凭回执领取。','invite','查收我的请柬'],
 guide:['在地体验','白汀古镇 · 缓步入巷','town','柳桥以西','雨停时，从门外的小巷穿过去，八分钟就到石桥。相馆是西街开门最晚的一家铺子，门口的风铃挂得很低。','过了水埠是地方文献馆。民国旧报每周日开放阅览，展厅里还留有一口迁来的井。','news','白汀晚报 · 数字馆藏'],
 book:['预订客房','白汀古镇 · 暮云归酒店','studio','宾客礼遇','所有房价包含双人早茶、码头接送及在地体验。婚宴包场日，部分房型仅向受邀家属开放。','','invite','婚宴宾客入口']
};
function hotelPage(r){
 const [title,sub,pic,h,p1,p2,more,l]=sections[r];
 return `<div class="hotel">${header()}<main><section class="subhero">${img(pic,title)}<div><small>${sub}</small><h1>${title}</h1></div></section>
 ${r==='book'?reserveStrip():''}<div class="shell text-body"><div class="eyebrow">白汀　 /　 MU YUN GUI</div><h2>${h}</h2><p>${p1}</p><p>${p2}</p>
 <div class="button-line">${a(more,l,'solid','ArrowUpRight')+btn('concierge','联系礼宾','MessageCircle','outline')}</div></div>
 ${['rooms','book'].includes(r)?`<section class="experience"><div class="shell photos">${roomList.map(([im,name,desc,rate])=>`<a href="#${r==='book'?'rooms':'book'}">${img(im,name)}<span>${name}${icon('ArrowUpRight')}</span><p>${desc} · ￥${rate} 起</p></a>`).join('')}</div></section>`:''}
 ${r==='weddings'?`<div class="shell gallery">${img('ballroom','白汀厅')+img('flower','宴席花艺')}</div><section class="shell guestbook">${reviews()}</section>`:''}
 ${r==='about'?`<div class="shell gallery">${img('town','雨天的古镇')+img('hills','白汀山野')}</div>`:''}</main>${foot()}</div>`
}
function member(){
 return `<div class="hotel">${header()}<main class="shell text-body member-view"><div class="eyebrow">云归会　 /　 MEMBERSHIP</div><h1>${state.started?'林秋':'宾客中心'}</h1>
 ${state.started?statLine()+`<h3>受邀行程</h3><p>林晚女士婚宴 · 女方家属 · 1 位　${done('guest')?'已确认送亲':'待确认'}</p>${a(resume(),'继续调查','solid','ArrowRight')+btn('journal','手记','NotebookPen','outline')}`:`<p>您有一封婚宴请柬，收件人「林秋」。</p>${a('invite','打开请柬','solid','MailOpen')}`}
 <hr><h3>我的订单</h3><p>${done('calendar')?'2027.08.14　水院 · 由林晚女士担保':localHold()||'暂无普通住房订单'}</p>${a('book','查询客房')}</main>${foot()}</div>`
}
let hold='';
function localHold(){return esc(hold)}
function concierge(topic){
 const posts={cancel:'取消婚礼须凭女方亲属的桌签。请出示白汀厅的派位单。',place:'沿柳桥巷走到十七号，到门口请把伞交给值夜人。',room:'水院的婚宴担保房，留给前一天独自抵达的送亲客。',old:'本酒店没有北厢。北厢仅限内部人员使用。'};
 sheet('礼宾服务',`<div class="message-box"><small>前厅 · 在线</small><p>您好，这里是暮云归酒店。有什么可以为您效劳？</p>
 ${topic?`<p>${posts[topic]}</p>`:''}</div>
 <div class="concierge-list">${[['room','婚宴客人怎么住？'],['place','怎么到酒店？'],['cancel','我要取消婚礼。'],...(done('deed')?[['old','我想去北厢。']]:[])].map(([id,l])=>btn('tell',l,null,'outline','data-topic="'+id+'"')).join('')}</div>
 ${a(topic==='cancel'&&ready(records.guest)?'invite/guest':state.started?resume():'invite',topic==='cancel'&&ready(records.guest)?'出示桌签':'查看我的请柬与行程')}`,'service')
}
