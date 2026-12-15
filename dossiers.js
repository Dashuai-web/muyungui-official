'use strict';
// Each dossier is shared by the issuing office and the investigator's notebook.
const inquiries=[
 ['address',0,'home','给林晚的第一封信','guest','查清寄信人究竟在哪一天、从哪一个柜台寄出了这封请柬。','请柬从水印照相馆的相纸柜发出，寄出的那天下午，我还在给姐姐挑遗照。','先查门市轮班，再看邮票。只有带平信票和断齿戳的那封信需要保留。|平信八角。断齿戳是三班用的，查 4 月 17 日那班的柜台轮值，找出相纸柜。|选存底丁，柜台选相纸柜，输入 0417。','print'],
 ['balance',1,'invite','不要让她付两次钱','missing','从婚宴收礼簿里退回三笔不该由新娘掏的钱。找到其中被改过的户名。','有人在给死者记人情账。三张票号接起来叫「林晚还」，末一个字总是湿的。','先算三桌实收。原簿从未记录代收和撤单，折色按钱庄水牌。|梅、竹、井的实收各为 9、14、7。每桌各有一条符合这个数的白联。|按梅、竹、井依次选③林、⑥晚、②还。对照字契，原户名选祝小满。','deed'],
 ['service',2,'shift','走廊的脚印','cards','排查北廊四扇门。哪一扇门从里面上了锁，钥匙却在另一个房间？','墙上的门牌装反了。四间屋里，只有喜房里的人需要从另一间屋出门。','用更夫走廊图把东西方向还原，再用钥匙袋签名分配去处。|从东往西是梅、井、竹、莲。掉包的是井和莲。锁是从内扣上的，门牌却仍是莲。|从西往东排莲、竹、井、梅。选莲门，钥匙在井门。','dates'],
 ['wishes',3,'chat','六张返还联','knots','找到绣坊收到的六张明信片，按她们寄出的次序读还愿词。','六个人写的是同一封话。「不要让宅回家」。想回门的一直是这栋房子。','请看返还联上的时刻、寄信人的信物，以及水印暗格的针号。|按同一日内的投递顺序重排，把针号当成每句从左往右的字位。寄出和收到是两个顺序。|按灯芯、玉扣、麦粒、红穗、纸船、竹叶排列，读出「不要让宅回家」。','negative'],
 ['shutters',4,'film','第七格没洗出来','album','恢复暗房旧遮片。三个旋钮独立转动，使退潮旧照的三个定位孔对齐。','船上的花轿只是一块竖起来的玻璃。轿中人的脸，都是暗房洗进去的。','先看冲印日记里窗、月、船的方位，再看冲印架上各圈的零位，八格算一周。|外圈把窗从东移到北，中圈把月从西南移到东，内圈把船从西移到南。|每次转 45°。从零开始，外圈逆时针 2，中圈逆时针 3，内圈逆时针 2。题字是「借影」。','name'],
 ['crossing',5,'archive','那晚还有一条船','case','比对夜航票和水位，找到祝小满穿过水道的唯一时段。','小满坐的那条船只载走了她，沈家借来的三十七盏喜灯，都被留在水面上。','先用潮表划掉水深不足和太高的时段，再看守更人要在哪一岸开门。|水位要在 5 到 7 尺之间，包含两端。暗房到渡埠要 18 分钟，检票前须留 2 分钟。|选丑初二刻的丙船，船牌辛巳，01:30 开船，出井时间为 01:10，填 0110。','call'],
 ['doorplate',6,'home','把门牌从照片里拿出来','ledger','要让婚车认错路，先拆下贴在七张照片上的假门牌。','第七次回门只差我应一声。姐姐用旧门牌遮住了我们的家，直到我能自己作出选择。','末次翻拍把整卷左右颠倒。按照片边码从大到小取字，每片在字表中占一个坐标。|坐标先读楼、后读户。标着两点的照片作废，背签角的红点才是依据。|依次选 9、8、7、6、4、2、1，填「各人自有归家路」。','unseal']
];
for(const [id,n,place,title,pre,lead,proof,hints,before] of inquiries){
 const q={id,n,site:place,title,needs:[pre],lead,proof,hints:hints.split('|'),minutes:6,side:false,investigation:true};
 const put=(items)=>items.splice(items.findIndex(x=>x.id===before),0,q);
 put(trail);put(mainLine);records[id]=q;records[before].needs.push(id);
 if(id==='shutters')records.lamp.needs.push(id);
 if(id==='crossing')records.doors.needs.push(id)
}
const doclib=Object.create(null);
function doc(q,site,code,title,memo,body){
 (doclib[q]??=[]).push({q,site,code,title,memo,body})
}
function initDossiers(){
doc('address','news','邮 · 14','西街代寄价目表','白汀邮讯 · 2024 年 3 月','<p>镇内平信每封八角。贺卡一元，外埠信笺一元二角。代贴邮票用整枚，不补差价。</p><p>西街相馆兼办代寄，第一班用圆日戳，第二班用双圈，第三班用断了右下角的旧戳。第三班的戳只用了两天就停了。那之后还有人接到一样的信，邮局一概退回。</p>'+scratch('原信封上撕下的角',['「平信」两字还在，圆圈的右下角少了一截。投件日和照片放大日相同。']));
doc('address','film','水印 · 0416','洗印部的差事','2024 年 4 月 16 日 · 周师傅','<p>林家下午来选片，说还要把合影拿去放大。手足两人本来挨在一起，一剪开，看着都像少了一只肩膀。我答应第二天下午放大好。</p><p>明天柜台轮班按这张表，邮戳不能借。打烊后相纸柜的信箱我来清。</p>'+table(['日期','一班','二班','三班'],[['4 月 16 日','收片柜','相纸柜','装裱柜'],['4 月 17 日','装裱柜','收片柜','相纸柜'],['4 月 18 日','相纸柜','装裱柜','收片柜']]));
doc('address','invite','W-07','退信底联','邮寄组 · 未销账','<p>送亲人地址不在册。只登记邮资与邮戳，收件人那一格全都写着「弟弟」。</p>'+table(['底单','邮资','戳印','盖戳日'],[['甲','八角','双圈','放大当日'],['乙','一元','断齿','放大当日'],['丙','八角','断齿','放大次日'],['丁','八角','断齿','放大当日'],['戊','一元二角','单圈','放大前日']])+'<p>我拆过这封信。纸里还有一股暗房里那种酸味。</p>');
doc('balance','archive','收 · 1927','收礼人的墨账','账房 · 过门那日',table(['桌','红封（元）','银角（枚）','撤回（元）','代收（元）'],[['梅','8','6','2','3'],['竹','11','8','1','2'],['井','6','4','1','1'],['兰','10','2','0','0']])+passage('银角要另折，红封里头包含撤回的部分。替街坊代收的款子没进红封，不能再算进来。兰桌是家里人，不退。'));
doc('balance','news','告 · 27','白汀钱庄今日水牌','七月十四 · 兑付',passage('今日银角二枚当现洋一元，凭票即兑。自十五日午时起，每三枚方折一元，旧票过期作废。','附沈宅账房托告。昨日有三张女家礼条被人改名。退礼务必按梅、竹、井桌次各取一张，以收讫数为准。'));
doc('balance','inn','旧账 · 丙','收购清点中的第十五个纸袋','回澜收购办公室 · 2016',passage('旧票当中有三张压在玻璃框下，原户名只剩最后一个「满」字。旁边垫着三绺头发。我们到时屋里没有风，头发却不断往门外飘。','原户籍存根仅三人，祝来喜、林晚、祝小满。原件失主一栏由档案馆代填。'));
doc('service','inn','测绘 · 11','修缮工沿廊测记','北厢内景 · 2017',passage('图纸上左为西，右为东。走廊正北有四扇门，门上有木刻。梅在东头，井与梅相邻。竹在井的西面，跟井共用一根门框。莲香最重的那一间靠水。','四扇门背后的铜牌，每次拍完都要记得复原。这是周四娘的吩咐。'));
doc('service','chat','旧帖 · 209','我替他们擦了一下午门牌','弄堂口老彭　2019 / 07 / 14',legacy('楼主','干到一半我走开了五分钟。回来门缝里卡着一张纸，四个钥匙袋中只有井袋和莲袋底下湿，里面的东西互换了位置。')+legacy('2 楼　羽毛掸子','我去过，贴过封条的门就一扇。在走廊西头，封纸从屋里贴上去的。')+legacy('3 楼　楼主','你怎么知道从里面贴？')+legacy('2 楼　羽毛掸子','我贴的。'));
doc('service','shift','夜审 · 锁','房务检查表','前厅 · 夜签',passage('袋名按保管铜钥匙的房间记。钥匙原先各放在本门的袋里。封门后，门名不变，两个袋里的钥匙有人掉过包。','禁开那间屋的封条一直没破。今晚拿一把油纸伞过去，替里面的人挡一下水。'));
doc('wishes','film','印件 · 06','绣坊委托印件','周师傅 · 返还联',table(['片尾图','时刻','针号'],[['竹叶','18:20','5'],['纸船','17:56','3'],['红穗','16:40','2'],['灯芯','10:16','4'],['麦粒','15:09','3'],['玉扣','11:42','2']])+passage('同是今天投了邮，六张相纸一角各被针扎过几次。她们一直说「别数标点，别读我们名字」。'));
doc('wishes','chat','寻 · 824','我把退件翻过来看了','一盏　2027 / 08 / 13',legacy('一盏','我在邮局分过一次信。退回来时每张都还是灌满水的。我把它们挨着摊开，字一会儿就冒出来了。')+table(['签名','返还联背面'],[['闻笛','古宅夏夜灯未明'],['江沅','扁舟回到岸上来'],['陶青','竹影落谁家窗前'],['丁禾','且慢让她系红绸'],['许灯','今宵灯不照远山'],['罗瑛','谁要白玉换红衣']]));
doc('wishes','archive','民 · 数绣','口述 · 以针寄字','许婆婆，白汀西街',passage('小姑娘们寄话不肯让婆家晓得，便用绣线打眼。扎几针，数第几个字。打头那个字也要数。','庚帖都写时辰。她们说，不能单看名字，也不能照哪年出嫁来排，得问到她们在同一天谁先把信交了出去。'));
doc('shutters','home','林晚 · 2024','三圈分别刻了什么','林晚写给相馆的语音草稿',passage('镜片的外面那一圈是窗，中间是月，里面是过河的船。八道小槽，转一次走四十五度。','我把窗扣在正北，月照正东，船停正南。没有冲洗完就下班了，你替我再弄一遍。','不是风吹动了轿帘。那块东西比玻璃还硬。'));
doc('shutters','film','修 · 第七格','转盘维修记录','设备登记 · 停用前最后一晚',passage('归零时，从正面看，外圈的窗在东，中圈的月在西南，内圈的船在西。零位不是正北。','三个定位孔同时见亮，才能读到漏光的字。水平拿住，北向上，东在右手。'));
doc('crossing','news','水文 · 11','夜潮日记','民国十六年八月十一日夜 · 西埠',table(['井底水位','00:10','00:40','01:10','01:40'],[['尺','9','6','5','3']])+passage('夜里水道只能容一船。五尺以下，船底会擦着井石。七尺以上，人的头就出不了洞。','午夜后每半小时一记。以离开井底的时刻为准。'));
doc('crossing','shift','轮 · 西','闸口值守','旧渡口代收箱',passage('单日夜里只开西闸，双日只开东闸。依过夜前那天的阳历算。米行掌柜留过话，看到湿衣服的姑娘，要给她留一把桨。','沈宅逃生路线要从水道到渡埠，花十八分钟。上船检票另留两分钟，前后分毫不差。'));
doc('crossing','archive','船 · 旧票','夜航表原件','白汀老渡口',table(['班次','船牌','开船','靠岸'],[['甲','乙未','00:30','西闸'],['乙','丙午','01:00','东闸'],['丙','辛巳','01:30','西闸'],['丁','甲申','02:00','东闸']])+passage('八月十一日当值。过夜后的丑初为一点整，每一刻为十五分钟。'));
doc('doorplate','invite','跟拍 · 返','相片边缘的标记','礼成后归档 · 第七卷',table(['边码','门牌','红点'],[['1','一楼一户','一'],['2','二楼三户','一'],['3','三楼一户','二'],['4','三楼三户','一'],['5','一楼二户','二'],['6','二楼二户','一'],['7','二楼一户','一'],['8','一楼三户','一'],['9','三楼二户','一']])+passage('一颗红点才是老底片。两颗的只是新人彩排补拍。'));
doc('doorplate','inn','档案 17','门牌更换对照','回澜 · 归档前原貌',table(['楼号','一户','二户','三户'],[['三楼','离','各','归'],['二楼','自','有','家'],['一楼','路','喜','人']])+passage('柳桥巷旧址拆牌，所换字样为家训。先按楼号认行，后按户号找列。原来直接挂在门外，七块连成一句。'));
doc('doorplate','film','第 7 卷','退片机的说明','老周留下的铅印单',passage('连片向左送入，按快门先拍第一格，最后才到九。退卷正好相反，最后拍的一张要最先还给客人。标着试机的要抽掉，剩下的按原次序装袋。','我把字表的正反面一起印下来时，听到门口有人说「到了，别送了」。'));
}
initDossiers();

const sourceKey=(id,i)=>id+'-'+i;
const readDoc=(id,i)=>state.heard.includes(sourceKey(id,i));
const sourceURL=(id,i)=>doclib[id][i].site+'/source/'+id+'/'+i;
function readList(q){
 const ds=doclib[q.id];if(!ds)return'';
 return `<div class="source-directory"><div class="stamp">来往的原件　·　已夹入 ${ds.filter((_,i)=>readDoc(q.id,i)).length} / ${ds.length}</div>${ds.map((paper,i)=>`<a href="#${sourceURL(q.id,i)}">${icon(readDoc(q.id,i)?'BookMarked':bureaus[paper.site][3],21)}<span><small>${bureaus[paper.site][0]}</small>${paper.title}</span>${icon('ArrowUpRight',17)}</a>`).join('')}</div>`
}
function originals(q){
 const ds=doclib[q.id];if(!ds)return'';
 const found=ds.map((doc,i)=>readDoc(q.id,i)?foldOut(doc.title,doc.body):'').join('');
 return found?`<div class="pressed-papers"><small>手记里的夹页</small>${found}</div>`:''
}
function signedSource(k,id,num){
 const q=Object.hasOwn(records,id)?records[id]:null,doc=doclib[id]?.[num];
 if(!doc||!q||!ready(q)||k!==doc.site)return locked();
 if(!readDoc(id,num)){state.heard.push(sourceKey(id,num));save()}
 const ds=doclib[id];
 return `<div class="bureau ${bureaus[k][2]}">${siteNav(k)}<main class="source-view">
 <div class="source-back">${a(leadPath(q),'回到「'+q.title+'」','link','ArrowLeft')}${btn('journal-notes','记一笔','Pencil','link')}</div>
 <article><div class="file-kicker">${doc.code}</div><h1>${doc.title}</h1><p class="source-by">${doc.memo}</p>
 <div class="source-leaf">${doc.body}</div>
 <div class="source-back"><small>${icon('BookMarked',16)} 已夹入手记</small>${a(leadPath(q),'返回核对','jump','ArrowRight')}</div></article>
 <div class="more-files">${ds.map((p,j)=>j===num?'':a(sourceURL(id,j),p.title,'rail-go')).join('')}</div>
 </main></div>`
}
function rings(){
 const pos=['北','东北','东','东南','南','西南','西','西北'];
 const keys=['rim','mid','core'],names=['窗','月','船'],dirs=[2,5,6];
 const all=keys.map((k,i)=>(Number(value(k,0))+dirs[i]+8)%8);
 return `<div class="lens"><div class="iris">${keys.map((k,i)=>`<div class="iris-orbit o${i}" style="--rot:${all[i]*45}deg"><b>${names[i]}</b></div>`).join('')}<span>${all.join('')==='024'?'借影':'·　·'}</span></div>
 <div class="wheel-panel">${keys.map((k,i)=>`<div>${btn('turn-lens',names[i]+'逆时针','RotateCcw','i-btn',`data-key="${k}" data-direction="-1"`)}<span>${['外圈','中圈','内圈'][i]} ${names[i]} · ${pos[all[i]]}</span>${btn('turn-lens',names[i]+'顺时针','RotateCw','i-btn',`data-key="${k}" data-direction="1"`)}</div>`).join('')}${btn('zero-lens','归零','RefreshCw','link')}</div></div>`
}
function detective(q){
 const links=readList(q)+originals(q);
 const dispatch={
 address:()=>proofNote('旧手机 · 寄件通知',telex(['未知号码','林秋'],[[0,'请代我取一下西街那封退信。'],[1,'这些日子你在什么地方？'],[0,'离你很近。只隔着一张纸。']]))+links+fields(pick('mail','退信存底',['甲','乙','丙','丁','戊']),pick('office','经手柜台',['收片柜','相纸柜','装裱柜']),formField('寄出月日','四个数字','answer','text','inputmode="numeric"'))+submit('签领退信','MailOpen'),
 balance:()=>scratch('婚宴收礼处 · 差额退还',['收据上的姓被刮了，剩下的字只能在底联里找。请按钱庄托告的规矩，各桌只抄一张对应实收金额的白联。'])+links+ordered('bills',['① 竹 · 13 元 · 待','② 井 · 7 元 · 还','③ 梅 · 9 元 · 林','④ 井 · 8 元 · 行','⑤ 梅 · 12 元 · 月','⑥ 竹 · 14 元 · 晚'],3)+pick('account','原户名',['祝来喜','祝小满','林晚'])+submit('冲销三张白联','FileText'),
 service:()=>scratch('夜审 · 走廊地图',['当晚的照片冲印反了。请在下面把门上的四种雕花从西向东排正，再把封条与钥匙对上。'])+links+ordered('carving',['梅','井','莲','竹'],4,'brass')+fields(pick('door','哪扇门贴了里面的封条',['梅门','井门','竹门','莲门']),pick('keyplace','开门的钥匙在哪间',['梅门','井门','竹门','莲门']))+submit('复查走廊','KeyRound'),
 wishes:()=>legacy('版主 · 2019 年注册','今天我收到一包东西。里面写着的那些话，隔着几十里水路，竟然全连得上。')+links+caption('把六枚信物按当天寄信的次序放回去，再拼出她们的原话。')+ordered('souvenir',things)+formField('还愿词','六个字')+submit('寄回原话','Send'),
 shutters:()=>links+`<div id="lens-mount">${rings()}</div>`+formField('对光看到的题字','两个字')+submit('修复影像','Camera'),
 crossing:()=>links+fields(pick('ferry','夜航班次',['甲','乙','丙','丁']),pick('pass','船票签号',['乙未','丙午','辛巳','甲申']),formField('出井时刻','24 小时制，时分','answer','text','inputmode="numeric"'))+submit('找出夜航客','Clock'),
 doorplate:()=>links+caption('按退片顺序交还七块门牌。')+ordered('plates',Array.from({length:9},(_,i)=>'边码 '+(i+1)),7)+formField('旧门楣上连着的一句话','七个字')+submit('拆下门牌','Home')
 };
 return dispatch[q.id]()
}
Object.assign(valid,{
 address:d=>d.mail==='丁'&&d.office==='相纸柜'&&norm(d.answer)==='0417',
 balance:d=>d.bills?.join('')==='251'&&d.account==='祝小满',
 service:d=>d.carving?.join('')==='2310'&&d.door==='莲门'&&d.keyplace==='井门',
 wishes:d=>d.souvenir?.join('')==='014325'&&norm(d.answer)==='不要让宅回家',
 shutters:d=>d.rim===6&&d.mid===5&&d.core===6&&norm(d.answer)==='借影',
 crossing:d=>d.ferry==='丙'&&d.pass==='辛巳'&&norm(d.answer)==='0110',
 doorplate:d=>d.plates?.join('')==='8765310'&&norm(d.answer)==='各人自有归家路'
});
const tapedLines={
 switch:['switch','北厢总机 · 接通','我等你好久了。别说话，听我说。把那六件嫁衣，依次，还到原来的地方。记得，要按日子来。'],
 case:['proof','厨房窗台的录音带','沈家过门，一张婚书两本账。你说，新娘能走到哪儿去？那个时候，暗房的水，还通着院里的井。'],
 unseal:['late','未接来电 · 00:04','弟弟。我回来了。你怎么，没给我留门？'],
 calendar:['opening','礼宾部 · 语音通知','林秋先生，您好。暮云归酒店提醒您。您有一封由林晚女士发来的婚宴请柬。']
};
function recordingFor(id){return tapedLines[id]?`<div class="voice-slip">${listen(...tapedLines[id])}</div>`:''}
function receiveNotice(q){
 if(q.id==='switch'&&state.sound){
  const b=$('.clip-btn',desk);
  if(b)playRecording(b)
 }
}
