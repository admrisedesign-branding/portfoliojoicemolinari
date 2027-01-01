// Midnight Mystery — playable match (single-player playtest with simulated teammates)
(function(){
const $=s=>document.querySelector(s);
const lang=()=>window.MM_LANG();const L=(en,pt)=>lang()==='pt'?pt:en;
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const sfx=k=>window.MM_SFX&&window.MM_SFX(k);
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
function shuffle(r,a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const LOOK={chef:["cook", "chef", "head chef"],maid:["maid", "housekeeper", "cleaner"],wait:["butler", "bartender", "sommelier", "waiter", "waitress", "valet", "dealer", "croupier", "steward", "stewardess", "usher", "concierge"],medic:["doctor", "surgeon", "nurse", "pharmacist", "lab technician", "orderly", "chemistry teacher"],guard:["security guard", "night guard", "guard", "security chief", "vault keeper", "chauffeur", "doorwoman"],sea:["captain", "purser", "deckhand", "first officer"],work:["janitor", "gardener", "rigger", "stagehand", "stage hand", "engineer", "cameraman", "sound engineer", "courier", "IT technician"],art:["restorer", "makeup artist", "art teacher", "playwright", "costume maker", "photographer", "understudy", "conductor", "music teacher", "archaeologist"],teach:["math teacher", "librarian", "curator", "auditor", "accountant", "insurance expert", "jeweler", "critic", "secretary", "teller", "cashier", "analyst", "tour guide", "gift shop clerk", "journalist"],show:["ringmaster", "juggler", "animal trainer", "strongman", "fortune teller", "trapeze artist", "clown", "acrobat", "magician", "ticket seller", "singer"],young:["nephew", "niece", "intern", "student", "volunteer", "coach", "patient", "visitor", "client", "passenger", "parent"],rich:["guest", "high roller", "aunt", "uncle", "heiress", "prima donna", "donor", "board member", "weather presenter", "anchor"],bell:["bellboy", "bellhop", "bellgirl", "night clerk", "receptionist"]};const lookOf=r=>{for(const k in LOOK)if(LOOK[k].includes(r))return k;return"boss"};
function castLooks(c){const u={};return c.cast.map(p=>{const k=lookOf(p.role.en)+(FEM.has(p.name.split(' ')[0])?'f':'m');u[k]=u[k]==null?c.n%2:u[k]+1;return k+u[k]%2})}

const FEM=new Set("Agnes Alma Anita Beatrice Bianca Camille Clara Cordelia Daphne Delia Dolores Edith Elsa Esther Felicity Flora Frida Gemma Gloria Harriet Helena Ida Imogen Ines Isadora Joan Josephine Juno Klara Lavinia Lilian Lola Lucia Mabel Marguerite Matilda Mercedes Mina Nadia Nina Octavia Odile Pearl Petra Philippa Regina Rosalind Sabine Selma Sofia Tabitha Thea Ursula Vera Viola Wilhelmina Yara Zelda Amara Dalia Greta Hana Ilse Marta Olga Rita Ulla Wanda Valéria Lia".split(' '));

// ---------- room name translations ----------
const RPT={'study':'escritório','library':'biblioteca','dining room':'sala de jantar','kitchen':'cozinha','ballroom':'salão de baile','conservatory':'jardim de inverno','master bedroom':'quarto principal','guest room':'quarto de hóspedes','wine cellar':'adega',"servants' quarters":'ala dos empregados','billiard room':'sala de bilhar','chapel':'capela','emergency':'emergência','pharmacy':'farmácia','records room':'arquivo','radiology':'radiologia','operating room':'centro cirúrgico','ward A':'ala A','ward B':'ala B','cafeteria':'refeitório','laboratory':'laboratório',"doctors' lounge":'sala dos médicos','laundry':'lavanderia','morgue office':'necrotério','main vault':'cofre principal','lobby':'saguão',"manager's office":'sala do gerente','security room':'sala de segurança','safe deposit room':'sala dos cofres','counting room':'sala de contagem','archive':'arquivo','staff kitchen':'copa','boardroom':'sala do conselho','IT room':'sala de TI','loan office':'crédito','loading dock':'doca de carga','staff room':'sala dos professores',"principal's office":'diretoria','science lab':'laboratório de ciências','gym':'ginásio','art room':'sala de artes','music room':'sala de música','classroom 3B':'sala 3B',"janitor's closet":'depósito do zelador','computer lab':'laboratório de informática','auditorium':'auditório','reception':'recepção','honeymoon suite':'suíte de lua de mel','bar':'bar','luggage room':'maleiro','room 12':'quarto 12','rooftop':'terraço','spa':'spa','service elevator':'elevador de serviço','main stage':'palco principal','dressing rooms':'camarins','orchestra pit':'fosso da orquestra','fly gallery':'varanda técnica','box five':'camarote cinco','costume shop':'figurino','prop room':'depósito de cenário','foyer':'foyer',"director's office":'sala do diretor','rehearsal room':'sala de ensaio','lighting booth':'cabine de luz','cellar':'porão','main hall':'salão principal','Egyptian wing':'ala egípcia','dinosaur hall':'salão dos dinossauros','restoration studio':'ateliê de restauro','security office':'segurança','gift shop':'loja','east gallery':'galeria leste','treasury':'tesouro','café':'café','loading bay':'doca','big top ring':'picadeiro','animal wagons':'vagões dos animais','clown wagon':'vagão dos palhaços','ticket booth':'bilheteria',"owner's caravan":'trailer do dono','costume tent':'tenda de figurino','food stand':'barraca de comida','trapeze rigging':'trapézio','storage wagon':'vagão de depósito','mirror maze':'labirinto de espelhos','strongman tent':'tenda do homem-forte','music stand':'coreto',"captain's bridge":'ponte de comando',"purser's office":'escritório do comissário','engine room':'casa de máquinas','galley':'cozinha de bordo','deck A':'deck A','lifeboat deck':'deck dos botes','cabin corridor':'corredor das cabines','casino lounge':'salão de jogos','pool deck':'deck da piscina','crew quarters':'alojamento da tripulação','CEO office':'sala do CEO','server room':'sala dos servidores','open office':'escritório aberto','legal office':'jurídico','print room':'sala de impressão','HR office':'RH','security desk':'segurança','rooftop terrace':'terraço','Studio A':'Estúdio A','Studio B':'Estúdio B','control room':'sala de controle','green room':'camarim de convidados','makeup room':'maquiagem','wardrobe':'figurino','editing suite':'ilha de edição','newsroom':'redação','cable room':'sala de cabos',"producer's office":'sala da produção','main floor':'salão de jogos','high-roller room':'sala VIP de apostas','cashier':'caixa','vault':'cofre','chip workshop':'oficina de fichas','VIP lounge':'lounge VIP'};
let RNmode=null;const RN=n=>{const l=RNmode||lang();return l==='pt'?(RPT[n]||n):n};

function ptGender(n){const w=n.split(' ')[0].toLowerCase();if(['camarins','vagões'].includes(w))return'mp';if(w==='spa')return'm';if(/a$/.test(w)||['ponte','suíte','cabine','redação','recepção','maquiagem'].includes(w))return'f';return'm'}
function PREP(p,n){const g=ptGender(n);const map={na:{f:'na',m:'no',mp:'nos'},da:{f:'da',m:'do',mp:'dos'},pela:{f:'pela',m:'pelo',mp:'pelos'}};return map[p][g]+' '+n}
function mergeLang(a,b){if(Array.isArray(a)&&a.length>=2&&typeof a[0]==='string'&&typeof a[1]==='string'){const o=a.slice();o[1]=b[1];return o}if(Array.isArray(a))return a.map((x,i)=>mergeLang(x,b[i]));if(a&&typeof a==='object'){const o={};for(const k in a)o[k]=mergeLang(a[k],b[k]);return o}return a}

const {CONTAINER,CNAME}=window.MM_WORLD;
// ---------- constants ----------
const MIN_PINS=5;const T=48,WH=58,INK='#21130d';let MW=0,MH=0;
let G=null; // game state
const FONT_T="900 16px 'MM Title',sans-serif",FONT_B="13px 'Special Elite',monospace";

// =====================================================================
// MYSTERY GENERATOR
// =====================================================================
// ---- evidence families: MARKS stay at the crime scene, TRACES get carried away and hidden ----
const MARKS=[
 {id:'shoes',art:'shoeprint',cols:['#3a2a1a','#7a1e2a','#4a5a6a','#141012'],vals:[['heavy work boots','botas pesadas de trabalho'],['high heels','sapatos de salto alto'],['rubber-soled sneakers','tênis de sola de borracha'],['polished dress shoes','sapatos sociais engraxados']],
  title:cr=>[`Shoe prints in the ${RN(cr)}`,`Pegadas ${PREP('na',RN(cr))}`],text:(v,cr)=>[`Prints of ${v[0]}, still damp. They leave the ${RN(cr)} in a hurry — and turn away from the main door.`,`Pegadas de ${v[1]}, ainda úmidas. Saem ${PREP('da',RN(cr))} com pressa — e desviam da porta principal.`],
  sub:[[`More than one person here wears shoes like these. Look closely at everyone.`,`Mais de uma pessoa aqui usa sapatos assim. Observe todo mundo.`],[`Size 39. Half the building wears 39.`,`Número 39. Metade do prédio calça 39.`]],
  obs:v=>[`wears ${v[0]}`,`usa ${v[1]}`],how:v=>[`left prints of ${v[0]}`,`deixou pegadas de ${v[1]}`]},
 {id:'thread',art:'thread',cols:['#b8282e','#3a6a3a','#8a8a8a','#1f2a5a'],vals:[['red wool','lã vermelha'],['green tweed','tweed verde'],['grey flannel','flanela cinza'],['navy velvet','veludo azul-marinho']],
  title:cr=>[`A thread on the latch`,`Um fio preso na tranca`],text:(v,cr)=>[`A thread of ${v[0]} snagged on the latch of the ${RN(cr)} — torn off by someone who left in a rush, sleeve first.`,`Um fio de ${v[1]} preso na tranca ${PREP('da',RN(cr))} — arrancado por alguém que saiu às pressas, de manga e tudo.`],
  sub:[[`Coats like that are not rare tonight. Check every sleeve.`,`Casacos assim não são raros esta noite. Confira cada manga.`],[`Pulled hard. Whoever wore it didn't stop to look back.`,`Puxado com força. Quem usava não parou para olhar.`]],
  obs:v=>[`wears a ${v[0]} coat`,`usa casaco de ${v[1]}`],how:v=>[`snagged a ${v[0]} sleeve on the latch`,`prendeu a manga de ${v[1]} na tranca`]},
 {id:'button',art:'button',cols:['#c9a24a','#efe6da','#1c1416','#b8bcc4'],vals:[['brass anchor','âncora de latão'],['mother-of-pearl','madrepérola'],['black leather','couro preto'],['silver crest','brasão prateado']],
  title:cr=>[`A button under the furniture`,`Um botão debaixo dos móveis`],text:(v,cr)=>[`A ${v[0]} button, thread still attached, under the furniture of the ${RN(cr)}. It didn't fall off — it was ripped off.`,`Um botão de ${v[1]}, ainda com a linha, debaixo dos móveis ${PREP('da',RN(cr))}. Não caiu — foi arrancado.`],
  sub:[[`Count the buttons on every jacket you meet.`,`Conte os botões de cada paletó que encontrar.`],[`Someone crouched here. Long enough to lose it, too fast to notice.`,`Alguém se agachou aqui. Tempo bastante para perder, rápido demais para notar.`]],
  obs:v=>[`jacket with ${v[0]} buttons`,`paletó com botões de ${v[1]}`],how:v=>[`lost a ${v[0]} button crouching by the door`,`perdeu um botão de ${v[1]} agachado(a) perto da porta`]},
 {id:'feather',art:'feather',cols:['#2a7a8a','#141012','#f2ece0','#8a5a2a'],vals:[['peacock','pavão'],['black crow','corvo'],['white ostrich','avestruz branca'],['pheasant','faisão']],
  title:cr=>[`A feather by the door`,`Uma pena perto da porta`],text:(v,cr)=>[`A ${v[0]} feather by the door of the ${RN(cr)} — the kind that decorates a hat brim. Bent, as if someone ducked out fast.`,`Uma pena de ${v[1]} perto da porta ${PREP('da',RN(cr))} — daquelas que enfeitam aba de chapéu. Dobrada, como se alguém tivesse saído abaixado.`],
  sub:[[`Look up: who is wearing a hat tonight?`,`Olhe para cima: quem está de chapéu esta noite?`],[`Still soft. It fell minutes before the alarm.`,`Ainda macia. Caiu minutos antes do alarme.`]],
  obs:v=>[`hat with a ${v[0]} feather`,`chapéu com pena de ${v[1]}`],how:v=>[`dropped a ${v[0]} feather from their hat while ducking out`,`deixou cair uma pena de ${v[1]} do chapéu ao sair abaixado(a)`]},
 {id:'hand',art:'handprint',cols:['#2a4ab8','#efe6d6','#1c1c1c','#e8e8e0'],vals:[['blue ink','tinta azul'],['flour','farinha'],['engine grease','graxa'],['chalk dust','pó de giz']],
  title:cr=>[`A smudged handprint`,`Uma marca de mão borrada`],text:(v,cr)=>[`A handprint in ${v[0]} on the doorframe of the ${RN(cr)}. Someone steadied themselves here — with dirty fingers.`,`Uma marca de mão de ${v[1]} no batente ${PREP('da',RN(cr))}. Alguém se apoiou aqui — com os dedos sujos.`],
  sub:[[`Hands get washed. Fingernails don't lie.`,`Mãos se lavam. Unhas não mentem.`],[`Right hand. Small smear on the thumb.`,`Mão direita. Um borrão no polegar.`]],
  obs:v=>[`${v[0]} on the fingertips`,`dedos sujos de ${v[1]}`],how:v=>[`left a ${v[0]} handprint on the doorframe`,`deixou uma marca de mão de ${v[1]} no batente`]}];
const TRACES=[
 {id:'smell',art:'handkerchief',obj:[['A silk handkerchief','Um lenço de seda','a silk handkerchief','um lenço de seda'],['A crumpled napkin','Um guardanapo amassado','a crumpled napkin','um guardanapo amassado']],cols:['#9a7ac8','#6a4a2a','#a8541e','#4aa87a'],vals:[['lavender perfume','perfume de lavanda'],['pipe tobacco','tabaco de cachimbo'],['cinnamon','canela'],['peppermint','hortelã']],
  text:(v,rm)=>[`Stuffed out of sight in the ${rm}. It reeks of ${v[0]} — someone wanted that smell off their hands, fast.`,`Escondido às pressas ${PREP('na',rm)}. Tem cheiro forte de ${v[1]} — alguém quis tirar esse cheiro das mãos, rápido.`],
  obs:v=>[`smells of ${v[0]}`,`cheiro de ${v[1]}`],how:(o,v)=>[`wiped their hands on ${o[2]} that still reeks of ${v[0]}`,`limpou as mãos em ${o[3]} que ainda cheira a ${v[1]}`]},
 {id:'stain',art:'glove',obj:[['A single glove','Uma luva sozinha','a glove','uma luva'],['A work apron','Um avental de trabalho','an apron','um avental']],cols:['#c41f2a','#c9a46a','#f2ead0','#d8dee4'],vals:[['fresh red paint','tinta vermelha fresca'],['sawdust','serragem'],['candle wax','cera de vela'],['sea salt','sal marinho']],
  text:(v,rm)=>[`Shoved behind other things in the ${rm}. Caked with ${v[0]} — it was worn somewhere messy, then ditched.`,`Enfiado atrás de outras coisas ${PREP('na',rm)}. Coberto de ${v[1]} — foi usado em algum lugar sujo e depois largado.`],
  obs:v=>[`${v[0]} on the sleeves`,`${v[1]} nas mangas`],how:(o,v)=>[`ditched ${o[2]} covered in ${v[0]}`,`largou ${o[3]} coberto(a) de ${v[1]}`]},
 {id:'sound',art:'bell',obj:[['A broken charm','Um berloque quebrado','a broken charm','um berloque quebrado'],['A loose key ring','Uma argola de chaveiro','a key ring','uma argola de chaveiro']],cols:['#c9a24a','#b8bcc4','#c41f2a','#2a6a4a'],vals:[['a jingling charm bracelet','pulseira de berloques que tilinta'],['a heavy bunch of keys','um molho de chaves pesado'],['a tiny silver bell','um sininho de prata'],['a ticking pocket watch','um relógio de bolso barulhento']],
  text:(v,rm)=>[`Kicked under something in the ${rm}. It came off ${v[0]} — the kind of thing you hear before you see.`,`Chutado para debaixo de algo ${PREP('na',rm)}. Soltou-se de ${v[1]} — daquelas coisas que se ouvem antes de ver.`],
  obs:v=>[`carries ${v[0]}`,`carrega ${v[1]}`],how:(o,v)=>[`broke ${o[2]} off ${v[0]} in the rush`,`quebrou ${o[3]} de ${v[1]} na correria`]},
 {id:'taste',art:'wrapper',obj:[['A candy wrapper','Um papel de bala','a candy wrapper','um papel de bala'],['A paper cone of sweets','Um cone de papel de doces','a cone of sweets','um cone de doces']],cols:['#1c1416','#d8a02a','#e8b85a','#9a6ac8'],vals:[['licorice','alcaçuz'],['butterscotch','caramelo'],['ginger candy','bala de gengibre'],['violet pastilles','pastilha de violeta']],
  text:(v,rm)=>[`Crumpled in the ${rm}, still sticky: ${v[0]}. Somebody chews these when nervous — very nervous, tonight.`,`Amassado ${PREP('na',rm)}, ainda grudento: ${v[1]}. Alguém masca isso quando fica nervoso — muito nervoso, hoje.`],
  obs:v=>[`always chewing ${v[0]}`,`vive mascando ${v[1]}`],how:(o,v)=>[`dropped ${o[2]} of ${v[0]} while waiting for the right moment`,`deixou cair ${o[3]} de ${v[1]} esperando a hora certa`]},
 {id:'scratch',art:'bandage',obj:[['A torn bandage','Um curativo rasgado','a bandage','um curativo'],['A stained plaster','Um band-aid usado','a plaster','um band-aid']],cols:['#c8506a','#8a6a4a','#c9a46a','#7ab8c8'],vals:[['rose thorns','espinhos de rosa'],['cat claws','unhas de gato'],['wood splinters','farpas de madeira'],['broken glass','vidro quebrado']],
  text:(v,rm)=>[`Thrown away in the ${rm}, fresh. Whoever wore it got scratched by ${v[0]} tonight — and didn't want anyone asking why.`,`Jogado fora ${PREP('na',rm)}, recente. Quem usava se arranhou em ${v[1]} hoje — e não queria que ninguém perguntasse por quê.`],
  obs:v=>[`scratches on the face (${v[0]})`,`arranhões no rosto (${v[1]})`],how:(o,v)=>[`got scratched by ${v[0]} and threw away ${o[2]}`,`se arranhou em ${v[1]} e jogou fora ${o[3]}`]}];
const HERRING=[['A rubber duck','Um patinho de borracha','','','duck'],['A blank envelope','Um envelope em branco','','','envelope'],['A tram ticket','Um bilhete de bonde','','','ticket'],['A cinema ticket from last week','Um ingresso de cinema da semana passada','Nothing on it but popcorn butter.','Nada além de manteiga de pipoca.','ticket'],['A grocery list','Uma lista de compras','Eggs, flour, more flour. Someone bakes a lot.','Ovos, farinha, mais farinha. Alguém faz muito bolo.','list'],['A broken umbrella','Um guarda-chuva quebrado','Wet, but everybody came in from the rain.','Molhado, mas todo mundo chegou da chuva.','umbrella'],['A crossword, half solved','Palavras cruzadas pela metade','7 down: "culprit". Left blank. Funny.','7 vertical: "culpado". Em branco. Engraçado.','crossword'],['A lost earring','Um brinco perdido','Cheap gold paint. Not worth stealing.','Dourado barato. Não vale nada.','earring'],['A torn postcard','Um cartão-postal rasgado','"Wish you were here." From the seaside.','"Queria que você estivesse aqui." Da praia.','postcard'],['A chess piece','Uma peça de xadrez','A white knight. The board is nowhere to be seen.','Um cavalo branco. O tabuleiro não está em lugar nenhum.','chess'],['A dried flower','Uma flor seca','Pressed between pages long ago.','Prensada entre páginas há muito tempo.','flower']];

function buildMystery(c,rooms,seed){const r=rng(c.n*99991+7+(seed||0)*7919);const TH=window.MM_THEORY;const cast=c.cast.map((p,i)=>({...p,i,fem:FEM.has(p.name.split(' ')[0])}));
 const diff=c.difficulty;const vic=TH.VICTIM[c.n]||[];const cu=pick(r,[0,1,2,3,4,5].filter(i=>!vic.includes(c.cast[i].role.en)));const others=shuffle(r,[0,1,2,3,4,5].filter(i=>i!==cu));
 const a=others[0],b=others[1],cc=others[2],d=others[3],e=others[4];
 const MK=MARKS[(c.n*7+3+(seed||0))%MARKS.length],TC=TRACES[(c.n*3+1+(seed||0)*2)%TRACES.length];
 const fIdx=shuffle(r,[0,1,2,3]),tIdx=shuffle(r,[0,1,2,3]);
 const foot={};[cu,a,b].forEach(i=>foot[i]=fIdx[0]);[cc,d,e].forEach((i,k)=>foot[i]=fIdx[1+k%3]);
 const trace={};[cu,a,cc].forEach(i=>trace[i]=tIdx[0]);[b,d,e].forEach((i,k)=>trace[i]=tIdx[1+k%3]);
 const roomPool=shuffle(r,rooms);const crime=roomPool[0];const Q=roomPool[1],S=roomPool[2],A_room=roomPool[3];
 let mt=(c.synopsis.en.match(/(\d{1,2}):(\d{2})/)||[0,'22','50']);let tot=(+mt[1])*60+(+mt[2]);if(tot<12*60)tot=23*60+40;tot-=12+Math.floor(r()*20);const HH=m=>`${Math.floor(m/60)%24}:${String(m%60).padStart(2,'0')}`,TIME=HH(tot),LK0=HH(Math.round((tot-55)/10)*10),LK1=HH(Math.round((tot+30)/10)*10);const twist=diff!=='hard'?null:((seed||0)+c.n)%2?'clock':'liar';const dl=[25,30,35,40][Math.floor(r()*4)],T0=twist==='clock'?HH(tot-dl):TIME;
 const alibi={};cast.forEach((p,i)=>{alibi[i]=roomPool[4+i]||pick(r,rooms)});alibi[a]=A_room;alibi[e]=A_room;alibi[cu]=Q;
 const N=i=>cast[i].name,isPT=()=>(RNmode||lang())==='pt';
 const extra={};cast.forEach((p,i)=>extra[i]=[]);
 extra[e].push([`At ${T0} I was in the ${RN(A_room)} with ${N(a)}. We never left.`,`Às ${T0} eu estava ${PREP('na',RN(A_room))} com ${N(a)}. Não saímos de lá.`,'where']);
 extra[a].push([`${N(e)} can tell you — we were together at ${T0}.`,`${N(e)} pode confirmar — às ${T0} estávamos juntos.`,'where']);
 const items=[];let diffLine,alibi2=null;
 if(diff==='easy'){
  const ob=MK.obs(MK.vals[foot[cu]]);extra[d].push([`Around ${TIME} someone hurried into the ${RN(crime)}. I only saw them from behind: ${ob[0]}.`,`Lá pelas ${TIME} alguém entrou correndo ${PREP('na',RN(crime))}. Só vi de costas: ${ob[1]}.`,'saw']);
  diffLine=[`${N(d)} saw them slip into the ${RN(crime)}, but only from behind.`,`${N(d)} viu alguém entrar ${PREP('na',RN(crime))}, mas só de costas.`];
 }else if(diff==='medium'){
  // the key log: nobody points at the liar, the team has to cross it with what each person said
  const logR=shuffle(r,[Q,A_room,roomPool[4+b]||S,crime].filter((x,i,a)=>a.indexOf(x)===i));const LG=x=>x===Q?[`${RN(x)}: key on the hook from ${LK0} to ${LK1}, never taken.`,`${RN(x)}: chave no gancho das ${LK0} às ${LK1}, ninguém retirou.`]:x===crime?[`${RN(x)}: key taken at ${HH(tot-40)}, not returned.`,`${RN(x)}: chave retirada às ${HH(tot-40)}, não devolvida.`]:[`${RN(x)}: open all night.`,`${RN(x)}: aberto a noite toda.`];
  items.push({kind:'record',art:'keylog',room:roomPool[6]||S,title:['The night key log','O registro de chaves da noite'],text:[logR.map(x=>LG(x)[0]).join('\n'),logR.map(x=>LG(x)[1]).join('\n')],sub:[[`Signed by the night staff. No erasures.`,`Assinado pela equipe da noite. Sem rasuras.`],[`Compare it with where each person says they were.`,`Compare com onde cada pessoa diz que estava.`]]});
  diffLine=[`But the ${RN(Q)} had been locked all evening — the alibi never stood a chance.`,`Mas ${RN(Q)} ficou trancado(a) a noite toda — o álibi nunca teve chance.`];
 }else if(twist==='clock'){
  // the clock in the crime room runs fast: at the time it shows, the culprit has a perfect alibi
  alibi2={};cast.forEach((p,i)=>{alibi2[i]=roomPool[(5+i*2)%roomPool.length]});alibi2[cu]=S;alibi2[b]=S;alibi2[a]=roomPool[3];
  extra[b].push([`At ${TIME} I was in the ${RN(S)} with ${N(cu)}. I would swear it anywhere.`,`Às ${TIME} eu estava ${PREP('na',RN(S))} com ${N(cu)}. Juro em qualquer lugar.`,'where']);
  extra[cu].push([`At ${TIME}, exactly when it happened, I was with ${N(b)}. Ask, please.`,`Às ${TIME}, bem na hora, eu estava com ${N(b)}. Pode perguntar.`,'where']);
  items.push({kind:'record',art:'clock',room:roomPool[7]||S,title:["The watchmaker's note",'O bilhete do relojoeiro'],text:[`"I came to see the wall clock of the ${RN(crime)}. Beautiful piece, terrible temper: it runs exactly ${dl} minutes fast. I had no parts with me, so I left it as it is. I will be back on Thursday to set it right. Please do not trust it until then, and please do not hit it again."`,`"Vim ver o relógio de parede ${PREP('da',RN(crime))}. Bela peça, péssimo gênio: está exatos ${dl} minutos adiantado. Eu não tinha as peças comigo, então deixei como está. Volto na quinta para acertar. Até lá, por favor, não confiem nele, e por favor não batam nele de novo."`],sub:[[`Dated this morning.`,`Com a data de hoje de manhã.`]]});
  diffLine=[`The clock ran ${dl} minutes fast: it really happened at ${T0}, and at ${T0} nobody could vouch for them.`,`O relógio estava ${dl} minutos adiantado: tudo aconteceu às ${T0}, e às ${T0} ninguém podia confirmar onde ${cast[cu].fem?'ela':'ele'} estava.`];
 }else{
  alibi[b]=Q;
  extra[b].push([`${N(cu)} was with me in the ${RN(Q)} at ${TIME}. I'm sure of it.`,`${N(cu)} estava comigo ${PREP('na',RN(Q))} às ${TIME}. Tenho certeza.`,'where']);
  extra[cu].push([`Ask ${N(b)}. We were together.`,`Pergunte a ${N(b)}. Estávamos juntos.`,'where']);
  items.push({kind:'record',art:'notebook',room:S,title:[`${N(b)}'s pocket notebook`,`Caderninho de ${N(b)}`],text:[`Last entry, ${TIME}: "Still waiting in the ${RN(S)}. Nobody came. Again."`,`Última anotação, ${TIME}: "Ainda esperando ${PREP('na',RN(S))}. Ninguém apareceu. De novo."`],sub:[[`Alone in the ${RN(S)}... then who was keeping company in the ${RN(Q)}?`,`Sozinho(a) ${PREP('na',RN(S))}... então quem estava fazendo companhia ${PREP('na',RN(Q))}?`],[`Shaky handwriting. On the cover, a detail: ${TC.obs(TC.vals[trace[b]])[0]}.`,`Letra tremida. Na capa, um detalhe: ${TC.obs(TC.vals[trace[b]])[1]}.`]]});
  extra[d].push([`I only talk to detectives who have done their homework. Pin a few clues first.`,`Só falo com detetives que fizeram a lição de casa. Prenda algumas pistas primeiro.`,'gate']);
  extra[d].push([`At ${TIME} I passed the ${RN(S)}: ${N(b)} was there, alone, checking a watch.`,`Às ${TIME} passei ${PREP('pela',RN(S))}: ${N(b)} estava lá, sozinho(a), olhando o relógio.`,'saw']);
  diffLine=[`${N(b)} covered for them — but ${N(b)}'s own notebook put ${N(b)} alone in the ${RN(S)}.`,`${N(b)} deu cobertura — mas o próprio caderninho de ${N(b)} mostrava que estava sozinho(a) ${PREP('na',RN(S))}.`];
 }
 const mv=MK.vals[foot[cu]],tv=TC.vals[trace[cu]];
 items.push({kind:'floor',art:MK.art,artCol:MK.cols[foot[cu]],room:crime,title:MK.title(crime),text:MK.text(mv,crime),sub:MK.sub.slice()});
 const obj=pick(r,TC.obj);const trRoom=pick(r,rooms.filter(x=>x!==crime));
 items.push({kind:'item',art:TC.art,artCol:TC.cols[trace[cu]],room:trRoom,title:[obj[0],obj[1]],text:TC.text(tv,RN(trRoom)),sub:[[`The same detail — ${TC.obs(tv)[0]} — fits more than one person tonight.`,`O mesmo detalhe — ${TC.obs(tv)[1]} — serve para mais de uma pessoa esta noite.`],[`Why carry it this far from the ${RN(crime)}?`,`Por que levar isso tão longe ${PREP('da',RN(crime))}?`]]});
 items.push({kind:'scene',art:'scene',room:crime,title:['The crime scene','A cena do crime'],text:[(twist==='clock'?`The wall clock fell in the rush and stopped at ${TIME}. `:`The ${RN(crime)}, ${TIME}. `)+`The door wasn't forced and nothing else was touched: whoever did this knew exactly where to go — and left something behind.`,(twist==='clock'?`O relógio da parede caiu na correria e parou às ${TIME}. `:`${RN(crime).charAt(0).toUpperCase()+RN(crime).slice(1)}, ${TIME}. `)+`A porta não foi forçada e nada mais foi mexido: quem fez isso sabia exatamente aonde ir — e deixou algo para trás.`],sub:[[c.objective.en,c.objective.pt],twist==='clock'?[`An old clock. Is it a good witness?`,`Um relógio antigo. Será uma boa testemunha?`]:[`Someone in this building is lying about where they were at ${TIME}.`,`Alguém neste prédio está mentindo sobre onde estava às ${TIME}.`]]});
 // ---- HOW: one object proves the method; from medium on a second object points the wrong way and a witness rules it out ----
 const ME=shuffle(r,TH.METHODS),how=ME[0],decoy=ME[1];const free=x=>pick(r,rooms.filter(q=>q!==crime));
 const mItem=m=>({kind:'method',art:m.art,artCol:'#c9a46a',room:free(),title:m.t,text:m.x,sub:[m.s]});
 if(diff==='hard'){const le=TH.LETTER[how.id];items.push({kind:'method',cipher:1,art:'letter',room:free(),title:['An unsigned letter','Uma carta sem assinatura'],text:[le[0].join('\n'),le[1].join('\n')],sub:[['An ordinary letter. But the pen pressed harder at the start of every line.','Uma carta comum. Mas a caneta apertou mais forte no começo de cada linha.'],['Who sends a letter like this on a night like this?','Quem manda uma carta dessas numa noite dessas?']]});items.push(mItem(decoy),mItem(ME[2]))}
 else{items.push(mItem(how));if(diff!=='easy')items.push(mItem(decoy))}
 extra[e].push([...decoy.no,'saw']);extra[cc].push([...ME[2].no,'saw']);
 if(diff==='hard')extra[cu].push([...decoy.yes,'saw']);
 const hows=shuffle(r,ME.slice(0,4));
 // ---- WHY: three people had a reason; only the paper that carries the culprit's own detail explains tonight ----
 const MO=shuffle(r,TH.MOTIVES),why_=MO[0];const pItem=(m,i)=>({kind:'motive',own:i,art:m.art,room:free(),title:m.t,text:diff==='hard'?TH.LONG[m.id].slice():[m.x[0],m.x[1]],sub:[TH.PAPER[TC.id](TC.vals[trace[i]]),['Everybody has a reason. Whose is this one?','Todo mundo tem um motivo. De quem é este?']]});
 items.push(pItem(why_,cu),pItem(MO[1],d));if(diff==='hard')items.push(pItem(MO[2],b));
 const whys=shuffle(r,MO.slice(0,4));
 const nh=diff==='hard'?2:1;shuffle(r,HERRING).slice(0,nh).forEach(h=>items.push({kind:'herring',art:h[4],room:pick(r,rooms),title:[h[0],h[1]],text:[h[2],h[3]],sub:[]}));
 const TR={nervous:['I— I already told the others, I didn\'t see anything strange.','Eu— eu já disse pros outros, não vi nada estranho.'],charming:['Detective! What a pleasure. Ask me anything.','Detetive! Que prazer. Pergunte o que quiser.'],grumpy:['Make it quick, I have work to do.','Seja rápido, tenho trabalho a fazer.'],gossipy:['Oh, I know everything that happens here, darling.','Ah, eu sei de tudo que acontece aqui, querido.'],ambitious:['I hope this doesn\'t slow down my plans.','Espero que isso não atrapalhe meus planos.'],forgetful:['Hmm, what was the question again?','Hum, qual era a pergunta mesmo?'],secretive:['I prefer to keep to myself.','Prefiro ficar na minha.'],loyal:['I\'d never betray this place.','Eu nunca trairia este lugar.'],jealous:['Some people here get everything handed to them.','Tem gente aqui que ganha tudo de mão beijada.'],theatrical:['What a night! What a TERRIBLE night!','Que noite! Que noite TERRÍVEL!'],meticulous:['I keep track of every minute. Always.','Eu anoto cada minuto. Sempre.'],sleepy:['*yawn* Is it morning yet?','*bocejo* Já amanheceu?'],suspicious:['Why are you asking ME?','Por que está perguntando pra MIM?'],cheerful:['Hello hello! Terrible business, isn\'t it?','Olá, olá! Que coisa horrível, né?'],proud:['I am above all this, you understand.','Eu estou acima disso tudo, entende?'],clumsy:['Oops — sorry, I keep bumping into things tonight.','Ops — desculpa, hoje estou esbarrando em tudo.']};
 const gos={};if(diff!=='easy'){const GS=shuffle(r,TH.GOSSIP);shuffle(r,[0,1,2,3,4,5]).slice(0,diff==='hard'?5:3).forEach((i,k)=>{const t=pick(r,[0,1,2,3,4,5].filter(x=>x!==i));gos[i]=[GS[k%6](N(t))]})}
 const testimony=cast.map((p,i)=>{const lines=[];const tr=TR[p.trait.en]||TR.cheerful;lines.push(tr);
  lines.push([`At ${T0}? I was in the ${RN(alibi[i])}.`,`Às ${T0}? Eu estava ${PREP('na',RN(alibi[i]))}.`,'where']);if(alibi2&&i!==cu&&i!==b)lines.push([`Later, at ${TIME}, in the ${RN(alibi2[i])}. Alone.`,`Depois, às ${TIME}, ${PREP('na',RN(alibi2[i]))}. Sem companhia.`,'where']);
  extra[i].forEach(x=>lines.push(x));if(gos[i])gos[i].forEach(x=>lines.push([x[0],x[1],'who']));
  const o1=MK.obs(MK.vals[foot[i]]),o2=TC.obs(TC.vals[trace[i]]);
  const obs=[`Observed: ${o1[0]}; ${o2[0]}.`,`Observado: ${o1[1]}; ${o2[1]}.`];
  return{lines,obs,gate:extra[i].some(x=>x[2]==='gate')}});
 const why=[`${N(cu)} (${cast[cu].role.en}): ${MK.obs(mv)[0]} and ${TC.obs(tv)[0]} — only ${N(cu)} and ${N(a)} matched both, and ${N(a)} was with ${N(e)} in the ${RN(A_room)}.`,
  `${N(cu)} (${cast[cu].role.pt}): ${MK.obs(mv)[1]} e ${TC.obs(tv)[1]} — só ${N(cu)} e ${N(a)} batiam nas duas pistas, e ${N(a)} estava com ${N(e)} ${PREP('na',RN(A_room))}.`];
 let act=[(c.objective.en.match(/^Find out who (.+?)\.?$/i)||[0,''])[1],(c.objective.pt.match(/^Descubra quem (.+?)\.?$/i)||[0,''])[1]];
 const w0=act[0].split(' ')[0];if(!act[0]||!(/ed$/.test(w0)||['stole','took','cut','ate','hid','put','rang','threw','broke','sold','woke','wrote','never','swapped','forged'].includes(w0)))act[0]='set the whole plan in motion';
 if(!act[1]||/^(é|era|está|se |de )/.test(act[1]))act[1]='pôs todo o plano em prática';
 const fem=cast[cu].fem,ele=fem?'ela':'ele',mot=why_.h;
 const story=[`It was ${N(cu)}, the ${cast[cu].role.en}. About ${T0} they told everyone they were in the ${RN(Q)} — but they were in the ${RN(crime)}, where they ${act[0]}. How? They ${how.how[0]}. On the way out they ${MK.how(mv)[0]}; then they ${TC.how(obj,tv)[0]} and hid it in the ${RN(trRoom)}. ${diffLine[0]} The motive? ${mot[0].charAt(0).toUpperCase()+mot[0].slice(1)}.`,
  `Foi ${N(cu)}, ${fem?'a':'o'} ${cast[cu].role.pt}. Sobre as ${T0}, ${ele} disse a todos que estava ${PREP('na',RN(Q))} — mas estava ${PREP('na',RN(crime))}, onde ${act[1]}. Como? ${how.how[1].charAt(0).toUpperCase()+how.how[1].slice(1)}. Na saída, ${MK.how(mv)[1]}; depois ${TC.how(obj,tv)[1]} e escondeu ${PREP('na',RN(trRoom))}. ${diffLine[1]} O motivo? ${mot[1].charAt(0).toUpperCase()+mot[1].slice(1)}.`];
 return{cast,cu,crime,TIME,items,testimony,why,story,how:how.id,mot:why_.id,hows:hows.map(x=>x.id),whys:whys.map(x=>x.id),twist,T0,dbg:{foot,trace,a,b,cc,d,e,mk:MK.id,tc:TC.id,nohow:ME[3]&&hows.includes(ME[3])?ME[3].id:decoy.id,nowhy:MO[1].id,decoy:decoy.id}};}


// =====================================================================
// MAP GENERATOR
// =====================================================================
function buildMap(c){const m=MM_WORLD.buildMap(c);MW=m.MW;MH=m.MH;openSealed(m);return m}
// no room may ever be sealed by its own furniture: remove the piece that blocks the way
function openSealed(m){const flood=()=>{const D=new Uint8Array(MW*MH),q=[];for(let i=0;i<MW*MH;i++)if(m.roomId[i]===12&&m.tiles[i]===1&&!m.blocked[i]){q.push(i);D[i]=1;break}while(q.length){const u=q.pop();for(const d of[1,-1,MW,-MW]){const v=u+d;if(D[v]||m.tiles[v]!==1||m.blocked[v])continue;D[v]=1;q.push(v)}}return D};
 const shut=D=>m.rooms.filter(r=>{let n=0,ok=0;for(let i=0;i<MW*MH;i++)if(m.roomId[i]===r.id&&m.tiles[i]===1&&!m.blocked[i]){n++;ok+=D[i]}return ok<n*.5}).length;
 let bad=shut(flood());for(let it=0;it<6&&bad;it++){let best=null;for(const f of m.furn){const t=[];for(let y=f.y;y<f.y+2;y++)for(let x=f.x;x<f.x+f.w;x++){const i=y*MW+x;if(m.blocked[i]&&!m.furn.some(o=>o!==f&&x>=o.x&&x<o.x+o.w&&y===o.y))t.push(i)}if(!t.length)continue;t.forEach(i=>m.blocked[i]=0);const n=shut(flood());t.forEach(i=>m.blocked[i]=1);if(n<bad&&(!best||n<best.n))best={f,t,n}}
  if(!best)break;best.t.forEach(i=>m.blocked[i]=0);m.furn=m.furn.filter(f=>f!==best.f);m.furn.forEach((f,i)=>{if('i'in f)f.i=i});bad=best.n}}

// =====================================================================
// ASSETS
// =====================================================================
const IMG={};function img(src){if(!IMG[src]){IMG[src]=new Image();IMG[src].src=src}return IMG[src]}
function renderFloor(map,c){return MM_WORLD.renderFloor(map,c,RN)}
const furnSprite=f=>MM_WORLD.furnSprite(f);

// =====================================================================
// GAME SETUP
// =====================================================================
function start(c,players,onExit,opts){stop();opts=opts||{};const seed=opts.seed==null?1+Math.floor(Math.random()*9999):opts.seed;const nDet=players.filter(p=>!p.bot).length||1;const map=buildMap(c);const rn=map.rooms.filter(x=>x.id!==12).map(x=>x.name);RNmode='en';const mE=buildMystery(c,rn,seed);RNmode='pt';const mP=buildMystery(c,rn,seed);RNmode=null;const mys=mergeLang(mE,mP);const r=rng(c.n*31+5+seed*131);
 // place clues in containers / floor
 const plan=planSpecials(c,mys,r,seed);
 const byRoom=n=>map.rooms.find(x=>x.name===n);
 const floorItems=[];
 mys.items.forEach((it,k)=>{const rm=byRoom(it.room);it.id='c'+k;
  if(it.kind==='floor'||it.kind==='scene'){let x,y,tries=0;do{x=rm.x0+1+Math.floor(r()*(rm.x1-rm.x0-1));y=rm.y0+1+Math.floor(r()*(rm.y1-rm.y0-1));tries++}while((map.blocked[y*MW+x]||floorItems.some(f=>Math.abs(f.tx-x)<2&&Math.abs(f.ty-y)<2))&&tries<50);
   floorItems.push({i:floorItems.length,clue:it,x:(x+.5)*T,y:(y+.5)*T,tx:x,ty:y,fixed:true,kind:it.kind});}
  else{const cs=map.furn.filter(f=>f.room===rm.id&&CONTAINER.has(f.type)&&!f.clue);const f=cs.length?pick(r,cs):pick(r,map.furn.filter(f=>CONTAINER.has(f.type)&&!f.clue));f.clue=it;if(it.lock){f.lock=it.lock}if(it.heavy){f.heavy=1}}});
 // flavor for empty containers
 const EMPTY=[['Only dust.','Só poeira.'],['Old socks. Not a clue.','Meias velhas. Não é pista.'],['Nothing but receipts.','Só notas fiscais.'],['A dead spider. Ew.','Uma aranha morta. Eca.'],['Empty.','Vazio.'],['Some coins and a button.','Umas moedas e um botão.']];
 map.furn.forEach((f,i)=>{f.i=i;if(CONTAINER.has(f.type))f.flavor=pick(r,EMPTY)});
 const hall=map.rooms[12];
 const spots=[];{const b=map.board;for(let rad=2;rad<9&&spots.length<8;rad++)for(let dy=1;dy<=rad&&spots.length<8;dy++)for(let dx=-rad;dx<=rad+3&&spots.length<8;dx++){const x=b.tx+dx,y=b.ty+dy;const i=y*MW+x;if(map.tiles[i]===1&&!map.blocked[i]&&map.roomId[i]===12&&!spots.some(q=>Math.abs(q.x-x)<1&&Math.abs(q.y-y)<1))spots.push({x,y})}}
 const spawn=(i)=>{const q=spots[i%Math.max(1,spots.length)]||{x:map.board.tx+1,y:map.board.ty+2};return{x:(q.x+.5)*T,y:(q.y+.5)*T}};
 const ents=[];
 players.forEach((p,i)=>{const s=spawn(i);ents.push({kind:'det',color:PCOL[i%PCOL.length],me:!!p.me,id:p.id,remote:!!(opts.online&&!p.me),tx:s.x,ty:s.y,name:p.name,img:img(`img/det${p.hat}.webp`),x:s.x,y:s.y,vx:0,vy:0,face:-Math.PI/2,dirX:1,walk:0,path:null,wait:1+Math.random()*2,hand:null})});
 // NPC sprites by gender
 const looks=castLooks(c);
 mys.cast.forEach((p,i)=>{const sp=looks[i];const rm=pick(r,map.rooms.filter(x=>x.id!==12));
  ents.push({kind:'npc',ci:i,name:p.name,role:p.role,img:img(`img/npc/${sp}.webp`),sprite:sp,x:rm.cx+(r()-.5)*T*2,y:rm.cy+(r()-.5)*T*2,vx:0,vy:0,face:0,dirX:1,walk:0,path:null,wait:r()*3,talk:0,bubble:null,talked:false})});
 const me=ents.find(e=>e.me);me.tools={};hideTools(map,plan,r);
 G={online:!!opts.online,host:opts.online?!!opts.host:true,t0e:opts.t0||null,clockOff:opts.now?opts.now-Date.now():0,lastNpc:performance.now(),netT:0,syncT:0,dropK:0,lastSent:'',links:[],pos:{},detailId:null,th:{who:null,how:null,why:null},ok:{},sure:false,limit:60*({easy:10,medium:12,hard:15}[c.difficulty]+(nDet===1?2:0)),tense:-1,c,map,mys,ents,me,floorItems,dropped:[],board:[],plan,sp:{},cards:{},spot:null,blk:false,evN:0,evLog:[],evs:planEvents(c,seed),pts:0,got:{},asked:{},ask:null,pad:null,chase:null,spot2:null,alarm:null,t0:performance.now(),timeLeft:600,penalty:0,keys:{},paused:false,boardOpen:false,ended:false,toasts:[],float:[],onExit,cam:{x:me.x,y:me.y},flash:0,lastT:performance.now(),prompt:null,detail:null};
 mys.items.concat(plan.whole||[],plan.secret||[]).forEach(it=>G.cards[it.id]=it);G.limit=60*({easy:10,medium:13,hard:17}[c.difficulty]+(nDet===1?2:0));if(plan.types.includes('light'))makeTrail();
 G.floor=renderFloor(map,c);
 buildDOM();{const mc=$('#mini');if(mc){const k=Math.min(200/MW,170/MH);mc.width=Math.round(MW*k);mc.height=Math.round(MH*k)}}show(true);if(G.online)netAttach();window.MM_MUSIC&&MM_MUSIC('game');window.MM_MUSIC&&MM_MUSIC(null,0);requestAnimationFrame(loop);}

function stop(){if(G){if(G.unlisten)G.unlisten();G.ended=true;G=null;window.MM_MUSIC&&MM_MUSIC('menu')}window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku)}

// =====================================================================
// DOM / HUD
// =====================================================================
function buildDOM(){const root=$('#gameview');root.innerHTML=`<canvas id="gcv"></canvas>
 <div class="ghud"><div class="watch"><div class="wt" id="wt"></div><div class="wl">${L('until midnight','até a meia-noite')}</div></div>
 <div class="casechip"><b>${L('CASE','CASO')} #${String(G.c.n).padStart(2,'0')}</b> · ${esc(G.c.place[lang()])}</div>
 <canvas id="mini" width="208" height="176"></canvas>
 <div class="goal" id="goal"></div><div class="pock" id="pock"></div><div class="hand" id="hand"></div><div class="pick" id="pick"></div><div class="prompt" id="prompt"></div><div class="gtoast" id="gtoast"></div>
 <div class="keys">${L('WASD move · E interact · R drop · hold SPACE run · ESC menu','WASD andar · E interagir · R soltar · segure ESPAÇO correr · ESC menu')}</div></div>
 <div class="overlay" id="ovl"></div><div class="redflash" id="redflash"></div><div class="evb" id="evb"></div>`;
 window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);resize();}
function show(on){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id===(on?'gameview':'home')));window.MM_SCENE(!on)}
function resize(){const cv=$('#gcv');if(!cv)return;const d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;G&&(G.dpr=d);if(G){G.dark=document.createElement('canvas');G.dark.width=Math.ceil(innerWidth/2);G.dark.height=Math.ceil(innerHeight/2)}}
window.addEventListener('resize',()=>G&&resize());

function kd(e){if(!G||G.ended)return;const k=e.key.toLowerCase();
 if(k==='escape'){e.preventDefault();if(G.ask&&!G.paused){closeAsk();return}if(G.pad&&!G.paused){closePad();return}if(G.boardOpen&&!G.paused){closeBoard();return}togglePause();return}
 if(G.ask&&!G.paused){if(k==='e'){e.preventDefault();if(!e.repeat)closeAsk()}else if('1234'.includes(k)&&!G.ask.sub){const b=document.querySelectorAll('.askb .qb')[+k-1];if(b&&!b.disabled)b.click()}return}
 if(G.paused||busy())return;
 if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)){G.keys[k]=true;e.preventDefault()}
 if(k==='e'){if(!e.repeat){G.holdE=true;interact()}}if(k==='r'&&!e.repeat)drop();}
function ku(e){if(!G)return;if(e.key.toLowerCase()==='e')G.holdE=false;G.keys[e.key.toLowerCase()]=false}

function toast(msg){const el=$('#gtoast');if(!el)return;el.textContent=msg;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2200)}
function floatText(x,y,t,col='#FDEBBC'){G.float.push({x,y,t,col,life:1.6})}
function pickMsg(t){const el=$('#pick');if(!el)return;el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}

// =====================================================================
// INTERACTION
// =====================================================================
function nearest(){const me=G.me;let best=null,bd=1e9;const cand=[];
 G.map.furn.forEach(f=>{if(!CONTAINER.has(f.type))return;const fx=(f.x+f.w/2)*T,fy=(f.y+1)*T;cand.push({type:'furn',o:f,x:fx,y:fy,r:62})});
 G.floorItems.forEach(f=>{if(!f.taken)cand.push({type:'floor',o:f,x:f.x,y:f.y,r:52})});
 G.dropped.forEach(f=>cand.push({type:'drop',o:f,x:f.x,y:f.y,r:46}));
 spots().forEach(s=>cand.push({type:'spot',o:s,x:s.x,y:s.y,r:70}));if(G.online)G.ents.forEach(e=>{if(e.kind==='det'&&!e.me&&e.dizzy)cand.push({type:'help',o:e,x:e.x,y:e.y,r:80})});
 G.ents.forEach(e=>{if(e.kind==='npc'&&!e.hid)cand.push({type:'npc',o:e,x:e.x,y:e.y,r:64})});
 const b=G.map.board;cand.push({type:'board',x:b.x+b.w/2,y:b.y+T,r:110});
 cand.forEach(c=>{const d0=Math.hypot(c.x-me.x,c.y-me.y),d=c.type==='spot'||c.type==='help'?d0*.3:d0;if(d0<c.r&&d<bd){bd=d;best=c}});return best}
function promptText(t){if(!t)return'';const me=G.me;
 if(t.type==='help')return`E · ${L('help','ajudar')} ${t.o.name}`;
 if(t.type==='spot'&&t.o.kind==='btn')return`E · ${L('press the button','apertar o botão')}`;
 if(t.type==='spot'&&t.o.hold)return(t.o.kind==='fire'?L('Hold E · put the fire out','Segure E · apagar o fogo'):L('Hold E · untie the rope','Segure E · desamarrar a corda'))+L(' (faster in pairs)',' (em dupla é mais rápido)');
 if(t.type==='spot')return t.o.kind==='fuse'?`E · ${L('turn the lights back on','religar a luz')}`:`E · ${L('answer the phone','atender o telefone')}`;
 if(t.type==='furn'&&t.o.heavy)return L('Hold E · pull the boards off (slow alone, fast in pairs)','Segure E · arrancar as tábuas (sozinho demora, em dupla é rápido)');
 if(t.type==='furn'&&t.o.lock===2)return`E · ${L('enter the code','digitar a senha')}`;
 if(t.type==='furn'&&t.o.lock)return me.tools.key?`E · ${L('use the key','usar a chave')}`:`E · ${L('locked','trancado')}`;
 if(t.type==='furn'){const n=CNAME[t.o.type][lang()==='pt'?1:0];return t.o.open?`E · ${L('close','fechar')} ${n}`:`E · ${L('examine','examinar')} ${n}`}
 if(t.type==='floor')return`E · ${L('examine','examinar')}`;if(t.type==='drop')return`E · ${L('pick up','pegar')}`;
 if(t.type==='npc')return t.o.dead?`E · ${L('search the body of','examinar o corpo de')} ${t.o.name}`:me.tools.lost&&me.tools.lost.ci===t.o.ci?`E · ${L('give back','devolver')}: ${me.tools.lost.title[lang()==='pt'?1:0]}`:`E · ${L('talk to','falar com')} ${t.o.name}`;
 if(t.type==='board')return me.hand?`E · ${L('pin clue on the board','prender pista no quadro')}`:`E · ${L('open the Clue Board','abrir o Quadro de Pistas')}`}
function interact(){const t=nearest();if(!t)return;const me=G.me;
 if(t.type==='help'){t.o.dizzy=0;net('cure',{id:t.o.id,by:me.name});gain(2);sfx('type');return}
 if(t.type==='spot'&&t.o.kind==='btn'){pressBtn(t.o.n,me.name);return}
 if(t.type==='spot'&&t.o.hold)return;
 if(t.type==='spot'){useSpot();return}
 if(t.type==='furn'&&t.o.heavy)return;
 if(t.type==='furn'&&t.o.lock===2){openPad(t.o);return}
 if(t.type==='furn'&&t.o.lock){const f=t.o;if(!me.tools.key){sfx('click');floatText(t.x,t.y-90,L('Locked. Whoever has the key can open it.','Trancado. Quem estiver com a chave consegue abrir.'),'#f0c566');return}delete me.tools.key;f.lock=0;net('unlock',{i:f.i});done('key');sfx('type')}
 if(t.type==='furn'&&t.o.hide!=null&&!t.o.open){const f=t.o;f.open=1;found(f.hide,f.i);net('found',{ci:f.hide,i:f.i});gain(2);return}
 if(t.type==='furn'){const f=t.o;f.open=f.open?0:1;sfx('click');
  let took=false;if(f.open){if(f.clue&&f.clue.kind==='tool'){takeTool(f.clue);f.clue=null;f.taken=true;took=true}else if(f.clue){if(me.hand){toast(L('Something is here — but your hands are full. Press R to drop.','Tem algo aqui — mas suas mãos estão ocupadas. Aperte R para soltar.'))}else{me.hand=f.clue;credit(f.clue.id);pickMsg('+ '+f.clue.title[lang()==='pt'?1:0]);f.clue=null;f.taken=true;f.searched=true;took=true;sfx('type')}}
   else floatText(t.x,t.y-90,f.taken?L('Empty — someone already took what was here.','Vazio — alguém já levou o que tinha aqui.'):f.flavor[lang()==='pt'?1:0],'rgba(253,235,188,.8)')}net('furn',{i:f.i,o:f.open,k:took});return}
 if(t.type==='floor'){const fi=t.o;if(me.hand){toast(L('Hands full. Press R to drop what you carry.','Mãos ocupadas. Aperte R para soltar o que carrega.'));return}
  me.hand={...fi.clue,title:['Photo: '+fi.clue.title[0],'Foto: '+fi.clue.title[1]]};credit(fi.clue.id);sfx('type');pickMsg(L('+ photo taken','+ foto registrada'));return}
 if(t.type==='drop'&&t.o.clue.kind==='tool'){takeTool(t.o.clue);G.dropped=G.dropped.filter(x=>x!==t.o);net('undrop',{k:t.o.k});return}
 if(t.type==='drop'){if(me.hand){toast(L('Hands full.','Mãos ocupadas.'));return}me.hand=t.o.clue;G.dropped=G.dropped.filter(x=>x!==t.o);net('undrop',{k:t.o.k});sfx('click');return}
 if(t.type==='npc'){talk(t.o);return}
 if(t.type==='board'){if(me.hand){pin(me.hand);me.hand=null}else openBoard()}}
function drop(){const me=G.me;let cl=me.hand;if(!cl){const k=Object.keys(me.tools)[0];if(!k)return;cl=me.tools[k];delete me.tools[k]}const o={k:(window.MM_NET?MM_NET.id:'l')+'-'+(G.dropK++),clue:cl,x:me.x+Math.cos(me.face)*20,y:me.y+Math.sin(me.face)*14+10};G.dropped.push(o);net('drop',{...o,clue:G.cards[cl.id]||cl.kind==='tool'?{$:cl.id}:slim(cl)});me.hand=null;sfx('click')}
function talk(npc){const me=G.me;const t=G.mys.testimony[npc.ci];if(npc.dead){bodyCard(npc);return}if(me.tools.lost&&me.tools.lost.ci===npc.ci){trade(npc);return}
 openAsk(npc)}
function pin(card){const was=G.board.some(b=>b.id===card.id);if(!addCard(card)){toast(L('Already on the board.','Já está no quadro.'));return}net('pin',{card:slim(card),by:G.me.name});sfx('type');pickMsg(was?L('Notes added to the testimony!','Anotações somadas ao depoimento!'):L('Clue pinned on the board!','Pista presa no quadro!'));fuse()}

// =====================================================================
// BOARD UI
// =====================================================================
const PCOL=['#ff8a1f','#a66bff','#2ecc71','#ffd31a','#1fb5ff','#f2f2f2','#ff6ad5','#3346ff'];
function cardPos(id,i){if(!G.pos[id]){const rw=Math.floor(i/6);G.pos[id]=[.015+(i%6)*.163+(rw>2?.02:0),.05+(rw%3)*.31+(rw>2?.1:0)+((i*37)%5)*.006]}return G.pos[id]}
function pinColor(id){for(let k=G.links.length-1;k>=0;k--){const l=G.links[k];if(l.a===id||l.b===id)return l.c}return null}
function addLink(a,b,c,by,remote){if(a===b)return;if(G.links.some(l=>l.c===c&&((l.a===a&&l.b===b)||(l.a===b&&l.b===a))))return;G.links.push({a,b,c,by});if(!remote){net('link',{a,b,c,by});sfx('type')}}
function rmLink(a,b,c,remote){if(!remote&&c!==G.me.color)return;const n=G.links.length;G.links=G.links.filter(l=>!(l.c===c&&((l.a===a&&l.b===b)||(l.a===b&&l.b===a))));if(G.links.length!==n&&!remote){net('link',{a,b,c,rm:1});sfx('click')}}
function cardArt(b){if(b.kind==='testimony'||b.kind==='secret'&&b.ci!=null){return face(b.ci)}return b.art&&window.MM_CLUEART?MM_CLUEART(b.art,b.artCol):''}
function openBoard(){G.boardOpen=true;G.keys={};renderBoard()}
function closeBoard(){G.boardOpen=false;G.sure=false;$('#ovl').classList.remove('on');$('#ovl').innerHTML=''}
function renderBoard(){if(G.paused)return;const li=lang()==='pt'?1:0;const o=$('#ovl');o.classList.add('on');const selId=G.detailId;const myC=G.me.color;
 const sb=G.board.find(b=>b.id===selId);
 o.innerHTML=`<div class="cork"><div class="corkhead"><h2>${L('Clue Board','Quadro de Pistas')}</h2><span>${G.board.length} ${L('clues pinned','pistas presas')}</span><span class="mycol"><i style="background:${myC}"></i>${L('your thread','seu fio')}</span><span class="whint2">${L('drag a pin onto another clue to tie a thread · drag cards to organize · click your own thread to cut it · ESC closes','arraste um pino até outra pista para ligar um fio · arraste as fichas para organizar · só você corta os seus fios (clique neles) · ESC fecha')}</span><button class="x" id="bclose">ESC · ${L('CLOSE','FECHAR')} ✕</button></div>
 <div class="corkbody"><div class="wall" id="wall"><svg id="threads"></svg>${G.board.length?G.board.map((b,i)=>{const p=cardPos(b.id,i);const pc=pinColor(b.id);const cols=[...new Set(G.links.filter(l=>l.a===b.id||l.b===b.id).map(l=>l.c))];const art=cardArt(b);
   return`<div class="ccard ${b.kind} ${selId===b.id?'sel':''}" data-id="${b.id}" style="left:${p[0]*100}%;top:${p[1]*100}%;--rot:${((i*37)%7-3)*.7}deg"><i class="pinh" data-id="${b.id}" ${pc?`style="background:radial-gradient(circle at 35% 30%,#fff8,${pc} 45%,#0006)"`:''}></i>${cols.length>1?`<span class="pdots">${cols.map(c=>`<i style="background:${c}"></i>`).join('')}</span>`:''}${art?`<div class="cimg ${b.ci!=null?'por':''} ${b.half!=null?'hf'+b.half:''}"><img src="${art}" alt="" draggable="false"></div>`:''}<b>${esc(b.title[li])}</b><small>${b.kind==='testimony'?L('testimony','depoimento'):b.kind==='secret'?L('secret','segredo'):b.half!=null?L('half a page','metade de uma página'):b.kind==='herring'?L('object','objeto'):L('evidence','evidência')}</small></div>`}).join(''):`<p class="emptyb">${L('No clues yet. Explore the rooms, open drawers and cabinets, talk to people — then bring what you find here.','Nenhuma pista ainda. Explore as salas, abra gavetas e armários, converse com as pessoas — e traga o que encontrar para cá.')}</p>`}${talksHTML()}
</div>
 <div class="detail">${sb?`${cardArt(sb)?`<img class="dimg ${sb.ci!=null?'pt':''}" src="${cardArt(sb)}" alt="">`:''}<h3>${esc(sb.title[li])}</h3><p ${sb.mirror?(G.me.tools.mirror?(done('mirror'),''):'class="mir"'):''}>${sb.text[li]?esc(sb.text[li]):'<i style="opacity:.5">'+L('Nothing written on it.','Nada escrito.')+'</i>'}</p><ul>${sb.sub.map(s=>`<li>${esc(s[li])}</li>`).join('')}</ul>${(()=>{const ls=G.links.filter(l=>l.a===sb.id||l.b===sb.id);return ls.length?`<div class="dlinks">${ls.map(l=>{const oth=G.board.find(x=>x.id===(l.a===sb.id?l.b:l.a));return oth?`<div><i style="background:${l.c}"></i>${esc(l.by||'')} → ${esc(oth.title[li])}</div>`:''}).join('')}</div>`:''})()}`:`<p class="hint2">${L('Click a clue to read it.','Clique numa pista para ler.')}</p>`}</div></div>
 ${theoryHTML(li)}</div>`;
 $('#bclose').onclick=closeBoard;theoryBind(o);o.querySelectorAll('.tks button').forEach(b=>{b.onpointerdown=e=>e.stopPropagation();b.onclick=()=>{say(MM_NET.id,+b.dataset.s);net('say',{s:+b.dataset.s})}});
 const wall=$('#wall');if(!wall)return;drawThreads();
 // drag: pin → thread, card → move
 wall.onpointerdown=ev=>{const pin=ev.target.closest('.pinh');const card=ev.target.closest('.ccard');if(!card)return;ev.preventDefault();const wr=wall.getBoundingClientRect();
  if(pin){const a=pin.dataset.id;const svg=$('#threads');const tmp=document.createElementNS('http://www.w3.org/2000/svg','line');const pr=pin.getBoundingClientRect();const x0=pr.left+pr.width/2-wr.left,y0=pr.top+pr.height/2-wr.top;
   tmp.setAttribute('x1',x0);tmp.setAttribute('y1',y0);tmp.setAttribute('x2',x0);tmp.setAttribute('y2',y0);tmp.setAttribute('stroke',myC);tmp.setAttribute('stroke-width','3');tmp.setAttribute('stroke-dasharray','6 4');svg.appendChild(tmp);
   const mv=e=>{tmp.setAttribute('x2',e.clientX-wr.left);tmp.setAttribute('y2',e.clientY-wr.top)};
   const up=e=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);tmp.remove();const t=document.elementFromPoint(e.clientX,e.clientY);const tc=t&&t.closest&&t.closest('.ccard');if(tc&&tc.dataset.id!==a){addLink(a,tc.dataset.id,myC,G.me.name);renderBoard()}};
   window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);return}
  const id=card.dataset.id;const sx=ev.clientX,sy=ev.clientY;const p0=G.pos[id].slice();let moved=false;card.classList.add('drag');
  const mv=e=>{const dx=(e.clientX-sx)/wr.width,dy=(e.clientY-sy)/wr.height;if(Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy)>4)moved=true;const nx=Math.max(0,Math.min(.86,p0[0]+dx)),ny=Math.max(0,Math.min(.8,p0[1]+dy));G.pos[id]=[nx,ny];card.style.left=nx*100+'%';card.style.top=ny*100+'%';drawThreads()};
  const up=()=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);card.classList.remove('drag');if(moved){net('mv',{id,p:G.pos[id]})}else{G.detailId=id;sfx('hover');renderBoard()}};
  window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up)}}
function drawThreads(){const wall=$('#wall'),svg=$('#threads');if(!wall||!svg)return;const wr=wall.getBoundingClientRect();svg.setAttribute('width',wr.width);svg.setAttribute('height',wr.height);
 const ctr=id=>{const el=wall.querySelector(`.pinh[data-id="${id}"]`);if(!el)return null;const r=el.getBoundingClientRect();return[r.left+r.width/2-wr.left,r.top+r.height/2-wr.top]};
 const off={};svg.innerHTML=G.links.map(l=>{const A=ctr(l.a),B=ctr(l.b);if(!A||!B)return'';const key=[l.a,l.b].sort().join('|');const k=off[key]=(off[key]||0)+1;const sag=26+k*12;const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2+sag;
  const mine=l.c===G.me.color;return`<path d="M${A[0]},${A[1]} Q${mx},${my} ${B[0]},${B[1]}" stroke="rgba(0,0,0,.45)" stroke-width="5" fill="none" transform="translate(2,3)"/><path class="thr ${mine?'mine':''}" data-a="${l.a}" data-b="${l.b}" data-c="${l.c}" d="M${A[0]},${A[1]} Q${mx},${my} ${B[0]},${B[1]}" stroke="${l.c}" stroke-width="3.5" fill="none"><title>${esc(l.by||'')}</title></path>`}).join('');
 svg.querySelectorAll('.thr.mine').forEach(p=>p.onclick=()=>{rmLink(p.dataset.a,p.dataset.b,p.dataset.c);renderBoard()})}
const TK=['who','how','why'];
function need(){const n=G.online?G.ents.filter(e=>e.kind==='det').length:1;return Math.floor(n/2)+1}
function agreed(){return Object.values(G.ok).filter(Boolean).length}
function theoryHTML(li){const TH=window.MM_THEORY,M=id=>TH.METHODS.find(x=>x.id===id),W=id=>TH.MOTIVES.find(x=>x.id===id);const lock=G.board.length<MIN_PINS,t=G.th,full=t.who!=null&&t.how&&t.why;const mine=G.ok[G.online?MM_NET.id:'me'];
 const q=(n,h)=>`<h3><i>${n}</i>${h}</h3>`;const opts=(k,ids,F)=>`<div class="tops">${ids.map(id=>`<button class="top ${t[k]===id?'on':''}" data-k="${k}" data-v="${id}" ${lock?'disabled':''}>${esc(F(id).l[li])}</button>`).join('')}</div>`;
 const btn=lock?L(`${MIN_PINS-G.board.length} more clue(s)`,`Faltam ${MIN_PINS-G.board.length} pista(s)`):!full?L('Answer all three','Responda as três'):mine?L(`${agreed()} of ${need()} agreed`,`${agreed()} de ${need()} concordaram`):G.sure?L('SURE? ACCUSE','TEM CERTEZA? ACUSAR'):L('ACCUSE','ACUSAR');
 return`<div class="theory ${lock?'locked':''}"><div class="tq who">${q(1,L('Who?','Quem?'))}<div class="suspects">${G.mys.cast.map((p,i)=>{const e=G.ents.find(x=>x.kind==='npc'&&x.ci===i);return`<button class="sus ${t.who===i?'on':''} ${e.dead?'gone':''}" data-k="who" data-v="${i}" ${lock?'disabled':''}><img src="${face(i)}" alt=""><b>${esc(p.name)}</b><small>${esc(p.role[lang()])}</small></button>`}).join('')}</div></div>
 <div class="tq">${q(2,L('How?','Como?'))}${opts('how',G.mys.hows,M)}</div><div class="tq">${q(3,L('Why?','Por quê?'))}${opts('why',G.mys.whys,W)}</div>
 <div class="tgo"><button class="start ${G.sure&&!mine?'sure':''}" id="acc" ${lock||!full?'disabled':''}>${btn}</button><small>${G.online&&need()>1?L(`One chance only. ${need()} detectives must agree.`,`Só uma chance. ${need()} detetives precisam concordar.`):L('One chance only. Get one answer wrong and the culprit walks free.','Só uma chance. Uma resposta errada e o culpado sai livre.')}</small></div></div>`}
function theoryBind(o){o.querySelectorAll('.theory [data-k]').forEach(el=>el.onclick=()=>{const k=el.dataset.k;setTh(k,k==='who'?+el.dataset.v:el.dataset.v)});
 $('#acc').onclick=()=>{const id=G.online?MM_NET.id:'me';if(G.ok[id]){vote(id,false);return}if(!G.sure){G.sure=true;sfx('click');renderBoard();return}vote(id,true)}}
function setTh(k,v,remote){if(G.ended)return;G.th[k]=v;G.ok={};G.sure=false;if(!remote){net('th',{k,v});sfx('hover')}if(G.boardOpen&&!G.paused)renderBoard()}
function vote(id,on,remote){if(G.ended)return;G.ok[id]=on;if(!remote){net('ok',{id,on,th:G.th});sfx(on?'type':'hover');if(!on)G.sure=false}
 const t=G.th;if(on&&agreed()>=need()&&t.who!=null&&t.how&&t.why&&(!G.online||G.host)){net('acc',{th:t});accuse(t);return}
 if(remote&&on&&!G.boardOpen){const e=G.ents.find(x=>x.id===id);toast((e?e.name:'?')+L(' wants to accuse. Meet at the Clue Board.',' quer acusar. Vá até o Quadro de Pistas.'))}
 if(G.boardOpen&&!G.paused)renderBoard()}
function accuse(t){if(G.ended)return;const m=G.mys;G.res={who:t.who===m.cu,how:t.how===m.how,why:t.why===m.mot};G.th=t;end(G.res.who&&G.res.how&&G.res.why,'accuse')}
// =====================================================================
// PAUSE / END
// =====================================================================
function togglePause(){G.paused=!G.paused;G.keys={};const o=$('#ovl');if(!G.paused){if(G.boardOpen){renderBoard();return}o.classList.remove('on');o.innerHTML='';if(G.ask)renderAsk();if(G.pad)renderPad();return}const l=lang();o.classList.remove('low');
 o.classList.add('on');o.innerHTML=`<div class="pausewrap"><div class="pcase"><div class="pc-top">${L('CASE','CASO')} #${String(G.c.n).padStart(2,'0')}</div><div class="pc-loc">${esc(G.c.place[l])}</div><h3>${esc(G.c.title[l])}</h3><p class="pc-syn" id="pcs">${esc(G.c.synopsis[l])}</p><button class="ghost2" id="readall">${L('Read all','Ler tudo')}</button><div class="pc-obj">${esc(G.c.objective[l])}</div></div>
 <div class="pmenu"><h2>${L('Paused','Pausa')}</h2><small>${L('the clock keeps running','o relógio continua correndo')}</small><button class="pm" id="pres">${L('Resume','Continuar')}</button><button class="pm" id="pmus">${L('Music','Música')}: ${window.MM_MUSIC_ON&&MM_MUSIC_ON()?L('ON','LIGADA'):L('OFF','DESLIGADA')}</button><button class="pm" id="pctl">${L('How to play','Como jogar')}</button><button class="pm" id="pquit">${L('Leave case','Sair do caso')}</button><div class="plist"><b>${L('Detectives','Detetives')}</b>${G.ents.filter(e=>e.kind==='det').map(e=>`<div><i style="background:${e.color}"></i>${esc(e.name)}${e.me?` <em>(${L('you','você')})</em>`:''}</div>`).join('')}</div><div class="pctl" id="ctl" hidden>WASD — ${L('move','andar')}<br>${L('hold','segure')} SPACE — ${L('run','correr')}<br>E — ${L('examine / talk / pin','examinar / conversar / prender')}<br>R — ${L('drop item','soltar item')}<br>ESC — ${L('menu','menu')}</div></div></div>`;
 $('#readall').onclick=()=>{$('#pcs').classList.toggle('full')};$('#pmus').onclick=()=>{const on=MM_MUSIC_TOGGLE();$('#pmus').textContent=L('Music','Música')+': '+(on?L('ON','LIGADA'):L('OFF','DESLIGADA'))};$('#pres').onclick=()=>togglePause();$('#pctl').onclick=()=>{if(window.MM_TUTORIAL)MM_TUTORIAL();else $('#ctl').hidden=!$('#ctl').hidden};$('#pquit').onclick=()=>{const cb=G.onExit;stop();cb&&cb('room')}}
function end(win,why){if(G.ended)return;G.ended=true;const li=lang()==='pt'?1:0;const cu=G.mys.cast[G.mys.cu];const left=Math.max(0,G.timeLeft);
 if(win){try{const s=JSON.parse(localStorage.getItem('mm_solved')||'[]');if(!s.includes(G.c.n))s.push(G.c.n);localStorage.setItem('mm_solved',JSON.stringify(s))}catch(e){}}
 const sta=[win,win&&left>=G.limit/4,win&&G.plan.types.every(k=>G.sp[k])],ns=sta.filter(Boolean).length;if(win)try{const s=JSON.parse(localStorage.getItem('mm_stars')||'{}');s[G.c.n]=Math.max(s[G.c.n]||0,ns);localStorage.setItem('mm_stars',JSON.stringify(s))}catch(e){}
 const o=$('#ovl');o.classList.add('on');const mmss=`${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,'0')}`;const R=G.res,TH=window.MM_THEORY,mm=TH.METHODS.find(x=>x.id===G.mys.how),ww=TH.MOTIVES.find(x=>x.id===G.mys.mot);
 const row=(k,q,a)=>`<div class="ans ${R?(R[k]?'ok':'no'):''}"><i>${R?(R[k]?'✓':'✕'):'·'}</i><small>${q}</small><b>${esc(a)}</b></div>`;
 const head=win?L('You cracked the whole case!','Vocês desvendaram o caso inteiro!'):!R?L('The culprit got away…','O culpado escapou…'):R.who?L('Right person, wrong story. They were released for lack of proof.','Pessoa certa, história errada. Foi solta por falta de provas.'):L('You accused an innocent person. The culprit walked out the front door.','Vocês acusaram uma pessoa inocente. O culpado saiu pela porta da frente.');
 G.paused=false;G.boardOpen=false;G.ask=G.pad=null;o.classList.remove('low');o.innerHTML=`<div class="endwrap ${win?'win':'lose'}"><div class="stampbig">${win?L('CASE CLOSED','CASO ENCERRADO'):R?L('CASE LOST','CASO PERDIDO'):L('TIME\'S UP','TEMPO ESGOTADO')}</div><h1>${head}</h1>
 ${win?`<div class="stars">${[L('Case solved','Caso resolvido'),L('With time to spare (a quarter of the clock)','Com folga no relógio (um quarto do tempo)'),L(`All the secrets of the place (${G.plan.types.filter(k=>G.sp[k]).length} of ${G.plan.types.length})`,`Todos os segredos do lugar (${G.plan.types.filter(k=>G.sp[k]).length} de ${G.plan.types.length})`)].map((x,i)=>`<div class="${sta[i]?'on':''}"><i>★</i>${x}</div>`).join('')}</div>`:''}${rankHTML()}
 <div class="anss">${row('who',L('Who','Quem'),cu.name)}${row('how',L('How','Como'),mm.l[li])}${row('why',L('Why','Por quê'),ww.l[li])}</div>
 <div class="culprit"><img src="${face(G.mys.cu)}" alt=""><div><b>${esc(cu.name)}</b><small>${esc(cu.role[lang()])}</small><p>${esc(G.mys.story[li])}</p><h4>${L('The key evidence','A prova decisiva')}</h4><p class="whyp">${esc(G.mys.why[li])}</p></div></div>${win&&window.MM_STORY?MM_STORY.fileHTML(G.c,li):''}
 <div class="stats">${win?`${L('Time left','Tempo restante')}: <b>${mmss}</b> · `:''}${L('Clues pinned','Pistas presas')}: <b>${G.board.length}</b>${win?'':`<br>${L('Try this case again: the culprit, the method and the motive will be different.','Tente este caso de novo: o culpado, o método e o motivo serão outros.')}`}</div>
 <div class="pb"><button class="cream" id="eroom">${L('BACK TO CASE ROOM','VOLTAR À SALA')}</button><button class="ghost" id="emenu">${L('MAIN MENU','MENU PRINCIPAL')}</button></div></div>`;
 const cb=G.onExit;$('#eroom').onclick=()=>{stop();cb&&cb('room')};$('#emenu').onclick=()=>{stop();cb&&cb('menu')};sfx(win?'type':'click')}

// =====================================================================
// MOVEMENT / AI
// =====================================================================
function solid(px,py){const tx=Math.floor(px/T),ty=Math.floor(py/T);if(tx<0||ty<0||tx>=MW||ty>=MH)return true;const i=ty*MW+tx;return G.map.tiles[i]!==1||G.map.blocked[i]===1}
function moveEnt(e,dx,dy){const R=13;if(dx){const nx=e.x+dx;if(!solid(nx+Math.sign(dx)*R,e.y-6)&&!solid(nx+Math.sign(dx)*R,e.y+6))e.x=nx}if(dy){const ny=e.y+dy;if(!solid(e.x-8,ny+Math.sign(dy)*R)&&!solid(e.x+8,ny+Math.sign(dy)*R))e.y=ny}}
function bfs(sx,sy,tx,ty){const W=MW,H=MH,start=sy*W+sx,goal=ty*W+tx;const prev=new Int32Array(W*H).fill(-1);const q=[start];prev[start]=start;
 while(q.length){const cur=q.shift();if(cur===goal)break;const x=cur%W,y=(cur/W)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const ni=ny*W+nx;if(prev[ni]!==-1||G.map.tiles[ni]!==1||G.map.blocked[ni])continue;prev[ni]=cur;q.push(ni)}}
 if(prev[goal]===-1)return null;const path=[];let c=goal;while(c!==start){path.push({x:(c%W+.5)*T,y:((c/W|0)+.5)*T});c=prev[c]}return path.reverse()}
function aiStep(e,dt){if(e.dead||e.hid){e.walk=0;return}if(e.talk>0){e.talk-=dt;if(e.talk<=0)e.bubble=null;e.walk=0;return}
 if(!e.path||!e.path.length){e.wait-=dt;e.walk=0;if(e.wait<=0){const rms=G.map.rooms;const rm0=e.kind==='det'&&Math.random()<.3?rms[12]:rms[Math.floor(Math.random()*rms.length)];const rm=rm0.rects[Math.floor(Math.random()*rm0.rects.length)];
   let tx=Math.floor((rm.x0+1+Math.random()*(rm.x1-rm.x0-1))),ty=Math.floor((rm.y0+1+Math.random()*(rm.y1-rm.y0-1)));if(G.map.blocked[ty*MW+tx])return;
   e.path=bfs(Math.floor(e.x/T),Math.floor(e.y/T),tx,ty);e.wait=2+Math.random()*5}return}
 const p=e.path[0];const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy);const sp=(e.hurry?190:70)*dt;
 if(d<4){e.path.shift();if(!e.path.length)e.hurry=false;return}e.x+=dx/d*Math.min(sp,d);e.y+=dy/d*Math.min(sp,d);e.face=Math.atan2(dy,dx);if(Math.abs(dx)>1)e.dirX=dx<0?-1:1;e.walk+=dt*8}

// =====================================================================
// LOOP / RENDER
// =====================================================================
function loop(now){if(!G||G.ended&&!$('#ovl .endwrap'))return;const dt=Math.min(.05,(now-G.lastT)/1000);G.lastT=now;
 if(!G.ended){G.timeLeft=G.limit-(G.t0e?(Date.now()+G.clockOff-G.t0e)/1000:(now-G.t0)/1000)-G.penalty;const tn=G.timeLeft<60?.85:G.timeLeft<180?.45:0;if(tn!==G.tense){G.tense=tn;window.MM_MUSIC&&MM_MUSIC(null,tn)}if(G.timeLeft<=0){G.timeLeft=0;end(false)}}
 const me=G.me;
 if(!G.paused&&!busy()&&!G.ended){let ix=0,iy=0;const k=G.keys;if(k.a||k.arrowleft)ix--;if(k.d||k.arrowright)ix++;if(k.w||k.arrowup)iy--;if(k.s||k.arrowdown)iy++;
  if(me.dizzy){ix=-ix;iy=-iy}if(ix||iy){const l=Math.hypot(ix,iy);const sp=(k[' ']?250:155)*dt;moveEnt(me,ix/l*sp,iy/l*sp);const tf=Math.atan2(iy,ix);let df=tf-me.face;while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;me.face+=df*Math.min(1,dt*12);if(ix)me.dirX=ix;me.walk+=dt*(k[' ']?13:9)}else me.walk=0}
 extrasTick(dt);
 const npcAuto=!G.online||G.host||performance.now()-G.lastNpc>3000;
 G.ents.forEach(e=>{if(e.me)return;if(e.remote){const k=Math.min(1,dt*10);const mv=Math.hypot(e.tx-e.x,e.ty-e.y);if(mv>400){e.x=e.tx;e.y=e.ty}else{e.x+=(e.tx-e.x)*k;e.y+=(e.ty-e.y)*k}if(mv>2)e.walk+=dt*9;else e.walk=0;return}
  if(e.kind==='npc'&&!npcAuto){if(e.talk>0){e.talk-=dt;if(e.talk<=0)e.bubble=null}const k=Math.min(1,dt*6);if(e.tx!=null){const mv=Math.hypot(e.tx-e.x,e.ty-e.y);if(mv>300){e.x=e.tx;e.y=e.ty}else{e.x+=(e.tx-e.x)*k;e.y+=(e.ty-e.y)*k}e.walk=mv>1.5?e.walk+dt*8:0}return}
  aiStep(e,dt)});
 if(G.online)netTick(dt);
 G.float.forEach(f=>{f.life-=dt;f.y-=dt*18});G.float=G.float.filter(f=>f.life>0);
 G.cam.x+=(me.x-G.cam.x)*Math.min(1,dt*6);G.cam.y+=(me.y-G.cam.y)*Math.min(1,dt*6);
 draw(now/1000);hud();requestAnimationFrame(loop)}

function draw(t){const cv=$('#gcv');if(!cv)return;const g=cv.getContext('2d');const d=G.dpr||1;const W=innerWidth,H=innerHeight;const Z=1.15;
 g.setTransform(d,0,0,d,0,0);g.fillStyle='#050404';g.fillRect(0,0,W,H);
 g.save();g.translate(W/2,H/2);g.scale(Z,Z);g.translate(-Math.round(G.cam.x),-Math.round(G.cam.y));
 const vx0=G.cam.x-W/2/Z-T,vy0=G.cam.y-H/2/Z-T*2,vx1=G.cam.x+W/2/Z+T,vy1=G.cam.y+H/2/Z+T*2;
 g.drawImage(G.floor,0,0);
 // floor clues (subtle, not highlighted)
 G.floorItems.forEach(f=>{if(f.taken&&f.kind!=='floor')return;g.save();g.translate(f.x,f.y);if(f.kind==='floor'){g.fillStyle='rgba(30,18,10,.55)';for(let k=0;k<5;k++){g.save();g.translate(k*16-32,(k%2)*10-5);g.rotate(.3);g.beginPath();g.ellipse(0,0,5,9,0,0,7);g.fill();g.restore()}}else{g.fillStyle='rgba(223,6,31,.35)';g.beginPath();g.ellipse(0,0,22,10,0,0,7);g.fill();g.strokeStyle='rgba(253,235,188,.35)';g.setLineDash([4,4]);g.beginPath();g.ellipse(0,0,26,13,0,0,7);g.stroke();g.setLineDash([])}g.restore()});
 G.dropped.forEach(f=>{g.save();g.translate(f.x,f.y);g.rotate(.2);g.fillStyle='#ece4cf';g.strokeStyle=INK;g.lineWidth=2;g.fillRect(-10,-7,20,14);g.strokeRect(-10,-7,20,14);g.restore()});
 // drawables sorted by y
 const list=[];
 for(let y=Math.max(0,Math.floor(vy0/T));y<Math.min(MH,Math.ceil(vy1/T));y++)list.push({k:(y+1)*T-0.5,row:y});
 G.map.furn.forEach(f=>{const fx=f.x*T,fy=f.y*T;if(fx>vx1||fx+f.w*T<vx0||fy>vy1+T||fy<vy0-T)return;list.push({k:fy+T*.82,f})});
 const b=G.map.board;list.push({k:b.y+T*.8,board:true});
 G.ents.forEach(e=>{if(!e.hid)list.push({k:e.dead?e.y-30:e.y,e})});spots().forEach(s=>list.push({k:s.y,spot:s}));if(G.chase)list.push({k:G.chase.y,chase:G.chase});
 list.sort((a,b)=>a.k-b.k);
 const me=G.me;
 list.forEach(it=>{if(it.row!==undefined)drawWallRow(g,it.row,vx0,vx1);else if(it.f)drawFurn(g,it.f);else if(it.board)drawBoard(g,t);else if(it.spot)drawSpot(g,it.spot,t);else if(it.chase)drawChase(g,it.chase,t);else drawEnt(g,it.e,t)});
 g.restore();
 // one old, warm palette for everything in the room
 g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='color';g.fillStyle='rgba(150,96,52,.17)';g.fillRect(0,0,cv.width,cv.height);g.restore();
 lighting(g,W,H,Z,t);
 g.setTransform(d*Z,0,0,d*Z,d*(W/2-Math.round(G.cam.x)*Z),d*(H/2-Math.round(G.cam.y)*Z));
 const bub=G.ents.filter(e=>e.bubble);G.ents.forEach(e=>{if(bub.some(b=>Math.abs(b.x-e.x)<190&&Math.abs(b.y-e.y)<120))return;drawTag(g,e)});
 {const placed=[];G.ents.filter(e=>e.bubble).sort((a,b)=>b.y-a.y).forEach(e=>{const lay=measureBubble(g,e.bubble);let bx=e.x-lay.bw/2,by=e.y-128-lay.bh;
   for(let it=0;it<8;it++){const hit=placed.find(q=>bx<q.x+q.w+6&&bx+lay.bw+6>q.x&&by<q.y+q.h+6&&by+lay.bh+6>q.y);if(!hit)break;by=hit.y-lay.bh-14}
   placed.push({x:bx,y:by,w:lay.bw,h:lay.bh,e,lay})});for(let k=placed.length-1;k>=0;k--){const q=placed[k];drawBubble(g,q.e.x,q.e.y-122,q.lay,q.x,q.y)}}
 G.float.forEach(f=>{if(bub.some(b=>Math.abs(b.x-f.x)<200&&Math.abs(b.y-f.y)<160))return;g.save();g.globalAlpha=Math.min(1,f.life);g.font="900 18px 'MM Title',sans-serif";g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(f.t,f.x,f.y);g.fillStyle=f.col;g.fillText(f.t,f.x,f.y);g.restore()});}

function drawWallRow(g,y,vx0,vx1){const tl=G.map.tiles;const me=G.me;const st=G.map.style;
 for(let x=Math.max(0,Math.floor(vx0/T));x<Math.min(MW,Math.ceil(vx1/T));x++){if(tl[y*MW+x]!==2)continue;const px=x*T,py=y*T;const below=y<MH-1?tl[(y+1)*MW+x]:3;
  let a=1;const dyp=py-me.y;if(below===1&&dyp>-T&&dyp<T*3.2&&Math.abs(px+T/2-me.x)<T*2.2)a=.32;g.globalAlpha=a;
  const up=y>0?tl[(y-1)*MW+x]:3,lf=x>0?tl[y*MW+x-1]:3,rt=x<MW-1?tl[y*MW+x+1]:3;MM_WORLD.drawWallTile(g,px,py,below,up,lf,rt,st,x,y,WH,G.map.loc);g.globalAlpha=1}}
function drawFurn(g,f){const sp=furnSprite(f);const fx=f.x*T,fy=f.y*T,base=fy+T*.94;const me=G.me;let a=1;if(me.y<fy+T*.8&&me.y>base-sp.H-6&&me.x>fx-14&&me.x<fx+f.w*T+14)a=.38;
 g.globalAlpha=a;g.drawImage(sp,fx-sp.ox,base-sp.by,sp.w,sp.h);if(f.lock||f.heavy)drawLock(g,f,fx+f.w*T/2,base,sp);g.globalAlpha=1}
function drawBoard(g,t){const b=G.map.board;g.save();g.translate(b.x,b.y);const w=b.w,h=110,q=MM_SCENERY.pen(g),y=-h+T*.2;
 g.fillStyle='rgba(20,9,4,.34)';g.beginPath();g.ellipse(w/2,T*.9,w*.55,14,0,0,7);g.fill();
 for(const x of[18,w-30])q.part([[x,y+h],[x+12,y+h],[x+15,T*.9],[x-3,T*.9]],'#54331d',{r:1});
 q.part([[-8,y-6],[w+8,y-8],[w+6,y+h+7],[-6,y+h+6]],'#7a4c2b',{r:3,sh:.12});q.part([[4,y+5],[w-4,y+4],[w-5,y+h-4],[5,y+h-5]],'#b07c48',{r:2,w:1.6,sh:.18});q.part([[w*.36,y-13],[w*.64,y-14],[w*.63,y-3],[w*.37,y-2]],'#c79a45',{r:1.5,w:1.6});
 const n=G.board.length;for(let i=0;i<Math.min(n,14);i++){const cx=16+(i%7)*((w-32)/7),cy=-h+T*.2+14+Math.floor(i/7)*42;g.fillStyle=G.board[i].kind==='testimony'?'#FDEBBC':'#ece4cf';g.fillRect(cx,cy,22,28);g.fillStyle='#DF061F';g.beginPath();g.arc(cx+11,cy+3,3,0,7);g.fill()}
 if(n>1){g.strokeStyle='rgba(223,6,31,.85)';g.lineWidth=1.6;g.beginPath();for(let i=0;i<Math.min(n,14);i++){const cx=16+(i%7)*((w-32)/7)+11,cy=-h+T*.2+17+Math.floor(i/7)*42;i?g.lineTo(cx,cy):g.moveTo(cx,cy)}g.stroke()}
 g.fillStyle='#DF061F';g.font="900 30px 'MM Title',sans-serif";g.textAlign='center';if(!n)g.fillText('?',w/2,-h/2+T*.2+10);
 g.restore()}
const HT=108;
function drawEnt(g,e,t){const im0=e.img;if(!im0.complete||!im0.naturalWidth)return;const im=dressed(e);const h=HT;const w=im0.naturalWidth/im0.naturalHeight*h;if(e.dead){drawBody(g,e,im,w,h);return}
 const bob=e.walk?Math.abs(Math.sin(e.walk))*3:0;const sq=e.walk?1+Math.sin(e.walk*2)*.03:1;
 g.save();g.translate(e.x,e.y);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,1,w*.3,8,0,0,7);g.fill();
 g.scale(e.dirX<0?-1:1,1);if(e.walk)g.rotate(Math.sin(e.walk)*.045);g.drawImage(im,-w/2,-h*.963-bob,w,h*sq);
 // flashlight in hand for detectives
 if(e.kind==='det'){g.restore();g.save();g.translate(e.x+(e.dirX<0?-1:1)*29,e.y-26-bob);g.rotate(e.face);g.fillStyle='#1d1a1c';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.roundRect(-5,-3.5,17,7,2);g.fill();g.stroke();g.fillStyle='#ffe7a8';g.fillRect(12,-4.5,3,9)}
 g.restore();
 if(e.me&&e.hand){g.save();g.translate(e.x+14,e.y-h-34);g.rotate(-.1);g.fillStyle=e.hand.kind==='testimony'?'#FDEBBC':'#ece4cf';g.strokeStyle=INK;g.lineWidth=2;g.fillRect(-9,-12,18,22);g.strokeRect(-9,-12,18,22);g.fillStyle='#DF061F';g.beginPath();g.arc(0,-10,3,0,7);g.fill();g.restore()}}
function drawTag(g,e){if(e.hid)return;const dx=e.x-G.me.x,dy=e.y-G.me.y;const d=Math.hypot(dx,dy);if(!e.me&&d>520)return;const h=HT-8;const isNpc=e.kind==='npc';g.save();g.globalAlpha=e.me?1:Math.max(.25,1-d/600);g.font="12px 'Special Elite',monospace";const label=e.name;const dot=!isNpc&&e.color?14:0;const tw=g.measureText(label).width+14+dot;g.fillStyle=e.me?'rgba(223,6,31,.92)':'rgba(20,14,16,.8)';g.beginPath();g.roundRect(e.x-tw/2,e.y-h-26,tw,18,9);g.fill();if(dot){g.fillStyle=e.color;g.strokeStyle='#000';g.lineWidth=1.5;g.beginPath();g.arc(e.x-tw/2+11,e.y-h-17,5,0,7);g.fill();g.stroke()}g.fillStyle=isNpc?'#FDEBBC':'#fff';g.textAlign='center';g.fillText(label,e.x+dot/2,e.y-h-13);g.restore()}
function measureBubble(g,text){g.save();g.font="13px 'Special Elite',monospace";const maxW=text.length>260?420:300;const words=text.split(' ');const lines=[];let cur='';words.forEach(w=>{const tt=cur?cur+' '+w:w;if(g.measureText(tt).width>maxW){lines.push(cur);cur=w}else cur=tt});lines.push(cur);
 const bw=Math.min(maxW,Math.max(...lines.map(l=>g.measureText(l).width)))+24,bh=lines.length*17+18;g.restore();return{lines,bw,bh}}
function drawBubble(g,x,y,lay,bx,by){g.save();g.font="13px 'Special Elite',monospace";const{lines,bw,bh}=lay;
 g.fillStyle='#FDEBBC';g.strokeStyle=INK;g.lineWidth=2.5;
 // tail from bubble bottom to speaker
 const tx=Math.max(bx+14,Math.min(bx+bw-14,x));g.beginPath();g.moveTo(tx-8,by+bh-1);g.lineTo(x,y+12);g.lineTo(tx+8,by+bh-1);g.closePath();g.fill();g.stroke();
 g.beginPath();g.roundRect(bx,by,bw,bh,10);g.fill();g.stroke();
 g.fillStyle=INK;g.textAlign='left';lines.forEach((l,i)=>g.fillText(l,bx+12,by+22+i*17));g.restore()}

function lighting(g,W,H,Z,t){const dk=G.dark;const dc=dk.getContext('2d');const s=dk.width/W;
 dc.setTransform(1,0,0,1,0,0);dc.globalCompositeOperation='source-over';dc.clearRect(0,0,dk.width,dk.height);dc.fillStyle=G.blk?'rgba(8,5,10,.93)':'rgba(20,11,7,.6)';dc.fillRect(0,0,dk.width,dk.height);
 dc.setTransform(s*Z,0,0,s*Z,s*(W/2-G.cam.x*Z),s*(H/2-G.cam.y*Z));dc.globalCompositeOperation='destination-out';
 const lamps=(G.blk?[]:G.map.lamps).map(l=>({lamp:l,R:l.R}));lamps.forEach((r,i)=>{const fl=.85+.15*Math.sin(t*3+i*1.7)*Math.sin(t*11+i);const R=r.R;const gr=dc.createRadialGradient(r.lamp.x,r.lamp.y,10,r.lamp.x,r.lamp.y,R);gr.addColorStop(0,`rgba(0,0,0,${.72*fl})`);gr.addColorStop(.6,`rgba(0,0,0,${.35*fl})`);gr.addColorStop(1,'rgba(0,0,0,0)');dc.fillStyle=gr;dc.fillRect(r.lamp.x-R,r.lamp.y-R,R*2,R*2)});
 G.ents.forEach(e=>{if(e.kind!=='det')return;const ox=e.x,oy=e.y-26;const R=e.me?300:220;const gr=dc.createRadialGradient(ox,oy,0,ox,oy,R);gr.addColorStop(0,'rgba(0,0,0,.98)');gr.addColorStop(.7,'rgba(0,0,0,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');dc.fillStyle=gr;dc.beginPath();dc.moveTo(ox,oy);dc.arc(ox,oy,R,e.face-.5,e.face+.5);dc.closePath();dc.fill();
  const g2=dc.createRadialGradient(ox,oy-26,0,ox,oy-26,125);g2.addColorStop(0,'rgba(0,0,0,.85)');g2.addColorStop(1,'rgba(0,0,0,0)');dc.fillStyle=g2;dc.fillRect(ox-125,oy-151,250,250)});
 g.setTransform(1,0,0,1,0,0);g.drawImage(dk,0,0,g.canvas.width,g.canvas.height);
 // warm glow
 const d=G.dpr||1;g.setTransform(d*Z,0,0,d*Z,d*(W/2-G.cam.x*Z),d*(H/2-G.cam.y*Z));g.globalCompositeOperation='screen';
 lamps.forEach((r,i)=>{const gr=g.createRadialGradient(r.lamp.x,r.lamp.y,0,r.lamp.x,r.lamp.y,160);gr.addColorStop(0,'rgba(255,200,120,.22)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(r.lamp.x-160,r.lamp.y-160,320,320)});
 const me=G.me;const ox=me.x,oy=me.y-26;const gr=g.createRadialGradient(ox,oy,0,ox,oy,280);{const uv=me.tools.light;gr.addColorStop(0,uv?'rgba(150,90,255,.5)':'rgba(255,235,190,.16)');gr.addColorStop(1,uv?'rgba(120,60,255,0)':'rgba(255,235,190,0)')}g.fillStyle=gr;g.beginPath();g.moveTo(ox,oy);g.arc(ox,oy,280,me.face-.5,me.face+.5);g.closePath();g.fill();
 g.globalCompositeOperation='source-over';
 drawTrail(g,d,W,H,Z,t);
 // vignette
 g.setTransform(d,0,0,d,0,0);const vg=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=vg;g.fillRect(0,0,W,H)}

function hud(){const tl=Math.max(0,G.timeLeft);const el=$('#wt');if(el){el.textContent=`${Math.floor(tl/60)}:${String(Math.floor(tl%60)).padStart(2,'0')}`;el.classList.toggle('low',tl<60)}
 const t=G.paused||busy()||G.ended?null:nearest();const p=$('#prompt');if(p){const tx=promptText(t);p.textContent=tx;p.classList.toggle('on',!!tx)}
 pocketHUD();const h=$('#hand');if(h){const li=lang()==='pt'?1:0;h.innerHTML=G.me.hand?`<span>${L('In hand','Na mão')}:</span> <b>${esc(G.me.hand.title[li])}</b> <em>${L('take it to the Clue Board · R to drop','leve ao Quadro de Pistas · R para soltar')}</em>`:`<span>${L('Hands empty','Mãos livres')}</span>`}
 // minimap
 const mc=$('#mini');if(!mc)return;const m=mc.getContext('2d');const sx=mc.width/(MW*T),sy=mc.height/(MH*T);m.clearRect(0,0,mc.width,mc.height);m.fillStyle='rgba(10,7,8,.8)';m.fillRect(0,0,mc.width,mc.height);
 G.map.rooms.forEach(r=>{m.fillStyle=r.id===12?'rgba(253,235,188,.22)':'rgba(253,235,188,.1)';r.rects.forEach(q=>m.fillRect(q.x0*T*sx,q.y0*T*sy,(q.x1-q.x0+1)*T*sx,(q.y1-q.y0+1)*T*sy))});
 m.fillStyle='rgba(253,235,188,.2)';G.map.doors.forEach(d=>m.fillRect(d.x*T*sx-3,d.y*T*sy-3,6,6));
 const cr=G.map.rooms.find(r=>r.name===G.mys.crime);m.strokeStyle='#DF061F';m.lineWidth=3;const cx=cr.cx*sx,cy=cr.cy*sy;m.beginPath();m.moveTo(cx-6,cy-6);m.lineTo(cx+6,cy+6);m.moveTo(cx+6,cy-6);m.lineTo(cx-6,cy+6);m.stroke();
 if(Math.sin(performance.now()/130)>-.4)spots().concat(G.chase||[]).forEach(q=>{m.fillStyle=q.on!=null?'#3c8a4a':'#f0c566';m.beginPath();m.arc(q.x*sx,q.y*sy,7,0,7);m.fill();m.fillStyle='#1b1214';m.font="900 11px 'MM Title'";m.textAlign='center';m.fillText('!',q.x*sx,q.y*sy+4)});
 const b=G.map.board;m.fillStyle='#FDEBBC';m.font="900 16px 'MM Title'";m.textAlign='center';m.fillText('?',(b.x+b.w/2)*sx,b.y*sy+8);
 G.ents.forEach(e=>{if(e.kind==='det'&&!e.me){m.fillStyle='#FDEBBC';m.beginPath();m.arc(e.x*sx,e.y*sy,3,0,7);m.fill()}});
 m.fillStyle='#fff';m.beginPath();m.arc(G.me.x*sx,G.me.y*sy,4,0,7);m.fill();m.strokeStyle='#DF061F';m.lineWidth=2;m.stroke()}

// =====================================================================
// NETWORK (online co-op)
// =====================================================================
function net(t,d){if(G&&G.online&&window.MM_NET)MM_NET.send(t,d)}
function netAttach(){const g0=G;G.unlisten=MM_NET.listen({msg:m=>{if(G!==g0||!G)return;onNet(m)},presence:l=>{if(G!==g0||!G)return;const ids=new Set(l.map(p=>p.id));
  G.ents.filter(e=>e.remote&&!ids.has(e.id)).forEach(e=>{toast(e.name+L(' left the case.',' saiu do caso.'));leftBehind(e)});G.ents=G.ents.filter(e=>!e.remote||ids.has(e.id));
  G.host=MM_NET.isHost()}})}
function onNet(m){const g1=G;const d=m.d||{};const byId=id=>G.ents.find(e=>e.id===id);
 switch(m.t){
 case'p':{const e=byId(m.from);if(e){e.tx=d.x;e.ty=d.y;e.dirX=d.dx;e.face=d.f;e.handT=d.h;e.hi=d.hi;e.tl=d.tl;e.pt=d.pt}break}
 case'n':{if(G.host)break;G.lastNpc=performance.now();d.a.forEach((v,ci)=>{const e=G.ents.find(x=>x.kind==='npc'&&x.ci===ci);if(!e)return;e.tx=v[0];e.ty=v[1];e.dirX=v[2]});if(G.chase&&d.c){G.chase.tx=d.c[0];G.chase.ty=d.c[1];G.chase.dir=d.c[2]}break}
 case'unlock':{const f=G.map.furn[d.i];if(f)f.lock=0;G.sp[d.k||'key']=1;break}
 case'push':{const f=G.map.furn[d.i];if(f){(f.hp=f.hp||{})[m.from]=performance.now();f.pr=Math.max(f.pr||0,d.p)}break}
 case'free':{const f=G.map.furn[d.i];if(f)f.heavy=0;G.sp.heavy=1;break}
 case'sp':{G.sp[d.k]=1;break}
 case'hush':{const e=G.ents.find(x=>x.kind==='npc'&&x.ci===d.ci);if(e){e.talk=6;e.path=null;e.bubble=L(`(whispers something to ${d.by})`,`(cochicha algo para ${d.by})`)}break}
 case'found':{found(d.ci,d.i);break}
 case'caught':{caught(d.by,false);break}
 case'btn':{pressBtn(d.n,d.by,true);break}
 case'pushS':{if(G.spot&&G.spot.hold){G.spot.hp[m.from]=performance.now();G.spot.pr=Math.max(G.spot.pr,d.p)}break}
 case'held':{endHold(d.by,false);break}
 case'cure':{const e=G.ents.find(x=>x.id===d.id);if(e)e.dizzy=0;if(d.id===MM_NET.id)toast(d.by+L(' helped you. Much better.',' ajudou você. Bem melhor.'));break}
 case'fix':{endSpot(d.by);break}
 case'ev':{applyEv(d);break}
 case'say':{say(m.from,d.s);break}
 case'clock':{if(!G.host)G.clockOff=d.now-Date.now()+0.08*1000;break}
 case'talk':{const e=G.ents.find(x=>x.kind==='npc'&&x.ci===d.ci);if(!e||e.dead)break;e.talk=d.q?9:5;e.path=null;e.dirX=d.x<e.x?-1:1;e.bubble=d.q?answer(d.ci,d.q).map(x=>x[lang()==='pt'?1:0]).join(' '):'…';break}
 case'furn':{const f=G.map.furn[d.i];if(!f)break;f.open=d.o?1:0;if(d.k){f.clue=null;f.taken=true}break}
 case'drop':{const c=full(d.clue);if(c&&!G.dropped.some(x=>x.k===d.k))G.dropped.push({...d,clue:c});break}
 case'undrop':{G.dropped=G.dropped.filter(x=>x.k!==d.k);break}
 case'link':{if(d.rm)rmLink(d.a,d.b,d.c,true);else addLink(d.a,d.b,d.c,d.by,true);if(G.boardOpen)renderBoard();break}
 case'mv':{G.pos[d.id]=d.p;if(G.boardOpen){const el=document.querySelector(`.ccard[data-id="${d.id}"]`);if(el&&!el.classList.contains('drag')){el.style.left=d.p[0]*100+'%';el.style.top=d.p[1]*100+'%';drawThreads()}}break}
 case'pin':{const c=full(d.card);if(c&&addCard(c)){fuse();pickMsg(d.by+L(' pinned: ',' prendeu: ')+c.title[lang()==='pt'?1:0]);if(G.boardOpen)renderBoard()}break}
 case'th':{setTh(d.k,d.v,true);break}
 case'ok':{if(d.th)G.th=d.th;vote(d.id,d.on,true);break}
 case'acc':{accuse(d.th);break}
 case'end':{if(!G.ended){if(d.win)G.winner=d.by;end(d.win,d.why)}break}
 case'sync':{if(G.host)break;let ch=false;(d.links||[]).forEach(l=>{if(!G.links.some(x=>x.c===l.c&&x.a===l.a&&x.b===l.b)){G.links.push(l);ch=true}});if(d.pos)for(const k in d.pos)if(!G.pos[k])G.pos[k]=d.pos[k];(d.ev||[]).forEach(applyEv);(d.board||[]).forEach(c=>{const k=full(c);if(k&&(k.half==null||!G.board.some(b=>b.id==='w0'))&&addCard(k))ch=true});for(const k in d.sp||{})G.sp[k]=1;(d.op||[]).forEach(i=>{const f=G.map.furn[i];if(f)f.lock=f.heavy=0});if(fuse())ch=true;
  (d.ft||[]).forEach(i=>{const f=G.map.furn[i];if(f&&!f.taken){f.taken=true;f.clue=null}});
  if(d.now)G.clockOff=d.now-Date.now()+80;if(d.t0e&&!G.t0e)G.t0e=d.t0e;
  if(ch&&G.boardOpen)renderBoard();break}
 }}
function netTick(dt){if(G.ended)return;G.netT+=dt;G.syncT+=dt;const me=G.me;
 if(G.netT>=.2){G.netT=0;const h=me.hand?me.hand.title[0]:'';const key=Math.round(me.x)+','+Math.round(me.y)+','+h+Object.keys(me.tools)+G.pts;
  if(key!==G.lastSent||(G.hb=(G.hb||0)+1)%10===0){G.lastSent=key;net('p',{x:Math.round(me.x),y:Math.round(me.y),f:+me.face.toFixed(2),dx:me.dirX,h,hi:me.hand?me.hand.id:0,tl:Object.values(me.tools).map(x=>x.id),pt:G.pts})}
  if(G.host&&(G.npcT=(G.npcT||0)+1)%2===0)net('n',{a:G.ents.filter(e=>e.kind==='npc').sort((a,b)=>a.ci-b.ci).map(e=>[Math.round(e.x),Math.round(e.y),e.dirX]),...(G.chase?{c:[Math.round(G.chase.x),Math.round(G.chase.y),G.chase.dir]}:{})})}
 if(G.host&&G.syncT>=3){G.syncT=0;net('sync',{links:G.links,pos:Object.fromEntries(G.board.map(b=>[b.id,(G.pos[b.id]||[]).map(v=>+v.toFixed(3))]).filter(x=>x[1].length)),board:G.board.map(slim),ft:G.map.furn.filter(f=>f.taken).map(f=>f.i),now:Date.now(),t0e:G.t0e,sp:G.sp,ev:G.evLog,op:G.map.furn.filter(f=>f.wl&&!f.lock&&!f.heavy).map(f=>f.i)})}}
// =====================================================================
// WORKING TOGETHER (or not): things that only one detective has, sees or hears
// =====================================================================
const LOST=[['my music box','minha caixinha de música','A music box','Uma caixinha de música','box'],['my glasses','meus óculos','A pair of glasses','Um par de óculos','glasses'],['my lucky coin','minha moeda da sorte','A lucky coin','Uma moeda da sorte','coin']];
const HAVE={c1:['part of a code','parte de uma senha'],c2:['part of a code','parte de uma senha'],mirror:['only you can read backwards writing','só você lê o que está ao contrário'],key:['opens something locked','abre algo trancado'],light:['only you see the trail','só você enxerga o rastro']};
function planSpecials(c,mys,r,seed){const n={easy:2,medium:3,hard:4}[c.difficulty];const types=shuffle(r,['key','torn','heavy','light','trade','code','mirror']).slice(0,n);const D=mys.dbg,N=i=>mys.cast[i].name;const plan={types,tools:[],seed};
 const mot=mys.items.filter(x=>x.kind==='motive');
 if(types.includes('key')){mot[0].lock=1;plan.tools.push({id:'kkey',kind:'tool',tool:'key',title:['A small brass key','Uma chavinha de latão']})}
 if(types.includes('torn')){const it=mot[1],k=mys.items.indexOf(it);const cut=s=>{const w=s.split(' ');let m=Math.ceil(w.length/2);return[w.slice(0,m).join(' ')+' …','… '+w.slice(m).join(' ')]};const E=cut(it.text[0]),P=cut(it.text[1]);it.id='w0';plan.whole=it;
  const H=h=>({kind:'motive',half:h,mirror:it.mirror,art:it.art,artCol:it.artCol,room:it.room,title:['Half a torn page','Metade de uma página rasgada'],text:[E[h],P[h]],sub:h?[it.sub[0],['Where is the beginning?','Onde está o começo?']]:[['It was torn in two. Where is the rest?','Foi rasgada em duas. Onde está o resto?']]});
  const A=H(0),B=H(1);const rooms=[...new Set(mys.items.map(x=>x.room))].filter(x=>x!==A.room);B.room=pick(r,rooms);mys.items.splice(k,1,A);mys.items.push(B)}
 if(types.includes('code')){const it=mys.items.find(x=>x.kind==='method'&&!x.cipher);it.lock=2;const d=[0,1,2].map(()=>Math.floor(r()*10));plan.code=d.join('');plan.tools.push({id:'kc1',kind:'tool',tool:'c1',ico:'slip',title:[`A slip: ${d[0]} ${d[1]} _`,`Um papelzinho: ${d[0]} ${d[1]} _`]},{id:'kc2',kind:'tool',tool:'c2',ico:'slip',title:[`A slip: _ _ ${d[2]}`,`Um papelzinho: _ _ ${d[2]}`]})}
 if(types.includes('mirror')){const it=mys.items.find(x=>x.kind==='record')||mot[0];it.mirror=1;it.sub=it.sub.concat([['Written backwards, as if for a mirror.','Escrito ao contrário, como se fosse para um espelho.']]);plan.tools.push({id:'kmir',kind:'tool',tool:'mirror',title:['A hand mirror','Um espelho de mão']})}
 if(types.includes('heavy'))mys.items.find(x=>x.kind==='item').heavy=1;
 if(types.includes('light'))plan.tools.push({id:'klight',kind:'tool',tool:'light',title:['A violet lamp','Uma lanterna violeta']});
 if(types.includes('trade')){const o=pick(r,LOST),ow=pick(r,[D.a,D.d,D.e]);plan.owner=ow;mys.testimony[ow].lines.push([`I lost ${o[0]} tonight. Bring it to me and I will tell you something I have told nobody.`,`Perdi ${o[1]} hoje. Se trouxer para mim, conto uma coisa que não contei a ninguém.`,'plus']);
  plan.tools.push({id:'klost',kind:'tool',tool:'lost',ico:o[4],ci:ow,title:[o[2],o[3]]});
  plan.secret={id:'s1',kind:'secret',ci:ow,title:[`What ${N(ow)} whispered`,`O que ${N(ow)} cochichou`],text:[`"It was not ${N(D.cc)}. I had my eyes on them the whole night, and I have my reasons. Do not tell anyone it came from me."`,`"Não foi ${N(D.cc)}. Fiquei de olho a noite inteira, e tenho os meus motivos. Não diga a ninguém que fui eu que contei."`],sub:[['Only you heard this. Share it or keep it.','Só você ouviu isto. Conte ou guarde para você.']]}}
 return plan}
function hideTools(map,plan,r){map.furn.forEach(f=>{if(f.lock||f.heavy)f.wl=1});const locked=map.furn.find(f=>f.lock===1),coded=map.furn.find(f=>f.lock===2);let c1;
 plan.tools.forEach(tl=>{const free=map.furn.filter(f=>CONTAINER.has(f.type)&&!f.clue&&!(tl.tool==='key'&&locked&&f.room===locked.room)&&!(tl.ico==='slip'&&(coded&&f.room===coded.room||f.room===c1)));const f=pick(r,free);if(f){f.clue=tl;if(tl.tool==='c1')c1=f.room}})}
function makeTrail(){const sc=G.floorItems.find(f=>f.kind==='scene'),f=G.map.furn.find(f=>f.clue&&f.clue.kind==='item');if(!sc||!f)return;const best=[];for(let y=f.y-1;y<=f.y+2;y++)for(let x=f.x-1;x<=f.x+f.w;x++){const i=y*MW+x;if(G.map.tiles[i]===1&&!G.map.blocked[i])best.push([Math.hypot(x+.5-f.x-f.w/2,y-f.y-1),x,y])}
 best.sort((a,b)=>a[0]-b[0]);for(const[,x,y]of best){const p=bfs(sc.tx,sc.ty,x,y);if(p&&p.length){const P=[{x:sc.x,y:sc.y},...p],out=[];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],an=Math.atan2(b.y-a.y,b.x-a.x),s=i%2?1:-1;for(const q of[.25,.75])out.push({x:a.x+(b.x-a.x)*q-Math.sin(an)*8*(q<.5?s:-s),y:a.y+(b.y-a.y)*q+Math.cos(an)*8*(q<.5?s:-s),a:an})}G.trail=out;return}}}
function done(k){if(G.sp[k])return;G.sp[k]=1;net('sp',{k});gain(2)}
function gain(n){G.pts+=n}
function credit(id){if(!G.got[id]){G.got[id]=1;gain(1)}}
function takeTool(c){G.me.tools[c.tool]=c;const li=lang()==='pt'?1:0;pickMsg('+ '+c.title[li]);sfx('type');if(c.tool==='light')done('light');if(G.online)toast(L('Only you know you have this.','Só você sabe que está com isso.'))}
function fuse(){const w=G.plan.whole;if(!w)return false;const hs=G.board.filter(b=>b.half!=null),has=G.board.some(b=>b.id===w.id);if(!(hs.length===2||has&&hs.length))return false;G.board=G.board.filter(b=>b.half==null);
 if(!has){G.board.push(w);if(G.pos[hs[0].id])G.pos[w.id]=G.pos[hs[0].id]}const ids=hs.map(h=>h.id);G.links.forEach(l=>{if(ids.includes(l.a))l.a=w.id;if(ids.includes(l.b))l.b=w.id});G.links=G.links.filter(l=>l.a!==l.b);if(ids.includes(G.detailId))G.detailId=w.id;
 if(!G.sp.torn){G.sp.torn=1;setTimeout(()=>G&&pickMsg(L('The two halves fit together!','As duas metades se encaixam!')),500)}return true}
function trade(npc){const me=G.me,li=lang()==='pt'?1:0;if(me.hand){toast(L('Free your hands first (R).','Libere as mãos primeiro (R).'));return}delete me.tools.lost;me.hand=G.plan.secret;npc.talk=9;npc.path=null;npc.dirX=me.x<npc.x?-1:1;npc.bubble=G.plan.secret.text[li].replace(/"/g,'');net('hush',{ci:npc.ci,by:me.name});done('trade');pickMsg(L('+ a secret','+ um segredo'));sfx('type')}
function leftBehind(e){const put=(c,i)=>{if(!c||G.board.some(b=>b.id===c.id)||G.dropped.some(o=>o.clue.id===c.id))return;G.dropped.push({k:'left-'+c.id,clue:c,x:e.x+i*26,y:e.y+8})};put(G.cards[e.hi],0);(e.tl||[]).forEach((id,i)=>put(G.plan.tools.find(t=>t.id===id),i+1))}
// =====================================================================
// QUESTIONS: each detective gets two per suspect, so choose well and compare notes
// =====================================================================
const QS=[['where','Where were you?','Onde você estava?'],['saw','What did you see or hear?','O que você viu ou ouviu?'],['who','Whom do you suspect?','De quem você desconfia?'],['clue','Explain this clue…','Explique esta pista…']];
const NONE={saw:[['Nothing at all. I wish I could help.','Nada mesmo. Eu queria poder ajudar.'],['Only the rain. And my own steps.','Só a chuva. E os meus próprios passos.'],['I saw a cat. Does that count?','Vi um gato. Isso conta?']],who:[['I would rather not accuse anyone.','Prefiro não acusar ninguém.'],['Everyone and no one. It is that kind of night.','De todos e de ninguém. É uma daquelas noites.'],['You are the detective, not me.','Quem é detetive aqui é você, não eu.']]};
const busy=()=>G.boardOpen||G.ask||G.pad;
function explain(ci,id){const it=G.cards[id],m=G.mys,D=m.dbg;if(!it)return['I do not know what that is.','Não sei o que é isso.'];
 if(it.kind==='motive')return it.own===ci?['Where did you find that?! … Fine. It is mine. Having a reason is not a crime.','Onde você achou isso?! … Está bem. É meu, sim. Ter um motivo não é crime.']:['That is not mine. I have never seen it before.','Isso não é meu. Nunca vi antes.'];
 if(it.kind==='item'||it.kind==='floor'){const q=it.kind==='item'?D.trace:D.foot;return q[ci]===q[m.cu]?['It could be mine, I admit. But I am not the only one, look around.','Pode ser meu, admito. Mas não sou a única pessoa aqui, olhe em volta.']:['Not mine. Look at me and you will see it does not match.','Meu não é. Olhe para mim e veja que não combina.']}
 const M=MM_THEORY.METHODS.find(q=>q.t[0]===it.title[0]),no=M&&m.testimony[ci].lines.find(l=>l[0]===M.no[0]);return no||['No idea what that is for. Ask someone else.','Não faço ideia para que serve. Pergunte a outra pessoa.']}
function answer(ci,q){const ls=G.mys.testimony[ci].lines;if(q.startsWith('x:'))return[explain(ci,q.slice(2))];const a=ls.filter(l=>l[2]===q);return a.length?a:[(NONE[q]||NONE.saw)[(ci+G.c.n)%3]]}
function cardOf(ci,qs){const p=G.mys.cast[ci],t=G.mys.testimony[ci],li2=[0,1];const lab=(q,l)=>q.startsWith('x:')?(G.cards[q.slice(2)]||{title:['a clue','uma pista']}).title[l]:QS.find(x=>x[0]===q)[1+l];const plus=t.lines.filter(x=>x[2]==='plus');
 const text=li2.map(l=>plus.map(x=>x[l]).concat(qs.map(q=>lab(q,l)+' — '+answer(ci,q).map(x=>x[l]).join(' '))).join('\n'));
 return{id:'t'+ci,kind:'testimony',ci,qs:qs.slice(),title:[`Testimony: ${p.name}`,`Depoimento: ${p.name}`],text,sub:[G.c.difficulty==='easy'?[t.obs[0],t.obs[1]]:['Look closely at the portrait: what are they wearing and carrying?','Olhe bem o retrato: o que essa pessoa veste e carrega?'],[`Role: ${p.role.en}.`,`Função: ${p.role.pt}.`]]}}
const maxQ=()=>G.board.length>=10?3:2;
function union(a,b){return[...new Set([...(a||[]),...(b||[])])]}
// add a card to the board, or join two sets of notes about the same person
function addCard(card){const i=G.board.findIndex(b=>b.id===card.id);if(i<0){G.board.push(card);return true}if(!card.qs||!G.board[i].qs)return false;const u=union(G.board[i].qs,card.qs);if(u.length===G.board[i].qs.length)return false;G.board[i]=cardOf(card.ci,u);return true}
function slim(c){return G.cards[c.id]?{$:c.id}:c.qs?{t:c.ci,qs:c.qs}:c}
function full(c){if(c.$){const k=G.cards[c.$]||G.plan.tools.find(t=>t.id===c.$);if(!k)return null;return k.kind==='floor'||k.kind==='scene'?{...k,title:['Photo: '+k.title[0],'Foto: '+k.title[1]]}:k}return c.qs?cardOf(c.t,c.qs):c}
function openAsk(npc){const me=G.me;if(G.alarm){floatText(npc.x,npc.y-130,L('I cannot hear a thing with this alarm!','Não escuto nada com esse alarme!'),'#f0c566');return}G.ask={ci:npc.ci,say:null,sub:false};G.keys={};npc.path=null;npc.bubble=null;npc.talk=2;npc.face=Math.atan2(me.y-npc.y,me.x-npc.x);npc.dirX=me.x<npc.x?-1:1;net('talk',{ci:npc.ci,x:me.x});sfx('hover');renderAsk()}
function closeAsk(){if(!G.ask)return;const e=G.ents.find(x=>x.kind==='npc'&&x.ci===G.ask.ci);if(e)e.talk=.5;G.ask=null;const o=$('#ovl');o.classList.remove('on','low');o.innerHTML=''}
function note(ci){const qs=G.asked[ci]||[];if(!qs.length)return true;const b=G.board.find(x=>x.id==='t'+ci);if(b&&qs.every(q=>b.qs&&b.qs.includes(q)))return true;const me=G.me;if(me.hand&&me.hand.id!=='t'+ci)return false;if(!(me.hand&&me.hand.id==='t'+ci&&qs.every(q=>me.hand.qs.includes(q)))){me.hand=cardOf(ci,qs);credit('t'+ci)}return true}
function renderAsk(){const A=G.ask;if(!A||G.paused)return;const li=lang()==='pt'?1:0,ci=A.ci,p=G.mys.cast[ci],t=G.mys.testimony[ci],asked=G.asked[ci]=G.asked[ci]||[];const gate=t.gate&&G.board.length<3;const left=Math.max(0,maxQ()-asked.length);const o=$('#ovl');o.classList.add('on','low');
 const open=[t.lines[0]].concat(gate?[t.lines.find(x=>x[2]==='gate')]:t.lines.filter(x=>x[2]==='plus'));const say=A.say?A.say.map(x=>x[li]).join(' '):open.map(x=>x[li]).join(' ');
 const clues=G.board.filter(b=>['motive','item','floor','method'].includes(b.kind)&&b.half==null&&!b.cipher);
 const bt=(k,tx,dis,done)=>`<button class="qb ${done?'dn':''}" data-q="${k}" ${dis?'disabled':''}>${tx}</button>`;
 const list=gate?'':A.sub?`<div class="qgrid many">${bt('back','← '+L('Back','Voltar'))}${clues.map(c=>bt('x:'+c.id,esc(c.title[li].replace(/^(Photo|Foto): /,'')),!left&&!asked.includes('x:'+c.id),asked.includes('x:'+c.id))).join('')}</div>`
  :`<div class="qgrid">${QS.map((q,i)=>{const dn=asked.includes(q[0]);return bt(q[0],`<i>${i+1}</i>${esc(q[1+li])}`,q[0]==='clue'?!clues.length||!left&&!asked.some(x=>x.startsWith('x:')):!dn&&!left,dn)}).join('')}</div>`;
 const un=!note(ci);o.innerHTML=`<div class="askb"><div class="askp"><img src="${face(ci)}" alt=""></div><div class="askm"><div class="askh"><b>${esc(p.name)}</b><span>${esc(p.role[lang()])}</span>${gate?'':`<em>${left?L(`${left} question${left>1?'s':''} left`,`${left>1?'Restam':'Resta'} ${left} pergunta${left>1?'s':''}`):L('No questions left','Sem mais perguntas')}</em>`}<button class="x" id="askx">ESC ✕</button></div><p class="asks">${esc(say)}</p>${list}${un?`<small class="askn">${L('Your hands are full: the answers will not be written down until you free them (R) and come back.','Suas mãos estão ocupadas: as respostas só viram ficha quando você soltar o item (R) e voltar.')}</small>`:asked.length&&G.me.hand&&G.me.hand.id==='t'+ci?`<small class="askn ok">${L('Written down. Take the notes to the Clue Board.','Anotado. Leve a ficha ao Quadro de Pistas.')}</small>`:!left&&maxQ()<3?`<small class="askn">${L('With 10 clues on the board, everyone accepts one more question.','Com 10 pistas no quadro, cada pessoa aceita mais uma pergunta.')}</small>`:''}</div></div>`;
 $('#askx').onclick=closeAsk;o.querySelectorAll('.qb').forEach(b=>b.onclick=()=>askQ(b.dataset.q))}
function askQ(q){const A=G.ask;if(!A)return;if(q==='back'){A.sub=false;renderAsk();return}if(q==='clue'){A.sub=true;sfx('hover');renderAsk();return}const as=G.asked[A.ci];if(!as.includes(q)){if(as.length>=maxQ())return;as.push(q);net('talk',{ci:A.ci,x:G.me.x,q})}A.say=answer(A.ci,q);sfx('type');renderAsk()}
// ---------- a lock with three numbers ----------
function openPad(f){G.pad={i:f.i,d:[0,0,0]};G.keys={};renderPad()}
function closePad(){G.pad=null;const o=$('#ovl');o.classList.remove('on');o.innerHTML=''}
function renderPad(bad){const P=G.pad,o=$('#ovl');if(!P)return;o.classList.add('on');o.innerHTML=`<div class="padb ${bad?'bad':''}"><h2>${L('Three numbers','Três números')}</h2><p>${L('Parts of the code are written on slips of paper, in different places.','As partes da senha estão em papeizinhos, em lugares diferentes.')}</p><div class="whl">${P.d.map((n,i)=>`<div><button data-i="${i}" data-v="1">▲</button><b>${n}</b><button data-i="${i}" data-v="9">▼</button></div>`).join('')}</div><div class="pb"><button class="cream" id="pok">${L('OPEN','ABRIR')}</button><button class="ghost" id="pno">ESC</button></div></div>`;
 o.querySelectorAll('.whl button').forEach(b=>b.onclick=()=>{P.d[+b.dataset.i]=(P.d[+b.dataset.i]+ +b.dataset.v)%10;sfx('click');renderPad()});$('#pno').onclick=closePad;$('#pok').onclick=()=>{const f=G.map.furn[P.i];if(P.d.join('')===G.plan.code){f.lock=0;net('unlock',{i:f.i,k:'code'});delete G.me.tools.c1;delete G.me.tools.c2;done('code');sfx('type');closePad();pickMsg(L('It opened!','Abriu!'))}else{sfx('click');renderPad(true)}}}
// =====================================================================
// MORE SURPRISES
// =====================================================================
function secret(id,t,x,art,ci){return{id,kind:'secret',art,ci,title:t,text:x,sub:[['Only you know this. Share it or keep it.','Só você sabe disto. Conte ou guarde para você.']]}}
function bonus(k){const D=G.mys.dbg,N=i=>G.mys.cast[i].name,M=MM_THEORY.METHODS.find(q=>q.id===D.nohow);
 if(k==='shadow')return secret('s3',['A dropped notebook page','Uma folha caída do caderno'],[`"Followed ${N(D.d)} all evening for nothing. Came in, sat down, never left the chair. Not our person."`,`"Segui ${N(D.d)} a noite toda à toa. Chegou, sentou e não saiu da cadeira. Não é quem procuramos."`],'notebook');
 if(k==='fire')return secret('s4',['A half-burnt note','Um bilhete meio queimado'],[`What is left reads: "... forget that plan. ${M.l[0]}? Impossible in this place. Do it the other way ..."`,`O que sobrou diz: "... esqueça aquele plano. ${M.l[1]}? Impossível neste lugar. Faça do outro jeito ..."`],'letter');
 if(k==='note')return secret('s5',['An anonymous note','Um bilhete anônimo'],[`"Leave ${N(D.e)} out of it. I was watching, and it was someone else. Burn this after reading."`,`"Deixe ${N(D.e)} fora disso. Eu estava olhando, e foi outra pessoa. Queime depois de ler."`],'clippings');
 if(k==='cat')return secret('s7',['A note tied to the collar','Um bilhete preso na coleira'],[`"His name is Comma. Please do not feed him. And ${N(D.cc)} spent the night petting him, so leave ${N(D.cc)} alone."`,`"O nome dele é Vírgula. Por favor, não dê comida. E ${N(D.cc)} passou a noite fazendo carinho nele, então pode deixar ${N(D.cc)} em paz."`],'notebook');
 return secret('s6',['A photograph in the parcel','Uma foto na encomenda'],[`Taken tonight, with the date and the time on the back: ${N(D.d)} and ${N(D.e)}, far from the scene, smiling at the camera.`,`Tirada hoje, com data e hora no verso: ${N(D.d)} e ${N(D.e)}, longe da cena, sorrindo para a câmera.`],'postcard')}
function give(c){const me=G.me;if(!me.hand){me.hand=c;pickMsg('+ '+c.title[lang()==='pt'?1:0]);sfx('type')}else{const o={k:MM_NETID()+'-'+(G.dropK++),clue:c,x:me.x+18,y:me.y+14};G.dropped.push(o);net('drop',{...o,clue:slim(c)});toast(L('It fell at your feet: your hands are full.','Caiu aos seus pés: suas mãos estão ocupadas.'))}}
const MM_NETID=()=>window.MM_NET?MM_NET.id:'l';const myId=()=>G.online?MM_NET.id:'me';
const isMe=to=>!G.online||to===MM_NET.id;
function hallTiles(n){const b=G.map.board,cx=Math.floor((b.x+b.w/2)/T),cy=Math.floor(b.y/T)+3,a=[];for(let t=0;t<400&&a.length<n;t++){const x=cx+Math.round((Math.random()-.5)*12),y=cy+Math.round((Math.random()-.3)*7);if(solid((x+.5)*T,(y+.5)*T)||G.map.roomId[y*MW+x]!==12||a.some(q=>q[0]===x&&q[1]===y))continue;if(bfs(x,y,cx,cy)||bfs(x,y,Math.floor(G.me.x/T),Math.floor(G.me.y/T)))a.push([x,y])}return a}
// payload chosen by the host; null when this surprise does not fit the moment
function payload2(k,at,npcs,pk){const dets=G.ents.filter(e=>e.kind==='det'),id=e=>G.online?e.id:'me';
 if(k==='cat'||k==='shadow'){const s=freeTile();if(!s)return null;const cs=k==='cat'?G.board.filter(b=>b.ci==null&&b.half==null):[];return{...s,until:at+(k==='cat'?80:65),card:cs.length?slim(pk(cs)):null}}
 if(k==='alarm'){const a=freeTile();let b=null;for(let i=0;i<12&&(!b||b.room===a.room);i++)b=freeTile();return a&&b&&a.room!==b.room?{...a,b,until:at+80}:null}
 if(k==='confess'){const c=npcs.filter(e=>!YOUNG.includes(e.role.en));if(!c.length)return null;const cu=c.find(e=>e.ci===G.mys.cu);return{ci:(cu&&Math.random()<.3?cu:pk(c.filter(e=>e!==cu).length?c.filter(e=>e!==cu):c)).ci}}
 if(k==='note')return{to:id(pk(dets))};if(k==='dizzy')return{to:id(pk(dets)),until:at+(dets.length>1?40:16)};
 if(k==='wind'){if(G.board.length<4)return null;const cs=shuffle(Math.random,G.board).slice(0,Math.min(4,G.board.length-1)),tl=hallTiles(cs.length);if(tl.length<cs.length)return null;return{dr:cs.map((c,i)=>[slim(c),tl[i][0],tl[i][1]])}}
 if(k==='fire'||k==='parcel'){const s=freeTile();return s?{...s,until:at+(k==='fire'?60:90)}:null}return null}
function offBoard(id){G.board=G.board.filter(b=>b.id!==id);G.links=G.links.filter(l=>l.a!==id&&l.b!==id);if(G.detailId===id)G.detailId=null}
function apply2(d,rn,na,late,P){const pt=lang()==='pt';const who=d.to!=null?(d.to==='me'?G.me:G.ents.find(e=>e.id===d.to))||{name:'?'}:null;
 if(d.k==='cat'){const c=d.card&&full(d.card);if(c)offBoard(c.id);const it=c||bonus('cat');if(late){G.dropped.push({k:'cat'+d.id,clue:it,x:d.x,y:d.y});return}G.chase={kind:'cat',x:d.x,y:d.y,tx:d.x,ty:d.y,card:it,until:d.until,wait:.5,dir:1,walk:0};if(G.boardOpen)renderBoard();return[c?L('THE CAT HAS A CLUE!','O GATO PEGOU UMA PISTA!'):L('A CAT GOT IN!','ENTROU UM GATO!'),c?L(`It ran off with "${c.title[0]}". Catch it before it gets tired of the game.`,`Ele saiu correndo com "${c.title[1]}". Peguem o bicho!`):L('There is something tied to its collar. Catch it!','Tem alguma coisa presa na coleira. Peguem o bicho!')]}
 if(late&&d.until)return;
 if(d.k==='shadow'){G.chase={kind:'shadow',x:d.x,y:d.y,tx:d.x,ty:d.y,card:bonus('shadow'),until:d.until,wait:1,dir:1,walk:0};return[L('WHO IS THAT?','QUEM É AQUELE?'),L(`A stranger in a cloak is running through the building, last seen ${na}. Catch them before they get away.`,`Alguém de capa está correndo pelo prédio, e foi visto ${na}. Alcancem antes que escape.`)]}
 if(d.k==='alarm'){G.alarm={until:d.until};G.spot={kind:'btn',n:0,x:d.x,y:d.y,room:d.room,until:d.until};G.spot2={kind:'btn',n:1,x:d.b.x,y:d.b.y,room:d.b.room,until:d.until};if(G.ask)closeAsk();const b=RN(d.b.room);return[L('THE ALARM WENT OFF!','O ALARME DISPAROU!'),L(`Nobody can talk with this noise. Press both buttons almost together: ${rn} and ${b}.`,`Ninguém consegue conversar com esse barulho. Apertem os dois botões quase juntos: ${rn} e ${b}.`)]}
 if(d.k==='confess'){if(!P)return;const M=MM_THEORY.METHODS.find(q=>q.id===(d.ci===G.mys.cu?G.mys.how:G.mys.dbg.decoy));G.mys.testimony[d.ci].lines.push([`It was me! I did it. ${M.l[0]}. Now leave the others alone.`,`Fui eu! Eu fiz isso. ${M.l[1]}. Agora deixem os outros em paz.`,'plus']);refresh(d.ci);return[L('SOMEONE CONFESSED!','ALGUÉM CONFESSOU!'),L(`${P.name} says it was them. Is that the truth, or are they protecting someone?`,`${P.name} diz que é culpa ${G.mys.cast[d.ci].fem?'dela':'dele'}. Será verdade, ou está protegendo alguém?`)]}
 if(d.k==='note'){if(isMe(d.to)){give(bonus('note'));return[L('SOMETHING IN YOUR POCKET','TEM ALGO NO SEU BOLSO'),G.online?L('Someone slipped you a note. The others know that one of you got it, but not who.','Alguém colocou um bilhete no seu bolso. Os outros sabem que um de vocês recebeu, mas não quem.'):L('Someone slipped you a note as you walked by.','Alguém colocou um bilhete no seu bolso quando você passou.')]}return[L('AN ANONYMOUS NOTE','UM BILHETE ANÔNIMO'),L('One of you has just received a secret note. Who was it?','Um de vocês acabou de receber um bilhete secreto. Quem foi?')]}
 if(d.k==='dizzy'){who.dizzy=d.until;return isMe(d.to)?[L('YOUR TEA TASTED STRANGE','O CHÁ ESTAVA ESTRANHO'),G.online?L('Everything is spinning! A teammate has to reach you and press E.','Está tudo girando! Um colega precisa chegar até você e apertar E.'):L('Everything is spinning! Hold on, it will pass.','Está tudo girando! Aguente firme, já passa.')]:[L(`${who.name} IS DIZZY!`,`${who.name.toUpperCase()} ESTÁ PASSANDO MAL!`),L('Someone put something in the tea. Reach them and press E to help.','Alguém colocou alguma coisa no chá. Cheguem perto e apertem E para ajudar.')]}
 if(d.k==='wind'){d.dr.forEach(([c,x,y],i)=>{const k=full(c);if(!k)return;offBoard(k.id);G.dropped.push({k:'w'+d.id+'-'+i,clue:k,x:(x+.5)*T,y:(y+.5)*T})});if(G.boardOpen)renderBoard();return[L('THE WINDOW FLEW OPEN!','A JANELA ABRIU COM O VENTO!'),L(`${d.dr.length} clues flew off the board and are spread across the hall. Pick them up.`,`${d.dr.length} pistas voaram do quadro e estão espalhadas pelo salão. Recolham tudo.`)]}
 if(d.k==='fire'){G.spot={kind:'fire',x:d.x,y:d.y,room:d.room,until:d.until,hold:1,pr:0,hp:{}};return[L('SOMEONE IS BURNING PAPERS!','ESTÃO QUEIMANDO PAPÉIS!'),L(`There is smoke ${na}. Put the fire out before there is nothing left to read.`,`Tem fumaça ${na}. Apaguem o fogo antes que não sobre nada para ler.`)]}
 if(d.k==='parcel'){G.spot={kind:'parcel',x:d.x,y:d.y,room:d.room,until:d.until,hold:1,pr:0,hp:{}};return[L('A PARCEL ARRIVED','CHEGOU UMA ENCOMENDA'),L(`It is ${na}, tied with a lot of rope. Faster with help. The courier comes back for it soon.`,`Está ${na}, toda amarrada com corda. Em dupla é mais rápido. O entregador volta logo para buscar.`)]}}
function refresh(ci){const b=G.board.findIndex(x=>x.id==='t'+ci);if(b>=0&&G.board[b].qs)G.board[b]=cardOf(ci,G.board[b].qs);if(G.me.hand&&G.me.hand.id==='t'+ci)G.me.hand=cardOf(ci,G.me.hand.qs)}
function spots(){return[G.spot,G.spot2].filter(Boolean)}
function pressBtn(n,by,remote){const s=spots().find(q=>q.kind==='btn'&&q.n===n),o=spots().find(q=>q.kind==='btn'&&q.n!==n);if(!s)return;s.on=G.el;if(!remote){net('btn',{n,by});sfx('click')}const win=G.ents.filter(e=>e.kind==='det').length>1?12:30;if(o&&o.on!=null&&G.el-o.on<win){G.spot=G.spot2=null;G.alarm=null;toast(L('Silence, at last.','Silêncio, enfim.'));if(!remote)gain(2)}else if(!remote)toast(L(`Now the other one, within ${win} seconds!`,`Agora o outro, em até ${win} segundos!`))}
function endHold(by,mine){const s=G.spot;if(!s||!s.hold)return;G.spot=null;if(mine){gain(2);give(bonus(s.kind))}else toast(s.kind==='fire'?L(`${by} put the fire out.`,`${by} apagou o fogo.`):L(`${by} opened the parcel.`,`${by} abriu a encomenda.`))}
function caught(by,mine,x,y){const c=G.chase;if(!c)return;G.chase=null;if(mine){gain(2);give(c.card);toast(c.kind==='cat'?L('Got it! Good kitty.','Peguei! Bom gatinho.'):L('They got away, but dropped something.','Escapou, mas deixou cair uma coisa.'))}else if(by)toast(c.kind==='cat'?L(`${by} caught the cat.`,`${by} pegou o gato.`):L(`${by} caught up with the stranger.`,`${by} alcançou a pessoa de capa.`));else if(c.kind==='cat'){G.dropped.push({k:'cat-end',clue:c.card,x:c.x,y:c.y});const r=roomAt(c.x,c.y);toast(L(`The cat got bored and dropped the clue in the ${RN(r.name)}.`,`O gato se cansou e largou a pista ${PREP('na',RN(r.name))}.`))}else toast(L('The stranger vanished into the night.','A pessoa de capa sumiu na noite.'))}
function chaseTick(dt){const c=G.chase,me=G.me;if(!c)return;if(G.el>c.until){if(!G.online||G.host){net('caught',{});caught()}return}
 if(!G.online||G.host){const near=Math.min(...G.ents.filter(e=>e.kind==='det').map(e=>Math.hypot(e.x-c.x,e.y-c.y)));if(!c.path||!c.path.length){c.wait-=dt*(near<170?2.2:1);c.walk=0;if(c.wait<=0){const rs=G.map.rooms.slice();const rm=rs[Math.floor(Math.random()*rs.length)],q=rm.rects[0];const x=q.x0+1+Math.floor(Math.random()*Math.max(1,q.x1-q.x0-1)),y=q.y0+1+Math.floor(Math.random()*Math.max(1,q.y1-q.y0-1));if(!solid((x+.5)*T,(y+.5)*T)){c.path=bfs(Math.floor(c.x/T),Math.floor(c.y/T),x,y);c.wait=1.4+Math.random()*1.6}}}
  else{const p=c.path[0],dx=p.x-c.x,dy=p.y-c.y,l=Math.hypot(dx,dy),sp=(c.kind==='cat'?205:190)*dt;if(l<4)c.path.shift();else{c.x+=dx/l*Math.min(sp,l);c.y+=dy/l*Math.min(sp,l);if(Math.abs(dx)>1)c.dir=dx<0?-1:1;c.walk+=dt*14}}}
 else{const k=Math.min(1,dt*9),m=Math.hypot(c.tx-c.x,c.ty-c.y);c.x+=(c.tx-c.x)*k;c.y+=(c.ty-c.y)*k;c.walk=m>2?c.walk+dt*14:0}
 if(!busy()&&!G.paused&&Math.hypot(c.x-me.x,c.y-me.y)<44){net('caught',{by:me.name});caught(me.name,true)}}
function drawChase(g,c,t){const{part,ln,O}=MM_SCENERY.pen(g);g.save();g.translate(c.x,c.y);g.fillStyle='rgba(20,9,4,.34)';g.beginPath();g.ellipse(0,1,c.kind==='cat'?20:18,6,0,0,7);g.fill();g.scale(c.dir,1);const s=Math.sin(c.walk),b=c.walk?Math.abs(s)*4:0;
 if(c.kind==='cat'){g.translate(0,-b);const C='#2c2428';ln([[-18,-16],[-28,-26-s*3],[-25,-38]],6.5);ln([[-18,-16],[-28,-26-s*3],[-25,-38]],3.4,C);for(const[x,q]of[[-12,s],[-5,-s],[7,s],[13,-s]])part([[x-2.6,-10],[x+2.6,-10],[x+2.4+q*5,0],[x-2.4+q*5,0]],C,{r:1.4,w:1.8,sh:0});part([[-19,-22],[12,-24],[18,-14],[12,-7],[-16,-7],[-21,-13]],C,{r:4});part([[8,-34],[10,-44],[16,-38],[22,-38],[28,-44],[30,-32],[27,-22],[12,-22]],C,{r:2.4});for(const x of[16,24])O(x,-31,3,3.4,'#f0d060',{w:1});O(16.6,-31,1,2.6,INK,{w:0});O(24.6,-31,1,2.6,INK,{w:0});part([[10,-22],[28,-22],[27,-18],[11,-18]],'#c41f2a',{r:1,w:1.4,sh:0});g.translate(31,-22);g.rotate(.15);part([[-2,-9],[14,-9],[14,5],[-2,5]],'#ece4cf',{r:1,w:1.8,sh:0});ln([[1,-5],[10,-5]],1.1,'#6b5040');ln([[1,-1],[8,-1]],1.1,'#6b5040')}
 else{g.translate(0,-b);for(const[x,q]of[[-7,s],[7,-s]])part([[x-4,-16],[x+4,-16],[x+4+q*5,0],[x-6+q*5,0]],'#15100f',{r:1.6});part([[-15,-82],[15,-82],[30,-12],[14+s*4,-16],[2,-10],[-12-s*4,-17],[-28,-12]],'#2b2233',{r:5});part([[-22,-84],[-16,-108],[0,-118],[16,-108],[22,-84],[10,-74],[-10,-74]],'#372b42',{r:7});O(2,-89,13,12,'#0c080c',{w:1.6});for(const x of[-3,8])O(x,-90,3,2.2,'#f7ecc8',{w:0})}
 g.restore()}
function drawSpot2(g,s,t){const{part,ln,O}=MM_SCENERY.pen(g);if(s.kind==='btn'){part([[-4,-36],[4,-36],[4,0],[-4,0]],'#54331d',{r:1});part([[-17,-74],[17,-74],[16,-34],[-16,-34]],'#c79a45',{r:3});O(0,-54,11,11,s.on!=null?'#3c8a4a':Math.sin(t*12)>0?'#ff3b4e':'#a3141f',{w:2.4});O(-3,-57,3.4,2.6,'#ffffff55',{w:0})}
 if(s.kind==='fire'){part([[-20,-34],[20,-34],[15,0],[-15,0]],'#5d6468',{r:2.5});for(const[x,h,c,q]of[[-9,34,'#e2702a',0],[9,38,'#e2702a',2],[0,50,'#f0922f',1],[1,30,'#ffd35a',3]]){const w=Math.sin(t*9+q*2)*4;part([[x-9,-32],[x-6+w*.4,-32-h*.55],[x+w,-32-h],[x+7+w*.4,-32-h*.5],[x+9,-32]],c,{r:4,w:c==='#ffd35a'?0:1.8,sh:0})}part([[-20,-34],[20,-34],[19,-27],[-19,-27]],'#788086',{r:1,sh:0});for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;O(Math.sin(t*2+i*2)*8,-82-q*46,7+q*9,6+q*8,`rgba(90,80,78,${.5*(1-q)})`,{w:0})}}
 if(s.kind==='parcel'){part([[-27,-42],[27,-42],[26,0],[-26,0]],'#b98448',{r:2.5});for(const x of[-10,11])part([[x-2.4,-42],[x+2.4,-42],[x+2,0],[x-2,0]],'#efe3c8',{r:.5,w:1.4,sh:0});part([[-27,-25],[27,-25],[27,-20],[-27,-20]],'#efe3c8',{r:.5,w:1.4,sh:0});part([[-6,-38],[8,-38],[8,-29],[-6,-29]],'#c41f2a',{r:1,w:1.3,sh:0})}
 if(s.hold&&s.pr>0){g.fillStyle='#1b1214';g.fillRect(-34,-108,68,12);g.fillStyle='#f0c566';g.fillRect(-31,-105,62*Math.min(1,s.pr),6)}}

// what a suspect looks like in this match
function dressed(e){if(e.kind!=='npc'||!window.MM_WEAR)return e.img;if(!e.cv){const D=G.mys.dbg;try{e.cv=MM_WEAR(e.img,e.sprite,D.mk,D.foot[e.ci],D.tc,D.trace[e.ci])}catch(x){console.error(x);e.cv=e.img}}return e.cv}
function face(ci){const e=G.ents.find(x=>x.kind==='npc'&&x.ci===ci);if(!e)return'';if(!e.img.complete||!e.img.naturalWidth)return`img/npc/${e.sprite}.webp`;if(!e.url){const c=dressed(e);e.url=c.toDataURL?c.toDataURL():e.img.src}return e.url}
const ICO={};function icon(k){if(ICO[k])return ICO[k];const cv=document.createElement('canvas');cv.width=cv.height=96;const g=cv.getContext('2d');g.scale(2,2);g.translate(24,24);const{part,ln,O}=MM_SCENERY.pen(g);
 if(k==='key'){g.rotate(-.7);part([[-3,-4],[3,-4],[3,18],[11,18],[11,13],[3,13],[3,8],[9,8],[9,3],[-3,3]],'#e0ad42',{r:.6,sh:0});O(0,-10,9,9,'#e0ad42',{w:2.2});O(0,-10,3.6,3.6,'#2a1a10',{w:1.4})}
 if(k==='light'){g.rotate(.5);part([[-6,-2],[6,-2],[5,20],[-5,20]],'#3a2f3c',{r:2});part([[-10,-14],[10,-14],[6,-2],[-6,-2]],'#5c4a63',{r:2});O(0,-14,10,4,'#a86bff',{w:2})}
 if(k==='box'){part([[-17,-2],[17,-2],[15,15],[-15,15]],'#8a3a34',{r:2});part([[-17,-3],[-13,-15],[15,-15],[17,-3]],'#a84a40',{r:2});O(0,6,4,4,'#e0ad42');ln([[17,6],[23,6],[23,-1]],2.4)}
 if(k==='slip'){g.rotate(-.12);part([[-16,-12],[16,-13],[15,13],[-15,12]],'#efe3c8',{r:1});ln([[-10,3],[-3,3]],2);ln([[0,3],[5,3]],2);ln([[8,3],[12,3]],2);ln([[-8,-5],[8,-5]],1.3,'#8a705c')}
 if(k==='mirror'){g.rotate(.6);part([[-3.4,6],[3.4,6],[3,22],[-3,22]],'#8a5630',{r:1.5});O(0,-6,13,15,'#c79a45',{w:2.4});O(0,-6,9.6,11.4,'#cfe6ee',{w:1.4});ln([[-4,-10],[3,-15]],2,'#fff')}
 if(k==='glasses'){O(-10,0,8.5,8.5,'#cfe6ee',{w:3});O(10,0,8.5,8.5,'#cfe6ee',{w:3});ln([[-2,-1],[2,-1]],3);ln([[-18,-2],[-22,-9]],3);ln([[18,-2],[22,-9]],3)}
 if(k==='coin'){O(0,0,16,16,'#e0ad42',{w:2.4,sh:1});O(0,0,11,11,'#f0c868',{w:1.4});part([[0,-8],[2.4,-2.4],[8,-2],[3.6,1.8],[5,7.6],[0,4.4],[-5,7.6],[-3.6,1.8],[-8,-2],[-2.4,-2.4]],'#a8742a',{r:.5,w:1,sh:0})}
 return ICO[k]=cv.toDataURL()}
function pocketHUD(){const el=$('#pock');if(!el)return;const li=lang()==='pt'?1:0,ks=Object.keys(G.me.tools),sig=ks.join()+li;if(el._s!==sig){el._s=sig;el.innerHTML=ks.map(k=>{const t=G.me.tools[k];const s=k==='lost'?L('someone misses it','alguém sente falta'):HAVE[k][li];return`<div><img src="${icon(t.ico||k)}" alt=""><span><b>${esc(t.title[li])}</b>${s}</span></div>`}).join('')}
 const go=$('#goal');if(go){const s=G.chase?{kind:G.chase.kind,until:G.chase.until,room:(roomAt(G.chase.x,G.chase.y)||{}).name}:G.spot&&G.spot2?{...G.spot,room:null}:G.spot;go.classList.toggle('on',!!s);if(s){const rm=s.room?RN(s.room):spots().map(q=>(q.on!=null?'✓ ':'')+RN(q.room)).join(' + '),left=Math.max(0,Math.ceil(s.until-G.el));const a=s.kind==='fuse'?L('Fuse box','Quadro de luz'):s.kind==='cat'?L('Catch the cat','Peguem o gato'):s.kind==='shadow'?L('Catch the stranger','Alcancem a pessoa de capa'):s.kind==='btn'?L('Two buttons','Dois botões'):s.kind==='fire'?L('Put the fire out','Apaguem o fogo'):s.kind==='parcel'?L('The parcel','A encomenda'):L('The phone is ringing','O telefone está tocando');const h=`<b>${a}</b> · ${esc(rm)} · ${left}s`;if(go._h!==h){go._h=h;go.innerHTML=h}}}}
// ---------- drawing ----------
function drawLock(g,f,x,base,sp){const{part,ln,O}=MM_SCENERY.pen(g);const h=Math.min(sp.H||70,110),w=f.w*T;g.save();g.translate(x,base-h*.45);
 if(f.heavy){for(const[a,y]of[[-.1,-h*.18],[.12,h*.1]]){g.save();g.translate(0,y);g.rotate(a);part([[-w*.56,-7],[w*.56,-8],[w*.55,7],[-w*.55,8]],'#b98448',{r:2});ln([[-w*.4,-1],[w*.1,-2]],1.1,'#7a4c2b');for(const s of[-1,1])O(s*w*.46,0,2.3,2.3,'#3a3230',{w:1});g.restore()}
  if(f.pr>0){g.fillStyle='#1b1214';g.fillRect(-34,-h*.62-14,68,12);g.fillStyle='#f0c566';g.fillRect(-31,-h*.62-11,62*Math.min(1,f.pr),6)}}
 else if(f.lock===2){O(0,2,14,14,'#8d969c',{w:2.6,sh:1});O(0,2,8.5,8.5,'#d3d8e0',{w:1.8});for(let i=0;i<8;i++){const a=i*.785;ln([[Math.cos(a)*10,2+Math.sin(a)*10],[Math.cos(a)*12.4,2+Math.sin(a)*12.4]],1.4)}ln([[0,2],[4,-4]],2.4,'#c41f2a')}
 else{g.lineWidth=7;g.strokeStyle=INK;g.beginPath();g.arc(0,-5,8,Math.PI,0);g.stroke();g.lineWidth=3.4;g.strokeStyle='#c9ced6';g.stroke();part([[-12,-5],[12,-5],[11,14],[-11,14]],'#e0ad42',{r:2.5,w:2.4});O(0,3,2.8,2.8,INK,{w:0});ln([[0,3],[0,9]],2.6)}
 g.restore()}
function drawBody(g,e,im,w,h){g.save();g.translate(e.x,e.y-8);g.strokeStyle='rgba(255,250,235,.85)';g.lineWidth=3.5;g.setLineDash([9,6]);g.beginPath();g.ellipse(0,0,h*.62,w*.42,0,0,7);g.stroke();g.setLineDash([]);g.rotate(Math.PI/2);g.globalAlpha=.96;g.drawImage(im,-w/2,-h*.52,w,h);g.restore()}
function drawSpot(g,s,t){const{part,ln,O}=MM_SCENERY.pen(g);g.save();g.translate(s.x,s.y);g.fillStyle='rgba(20,9,4,.34)';g.beginPath();g.ellipse(0,2,26,8,0,0,7);g.fill();
 if(s.kind==='fuse'){part([[-4,-30],[4,-30],[4,0],[-4,0]],'#54331d',{r:1});part([[-22,-84],[22,-84],[21,-28],[-21,-28]],'#6d7a72',{r:3});for(let i=0;i<3;i++)part([[-14+i*11,-74],[-7+i*11,-74],[-7+i*11,-56],[-14+i*11,-56]],i===1?'#c41f2a':'#e8d9b4',{r:1,w:1.5,sh:0});part([[-4,-50],[4,-50],[3,-34],[-3,-34]],'#e0ad42',{r:1,w:1.6});if(Math.sin(t*17)>.3){ln([[10,-88],[16,-98],[13,-98],[20,-110]],2.6,'#ffe27a')}}
 else if(s.kind!=='phone')drawSpot2(g,s,t);
 else{part([[-20,-40],[20,-40],[18,-33],[-18,-33]],'#8a5630',{r:1});for(const x of[-14,12])part([[x-2.5,-33],[x+3,-33],[x+2,0],[x-1.5,0]],'#6b4024',{r:.6,w:1.7});const q=Math.sin(t*9)>0?Math.sin(t*60)*2.4:0;g.translate(q,0);part([[-13,-40],[-9,-54],[9,-54],[13,-40]],'#1f1a1c',{r:2});O(0,-47,4.8,4.8,'#e8d9b4',{w:1.5});part([[-17,-54],[17,-54],[16,-60],[6,-62],[-6,-62],[-16,-60]],'#1f1a1c',{r:2.5});if(q)for(const m of[-1,1]){ln([[m*23,-58],[m*29,-63]],2.4,'#f0c566');ln([[m*24,-50],[m*31,-50]],2.4,'#f0c566')}}
 g.restore();g.save();g.translate(s.x,s.y-124+Math.sin(t*5)*5);O(0,0,13,13,'#f0c566',{w:2.4});g.fillStyle=INK;g.font="900 20px 'MM Title'";g.textAlign='center';g.fillText('!',0,7);g.restore()}
function drawTrail(g,d,W,H,Z,t){const me=G.me;if(!me.tools||!me.tools.light||!G.trail)return;g.save();g.setTransform(d*Z,0,0,d*Z,d*(W/2-G.cam.x*Z),d*(H/2-G.cam.y*Z));g.globalCompositeOperation='lighter';for(const p of G.trail){const dx=p.x-me.x,dy=p.y-(me.y-20),q=Math.hypot(dx,dy);if(q>290)continue;let da=Math.atan2(dy,dx)-me.face;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;const a=(q<70?1:Math.abs(da)<.62?1:0)*(1-q/310);if(a<=0)continue;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.globalAlpha=Math.min(1,a*1.5);g.shadowColor='#7dffd8';g.shadowBlur=14;g.fillStyle='#5dffcf';g.beginPath();g.ellipse(3,0,7.5,4,0,0,7);g.fill();g.beginPath();g.ellipse(-8,0,3.6,3.2,0,0,7);g.fill();g.restore()}g.restore()}
// =====================================================================
// SURPRISES: once per match (twice in the hard cases), at a moment nobody can predict
// =====================================================================
const KINDS=['dark','cat','theft','note','phone','body','alarm','confess','wind','fire','hide','shadow','gather','parcel','dizzy'];const YOUNG=['nephew','niece','intern','student','volunteer','patient'];
function planEvents(c,seed){const r=rng(c.n*613+seed*29+11),k=(c.n+seed)%15;const A=[{at:.3+r()*.22,k}];if(c.difficulty==='hard')A.push({at:.6+r()*.15,k:(k+1+Math.floor(r()*14))%15});return A}
function freeTile(){const rs=G.map.rooms.filter(x=>x.id!==12&&x.name!==G.mys.crime);for(let n=0;n<400;n++){const rm=rs[Math.floor(Math.random()*rs.length)],q=rm.rects[Math.floor(Math.random()*rm.rects.length)];const x=q.x0+1+Math.floor(Math.random()*Math.max(1,q.x1-q.x0-1)),y=q.y0+1+Math.floor(Math.random()*Math.max(1,q.y1-q.y0-1));if(solid((x+.5)*T,(y+.5)*T))continue;const b=G.map.board;const p=bfs(x,y,Math.floor((b.x+b.w/2)/T),Math.floor(b.y/T)+2)||bfs(x,y,Math.floor(G.me.x/T),Math.floor(G.me.y/T));if(p)return{x:(x+.5)*T,y:(y+.5)*T,room:rm.name}}return null}
function roomAt(x,y){const id=G.map.roomId[Math.floor(y/T)*MW+Math.floor(x/T)];return G.map.rooms.find(r=>r.id===id)||G.map.rooms.slice().sort((a,b)=>Math.hypot(a.cx-x,a.cy-y)-Math.hypot(b.cx-x,b.cy-y))[0]}
function emptyBox(){const a=G.map.furn.filter(f=>CONTAINER.has(f.type)&&!f.clue&&!f.lock&&!f.heavy&&f.hide==null);return a[Math.floor(Math.random()*a.length)]}
function fireEv(k){const npcs=G.ents.filter(e=>e.kind==='npc'&&!e.dead&&!e.hid),pk=a=>a[Math.floor(Math.random()*a.length)];let d={k,id:G.evN++};const at=G.el;if(!['dark','theft','phone','body','hide','gather'].includes(k)){const p=payload2(k,at,npcs,pk);if(!p){G.evN--;return fireEv('gather')}d={...d,...p};net('ev',d);applyEv(d);return}
 if(k==='dark'||k==='phone'){const s=freeTile();if(!s)return fireEv('gather');d={...d,...s,until:at+(k==='dark'?75:60)}}
 if(k==='theft'){const cs=G.board.filter(b=>b.ci==null&&b.half==null),f=emptyBox();if(!cs.length||!f){G.evN--;return fireEv('gather')}const c=pk(cs);d={...d,card:slim(c),i:f.i,room:G.map.rooms.find(r=>r.id===f.room).name}}
 if(k==='hide'){const c=npcs.filter(e=>e.ci!==G.mys.cu&&e.ci!==G.plan.owner),f=emptyBox();if(!c.length||!f){G.evN--;return fireEv('gather')}const e=pk(c);d={...d,ci:e.ci,i:f.i,room:(roomAt(e.x,e.y)||{}).name}}
 if(k==='body'){const c=npcs.filter(e=>e.ci!==G.mys.cu&&e.ci!==G.plan.owner&&!YOUNG.includes(e.role.en));if(G.c.loc==='school'||!c.length){G.evN--;return fireEv('gather')}const e=pk(c);d={...d,ci:e.ci,x:e.x,y:e.y,room:(roomAt(e.x,e.y)||{}).name}}
 if(k==='gather'){const rs=G.map.rooms.filter(r=>r.id!==12);const rm=pk(rs);d={...d,room:rm.name,until:at+55}}
 net('ev',d);applyEv(d)}
function applyEv(d){if(G.evLog.some(x=>x.id===d.id))return;G.evLog.push(d);G.evN=Math.max(G.evN,d.id+1);const rn=d.room?RN(d.room):'',na=d.room?(lang()==='pt'?PREP('na',rn):'in the '+rn):'';const li=lang()==='pt'?1:0;const late=d.until&&G.el>d.until;const P=d.ci!=null?G.ents.find(e=>e.kind==='npc'&&e.ci===d.ci):null;let h,t;
 if(!['dark','theft','phone','body','hide','gather'].includes(d.k)){const a=apply2(d,rn,na,late,P);if(a)banner(...a);return}
 if(d.k==='dark'){if(late)return;G.blk=true;G.spot={kind:'fuse',x:d.x,y:d.y,room:d.room,until:d.until};h=L('THE LIGHTS WENT OUT!','A LUZ CAIU!');t=L(`Someone has to reach the fuse box, ${na}. Until then, only your flashlights.`,`Alguém precisa chegar ao quadro de luz, ${na}. Até lá, só as lanternas.`)}
 if(d.k==='phone'){if(late)return;G.spot={kind:'phone',x:d.x,y:d.y,room:d.room,until:d.until};h=L('A PHONE IS RINGING','O TELEFONE ESTÁ TOCANDO');t=L(`It is ringing ${na}. Whoever answers is the only one who hears it.`,`Toca ${na}. Só quem atender vai ouvir o recado.`)}
 if(d.k==='theft'){d={...d,card:full(d.card)};G.board=G.board.filter(b=>b.id!==d.card.id);G.links=G.links.filter(l=>l.a!==d.card.id&&l.b!==d.card.id);const f=G.map.furn[d.i];if(!f.clue){f.clue=d.card;f.open=0;f.taken=false}if(G.detailId===d.card.id)G.detailId=null;h=L('A CLUE WAS STOLEN!','ROUBARAM UMA PISTA!');t=L(`"${d.card.title[0]}" is gone from the board. Someone was seen leaving ${lang()==='pt'?'':'the '+rn} in a hurry.`,`"${d.card.title[1]}" sumiu do quadro. Viram alguém saindo às pressas ${PREP('da',rn)}.`);if(G.boardOpen)renderBoard()}
 if(d.k==='hide'){if(!P)return;P.hid=true;P.bubble=null;const f=G.map.furn[d.i];f.hide=d.ci;f.open=0;h=L('A SUSPECT VANISHED!','UM SUSPEITO SUMIU!');t=L(`Nobody can find ${P.name}. Last seen ${na}. Look inside the furniture.`,`Ninguém encontra ${P.name}. Foi ${G.mys.cast[d.ci].fem?'vista':'visto'} pela última vez ${na}. Procure dentro dos móveis.`)}
 if(d.k==='body'){if(!P)return;P.dead=true;P.bubble=null;P.talk=0;P.path=null;P.x=P.tx=d.x;P.y=P.ty=d.y;if(G.th.who===d.ci)G.th.who=null;h=L('ANOTHER VICTIM!','MAIS UMA VÍTIMA!');t=L(`${P.name} was found dead ${na}. Someone knew too much. Search for what was left behind.`,`${P.name} foi ${G.mys.cast[d.ci].fem?'encontrada':'encontrado'} sem vida ${na}. Alguém sabia demais. Veja o que ficou no bolso.`);if(G.boardOpen)renderBoard()}
 if(d.k==='gather'){if(late)return;G.gath={room:d.room,until:d.until};const rm=G.map.rooms.find(r=>r.name===d.room);G.ents.forEach(e=>{if(e.kind!=='npc'||e.dead||e.hid)return;for(let n=0;n<60;n++){const q=rm.rects[Math.floor(Math.random()*rm.rects.length)];const x=q.x0+Math.floor(Math.random()*(q.x1-q.x0+1)),y=q.y0+Math.floor(Math.random()*(q.y1-q.y0+1));if(solid((x+.5)*T,(y+.5)*T))continue;const p=bfs(Math.floor(e.x/T),Math.floor(e.y/T),x,y);if(p){e.path=p;e.hurry=true;e.talk=0;e.bubble=null;e.wait=Math.max(10,d.until-G.el);break}}});h=L('EVERYONE TO ONE ROOM!','TODOS NO MESMO LUGAR!');t=L(`The bell rang and all the suspects are going to the ${rn}. A good moment to compare them side by side.`,`O sino tocou e todos os suspeitos vão para o mesmo cômodo: ${rn}. Boa hora para comparar um com o outro.`)}
 banner(h,t)}
function banner(h,t){const el=$('#evb');if(!el||G.ended)return;el.innerHTML=`<b>${esc(h)}</b><span>${esc(t)}</span>`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');const f=$('#redflash');if(f){f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}sfx('sting')}
function endSpot(by){if(!G.spot)return;const s=G.spot;G.spot=null;if(s.kind==='fuse'){G.blk=false;toast(by?L(`${by} turned the lights back on.`,`${by} religou a luz.`):L('The lights came back.','A luz voltou.'))}else toast(by?L(`${by} answered the phone.`,`${by} atendeu o telefone.`):L('The phone stopped ringing.','O telefone parou de tocar.'))}
function useSpot(){const s=G.spot,me=G.me;if(!s)return;if(s.kind==='phone'){if(me.hand){toast(L('Free your hands first (R).','Libere as mãos primeiro (R).'));return}const W=MM_THEORY.MOTIVES.find(x=>x.id===G.mys.dbg.nowhy);me.hand={id:'s2',kind:'secret',art:'phone',title:['The anonymous call','A ligação anônima'],text:[`A muffled voice: "You are looking at the wrong story. ${W.l[0]}? No. That is not why it was done." Then, silence.`,`Uma voz abafada: "Vocês estão olhando para a história errada. ${W.l[1]}? Não. Não foi por isso." Depois, silêncio.`],sub:[['Only you heard this. Share it or keep it.','Só você ouviu isto. Conte ou guarde para você.']]};pickMsg(L('+ a secret','+ um segredo'))}
 gain(2);sfx('type');net('fix',{by:me.name});endSpot(me.name)}
function found(ci,i){const e=G.ents.find(x=>x.kind==='npc'&&x.ci===ci),f=G.map.furn[i];if(!e||!e.hid)return;f.hide=null;f.open=1;e.hid=false;let x=(f.x+f.w/2)*T,y=(f.y+1)*T+30;if(solid(x,y)){const m=G.me;x=m.x;y=m.y}e.x=e.tx=x;e.y=e.ty=y;const M=MM_THEORY.METHODS.find(q=>q.id===G.mys.dbg.nohow);const ln=[`I hid because I was scared! And I can tell you one thing: ${M.no[0]}`,`Eu me escondi de medo! E uma coisa eu garanto: ${M.no[1]}`];ln.push('plus');G.mys.testimony[ci].lines.push(ln);refresh(ci);e.talk=10;e.path=null;e.bubble=ln[lang()==='pt'?1:0];toast(L(`${e.name} was hiding!`,`${e.name} estava se escondendo!`));sfx('type')}
function bodyCard(npc){const me=G.me;const t=G.mys.testimony[npc.ci],id='b'+npc.ci;if(G.board.some(b=>b.id===id)){toast(L('There is nothing else here.','Não há mais nada aqui.'));return}if(me.hand){toast(L('Hands full. Press R to drop what you carry.','Mãos ocupadas. Aperte R para soltar o que carrega.'));return}const ls=t.lines.filter(x=>x[2]!=='gate').slice(1);
 me.hand={id,kind:'testimony',ci:npc.ci,title:[`${npc.name}'s last notes`,`Últimas anotações de ${npc.name}`],text:['In the pocket, a page of notes: '+ls.map(x=>x[0]).join(' '),'No bolso, uma folha de anotações: '+ls.map(x=>x[1]).join(' ')],sub:[G.c.difficulty==='easy'?t.obs:['Look closely at the portrait: what are they wearing and carrying?','Olhe bem o retrato: o que essa pessoa veste e carrega?'],['Whoever did this was not them.','Quem fez isso não foi essa pessoa.']]};credit(id);pickMsg(L('+ last notes','+ últimas anotações'));sfx('type')}
function extrasTick(dt){if(G.ended)return;G.el=G.limit-G.timeLeft-G.penalty;const me=G.me;
 if(!G.online||G.host){const e=G.evs[0];if(e&&G.el>=e.at*G.limit&&!G.spot&&!G.chase&&!G.alarm){G.evs.shift();if(!(G.online&&G.evLog.length>=(G.c.difficulty==='hard'?2:1)))fireEv(KINDS[e.k])}}
 if(G.ask){const e=G.ents.find(x=>x.kind==='npc'&&x.ci===G.ask.ci);if(!e||e.dead||e.hid)closeAsk();else e.talk=1}
 chaseTick(dt);G.ents.forEach(e=>{if(e.dizzy&&G.el>e.dizzy)e.dizzy=0});{const cv=$('#gcv'),z=!!me.dizzy;if(cv&&(z||cv._z)){cv._z=z;cv.style.filter=z?'blur(2.5px) hue-rotate('+Math.round(Math.sin(G.el*2)*40)+'deg)':'';cv.style.transform=z?`rotate(${Math.sin(G.el*1.7)*3}deg) scale(1.08)`:''}}
 if(G.alarm){if((G.ringT=(G.ringT||0)-dt)<=0){G.ringT=1.3;sfx('ring');const f=$('#redflash');if(f){f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}}if(G.el>G.alarm.until){G.alarm=null;G.spot=G.spot2=null;toast(L('The alarm stopped by itself.','O alarme parou sozinho.'))}}
 else if(G.spot&&G.spot.hold){if(G.el>G.spot.until){const f=G.spot.kind==='fire';G.spot=null;toast(f?L('Only ashes are left.','Só sobraram cinzas.'):L('The courier took the parcel back.','O entregador levou a encomenda de volta.'))}}
 else if(G.spot){if(G.el>G.spot.until)endSpot();else if(G.spot.kind==='phone'&&(G.ringT=(G.ringT||0)-dt)<=0){G.ringT=2.6;sfx('ring')}}
 const t=!G.paused&&!busy()&&G.holdE?nearest():null;
 if(t&&t.type==='spot'&&t.o.hold){const s=t.o,now=performance.now(),n=1+Object.values(s.hp).filter(v=>now-v<900).length;s.pr+=dt*(n===1?1/8:n===2?1/2.5:1/1.5);if((s.ps=(s.ps||0)-dt)<=0){s.ps=.35;net('pushS',{p:s.pr});sfx('click')}if(s.pr>=1){G.holdE=false;net('held',{by:me.name});endHold(me.name,true)}}
 if(t&&t.type==='furn'&&t.o.heavy){const f=t.o,now=performance.now();const n=1+Object.entries(f.hp||{}).filter(([k,v])=>now-v<900).length;f.pr=(f.pr||0)+dt*(n===1?1/8:n===2?1/2.5:1/1.5);if((f.ps=(f.ps||0)-dt)<=0){f.ps=.35;net('push',{i:f.i,p:f.pr});sfx('click')}
  if(f.pr>=1){f.heavy=0;G.holdE=false;net('free',{i:f.i});done('heavy');sfx('type');pickMsg(L('The boards came off!','As tábuas saíram!'))}}
 else G.map.furn.forEach(f=>{if(f.heavy&&f.pr>0&&!Object.values(f.hp||{}).some(v=>performance.now()-v<900))f.pr=Math.max(0,f.pr-dt*.15)});}
// ---------- talking it over before the accusation ----------
const SAY=[['I agree','Concordo'],['We need more proof','Falta prova'],['It was not that person','Não foi essa pessoa'],['I know something','Eu sei de uma coisa']];
function say(id,s){const e=G.ents.find(x=>x.id===id);if(!e)return;e.say=s;const k=e.sayK=(e.sayK||0)+1;setTimeout(()=>{if(G&&e.sayK===k){e.say=null;if(G.boardOpen)renderBoard()}},7000);if(!G.boardOpen)toast(e.name+': '+SAY[s][lang()==='pt'?1:0]);else renderBoard()}
function talksHTML(){const ds=G.ents.filter(e=>e.kind==='det');if(!G.online||ds.length<2||G.board.length<MIN_PINS)return'';const li=lang()==='pt'?1:0;return`<div class="talks">${ds.map(e=>`<span class="tk ${G.ok[e.id]?'ok':''}"><i style="background:${e.color}"></i>${esc(e.name)}${G.ok[e.id]?' ✓':''}${e.say!=null?`<q>${SAY[e.say][li]}</q>`:''}</span>`).join('')}<span class="tks">${SAY.map((s,i)=>`<button data-s="${i}">${s[li]}</button>`).join('')}</span></div>`}
function rankHTML(){if(!G.online)return'';const a=G.ents.filter(e=>e.kind==='det').map(e=>({n:e.name,p:e.me?G.pts:e.pt||0})).sort((x,y)=>y.p-x.p);if(a.length<2)return'';return`<div class="rank">${a.map((x,i)=>`<span>${i?'':'★ '+L('Detective of the night: ','Detetive da noite: ')}${esc(x.n)} · ${x.p}</span>`).join('')}</div>`}

window.MM_GAME={fireEv:k=>fireEv(k),castLooks,start,stop,debug:()=>G};
})();
