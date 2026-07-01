// ════════════════════════════════════════════════════════════════
// Ярина School — генератор екрана "Профіль учня (Адмін)" для Figma
// ────────────────────────────────────────────────────────────────
// ЯК ЗАПУСТИТИ (обхід ліміту Figma MCP):
//   1. Відкрий файл Ярина School у Figma (десктоп).
//   2. Plugins → знайди й запусти "Scripter" (безкоштовний плагін).
//      (Альтернатива: "Run JavaScript" / будь-який плагін з JS-консоллю.)
//   3. Встав увесь цей код у вікно Scripter і натисни Run (▶).
//   4. Зʼявиться фрейм "Admin / Профіль учня" під нодою 1237:80180,
//      і вʼюпорт автоматично на нього наведеться.
// Шрифт: Inter (Regular/Medium/Semi Bold/Bold/Extra Bold).
// ════════════════════════════════════════════════════════════════

const hex=(r,g,b)=>({r:r/255,g:g/255,b:b/255});
const C={bg:hex(238,241,251),white:hex(255,255,255),orange:hex(241,107,17),royal:hex(59,91,219),
text:hex(26,26,46),muted:hex(123,125,154),border:hex(229,231,240),gray:hex(244,245,250),
green:hex(22,163,74),greenBg:hex(220,252,231),amber:hex(217,119,6),amberBg:hex(254,243,199),
purple:hex(124,58,237),purpleBg:hex(245,243,255),teal:hex(13,148,136),tealBg:hex(240,253,250),
blueLight:hex(238,242,255),orangeLight:hex(255,240,230)};
const fill=c=>[{type:'SOLID',color:c}];
const sf=w=>w>=800?'Extra Bold':w>=700?'Bold':w>=600?'Semi Bold':w>=500?'Medium':'Regular';
await Promise.all(['Regular','Medium','Semi Bold','Bold','Extra Bold'].map(s=>figma.loadFontAsync({family:'Inter',style:s})));

function F(o){o=o||{};const f=figma.createFrame();f.name=o.name||'F';f.fills=o.bg?fill(o.bg):[];
 if(o.radius!=null)f.cornerRadius=o.radius;
 if(o.mode){f.layoutMode=o.mode;f.itemSpacing=o.gap||0;
  f.paddingTop=o.pt!=null?o.pt:(o.pad||0);f.paddingBottom=o.pb!=null?o.pb:(o.pad||0);
  f.paddingLeft=o.pl!=null?o.pl:(o.px!=null?o.px:(o.pad||0));f.paddingRight=o.pr!=null?o.pr:(o.px!=null?o.px:(o.pad||0));
  f.primaryAxisSizingMode=o.primary||'AUTO';f.counterAxisSizingMode=o.counter||'AUTO';
  if(o.align)f.counterAxisAlignItems=o.align;if(o.justify)f.primaryAxisAlignItems=o.justify;}
 if(o.stroke){f.strokes=fill(o.stroke);f.strokeWeight=o.strokeW||1;}
 if(o.w!=null||o.h!=null)f.resize(o.w!=null?o.w:f.width,o.h!=null?o.h:f.height);
 return f;}
function T(s,sz,w,c,o){o=o||{};const t=figma.createText();t.fontName={family:'Inter',style:sf(w)};
 t.fontSize=sz;t.characters=String(s);t.fills=fill(c);if(o.wrap){t.textAutoResize='HEIGHT';}return t;}
function add(p,ch,o){o=o||{};p.appendChild(ch);if(o.grow!=null)ch.layoutGrow=o.grow;
 if(o.stretch)ch.layoutAlign='STRETCH';if(o.w!=null&&'resize'in ch)ch.resize(o.w,ch.height);return ch;}
const SH={type:'DROP_SHADOW',color:{r:.1,g:.14,b:.38,a:.08},offset:{x:0,y:6},radius:20,visible:true,blendMode:'NORMAL'};
function card(o){o=o||{};const c=F({name:o.name||'Card',bg:C.white,radius:16,mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:o.gap!=null?o.gap:0});c.effects=[SH];return c;}
function circle(size,bg,init,fc,fs){const f=F({bg:bg,radius:size/2,mode:'HORIZONTAL',primary:'FIXED',counter:'FIXED',align:'CENTER',justify:'CENTER',w:size,h:size});add(f,T(init,fs,800,fc));return f;}
function badge(s,bg,c){const b=F({bg:bg,radius:20,mode:'HORIZONTAL',pt:3,pb:3,pl:10,pr:10});add(b,T(s,11,700,c));return b;}
function btn(label,kind){const o={mode:'HORIZONTAL',radius:9,pt:8,pb:8,pl:15,pr:15,gap:6,align:'CENTER',justify:'CENTER'};
 if(kind==='primary')o.bg=C.orange;else if(kind==='outline'){o.bg=C.white;o.stroke=C.border;o.strokeW=1.5;}else o.bg=C.gray;
 const b=F(o);add(b,T(label,13,600,kind==='primary'?C.white:(kind==='outline'?C.muted:C.text)));return b;}
function inforow(label,val,vc){const r=F({mode:'HORIZONTAL',gap:4});add(r,T(label,13,400,C.muted));add(r,T(val,13,600,vc||C.text));return r;}
function editIc(){const f=F({bg:C.gray,radius:8,mode:'HORIZONTAL',primary:'FIXED',counter:'FIXED',align:'CENTER',justify:'CENTER',w:30,h:30});add(f,T('✏️',13,400,C.muted));return f;}
function cardHeadEdit(title){const h=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG',align:'CENTER',justify:'SPACE_BETWEEN'});add(h,T(title,15,800,C.text));add(h,editIc());return h;}

/* ROOT */
const root=F({name:'Admin / Профіль учня',bg:C.bg,mode:'HORIZONTAL',primary:'FIXED',counter:'AUTO',w:1440});
root.clipsContent=false;figma.currentPage.appendChild(root);root.primaryAxisSizingMode='FIXED';root.resize(1440,1024);root.counterAxisSizingMode='AUTO';

/* SIDEBAR */
const side=F({name:'Sidebar',bg:C.royal,mode:'VERTICAL',primary:'FIXED',counter:'FIXED',align:'CENTER',gap:4,pt:14,pb:14,w:54});
add(root,side,{stretch:true});
add(side,circle(36,C.white,'🧒',C.white,16));
['⊞','👤','📚','💳','💬','🛍','⚙️'].forEach((ic,i)=>{const n=F({bg:i===1?C.white:undefined,radius:10,mode:'HORIZONTAL',primary:'FIXED',counter:'FIXED',align:'CENTER',justify:'CENTER',w:38,h:38});add(n,T(ic,17,500,i===1?C.orange:C.white));add(side,n);});
const sb=F({mode:'VERTICAL',primary:'AUTO',counter:'FIXED',align:'CENTER',gap:10,w:44});side.appendChild(sb);sb.layoutGrow=1;sb.primaryAxisAlignItems='MAX';
add(sb,T('🔔',17,500,C.white));add(sb,circle(34,C.orange,'ОС',C.white,12));

/* PAGE */
const page=F({name:'Page',mode:'HORIZONTAL',primary:'FIXED',counter:'AUTO',gap:18,pad:22});
add(root,page,{grow:1,stretch:true});

/* LEFT COLUMN */
const left=F({name:'Left',mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:16,w:320});
add(page,left);

// card profile
const c1=add(left,card({name:'Профіль',gap:0}),{stretch:true});c1.paddingTop=20;c1.paddingBottom=20;c1.paddingLeft=20;c1.paddingRight=20;c1.itemSpacing=14;
const ptop=F({mode:'VERTICAL',primary:'AUTO',counter:'FIXED',align:'CENTER',gap:8});add(c1,ptop,{stretch:true});
add(ptop,circle(64,C.royal,'МК',C.white,22));
add(ptop,T('Марія Коваленко',18,800,C.text));
add(ptop,badge('Активний ✓',C.greenBg,C.green));
const pbtns=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG',gap:8});add(c1,pbtns,{stretch:true});
add(pbtns,btn('💬 Написати','primary'),{grow:1});add(pbtns,btn('✏️ Редагувати','primary'),{grow:1});
const il=F({mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:9});add(c1,il,{stretch:true});
[['Email: ','m.kovalenko@gmail.com'],['Телефон: ','380 50 123 4567'],['Дата народження: ','12.04.2017 (8 років)'],['Місто: ','Київ'],['Останній вхід: ','18.06.2026, 16:45']].forEach(r=>add(il,inforow(r[0],r[1])));

// card навчальна
const c2=add(left,card({name:'Навчальна інформація'}),{stretch:true});c2.paddingTop=20;c2.paddingBottom=20;c2.paddingLeft=20;c2.paddingRight=20;c2.itemSpacing=14;
add(c2,cardHeadEdit('Навчальна інформація'),{stretch:true});
const il2=F({mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:9});add(c2,il2,{stretch:true});
[['Продукт: ','Ярина School 1–4 (онлайн)',C.text],['Клас: ','3-А',C.royal],['Класний керівник: ','Ірина Сидоренко',C.royal],['Старт навчання: ','08 вересня 2024',C.text]].forEach(r=>add(il2,inforow(r[0],r[1],r[2])));

// card контакти
const c3=add(left,card({name:"Зв'язані контакти"}),{stretch:true});c3.paddingTop=20;c3.paddingBottom=20;c3.paddingLeft=20;c3.paddingRight=20;c3.itemSpacing=14;
add(c3,cardHeadEdit("Зв'язані контакти (2)"),{stretch:true});
function parentBlock(badges,name,em,ph){const b=F({mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:8});
 const br=F({mode:'HORIZONTAL',gap:6});badges.forEach(x=>add(br,badge(x[0],x[1],x[2])));add(b,br,{stretch:true});
 add(b,T(name,14,700,C.text));
 add(b,inforow('Email: ',em),{stretch:true});add(b,inforow('Телефон: ',ph),{stretch:true});
 add(b,btn('💬 Написати в чат','outline'),{stretch:true});return b;}
add(c3,parentBlock([['Мама',C.orangeLight,C.orange],['Спостерігач',C.gray,C.muted]],'Тетяна Коваленко','t.kovalenko@gmail.com','380 50 123 4567'),{stretch:true});
const div=F({bg:C.border,primary:'FIXED',counter:'FIXED',h:1});add(c3,div,{stretch:true});
add(c3,parentBlock([['Тато',C.purpleBg,C.purple],['Платник',C.tealBg,C.teal]],'Олег Коваленко','o.kovalenko@gmail.com','380 50 123 4567'),{stretch:true});

/* RIGHT COLUMN */
const right=F({name:'Right',mode:'VERTICAL',primary:'AUTO',counter:'AUTO',gap:16});
add(page,right,{grow:1,stretch:true});

// stats
const stats=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG',gap:14});add(right,stats,{stretch:true});
[['5','Продукти',C.text],['8 190₴','До оплати',C.text],['3','Завдань на перевірці',C.text],['9.1','Середній бал',C.green],['96%','Відвідуваність',C.green]].forEach(s=>{
 const sc=F({bg:C.white,radius:16,mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:7,pt:18,pb:18,pl:20,pr:20});sc.effects=[SH];
 add(sc,T(s[0],24,800,s[2]));add(sc,T(s[1],12,400,C.muted,{wrap:true}),{stretch:true});add(stats,sc,{grow:1});});

// PRODUCTS card
const pc=add(right,card({name:'Продукти'}),{stretch:true});pc.itemSpacing=0;
const pch=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG',align:'CENTER',gap:8,pt:18,pb:14,pl:20,pr:20});add(pc,pch,{stretch:true});
add(pch,T('Продукти (5)',16,800,C.text));
add(pch,badge('5',C.orange,C.white));
const pchsp=F({mode:'HORIZONTAL'});add(pch,pchsp,{grow:1});
add(pch,btn('🧾 Історія оплат','ghost'));add(pch,btn('+ Додати','primary'));
const PW=[null,120,90,120,90,40];const PG=[1,0,0,0,0,0];
function prow(cells){const r=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG',align:'CENTER',pt:12,pb:12,pl:12,pr:12});r.strokes=fill(C.border);r.strokeWeight=1;r.strokeAlign='INSIDE';
 cells.forEach((n,i)=>{const cl=F({mode:'HORIZONTAL',primary:i===0?'AUTO':'FIXED',counter:'HUG',align:'CENTER'});if(PW[i])cl.resize(PW[i],cl.height);add(cl,n);add(r,cl,PG[i]?{grow:1}:{});});return r;}
const ph=prow([T('Продукт',12,600,C.muted),T('Статус',12,600,C.muted),T('Сума',12,600,C.muted),T('Наступний платіж',12,600,C.muted),T('Кіл-сть занять',12,600,C.muted),T('',12,600,C.muted)]);ph.strokes=[];add(pc,ph,{stretch:true});
const PRODUCTS=[['Ярина School 1–4 (онлайн)',['Оплачено',C.greenBg,C.green],'6 500₴','24.07.2026','37/50'],
['Англійська з носієм',['Оплачено',C.greenBg,C.green],'1 620₴','24.07.2026','14/20'],
['Шахи (онлайн)',['Оплачено',C.greenBg,C.green],'560₴','24.07.2026','4/6'],
['Програмування',['Заборгованість',C.amberBg,C.amber],'560₴','24.06.2026','6/6'],
['Арт-студія',['Не активний',C.gray,C.muted],'—','—','—']];
PRODUCTS.forEach(p=>{add(pc,prow([T(p[0],13,600,C.text),badge(p[1][0],p[1][1],p[1][2]),T(p[2],13,400,C.text),T(p[3],13,400,C.muted),T(p[4],13,400,C.muted),T('✏️',13,400,C.muted)]),{stretch:true});});

// TASKS card
const tc=add(right,card({name:'Завдання'}),{stretch:true});tc.itemSpacing=0;
const tch=F({mode:'HORIZONTAL',pt:18,pb:4,pl:20,pr:20});add(tc,tch,{stretch:true});add(tch,T('Завдання',16,800,C.text));
const ttabs=F({mode:'HORIZONTAL',gap:8,pt:14,pb:8,pl:20,pr:20});add(tc,ttabs,{stretch:true});
function pill(s,act){const p=F({bg:act?C.orange:C.gray,radius:9,mode:'HORIZONTAL',pt:8,pb:8,pl:16,pr:16});add(p,T(s,13,600,act?C.white:C.muted));return p;}
add(ttabs,pill('На перевірці (3)',true));add(ttabs,pill('Виконані (52)',false));
const TW=[null,140,140,110,110];const TG=[1,0,0,0,0];
function trow(cells){const r=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG',align:'CENTER',pt:12,pb:12,pl:12,pr:12});r.strokes=fill(C.border);r.strokeWeight=1;r.strokeAlign='INSIDE';
 cells.forEach((n,i)=>{const cl=F({mode:'HORIZONTAL',primary:i===0?'AUTO':'FIXED',counter:'HUG',align:'CENTER'});if(TW[i])cl.resize(TW[i],cl.height);add(cl,n);add(r,cl,TG[i]?{grow:1}:{});});return r;}
const thd=trow([T('Завдання',12,600,C.muted),T('Предмет',12,600,C.muted),T('Тип завдання',12,600,C.muted),T('Виконано',12,600,C.muted),T('',12,600,C.muted)]);thd.strokes=[];add(tc,thd,{stretch:true});
const TASKS=[['Speaking: My family','Англійська мова','Відеозавдання'],['Задачі на ділення','Математика','Відкрите питання'],['Ілюстрація до казки «Ріпка»','Навчальна грамота','Аудіювання'],['Ми досліджуємо ліс','Я досліджую світ','Відеозавдання'],['Задачі на множення','Математика','Відеозавдання']];
TASKS.forEach(t=>add(tc,trow([T(t[0],13,600,C.text),T(t[1],13,400,C.muted),badge(t[2],C.blueLight,C.royal),T('24.06.2026',13,400,C.muted),btn('Перевірити','primary')]),{stretch:true}));

// NOTES card
const nc=add(right,card({name:'Нотатки та відгуки'}),{stretch:true});nc.itemSpacing=0;
const nch=F({mode:'HORIZONTAL',pt:18,pb:4,pl:20,pr:20});add(nc,nch,{stretch:true});add(nch,T('Нотатки та відгуки',16,800,C.text));
const ntabs=F({mode:'HORIZONTAL',gap:8,pt:14,pb:8,pl:20,pr:20});add(nc,ntabs,{stretch:true});
add(ntabs,pill('Внутрішні (4)',true));add(ntabs,pill('Відгуки викладачів (12)',false));add(ntabs,pill('Відгуки учня (24)',false));
const nbody=F({mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:0,pl:20,pr:20,pb:18});add(nc,nbody,{stretch:true});
function note(init,name,role,date,text){const it=F({mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:8,pt:16,pb:16});it.strokes=fill(C.border);it.strokeWeight=1;it.strokeAlign='INSIDE';
 const hr=F({mode:'HORIZONTAL',counter:'HUG',align:'CENTER',gap:9});add(hr,circle(30,C.royal,init,C.white,11));
 const who=F({mode:'VERTICAL',gap:1});add(who,T(name,13,700,C.text));add(who,T(role,12,400,C.muted));add(hr,who);
 const sp=F({mode:'HORIZONTAL'});add(hr,sp,{grow:1});add(hr,T(date,12,400,C.muted));add(it,hr,{stretch:true});
 add(it,T(text,13,400,C.text,{wrap:true}),{stretch:true});return it;}
add(nbody,note('ІС','Ірина Сидоренко','Класний керівник','14.06.2025','Дуже старанна. Математика та читання — відмінно. В 2-му семестрі рекомендую Швидкочитання. Англійська потребує більше Speaking-практики.'),{stretch:true});
add(nbody,note('ІС','Ірина Сидоренко','Класний керівник','14.06.2025','Пропустила 3 заняття у травні — мама повідомила про хворобу. Успішність не постраждала, матеріал надолужила самостійно.'),{stretch:true});
const nadd=F({mode:'HORIZONTAL',gap:10,pt:14,align:'CENTER'});
const ta=F({bg:C.white,stroke:C.border,strokeW:1.5,radius:10,mode:'HORIZONTAL',primary:'FIXED',counter:'FIXED',pt:11,pb:11,pl:14,pr:14,h:44});add(ta,T('Внутрішня нотатка — не видна батькам...',13,400,C.muted));
nbody.appendChild(nadd);add(nadd,ta,{grow:1});add(nadd,btn('Надіслати','primary'));

/* POSITION near node 1237:80180 */
let rx=80,ry=80;try{const ref=await figma.getNodeByIdAsync('1237:80180');if(ref&&'x'in ref){rx=ref.x;ry=(ref.y||0)+((ref.height||0)+200);}}catch(e){}
root.x=rx;root.y=ry;
figma.currentPage.selection=[root];figma.viewport.scrollAndZoomIntoView([root]);
figma.notify('Готово: '+root.name);
