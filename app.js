'use strict';
const offline=document.documentElement.hasAttribute('data-offline');
const $ = s=>document.querySelector(s);
const $$ = s=>Array.from(document.querySelectorAll(s));
const esc = v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const cats = {
 child:['儿童安全','走失、欺凌与网络',0,'#fff3e3','家长 宝宝 小孩 学校 走丢 防拐 校园安全'],
 alone:['独居与女性','独居、夜行与求助',1,'#f0edff','女性安全 女生 夜路 独居安全 一个人 老人 家暴 跟踪 骚扰'],
 health:['健康与急救','急救与心理支持',2,'#ffedec','身体健康 急救 心理健康 孤独 焦虑 医疗 压力 生病 家人健康'],
 scam:['反诈与隐私','防骗与信息保护',3,'#e1f6f6','网络安全 网络诈骗 电信诈骗 骗子 隐私泄漏 诈骗短信 银行卡'],
 home:['居家生活','消防、食品与开支',4,'#fff5dc','居家安全 生活安全 火灾 食品安全 燃气 宠物 经济压力'],
 outdoor:['户外与出行','野外生存与出行',5,'#ecf6e8','旅游 野外求生 露营 旅行 山野 徒步 登山 交通'],
 disaster:['自然灾害','地震、洪水与停电',6,'#e9f2ff','灾害应对 自然灾害 防灾 地震避险 水灾 暴雨 防汛 应急准备'],
 conflict:['战乱与失联','寻亲与家庭团聚',7,'#f3f1ec','战争 避难 战争避险 战争求生 失踪 通信 逃难 撤离']
};
const glyph={
 right:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 5-7 7 7 7"/>',
 forward:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 save:'<path d="M7 3h10a2 2 0 0 1 2 2v16l-7-4.8L5 21V5a2 2 0 0 1 2-2z"/>',
 phone:'<path d="M8.5 3.4 10 7.2a2 2 0 0 1-.5 2.1l-1.2 1.2a14 14 0 0 0 5.2 5.2l1.2-1.2a2 2 0 0 1 2.1-.5l3.8 1.5a1.5 1.5 0 0 1 .9 1.8c-.5 2.5-2 4-4.7 3.7C11 20.4 3.6 13 3 7.2 2.7 4.5 4.2 3 6.7 2.5a1.5 1.5 0 0 1 1.8.9Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16.2 16.2 5 5"/>',
 arrow:'<path d="M5.5 18.5 18 6M6.5 6H18v11.5"/>',
 star:'<path d="m12 2 3.12 6.57 7.14.94-5.2 5.05L18.4 22 12 18.4 5.6 22l1.34-7.44-5.2-5.05 7.14-.94z"/>',
 book:'<path d="M12 5C9 2.8 5 2.8 2 4v15c3.4-1.3 6.7-1.2 10 1 3.3-2.2 6.6-2.3 10-1V4c-3-1.2-7-1.2-10 1zm0 0v15"/>',
 menu:'<path d="M3 7h18M3 17h18"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
 world:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.4" ry="9.5"/><path d="M2.5 12h19"/>',
 code:'<path d="m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18"/>',
 print:'<path d="M6 9V3h12v6m0 8h2a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2m0-3h12v7H6zM18 11.5h.1"/>',
 down:'<path d="M12 3v12m-5-5 5 5 5-5M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/>',
 check:'<path d="m4 12 5 5L20 6"/>'
};
function icon(n,z=20){return `<svg aria-hidden="true" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${glyph[n]}</svg>`}
const art = c=>`<span class="art" aria-hidden="true" style="background-position:${cats[c][2]%4*100/3}% ${cats[c][2]>3?100:0}%"></span>`;
const {guides,projects}=CONTENT;
const sources=Array.from(new Map(guides.flatMap(g=>g.sources.map(s=>[s.id,{...s,category:g.category,guide:g.id}]))).values());
const collections={guides,projects,sources}, kinds={guides:'场景指南',projects:'开源项目',sources:'全球资源'};
const labels={home:'首页',...kinds,saved:'我的收藏',search:'搜索结果'};
const records=[];
for(const [kind,list] of Object.entries(collections))for(const x of list){
 x.kind=kind;x.key=kind+'~'+(x.repo||x.id);x.title=x.title||x.name;records.push(x)
}
const alias={'child-3':'校园霸凌 校园欺凌 被欺负 霸凌','child-2':'儿童上网 网络骚扰 网友要照片','health-4':'食物中毒 吃坏肚子 拉肚子 呕吐腹泻','alone-1':'独居安全 独居女性 一个人住','alone-2':'家庭暴力 家暴 伴侣威胁','disaster-2':'洪水 洪灾 内涝 暴雨 水灾','disaster-3':'停电 断电','outdoor-3':'安全座椅 儿童乘车 自驾 出行安全','home-5':'经济压力 失业 没钱 财务危机','conflict-2':'战争逃难 难民 避难 撤离','child-1':'儿童走失 孩子走失 走丢 失踪 走散 小孩走失 商场走失','alone-3':'跟踪 女人 夜归 回家 夜路 被跟踪 女性安全 深夜 尾随','health-3':'摔倒 老人跌倒 独居老人 防跌倒','health-2':'焦虑 孤独 心情 失眠 心理支持 情绪','health-1':'心脏骤停 晕倒 突发疾病 CPR 急救','home-1':'火灾 火警 消防','home-2':'食品安全 变质 剩饭冷藏','home-3':'燃气泄漏 煤气 天然气','outdoor-1':'野外迷路 户外迷路 徒步迷路 野外生存 野外求生 在野外生存 野外如何生存 山里迷路 迷路求救','disaster-1':'地震避险 地震逃生','conflict-1':'战争 寻人 战时失联 战争中失联 战乱失联 战时寻亲','scam-1':'诈骗短信 短信诈骗 网购诈骗','scam-2':'电信诈骗 亲人诈骗 亲友借钱 冒充亲友 转账诈骗'};
const relatedProjects={
 'child-1':[5], 'child-2':[19,'Privacy Guides'], 'alone-1':[3,'Buoy'], 'alone-2':[8], 'alone-3':[6,4],
 'health-2':[17,18], 'health-3':[3], 'home-1':[1,15], 'home-2':['Grocy','Open Food Facts'], 'home-4':[14],
 'outdoor-1':[2,'Organic Maps'], 'outdoor-2':[2,13], 'disaster-1':['QuakeCare','Vigía'], 'disaster-2':[10,1],
 'disaster-3':[14,1], 'conflict-1':[9,11], 'conflict-2':[1,5], 'scam-1':[16,'天殇 · 破妄'], 'scam-2':[16]
};
for(const [id,items] of Object.entries(relatedProjects)){
 for(const v of items){
  const project=projects.find(y=>typeof v==='number'?y.rank===v:y.name===v);
  if(project)project.keywords=(project.keywords||'')+' '+(alias[id]||'');
 }
}
const compact=v=>String(v).toLowerCase().replace(/[\s，、。？！,?]/g,'');
// Match everyday phrases only within the published library. No generated answers.
const intentPatterns=[
 ['conflict-3', /(?:战争|打仗|战火|冲突|战乱|战争新闻|战事)/, /(?:害怕|吓|担心|恐惧|焦虑|小朋友|小孩|孩子|娃|新闻)/, /(?:害怕|吓|担心|恐惧|焦虑|新闻|睡不着|问我)/],
 ['conflict-2', /(?:战乱|逃难|离家|转移|逃离|撤离|逃命|避难|打仗|战争|逃跑)/,/(?:孩子|娃|儿子|小孩|女儿|宝宝|小朋友|小朋友|走散|儿童)/],
 ['conflict-1', /(?:战乱|战时|战争|冲突|失联|打仗|战火|寻亲|战区|逃难|开战|战事)/],
 ['child-3', /(?:霸凌|欺凌|欺负|排挤|校园暴力|被同学打|被打了|同学.{0,6}(?:打|骂|孤立|勒索))/],
 ['child-2', /(?:网友|陌生人|网上|网聊|游戏里|线上|网络|私信|网游|孩子|小孩)/, /(?:住址|地址|照片|相片|自拍|定位|隐私|学校在哪|加好友|家庭信息|电话号|发图|视频聊天|要图)/],
 ['child-1', /(?:小孩|小朋友|儿童|宝宝|孩子|娃|儿子|女儿|商场|超市|商店|小孩儿|小宝|幼儿|小童|小孩|孙子|孙女|闺女)/, /(?:走散|丢|走失|找不到|不见|失踪|看不到|没了|跑没影|没找到|走开|走丢|跑丢|离散)/],
 ['outdoor-3', /(?:安全座椅|儿童座椅|安全带|带娃开车|儿童乘车|自驾|坐车|开车带|带孩子开车)/],
 ['home-4', /(?:宠物|狗狗|猫咪|小猫|小狗|猫狗|猫|狗)/,/(?:撤|逃|避难|离开|家|转移|跑|灾)/],
 ['home-3', /(?:煤气|燃气|天然气|液化气|瓦斯|臭鸡蛋味)/],
 ['disaster-3', /(?:停电|断电|电停了|没电了|来不了电|没来电|停了电|停了好久的电)/],
 ['disaster-2', /(?:洪水|积水|内涝|淹|洪灾|暴雨|水灾|水漫|大水|涨水|发洪|被水泡|水深|山洪)/],
 ['disaster-1', /(?:地震|余震|屋子在晃|楼在晃|房子在摇|房子在晃|震感|震了)/],
 ['health-1', /(?:倒下|晕倒|晕过去|昏倒|倒地|不省人事|没反应|无反应|叫不醒|失去意识|昏迷|不呼吸|没有呼吸|心脏骤停|心肺复苏|aed|突然倒了|晕了|倒在地上)/],
 ['health-4', /(?:中毒|吃坏|上吐下泻|拉肚子|腹泻|呕吐|吃完.{0,5}吐|吃完.{0,4}肚子疼|肚子痛)/],
 ['health-3', /(?:摔|跌|绊|滑倒|防滑|腿脚|起夜)/,/(?:老人|奶奶|爷爷|长辈|老年|爸|妈|外公|外婆|父母|家里|卫生间|跌倒|摔跤|防摔|起夜)/],
 ['health-2', /(?:焦虑|失眠|睡不着|心慌|压力大|心情|睡不好|情绪|孤独|抑郁|总是担心|睡眠|老担心|心烦)/],
 ['scam-1', /(?:快递|包裹|物流|快件|取件|运费|邮费|海关|补费|补款|配送|短信链接|邮政|快递员)/],
 ['scam-2', /(?:转钱|打钱|借钱|转账|转帐|汇款|换号|换了号|新号码|冒充|电诈|换手机|转款|冒名|汇钱|骗钱|被骗|换了个号|换微信|发红包|代付)/],
 ['alone-2', /(?:家暴|家庭暴力|伴侣|老公|男友|丈夫|男朋友|前任|另一半|对象|老婆|爱人|亲密关系)/,/(?:威胁|伤害|殴打|打我|被打|不敢回家|暴力|恐吓|家暴|动手|施暴|打人|控制|害怕)/],
 ['alone-3', /(?:跟踪|跟着|尾随|有人跟|被跟|身后|跟了我|一路跟|夜路|走夜|夜归|跟在|夜里回家|晚上回家|跟了好久)/],
 ['alone-1', /(?:独居|一个人住|自己住|自己租房|一个人租房|生病没人知道|独自住|独自生活|自己一个人|独自一人|一个人在家|没人发现|无人发现|独住|一个人生活)/],
 ['outdoor-1', /(?:迷路|找不到.{0,5}路|迷失|走丢|迷方向|迷了路|走错路|找不着路|分不清方向|走偏|迷了方向|迷途|迷了|野外生存|野外求生|走失|失去方向|绕不出去|不认识路)/],
 ['outdoor-2', /(?:徒步|爬山|进山|登山|独行|徒步旅行|远足|爬野山|户外出发|露营|去山里|行程计划|登高|独自去山)/],
 ['home-1', /(?:着火|失火|起火|火灾|火警|消防|逃生|冒烟|着了火|着了大火)/],
 ['home-2', /(?:剩饭|剩菜|冰箱|吃不完|冷藏|过夜|隔夜|打包|饭菜|剩下的菜|剩下的饭|剩的菜|剩的饭)/],
 ['home-5', /(?:失业|没钱|裁员|被裁|丢了工作|没工作|房租|开支|没收入|没了工作|收入断|辞退|断供|没工资|丢工作|房贷|没了收入|被开除)/]
];
function getIntent(v){
 const q=compact(v);
 if(/(?:打仗|战乱|战争|战区).*(失联|找人|寻亲|联系不上)/.test(q))return 'conflict-1';
 if(/^(?:失踪|走失|走丢|中毒|失联)$/.test(q))return '';
 if(/预防走失|防走失|避免走散/.test(q))return 'conflict-2';
 if(/没有迷路|没走丢|并未走失|没有走失|没有地震|并非地震/.test(q))return '';
 if(/(?:煤气|燃气|天然气|液化气|瓦斯).*中毒/.test(q))return '';
 if(/中毒/.test(q)&&!/(饭|食|吃|菜|餐|吐|拉|泻|食品|腹)/.test(q))return '';
 return intentPatterns.find(([, ...tests])=>tests.every(r=>r.test(q)))?.[0]||'';
}
function query(v){
 const plain=v.trim().replace(/[?？。！!]+$/g,'').replace(/了?(应该|该|要)?(怎么办|怎么做|如何处理|怎么处理|如何应对|怎样处理|怎么应对|怎么自救|怎么求助|怎么办啊)$/,'').replace(/^(请问|如何|怎样|怎么|遇到了|发生了|遇到|我被|我想了解)/,'');
 return {words:(plain.replace(/^(在|去)(野外|户外)/,'$2')||v.trim()).split(/\s+/).map(compact).filter(Boolean),id:getIntent(v)};
}
const searchFields=new Map(records.map(x=>[x,[x.title,alias[x.id]||alias[x.guide]||x.keywords||'',x.org||x.repo||'',x.summary||'',cats[x.category][0],(x.steps||[]).join('')+' '+(x.lang||'')+(x.region||'')+(x.learn||''),cats[x.category][4]].map(compact)]));
function score(x,{words,id}){
 if(!words.length)return 1;
 if(id&&x.id===id)return 100;
 const fields=searchFields.get(x);
 let sum=0;
 for(const w of words){
  const i=fields.findIndex(f=>f.includes(w));
  if(i<0)return id&&x.guide===id?3:0;
  sum+=10-i;
 }
 return sum+(x.kind==='guides'?4:0)
}
const key='safety-guide:saved:v1';let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
let noticeTimer;
function notice(s){
 if(dialog.open){
  const node=dialog.querySelector('.inplace');
  if(node){node.textContent=s;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>node.textContent='',1850);return}
 }
 const node=$('#notice');(dialog.open?dialog:document.body).appendChild(node);node.textContent=s;node.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>node.classList.remove('show'),1900)}
const logo=()=>`<a class="logo" href="#home" aria-label="安心指南首页"><img alt="" width="31" height="34" src="./assets/mark.svg">安心指南</a>`;
const external=(url,label,cl='ext')=>`<a class="${cl}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}${icon('arrow',16)}</a>`;
function bookmark(x){let on=saved.has(x.key);return `<button type="button" class="save ${on?'on':''}" aria-label="${on?'取消收藏':'收藏'}${esc(x.title)}" aria-pressed="${on}" data-save="${esc(x.key)}">${icon('save',20)}</button>`}
function topline(t,link,word){return `<div class="sectionhead"><h2>${t}</h2>${link?`<a href="#${link}">${word}${icon('right',16)}</a>`:''}</div>`}
function nav(page){
 $('#header').innerHTML=`<div class="wrap topbar">${logo()}<nav id="navigation" aria-label="主导航">${['home','guides','projects','sources'].map(p=>`<a href="#${p}" ${p===page?'aria-current="page"':''}>${labels[p]}</a>`).join('')}</nav><div class="headtools"><a aria-label="我的收藏" href="#saved" class="my" ${page==='saved'?'aria-current="page"':''}>${icon('save',19)}<span>我的收藏</span></a><button class="emergency" data-action="help">${icon('phone',16)}紧急电话</button><button class="burger" aria-label="导航菜单" aria-controls="navigation" aria-expanded="false" data-action="menu">${icon('menu',22)}</button></div></div>`;
 $('#footer').innerHTML=`<div class="wrap ft"><div>${logo()}<p>供日常学习和准备使用。遇到紧急危险，请立即联系当地紧急服务。</p></div><div class="links"><button data-action="about">关于本站</button>${offline?'':'<a href="./offline.html" download="安心指南-离线版.html">'+icon('down',16)+'下载离线版</a>'}${external('https://github.com/wulinjun007/safety-guide','GitHub')}</div></div>`;
}
function searchForm(full=false,q=''){
 return `<form class="searchbox ${full?'heroform':''}" role="search">${icon('search',23)}<input aria-label="搜索指南、项目和资源" type="search" autocomplete="off" maxlength="96" placeholder="${full?'试试「找不到孩子了」':'搜索指南、项目和资源'}" value="${esc(q)}"><button aria-label="提交搜索" type="submit">${icon('forward',22)}</button></form>`
}
const films=[
 {id:'child-1',title:'转身没看见孩子，先找谁？',short:'商场走失',alt:'孩子背着黄色书包，牵着大人的手走过商场',pos:'0%'},
 {id:'outdoor-2',title:'独自徒步，谁知道你去哪了？',short:'徒步报备',alt:'山路旁的长椅上摊着地图和指南针',pos:'50%'},
 {id:'scam-2',title:'亲友换号借钱，怎么核实？',short:'冒充亲友',alt:'一位长者在窗边打电话',pos:'100%'}
];
function reel(){
 if(offline)return '';
 return `<section class="reel" aria-label="安全短片"><div class="wrap">
 <div class="sectionhead"><h2>18 秒看懂一件事</h2><span>有字幕 · 无声</span></div>
 <div class="features">${films.map(f=>{
  const g=guides.find(x=>x.id===f.id);
  return `<article><button data-film="${f.id}" aria-label="播放短片《${f.title}》" class="still" style="--pos:${f.pos}"><span class="watch"><svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M5 4 Q5 2 7 3 L17 9 Q18 10 17 11 L7 17 Q5 18 5 16Z"/></svg></span><span class="time">0:18</span></button>
  <a href="${esc(detailURL(g))}"><h3>${f.title}</h3><span>读文字版${icon('right',14)}</span></a></article>`
 }).join('')}</div></div></section>`
}
const captions={
 "child-1": [
  [
   "立刻报警",
   "也请服务台或安保人员帮忙。不要等资料齐了再求助。"
  ],
  [
   "回想最后一眼",
   "告诉警方时间、楼层和附近的店。想不清楚的地方，直接说不确定。"
  ],
  [
   "说清孩子的特征",
   "告诉警方年龄、身高和衣着。背包、眼镜也可能是有用的线索。"
  ]
 ],
 "outdoor-2": [
  [
   "写下计划",
   "写清起点、路线和预计返回时间。先确认天气和步道状况。"
  ],
  [
   "交给一位亲友",
   "选一位不同行、能联系上的人。约好逾期失联时向谁求助。"
  ],
  [
   "记得报平安",
   "途中改变计划，尽快告诉对方。结束行程后，再联系一次。"
  ]
 ],
 "scam-2": [
  [
   "先别转钱",
   "对方催得再急，也先停一下。头像和声音都不能证明身份。"
  ],
  [
   "用原号码回拨",
   "结束当前聊天，自己打开通讯录。别用对方刚发来的新号码。"
  ],
  [
   "联系其他亲友",
   "找不到本人，就向共同亲友求证。若已被骗，尽快联系银行并报警。"
  ]
 ]
};
function player(f,auto=false){
 const cues=captions[f.id].map(([title,text],i)=>`<div ${i?'hidden':''}><strong>${i+1}/3　${title}</strong><p>${text}</p></div>`).join('');
 return `<div class="player"><video ${auto?'autoplay':''} controls playsinline preload="none" aria-label="${f.title}，无声，画面有中文字幕" src="./film/${f.id}.mp4"><track kind="captions" src="./film/${f.id}.vtt" srclang="zh" label="简体中文"></video><div class="captions">${cues}</div><small>无声短片 · 18 秒。无法播放时可直接阅读文字步骤。</small></div>`
}
function playFilm(id){
 const f=films.find(x=>x.id===id);
 if(!f||offline)return;
 const g=guides.find(x=>x.id===id);
 showDialog(`<div class="detailmain"><h2 id="dialogtitle">${f.title}</h2>${player(f,true)}<p class="deck">${esc(g.summary)}</p><a class="primary" href="${esc(detailURL(g))}">看完整步骤和原文${icon('right',16)}</a></div>`,'cinema');
}
function home(){
 return `<section class="hero"><div class="wrap"><div class="intro"><h1>有备，更安心。</h1><p>孩子走散、夜路被跟踪，第一步该怎么做？</p>${searchForm(true)}<div class="popular"><span>常见问题</span>${['孩子走失','地震避险','独居安全','野外迷路'].map(t=>`<a href="#search?q=${encodeURIComponent(t)}">${t}</a>`).join('')}</div></div></div></section>
 <div class="wrap scenes">${topline('你遇到了什么？','guides','全部指南')}<div class="themes">${Object.keys(cats).map(c=>`<a href="#guides?cat=${c}" class="theme" style="--tint:${cats[c][3]}"><div><h3>${cats[c][0]}</h3><p>${cats[c][1]}</p></div><span class="go">${icon('right',15)}</span>${art(c)}</a>`).join('')}</div></div>
 ${reel()}<section class="popularlist"><div class="wrap">${topline('这些情况，先做什么？','guides','查看全部')}<div class="answers">${['alone-3','home-2','scam-2','health-1','conflict-1','outdoor-1'].map(k=>{const g=guides.find(y=>y.id===k);return `<a href="${detailURL(g)}"><span class="artbox" style="background:${cats[g.category][3]}">${art(g.category)}</span><strong>${esc(g.title)}</strong>${icon('right')}</a>`}).join('')}</div></div></section>
 <section class="wrap picks">${topline('精选开源项目','projects?mode=top','精选 20 项')}<div class="grid">${[2,16,14].map(i=>card(projects.find(x=>x.rank===i))).join('')}</div></section>
 <section class="wrap picks origins">${topline('全球安全资源','sources','全部资源')}<div class="grid">${['conflict-1','home-2','child-3'].map(k=>card(sources.find(x=>x.guide===k))).join('')}</div></section>`
}
let state={},page='home',lastList='',lastFocus,more=24;
function url(p,params={}){const query=new URLSearchParams(Object.entries(params).filter(([,v])=>v)).toString();return '#'+p+(query?'?'+query:'')}
function detailURL(x){return url(page,{...state,open:x.key})}
const paramLink=(args,l,active)=>`<a href="${esc(url(page,{...state,...args,open:null}))}" ${active?'aria-current="true"':''}>${l}</a>`;
const siteLink=x=>external(x.site,'项目网站');
const repoLink=x=>external('https://github.com/'+x.repo,'GitHub');
const stamp=x=>`<span class="topiclabel"><i style="--tone:${['#b16a17','#7453c7','#d54636','#008684','#ad7511','#48863d','#1c70cb','#88744a'][cats[x.category][2]]}"></i>${cats[x.category][0]}</span>`;
function card(x){
 const guide=x.kind==='guides',project=x.kind==='projects';
 const title=esc(x.title),cat=cats[x.category],url=esc(detailURL(x));
 const preview=(page==='saved'||page==='search')?'':project&&x.image&&!offline?`<img class="preview" width="896" height="560" loading="lazy" src="./${x.image}" alt="${title} 网站首屏">`:project?`<div class="noimage" style="background:${cat[3]}">${art(x.category)}</div>`:'';
 let detailed=project?`<div class="topmeta">${stamp(x)}<span class="stars">${icon('star',15)}${x.stars.toLocaleString('en-US')}</span></div><h3>${title}</h3><p>${esc(x.summary)}</p>`:guide?`<div class="topmeta">${stamp(x)}</div><h3>${title}</h3><p>${esc(x.summary)}</p>`:`<div class="topmeta">${stamp(x)}</div><div class="originname">${icon('world',17)}${esc(x.org)}</div><h3>${title}</h3><p>${esc(x.region)} · ${esc(x.lang)}</p>`;
 const extra=project?`${repoLink(x)}${x.site?siteLink(x):''}`:guide?`<span>${x.steps.length} 条建议 · ${x.sources.length} 份原文</span>`:external(x.url,'机构原文');
 return `<article class="entry ${x.kind}">${preview?`<a href="${url}" class="pic" aria-label="查看${title}" tabindex="-1">${preview}${x.rank?`<span class="rank">精选 ${String(x.rank).padStart(2,'0')}</span>`:''}</a>`:''}<div class="pad"><a href="${url}" class="bodylink">${detailed}</a>${bookmark(x)}<div class="cardbottom">${extra}<a href="${url}" class="cardopen" aria-label="查看${title}">${project?'项目详情':guide?'读指南':'相关指南'}${icon('right',14)}</a></div></div></article>`
}
function library(){
 const cross=page==='search'||page==='saved';let data=cross?(page==='saved'?records.filter(x=>saved.has(x.key)):records):collections[page];
 let heading=labels[page];
 const desc={guides:`点开一个问题，查看步骤和出处。`,projects:`从 ${projects.length} 个 GitHub 项目中查看功能与局限。星标统计于 2026 年 12 月 13 日。`,sources:`按主题查阅 ${sources.length} 份一手资料。使用前请核对原文的适用地区和最新说明。`,saved:'收藏仅保存在当前浏览器中。使用共用设备时，请留意个人隐私。',search:state.q?'结果包括指南、项目和机构原文。':'输入关键词，或按下方分类浏览。'};
 let cat=Object.hasOwn(cats,state.cat)?state.cat:'';
 const request=query(state.q||'');
 let sorted=data.map(x=>({x,score:score(x,request)})).filter(y=>y.score&&(!cat||y.x.category===cat)).sort((a,b)=>b.score-a.score).map(y=>y.x);
 let filter='';
 if(cross){
  filter=`<div class="seg">${[['','全部'],...Object.entries(kinds)].map(([v,l])=>paramLink({tab:v},l+' '+sorted.filter(x=>!v||x.kind===v).length,(state.tab||'')===v)).join('')}</div>`;
  if(Object.hasOwn(kinds,state.tab))sorted=sorted.filter(x=>x.kind===state.tab)
 }else if(page==='projects'){
  filter=`<div class="seg">${[['','全部项目'],['top','精选 20'],['site','有网站'],['stars','按星标排序']].map(([v,l])=>paramLink({mode:v},l,(state.mode||'')===v)).join('')}</div>`;
  if(state.mode==='site')sorted=sorted.filter(x=>x.site);
  if(state.mode==='top')sorted=sorted.filter(x=>x.rank>0).sort((a,b)=>a.rank-b.rank);
  if(state.mode==='stars')sorted.sort((a,b)=>b.stars-a.stars)
 }else if(page==='sources'){
  filter=`<div class="seg">${['','中文','英文'].map(v=>paramLink({lang:v},v||'全部语言',(state.lang||'')===v)).join('')}</div>`;
  if(state.lang)sorted=sorted.filter(x=>x.lang===state.lang);
 }
 const catbar=`<div class="catbar" aria-label="按场景筛选">${paramLink({cat:''},'全部场景',!cat)}${Object.keys(cats).map(c=>paramLink({cat:c},cats[c][0],cat===c)).join('')}</div>`;
 const noSaved=page==='saved'&&!data.length;
 const noResult=`<div class="empty">${icon(noSaved?'save':'search',38)}<h2>${noSaved?'还没有收藏':'没有匹配的内容'}</h2><p>${noSaved?'点一下书签，就能在这里找到指南、项目或原文。':'试试更短的说法，例如“走失”或“地震”。如果正处于危险，请联系当地紧急服务。'}</p><a class="primary" href="#${noSaved?'guides':page}">${noSaved?'浏览场景指南':'清除筛选'}</a></div>`;
 const best=page==='search'&&state.q&&sorted[0]?.kind==='guides'&&request.id===sorted[0].id?sorted[0]:null;
 const lead=best?`<article class="best entry guides"><a class="bodylink" href="${esc(detailURL(best))}"><h3>${esc(best.title)}</h3><strong>${esc(best.summary)}</strong><b>查看步骤${icon('right',15)}</b></a>${bookmark(best)}</article>`:'';
 const moreButton=sorted.length>more?`<button class="more" data-action="more">显示更多（剩余 ${sorted.length-more}）</button>`:'';
 const related=cat&&!state.q&&page==='guides'?`<div class="further"><div>${art(cat)}<strong>${cats[cat][0]}资料</strong></div><a href="#projects?cat=${cat}">查看项目${icon('right',15)}</a><a href="#sources?cat=${cat}">查看原文${icon('right',15)}</a></div>`:'';
 return `<div class="wrap library ${best?'hasbest':''}"><div class="libtitle"><div><h1>${esc(heading)}</h1><p>${desc[page]}</p></div>${searchForm(false,state.q||'')}</div>
 ${lead}${noSaved?'':catbar}<div class="toolbar">${noSaved?'':filter}<div class="count">${state.q?`<a href="${esc(url(page,{...state,q:'',open:''}))}" title="清除搜索">${esc(state.q)}${icon('close',14)}</a>`:''}共 ${sorted.length} 项</div></div>
 ${sorted.length?`<div class="grid">${sorted.slice(best?1:0,more).map(card).join('')}</div>${moreButton}`:noResult}${related}</div>`
}
const dialog=$('#popup');
function closeMenu(){$('#navigation')?.classList.remove('visible');$('.burger')?.setAttribute('aria-expanded','false')}
function showDialog(html,cl=''){
 closeMenu();document.body.appendChild($('#notice'));const inner=`<div class="window"><div class="dialogtop"><span class="inplace" role="status"></span><button data-action="close" aria-label="关闭">${icon('close',23)}</button></div>${html}</div>`;
 if(dialog.open&&cl==='help'&&state.open){
  dialog.querySelector('video')?.pause();
  dialog.querySelector('#dialogtitle').id='pausedtitle';
  dialog.querySelector('.window').hidden=true;
  dialog.insertAdjacentHTML('beforeend',inner)
 }else dialog.innerHTML=inner;
 dialog.className=cl;
 if(!dialog.open){lastFocus=document.activeElement;dialog.showModal()}
 dialog.scrollTop=0;document.documentElement.classList.add('locked');dialog.querySelector('.window:not([hidden]) [data-action=close]').focus({preventScroll:true})
}
function hideDialog(){
 dialog.querySelector('video')?.pause();
 if(dialog.open)dialog.close();
 document.body.appendChild($('#notice'));
 document.documentElement.classList.remove('locked');
 if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
 lastFocus=null;
}
function closeDetails(){
 if(state.open){delete state.open;history.replaceState(null,'',url(page,state))}
 hideDialog();document.title=(page==='home'?'生活安全与应急准备':labels[page])+' · 安心指南'
}
const originLine=s=>external(s.url,`<span><b>${esc(s.title)}</b><small>${esc(s.org)} · ${esc(s.region)} · ${esc(s.lang)}</small></span>`,'originrow');
function plan(){
 return `<section class="plan"><h3>留给亲友的行程单</h3><p>打印后手写，交给不同行的亲友。请勿公开发布。</p>${['出发时间与地点','同行人员与联系方式','计划路线与终点','预计返回时间','逾期失联，联系谁'].map(label=>`<div><span>${label}</span><i></i></div>`).join('')}</section>`
}
function detail(x){
 const g=x.kind==='guides'?x:guides.find(g=>g.id===x.guide);
 let content;
 if(g){
  const clip=!offline&&films.find(f=>f.id===g.id);
  const similar=(relatedProjects[g.id]||[]).map(v=>projects.find(y=>typeof v==='number'?y.rank===v:y.name===v)).filter(Boolean);
  content=`<div class="detailmain"><div class="detailtag">${stamp(g)}<span class="guide-tools"><button class="fast-help" data-action="help">${icon('phone',16)}紧急电话</button>${bookmark(x)}</span></div><h2 id="dialogtitle">${esc(g.title)}</h2><p class="deck">${esc(g.summary)}</p><ol>${g.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>${g.id==='outdoor-2'?plan():''}<div class="guideaction"><button data-action="print">${icon('print',18)}打印或存为 PDF</button></div>
  ${clip?`<details class="watchtext"><summary>看 18 秒短片</summary>${player(clip)}</details>`:''}<h3>参考原文</h3>${x.kind==='sources'?`<p class="via">你从「${esc(x.title)}」进入这份指南。</p>`:''}${g.sources.map(originLine).join('')}${similar.length?`<div class="related"><h3>相关开源项目</h3>${similar.map(y=>`<a href="${esc(detailURL(y))}"><span>${esc(y.name)}</span>${icon('right',17)}</a>`).join('')}</div>`:''}<p class="smallnote">用于学习与准备。现场处置听从当地专业人员指引。</p></div>`
 }else{
  content=`<div class="detailmain"><div class="detailtag">${stamp(x)}${bookmark(x)}</div><h2 id="dialogtitle">${esc(x.name)}</h2><p class="deck">${esc(x.summary)}</p>
  <div class="actionlinks">${repoLink(x)}${x.site?siteLink(x):''}</div>
  ${x.image&&!offline?`<a class="detailpic" href="${esc(x.site)}" target="_blank" rel="noopener noreferrer"><img src="./${esc(x.image)}" alt="${esc(x.name)} 官网首页"><small>项目网站预览 · ${x.captured}</small></a>`:''}
  <dl><div><dt>GitHub 星标</dt><dd>${x.stars.toLocaleString('en-US')}</dd></div><div><dt>代码或内容许可</dt><dd>${esc(x.license)}</dd></div><div><dt>最近推送</dt><dd>${x.date}</dd></div></dl>
  <h3>值得借鉴</h3><p>${esc(x.learn)}</p><h3>使用前留意</h3><p>${x.archived?'该仓库已归档。':''}${esc(x.limit)}</p><p class="smallnote">功能介绍依据项目方公开资料，未验证实际救援或医疗效果。许可范围以原项目说明为准。</p></div>`
 }
 showDialog(content,'detail')
}
let scrollBeforeHelp=0;
function dismiss(){
 if(dialog.classList.contains('help')&&state.open){
  const previous=dialog.querySelector('.window[hidden]');
  if(previous){
   dialog.querySelector('.window:not([hidden])').remove();
   previous.hidden=false;dialog.className='detail';previous.querySelector('#pausedtitle').id='dialogtitle'
  }else render();
  dialog.scrollTop=scrollBeforeHelp;
  dialog.querySelector('.fast-help')?.focus({preventScroll:true})
 }else closeDetails()
}
function help(){
 scrollBeforeHelp=dialog.scrollTop;
 showDialog(`<div class="detailmain"><h2 id="dialogtitle">紧急电话</h2><p class="deck">以下号码适用于中国大陆。身处其他地区时，请联系当地紧急服务。</p><div class="phones">${[['110','公安报警'],['119','火警救援'],['120','医疗急救'],['122','交通事故报警']].map(([v,t])=>`<a href="tel:${v}"><span>${icon('phone',19)}${t}</span><b>${v}</b></a>`).join('')}</div><p>说明你在哪里、发生了什么、是否有人受伤，听从接警人员指引。</p><p class="smallnote">本站不接收或转发求助。点击号码可在支持的设备上打开拨号功能。</p>${external('https://www.cneb.gov.cn/kepuku/kpzsk/','国家应急广播网 · 应急电话')}</div>`,'help')
}
function about(){
 showDialog(`<div class="detailmain"><h2 id="dialogtitle">关于安心指南</h2><p class="deck">每篇指南都附原文。请先核对适用地区，遇到紧急危险请立即联系当地紧急服务。</p><h3>指南从哪里来？</h3><p>我们根据各国公共机构、国际组织与公益团队的公开资料编写中文摘要，并在每篇指南中附上来源。不同地区的制度和服务有差异，请核对当地最新指引。内容尚未经独立医疗或民防专业审核。</p><h3>怎样选出开源项目？</h3><p>精选 20 项沿用前期场景调研的推荐顺序，主要看问题相关性、人群覆盖和可借鉴的设计。其余项目供延伸阅读。星标反映关注度，项目功能来自作者自述。</p><h3>隐私与离线阅读</h3><p>本站不需要注册，收藏只保存在当前浏览器。搜索词可能留在浏览历史中。离线版包含指南、项目介绍与来源目录，访问原站需要联网。离线版不含视频和网站截图。场景图为 AI 辅助创作的示意图，短片按所附原文编排。项目预览和商标归各自权利人所有。</p><p class="smallnote">资料整理于 2026 年 12 月 13 日。</p>${external('https://github.com/wulinjun007/safety-guide/issues','反馈资料问题')}</div>`)
}
function render(force=false){
 const [view,qs]=location.hash.slice(1).split('?');page=Object.hasOwn(labels,view)?view:'home';
 const params=new URLSearchParams(qs||'');state={};
 for(const k of ['q','cat','mode','tab','lang','open']){const v=params.get(k);if(v)state[k]=v.slice(0,160)}
 const list=url(page,{...state,open:''});
 if(lastList!==list||force){
  let changed=list!==lastList;if(changed){$('#notice').classList.remove('show');more=24;hideDialog()}
  lastList=list;nav(page);$('#main').innerHTML=page==='home'?home():library();
  if(changed)window.scrollTo(0,0)
 }
 const x=records.find(r=>r.key===state.open);
 document.title=(x?x.title:page==='home'?'生活安全与应急准备':labels[page])+' · 安心指南';
 if(x)detail(x);else hideDialog();
 closeMenu()
}
document.addEventListener('submit',e=>{
 const f=e.target;if(!f.matches('.searchbox'))return;e.preventDefault();let q=f.querySelector('input').value.trim();
 const href=page==='home'?url('search',{q}):url(page,{...state,q,open:''});
 if(location.hash===href)render(true);else location.hash=href
});
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');
 if(el?.dataset.film){playFilm(el.dataset.film);return}
 if(!el){if(e.target===dialog)dismiss();else closeMenu();return}
 if(el.hasAttribute('data-save')){
  const id=el.dataset.save;let x=records.find(v=>v.key===id);if(!x)return;
  const pos=dialog.scrollTop;saved.has(id)?saved.delete(id):saved.add(id);
  let ok=true;try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{ok=false}
  $$('[data-save]').filter(z=>z.dataset.save===id).forEach(b=>{b.classList.toggle('on',saved.has(id));b.setAttribute('aria-pressed',String(saved.has(id)));b.setAttribute('aria-label',(saved.has(id)?'取消收藏':'收藏')+x.title)});
  if(page==='saved'){
   const i=$$('.entry .save').indexOf(el);
   $('#main').innerHTML=library();
   const next=$$('.entry .save')[Math.max(0,i)]||$('.entry .save')||$('.empty .primary')||$('#main');
   if(dialog.open)lastFocus=next;else next.focus({preventScroll:true})
  }
  if(dialog.open)dialog.scrollTop=pos;
  notice(ok?(saved.has(id)?'已加入我的收藏':'已取消收藏'):'浏览器限制存储，本次访问有效');return
 }
 switch(el.dataset.action){
  case 'menu':el.setAttribute('aria-expanded',String($('#navigation').classList.toggle('visible')));return;
  case 'more':{let from=more;more+=18;$('#main').innerHTML=library();$$('.entry')[from]?.querySelector('.bodylink')?.focus({preventScroll:true});break}
  case 'help':help();break;
  case 'about':about();break;
  case 'print':window.print();break;
  case 'close':dismiss();break;
 }
 if(el.classList.contains('skip')){e.preventDefault();$('#main').focus();return}
 if(el.tagName==='A'&&el.getAttribute('href')===location.hash){e.preventDefault();render();if(!state.open)window.scrollTo(0,0)}
 closeMenu()
});
dialog.addEventListener('timeupdate',event=>{
 const v=event.target;if(v.tagName!=='VIDEO')return;
 const active=Math.min(2,Math.floor(v.currentTime/6));
 v.parentNode?.querySelectorAll('.captions>div').forEach((node,i)=>{node.hidden=i!==active})
},true);
dialog.addEventListener('toggle',e=>{if(e.target.matches('details')&&!e.target.open)e.target.querySelector('video')?.pause()},true);
dialog.addEventListener('cancel',ev=>{ev.preventDefault();dismiss()});
window.addEventListener('hashchange',()=>render());
window.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeMenu();
 if(!dialog.open&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('.searchbox input').focus();$('.searchbox input').select()}
});
window.addEventListener('storage',e=>{if(e.key===key){try{saved=new Set(JSON.parse(e.newValue||'[]'));render(true)}catch{}}});
render()
