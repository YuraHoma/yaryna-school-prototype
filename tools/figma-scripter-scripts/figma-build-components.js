// ════════════════════════════════════════════════════════════════
// Ярина School — UI Kit (СПРАВЖНІ компоненти + auto-layout) + екран Профілю
// Запусти у плагіні Scripter (▶ Run). Будує:
//  • 🧩 UI Kit: Button (4 варіанти), Badge (3), Pill (2), Avatar, Stat, Field, Card
//  • 👤 Профіль учня — зібраний з auto-layout + інстансів компонентів
// Усе редаговане й перевикористовуване (зміни компонент → зміняться всі інстанси).
// ════════════════════════════════════════════════════════════════
(async () => {
const hex=(r,g,b)=>({r:r/255,g:g/255,b:b/255});
const C={bg:hex(238,241,251),white:hex(255,255,255),orange:hex(241,107,17),royal:hex(59,91,219),royalD:hex(47,75,201),
text:hex(26,26,46),muted:hex(123,125,154),border:hex(229,231,240),gray:hex(244,245,250),
green:hex(22,163,74),greenBg:hex(220,252,231),amber:hex(217,119,6),amberBg:hex(254,243,199),
red:hex(220,38,38),redBg:hex(254,226,226),purple:hex(124,58,237),purpleBg:hex(245,243,255),
teal:hex(13,148,136),tealBg:hex(240,253,250),blueLight:hex(238,242,255),orangeLight:hex(255,240,230)};
const fill=c=>[{type:'SOLID',color:c}];
const sf=w=>w>=800?'Extra Bold':w>=700?'Bold':w>=600?'Semi Bold':w>=500?'Medium':'Regular';
await Promise.all(['Regular','Medium','Semi Bold','Bold','Extra Bold'].map(s=>figma.loadFontAsync({family:'Inter',style:s})));
const SH={type:'DROP_SHADOW',color:{r:.1,g:.14,b:.38,a:.08},offset:{x:0,y:6},radius:20,visible:true,blendMode:'NORMAL'};

function F(o){o=o||{};const f=figma.createFrame();f.name=o.name||'F';f.fills=o.bg?fill(o.bg):[];
 if(o.radius!=null)f.cornerRadius=o.radius;
 if(o.mode){f.layoutMode=o.mode;f.itemSpacing=o.gap||0;
  f.paddingTop=o.pt!=null?o.pt:(o.pad||0);f.paddingBottom=o.pb!=null?o.pb:(o.pad||0);
  f.paddingLeft=o.pl!=null?o.pl:(o.px!=null?o.px:(o.pad||0));f.paddingRight=o.pr!=null?o.pr:(o.px!=null?o.px:(o.pad||0));
  f.primaryAxisSizingMode=o.primary||'AUTO';f.counterAxisSizingMode=o.counter||'AUTO';
  if(o.align)f.counterAxisAlignItems=o.align;if(o.justify)f.primaryAxisAlignItems=o.justify;}
 if(o.stroke){f.strokes=fill(o.stroke);f.strokeWeight=o.sw||1;}
 if(o.shadow)f.effects=[SH];
 if(o.w!=null||o.h!=null)f.resize(o.w!=null?o.w:f.width,o.h!=null?o.h:f.height);
 return f;}
function T(s,sz,w,c,o){o=o||{};const t=figma.createText();t.fontName={family:'Inter',style:sf(w)};
 t.fontSize=sz;t.characters=String(s);t.fills=fill(c);if(o.wrap){t.textAutoResize='HEIGHT';}return t;}
function add(p,ch,o){o=o||{};p.appendChild(ch);if(o.grow!=null)ch.layoutGrow=o.grow;if(o.stretch)ch.layoutAlign='STRETCH';if(o.w!=null&&'resize'in ch)ch.resize(o.w,ch.height);return ch;}
function setText(inst,val){const t=inst.findOne(n=>n.type==='TEXT');if(t)t.characters=val;return inst;}

// ───────── COMPONENTS ─────────
// Button (variants Type=Primary/Ghost/Outline/Danger)
function mkButton(type){
 const cfg={Primary:[C.orange,C.white,null],Ghost:[C.gray,C.text,null],Outline:[C.white,C.muted,C.border],Danger:[C.redBg,C.red,null]}[type];
 const c=figma.createComponent();c.name='Type='+type;c.layoutMode='HORIZONTAL';c.primaryAxisSizingMode='AUTO';c.counterAxisSizingMode='AUTO';
 c.paddingTop=8;c.paddingBottom=8;c.paddingLeft=16;c.paddingRight=16;c.itemSpacing=6;c.cornerRadius=9;
 c.counterAxisAlignItems='CENTER';c.primaryAxisAlignItems='CENTER';c.fills=fill(cfg[0]);
 if(cfg[2]){c.strokes=fill(cfg[2]);c.strokeWeight=1.5;}
 add(c,T('Кнопка',13,600,cfg[1]));return c;}
const btnComps=['Primary','Ghost','Outline','Danger'].map(mkButton);
const btnSet=figma.combineAsVariants(btnComps,figma.currentPage);btnSet.name='Button';
btnSet.layoutMode='HORIZONTAL';btnSet.itemSpacing=16;btnSet.paddingTop=24;btnSet.paddingBottom=24;btnSet.paddingLeft=24;btnSet.paddingRight=24;btnSet.primaryAxisSizingMode='AUTO';btnSet.counterAxisSizingMode='AUTO';

// Badge (variants Status)
function mkBadge(name,bg,fg){const c=figma.createComponent();c.name='Status='+name;c.layoutMode='HORIZONTAL';c.primaryAxisSizingMode='AUTO';c.counterAxisSizingMode='AUTO';
 c.paddingTop=3;c.paddingBottom=3;c.paddingLeft=10;c.paddingRight=10;c.cornerRadius=20;c.fills=fill(bg);c.counterAxisAlignItems='CENTER';
 add(c,T(name,11,700,fg));return c;}
const badgeComps=[mkBadge('Оплачено',C.greenBg,C.green),mkBadge('Заборгованість',C.amberBg,C.amber),mkBadge('Не активний',C.gray,C.muted)];
const badgeSet=figma.combineAsVariants(badgeComps,figma.currentPage);badgeSet.name='Badge';
badgeSet.layoutMode='HORIZONTAL';badgeSet.itemSpacing=16;badgeSet.paddingTop=24;badgeSet.paddingBottom=24;badgeSet.paddingLeft=24;badgeSet.paddingRight=24;badgeSet.primaryAxisSizingMode='AUTO';badgeSet.counterAxisSizingMode='AUTO';

// Pill tab (variants State)
function mkPill(state){const act=state==='Active';const c=figma.createComponent();c.name='State='+state;c.layoutMode='HORIZONTAL';c.primaryAxisSizingMode='AUTO';c.counterAxisSizingMode='AUTO';
 c.paddingTop=8;c.paddingBottom=8;c.paddingLeft=16;c.paddingRight=16;c.cornerRadius=9;c.fills=fill(act?C.orange:C.gray);c.counterAxisAlignItems='CENTER';
 add(c,T('Таб',13,600,act?C.white:C.muted));return c;}
const pillSet=figma.combineAsVariants([mkPill('Active'),mkPill('Default')],figma.currentPage);pillSet.name='Pill';
pillSet.layoutMode='HORIZONTAL';pillSet.itemSpacing=16;pillSet.paddingTop=24;pillSet.paddingBottom=24;pillSet.paddingLeft=24;pillSet.paddingRight=24;pillSet.primaryAxisSizingMode='AUTO';pillSet.counterAxisSizingMode='AUTO';

// Avatar
const avatarC=figma.createComponent();avatarC.name='Avatar';avatarC.resize(40,40);avatarC.cornerRadius=20;avatarC.fills=fill(C.royal);
avatarC.layoutMode='HORIZONTAL';avatarC.primaryAxisSizingMode='FIXED';avatarC.counterAxisSizingMode='FIXED';avatarC.primaryAxisAlignItems='CENTER';avatarC.counterAxisAlignItems='CENTER';avatarC.resize(40,40);
add(avatarC,T('МК',14,800,C.white));

// Stat card
const statC=figma.createComponent();statC.name='Stat card';statC.layoutMode='VERTICAL';statC.primaryAxisSizingMode='AUTO';statC.counterAxisSizingMode='FIXED';statC.resize(190,statC.height);
statC.paddingTop=18;statC.paddingBottom=18;statC.paddingLeft=20;statC.paddingRight=20;statC.itemSpacing=7;statC.cornerRadius=16;statC.fills=fill(C.white);statC.effects=[SH];
add(statC,T('5',24,800,C.text),{}); add(statC,T('Підпис',12,400,C.muted),{stretch:true});

// Field (label + input)
const fieldC=figma.createComponent();fieldC.name='Field';fieldC.layoutMode='VERTICAL';fieldC.primaryAxisSizingMode='AUTO';fieldC.counterAxisSizingMode='FIXED';fieldC.resize(280,fieldC.height);fieldC.itemSpacing=6;fieldC.fills=[];
add(fieldC,T('Назва поля',12,600,C.text),{stretch:true});
const fin=F({mode:'HORIZONTAL',primary:'FIXED',counter:'FIXED',bg:C.white,radius:8,stroke:C.border,sw:1.5,pt:9,pb:9,pl:12,pr:12,align:'CENTER',h:38});add(fin,T('Значення',13,400,C.muted));add(fieldC,fin,{stretch:true});

// Card (generic container)
const cardC=figma.createComponent();cardC.name='Card';cardC.layoutMode='VERTICAL';cardC.primaryAxisSizingMode='AUTO';cardC.counterAxisSizingMode='FIXED';cardC.resize(320,cardC.height);
cardC.paddingTop=20;cardC.paddingBottom=20;cardC.paddingLeft=20;cardC.paddingRight=20;cardC.itemSpacing=10;cardC.cornerRadius=16;cardC.fills=fill(C.white);cardC.effects=[SH];
add(cardC,T('Заголовок картки',15,800,C.text),{stretch:true});add(cardC,T('Вміст картки…',13,400,C.muted),{stretch:true});

// ───────── KIT FRAME (arrange components + labels) ─────────
const kit=F({name:'🧩 Ярина · UI Kit',bg:C.bg,mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:18,pad:32,w:760});
figma.currentPage.appendChild(kit);kit.x=0;kit.y=0;
add(kit,T('Ярина School — UI Kit',26,800,C.text));
function kitRow(title,node){const sec=F({mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:10});add(kit,sec,{stretch:true});
 add(sec,T(title,13,700,C.muted),{stretch:true});add(sec,node,{});return sec;}
kitRow('Button — варіанти (Primary / Ghost / Outline / Danger)',btnSet);
kitRow('Badge — статуси',badgeSet);
kitRow('Pill / Tab — стани',pillSet);
// atoms row
const atoms=F({mode:'HORIZONTAL',primary:'AUTO',counter:'HUG',gap:20,align:'MIN'});
[['Avatar',avatarC],['Stat card',statC],['Field',fieldC],['Card',cardC]].forEach(([n,c])=>{const col=F({mode:'VERTICAL',primary:'AUTO',counter:'HUG',gap:8});add(col,T(n,12,700,C.muted));add(col,c.createInstance());add(atoms,col);});
kitRow('Атоми',atoms);

// ───────── SCREEN: Профіль учня (auto-layout + instances) ─────────
const screen=F({name:'👤 Профіль учня (auto-layout)',bg:C.bg,mode:'HORIZONTAL',primary:'FIXED',counter:'AUTO',gap:0,w:1440});
figma.currentPage.appendChild(screen);screen.x=820;screen.y=0;screen.primaryAxisSizingMode='FIXED';screen.resize(1440,1000);screen.counterAxisSizingMode='AUTO';screen.clipsContent=false;
// sidebar
const sb=F({name:'Sidebar',bg:C.royal,mode:'VERTICAL',primary:'FIXED',counter:'FIXED',align:'CENTER',gap:6,pt:14,w:54});add(screen,sb,{stretch:true});
add(sb,(()=>{const a=avatarC.createInstance();a.resize(36,36);setText(a,'🧒');a.fills=fill(C.white);return a;})());
// page
const page=F({name:'Page',mode:'HORIZONTAL',primary:'FIXED',counter:'AUTO',gap:18,pad:22});add(screen,page,{grow:1,stretch:true});
// left col
const left=F({name:'Left',mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:16,w:320});add(page,left);
// profile card via Card component instance, then customize
const pc=cardC.createInstance();pc.layoutAlign='STRETCH';
// clear default texts
pc.children.filter(n=>n.type==='TEXT').forEach(n=>n.remove());
const head=F({mode:'VERTICAL',primary:'AUTO',counter:'FIXED',gap:8,align:'CENTER'});add(pc,head,{stretch:true});
add(head,(()=>{const a=avatarC.createInstance();a.resize(64,64);a.cornerRadius=32;setText(a,'МК');const t=a.findOne(n=>n.type==='TEXT');if(t)t.fontSize=22;return a;})());
add(head,T('Марія Коваленко',18,800,C.text));
add(head,(()=>{const b=badgeComps[0].createInstance();setText(b,'Активний ✓');return b;})());
const btns=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG',gap:8});add(pc,btns,{stretch:true});
add(btns,(()=>{const b=btnComps[0].createInstance();setText(b,'💬 Написати');return b;})(),{grow:1});
add(btns,(()=>{const b=btnComps[0].createInstance();setText(b,'✏️ Редагувати');return b;})(),{grow:1});
[['Email: ','m.kovalenko@gmail.com'],['Телефон: ','380 50 123 4567'],['Дата народж.: ','12.04.2017'],['Місто: ','Київ']].forEach(r=>{const row=F({mode:'HORIZONTAL',gap:4});add(row,T(r[0],13,400,C.muted));add(row,T(r[1],13,600,C.text));add(pc,row,{stretch:true});});
add(left,pc,{stretch:true});
// right col
const right=F({name:'Right',mode:'VERTICAL',primary:'AUTO',counter:'AUTO',gap:16});add(page,right,{grow:1,stretch:true});
const stats=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG',gap:14});add(right,stats,{stretch:true});
[['5','Продукти',C.text],['8 190₴','До оплати',C.text],['3','На перевірці',C.text],['9.1','Середній бал',C.green],['96%','Відвідуваність',C.green]].forEach(d=>{const si=statC.createInstance();si.layoutGrow=1;const ts=si.findAll(n=>n.type==='TEXT');if(ts[0]){ts[0].characters=d[0];ts[0].fills=fill(d[2]);}if(ts[1])ts[1].characters=d[1];add(stats,si,{grow:1});});
// products card (auto-layout table) — generic Card instance customized
const prod=cardC.createInstance();prod.layoutAlign='STRETCH';prod.children.filter(n=>n.type==='TEXT').forEach(n=>n.remove());
const ph=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG',gap:8,align:'CENTER'});add(prod,ph,{stretch:true});
add(ph,T('Продукти (5)',16,800,C.text));add(ph,(()=>{const b=badgeComps[0].createInstance();setText(b,'5');b.fills=fill(C.orange);const t=b.findOne(n=>n.type==='TEXT');if(t)t.fills=fill(C.white);return b;})());
const sp=F({mode:'HORIZONTAL'});add(ph,sp,{grow:1});add(ph,(()=>{const b=btnComps[0].createInstance();setText(b,'+ Додати');return b;})());
const rows=[['Ярина School 1–4 (онлайн)',0,'6 500₴','37/50'],['Англійська з носієм',0,'1 620₴','14/20'],['Шахи (онлайн)',0,'560₴','4/6'],['Програмування',1,'560₴','6/6'],['Арт-студія',2,'—','—']];
rows.forEach(r=>{const row=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG',gap:0,align:'CENTER',pt:12,pb:12});row.strokes=fill(C.border);row.strokeWeight=1;row.strokeAlign='INSIDE';
 const c1=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG'});add(c1,T(r[0],13,600,C.text));add(row,c1,{grow:1});
 add(row,(()=>{const b=badgeComps[r[1]].createInstance();return b;})());
 const c3=F({mode:'HORIZONTAL',primary:'FIXED',counter:'FIXED',justify:'MAX',w:110});add(c3,T(r[2],13,400,C.text));add(row,c3);
 const c4=F({mode:'HORIZONTAL',primary:'FIXED',counter:'FIXED',justify:'MAX',w:90});add(c4,T(r[3],13,400,C.muted));add(row,c4);
 add(prod,row,{stretch:true});});
add(right,prod,{stretch:true});
// tasks card with pills
const tasks=cardC.createInstance();tasks.layoutAlign='STRETCH';tasks.children.filter(n=>n.type==='TEXT').forEach(n=>n.remove());
add(tasks,T('Завдання',16,800,C.text),{stretch:true});
const tabs=F({mode:'HORIZONTAL',gap:8});add(tasks,tabs,{stretch:true});
add(tabs,(()=>{const p=pillSet.defaultVariant.createInstance();setText(p,'На перевірці (3)');return p;})());
add(tabs,(()=>{const p=pillSet.children[1].createInstance();setText(p,'Виконані (52)');return p;})());
['Speaking: My family','Задачі на ділення','Ілюстрація до казки «Ріпка»'].forEach(t=>{const row=F({mode:'HORIZONTAL',primary:'FIXED',counter:'HUG',align:'CENTER',pt:10,pb:10,gap:8});row.strokes=fill(C.border);row.strokeWeight=1;row.strokeAlign='INSIDE';
 const c1=F({mode:'HORIZONTAL'});add(c1,T(t,13,600,C.text));add(row,c1,{grow:1});
 add(row,(()=>{const b=btnComps[0].createInstance();setText(b,'Перевірити');const tt=b.findOne(n=>n.type==='TEXT');if(tt)tt.fontSize=12;b.paddingTop=5;b.paddingBottom=5;return b;})());
 add(tasks,row,{stretch:true});});
add(right,tasks,{stretch:true});

// move component sets out of the way (below)
[btnSet,badgeSet,pillSet,avatarC,statC,fieldC,cardC].forEach((n,i)=>{});
figma.currentPage.selection=[kit,screen];figma.viewport.scrollAndZoomIntoView([kit,screen]);
figma.notify('UI Kit + Профіль (компоненти) готові ✅');
})();
