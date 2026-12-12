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
function score(x,v){
 if(!v.trim())return 1;
 const plain=v.trim().replace(/[?？。！!]+$/g,'').replace(/了?(应该|该|要)?(怎么办|怎么做|如何处理|怎么处理|如何应对|怎样处理|怎么应对|怎么自救|怎么求助|怎么办啊)$/,'').replace(/^(请问|如何|怎样|怎么|遇到了|发生了|遇到|我被|我想了解)/,'');
 const words=(plain.replace(/^(在|去)(野外|户外)/,'$2')||v.trim()).split(/\s+/).map(compact).filter(Boolean);
 if(!words.length)return 0;
 let fields=[x.title,alias[x.id]||alias[x.guide]||x.keywords||'',x.org||x.repo||'',x.summary||'',cats[x.category][0],(x.steps||[]).join('')+' '+(x.lang||'')+(x.region||'')+(x.learn||''),cats[x.category][4]].map(compact);
 let sum=0;
 for(const w of words){let i=fields.findIndex(f=>f.includes(w));if(i<0)return 0;sum+=10-i}
 return sum+(x.kind==='guides'?4:0)
}
const key='safety-guide:saved:v1';let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
let noticeTimer;
function notice(s){$('#notice').textContent=s;$('#notice').classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#notice').classList.remove('show'),1900)}
const logo=()=>`<a class="logo" href="#home" aria-label="安心指南首页"><img alt="" width="31" height="34" src="./assets/mark.svg">安心指南</a>`;
const external=(url,label,cl='ext')=>`<a class="${cl}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}${icon('arrow',16)}</a>`;
function bookmark(x){let on=saved.has(x.key);return `<button type="button" class="save ${on?'on':''}" aria-label="${on?'取消收藏':'收藏'}${esc(x.title)}" aria-pressed="${on}" data-save="${esc(x.key)}">${icon('save',20)}</button>`}
function topline(t,link,word){return `<div class="sectionhead"><h2>${t}</h2>${link?`<a href="#${link}">${word}${icon('right',16)}</a>`:''}</div>`}
function nav(page){
 $('#header').innerHTML=`<div class="wrap topbar">${logo()}<nav id="navigation" aria-label="主导航">${['home','guides','projects','sources'].map(p=>`<a href="#${p}" ${p===page?'aria-current="page"':''}>${labels[p]}</a>`).join('')}</nav><div class="headtools"><a aria-label="我的收藏" href="#saved" class="my" ${page==='saved'?'aria-current="page"':''}>${icon('save',19)}<span>我的收藏</span></a><button class="emergency" data-action="help">${icon('phone',16)}紧急电话</button><button class="burger" aria-label="导航菜单" aria-controls="navigation" aria-expanded="false" data-action="menu">${icon('menu',22)}</button></div></div>`;
 $('#footer').innerHTML=`<div class="wrap ft"><div>${logo()}<p>供日常学习和准备使用。遇到紧急危险，请立即联系当地紧急服务。</p></div><div class="links"><button data-action="about">关于本站</button>${offline?'':'<a href="./offline.html" download="安心指南-离线版.html">'+icon('down',16)+'下载离线版</a>'}${external('https://github.com/wulinjun007/safety-guide','GitHub')}</div></div>`;
}
function searchForm(full=false,q=''){
 return `<form class="searchbox ${full?'heroform':''}" role="search">${icon('search',23)}<input aria-label="搜索指南、项目和资源" type="search" autocomplete="off" maxlength="96" placeholder="${full?'搜索安全问题、指南或开源项目':'搜索指南、项目和资源'}" value="${esc(q)}"><button aria-label="提交搜索" type="submit">${icon('forward',22)}</button></form>`
}
function home(){
 return `<section class="hero"><div class="wrap"><div class="intro"><h1>有备，更安心。</h1><p>从日常安全到突发状况，找到实用的应对方法。</p>${searchForm(true)}<div class="popular"><span>常见问题</span>${['孩子走失','地震避险','独居安全','野外迷路'].map(t=>`<a href="#search?q=${encodeURIComponent(t)}">${t}</a>`).join('')}</div></div></div></section>
 <div class="wrap scenes">${topline('按场景探索','guides','全部指南')}<div class="themes">${Object.keys(cats).map(c=>`<a href="#guides?cat=${c}" class="theme" style="--tint:${cats[c][3]}"><div><h3>${cats[c][0]}</h3><p>${cats[c][1]}</p></div><span class="go">${icon('right',15)}</span>${art(c)}</a>`).join('')}</div></div>
 <section class="popularlist"><div class="wrap">${topline('日常安全问答','guides','查看全部')}<div class="answers">${['alone-3','home-2','scam-2','health-1','conflict-1','outdoor-1'].map(k=>{const g=guides.find(y=>y.id===k);return `<a href="${detailURL(g)}"><span class="artbox" style="background:${cats[g.category][3]}">${art(g.category)}</span><strong>${esc(g.title)}</strong>${icon('right')}</a>`}).join('')}</div></div></section>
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
 const desc={guides:`按问题查找建议，继续阅读对应的机构原文。`,projects:`从 ${projects.length} 个 GitHub 项目中找灵感。精选顺序按场景相关性和学习价值编排，星标记录于 2026 年 12 月 13 日。`,sources:`按主题查阅 ${sources.length} 份一手资料。使用前请核对原文的适用地区和最新说明。`,saved:'收藏仅保存在当前浏览器中。使用共用设备时，请留意个人隐私。',search:state.q?'跨场景指南、开源项目和全球资源查找。':'输入关键词，或按下方分类浏览。'};
 let cat=Object.hasOwn(cats,state.cat)?state.cat:'';
 let sorted=data.map(x=>({x,score:score(x,state.q||'')})).filter(y=>y.score&&(!cat||y.x.category===cat)).sort((a,b)=>b.score-a.score).map(y=>y.x);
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
 const noResult=`<div class="empty">${icon(noSaved?'save':'search',38)}<h2>${noSaved?'还没有收藏':'没有匹配的内容'}</h2><p>${noSaved?'点击指南、项目或资源上的书签，就能在这里找到它。':'换个关键词，或清除筛选再试。'}</p><a class="primary" href="#${noSaved?'guides':page}">${noSaved?'浏览场景指南':'清除筛选'}</a></div>`;
 const moreButton=sorted.length>more?`<button class="more" data-action="more">显示更多（剩余 ${sorted.length-more}）</button>`:'';
 const related=cat&&!state.q&&page==='guides'?`<div class="further"><div>${art(cat)}<strong>继续了解${cats[cat][0]}</strong></div><a href="#projects?cat=${cat}">查看项目${icon('right',15)}</a><a href="#sources?cat=${cat}">查看原文${icon('right',15)}</a></div>`:'';
 return `<div class="wrap library"><div class="libtitle"><div><h1>${esc(heading)}</h1><p>${desc[page]}</p></div>${searchForm(false,state.q||'')}</div>
 ${noSaved?'':catbar}<div class="toolbar">${noSaved?'':filter}<div class="count">${state.q?`<a href="${esc(url(page,{...state,q:'',open:''}))}" title="清除搜索">${esc(state.q)}${icon('close',14)}</a>`:''}共 ${sorted.length} 项</div></div>
 ${sorted.length?`<div class="grid">${sorted.slice(0,more).map(card).join('')}</div>${moreButton}`:noResult}${related}</div>`
}
const dialog=$('#popup');
function closeMenu(){$('#navigation')?.classList.remove('visible');$('.burger')?.setAttribute('aria-expanded','false')}
function showDialog(html,cl=''){
 closeMenu();dialog.className=cl;dialog.innerHTML=`<div class="window"><div class="dialogtop"><button data-action="close" aria-label="关闭">${icon('close',23)}</button></div>${html}</div>`;
 if(!dialog.open){lastFocus=document.activeElement;dialog.showModal()}
 dialog.scrollTop=0;document.documentElement.classList.add('locked');dialog.querySelector('[data-action=close]').focus({preventScroll:true})
}
function hideDialog(){
 if(dialog.open)dialog.close();
 document.documentElement.classList.remove('locked');
 if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
 lastFocus=null;
}
function closeDetails(){
 if(state.open){delete state.open;history.replaceState(null,'',url(page,state))}
 hideDialog();document.title=(page==='home'?'生活安全与应急准备':labels[page])+' · 安心指南'
}
const originLine=s=>external(s.url,`<span><b>${esc(s.title)}</b><small>${esc(s.org)} · ${esc(s.region)} · ${esc(s.lang)}</small></span>`,'originrow');
function detail(x){
 const g=x.kind==='guides'?x:guides.find(g=>g.id===x.guide);
 let content;
 if(g){
  const similar=(relatedProjects[g.id]||[]).map(v=>projects.find(y=>typeof v==='number'?y.rank===v:y.name===v)).filter(Boolean);
  content=`<div class="detailmain"><div class="detailtag">${stamp(g)}${bookmark(g)}</div><h2 id="dialogtitle">${esc(g.title)}</h2><p class="deck">${esc(g.summary)}</p><ol>${g.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><div class="guideaction"><button data-action="print">${icon('print',18)}打印或存为 PDF</button><button data-action="help">${icon('phone',16)}紧急电话</button></div>
  <h3>参考原文</h3>${g.sources.map(originLine).join('')}${similar.length?`<div class="related"><h3>相关开源项目</h3>${similar.map(y=>`<a href="${esc(detailURL(y))}"><span>${esc(y.name)}</span>${icon('right',17)}</a>`).join('')}</div>`:''}<p class="smallnote">用于学习与准备。现场处置听从当地专业人员指引。</p></div>`
 }else{
  content=`<div class="detailmain"><div class="detailtag">${stamp(x)}${bookmark(x)}</div><h2 id="dialogtitle">${esc(x.name)}</h2><p class="deck">${esc(x.summary)}</p>
  <div class="actionlinks">${repoLink(x)}${x.site?siteLink(x):''}</div>
  ${x.image&&!offline?`<a class="detailpic" href="${esc(x.site)}" target="_blank" rel="noopener noreferrer"><img src="./${esc(x.image)}" alt="${esc(x.name)} 官网首页"><small>项目网站预览 · ${x.captured}</small></a>`:''}
  <dl><div><dt>GitHub 星标</dt><dd>${x.stars.toLocaleString('en-US')}</dd></div><div><dt>代码或内容许可</dt><dd>${esc(x.license)}</dd></div><div><dt>最近推送</dt><dd>${x.date}</dd></div></dl>
  <h3>值得借鉴</h3><p>${esc(x.learn)}</p><h3>使用前留意</h3><p>${x.archived?'该仓库已归档。':''}${esc(x.limit)}</p><p class="smallnote">功能介绍依据项目方公开资料，未验证实际救援或医疗效果。许可范围以原项目说明为准。</p></div>`
 }
 showDialog(content,'detail')
}
function help(){
 showDialog(`<div class="detailmain"><h2 id="dialogtitle">紧急电话</h2><p class="deck">以下号码适用于中国大陆。身处其他地区时，请联系当地紧急服务。</p><div class="phones">${[['110','公安报警'],['119','火警救援'],['120','医疗急救'],['122','交通事故报警']].map(([v,t])=>`<a href="tel:${v}"><span>${icon('phone',19)}${t}</span><b>${v}</b></a>`).join('')}</div><p>说明你在哪里、发生了什么、是否有人受伤，听从接警人员指引。</p><p class="smallnote">本站不接收或转发求助。点击号码可在支持的设备上打开拨号功能。</p>${external('https://www.cneb.gov.cn/kepuku/kpzsk/','国家应急广播网 · 应急电话')}</div>`,'help')
}
function about(){
 showDialog(`<div class="detailmain"><h2 id="dialogtitle">关于安心指南</h2><p class="deck">平时多了解一个场景，遇事时就多一个选择。</p><h3>指南怎么整理？</h3><p>我们根据各国公共机构、国际组织与公益团队的公开资料编写中文摘要，并在每篇指南中附上来源。不同地区的制度和服务有差异，请核对当地最新指引。内容尚未经独立医疗或民防专业审核。</p><h3>怎样选出开源项目？</h3><p>精选 20 项沿用前期场景调研的推荐顺序，主要看问题相关性、人群覆盖和可借鉴的设计。其余项目供延伸阅读。星标反映关注度，项目功能来自作者自述。</p><h3>隐私与离线阅读</h3><p>本站不需要注册，收藏只保存在当前浏览器。搜索词可能留在浏览历史中。离线版包含指南、项目介绍与来源目录，访问原站需要联网。所有项目预览和商标归各自权利人所有。</p><p class="smallnote">资料整理于 2026 年 12 月 13 日。</p>${external('https://github.com/wulinjun007/safety-guide/issues','反馈资料问题')}</div>`)
}
function render(force=false){
 const [view,qs]=location.hash.slice(1).split('?');page=Object.hasOwn(labels,view)?view:'home';
 const params=new URLSearchParams(qs||'');state={};
 for(const k of ['q','cat','mode','tab','lang','open']){const v=params.get(k);if(v)state[k]=v.slice(0,160)}
 const list=url(page,{...state,open:''});
 if(lastList!==list||force){
  let changed=list!==lastList;if(changed){more=24;hideDialog()}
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
 if(!el){if(e.target===dialog)closeDetails();else closeMenu();return}
 if(el.hasAttribute('data-save')){
  const id=el.dataset.save;let x=records.find(v=>v.key===id);if(!x)return;
  const pos=dialog.scrollTop;saved.has(id)?saved.delete(id):saved.add(id);
  let ok=true;try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{ok=false}
  $$('[data-save]').filter(z=>z.dataset.save===id).forEach(b=>{b.classList.toggle('on',saved.has(id));b.setAttribute('aria-pressed',String(saved.has(id)));b.setAttribute('aria-label',(saved.has(id)?'取消收藏':'收藏')+x.title)});
  if(page==='saved')$('#main').innerHTML=library();
  if(dialog.open)dialog.scrollTop=pos;
  notice(ok?(saved.has(id)?'已加入我的收藏':'已取消收藏'):'浏览器限制存储，本次访问有效');return
 }
 switch(el.dataset.action){
  case 'menu':el.setAttribute('aria-expanded',String($('#navigation').classList.toggle('visible')));return;
  case 'more':{let from=more;more+=18;$('#main').innerHTML=library();$$('.grid .entry')[from]?.querySelector('.bodylink')?.focus({preventScroll:true});break}
  case 'help':help();break;
  case 'about':about();break;
  case 'print':window.print();break;
  case 'close':if(dialog.classList.contains('help')&&state.open)render();else closeDetails();break;
 }
 if(el.classList.contains('skip')){e.preventDefault();$('#main').focus();return}
 if(el.tagName==='A'&&el.getAttribute('href')===location.hash){e.preventDefault();render();if(!state.open)window.scrollTo(0,0)}
 closeMenu()
});
dialog.addEventListener('cancel',ev=>{ev.preventDefault();if(dialog.classList.contains('help')&&state.open)render();else closeDetails()});
window.addEventListener('hashchange',()=>render());
window.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeMenu();
 if(!dialog.open&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('.searchbox input').focus();$('.searchbox input').select()}
});
window.addEventListener('storage',e=>{if(e.key===key){try{saved=new Set(JSON.parse(e.newValue||'[]'));render(true)}catch{}}});
render()
