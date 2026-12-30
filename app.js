const DB_NAME='entre-nous-local';
const DB_VERSION=1;
const STORE='state';
const APP_VERSION='0.4.0';
const questions=[
 {id:'q01',category:'Amour',text:'Quel moment de notre histoire aimerais-tu revivre une seconde fois ?'},
 {id:'q02',category:'Souvenirs',text:'Quel petit détail de notre première rencontre te revient encore en mémoire ?'},
 {id:'q03',category:'Projets',text:'Si on pouvait partir demain pour trois jours, où aimerais-tu qu’on aille ?'},
 {id:'q04',category:'Famille',text:'Quelle tradition aimerais-tu absolument transmettre aux filles ?'},
 {id:'q05',category:'Léger',text:'Quelle est ma petite manie qui te fait sourire, même quand elle t’agace ?'},
 {id:'q06',category:'Amour',text:'À quel moment te sens-tu le plus aimé(e) par moi ?'},
 {id:'q07',category:'Projets',text:'À quoi aimerais-tu que ressemble notre quotidien dans cinq ans ?'},
 {id:'q08',category:'Léger',text:'Si notre couple était une série, quel serait son titre ?'},
 {id:'q09',category:'Famille',text:'Quel souvenir de famille aimerais-tu que l’on crée cette année ?'},
 {id:'q10',category:'Souvenirs',text:'Quelle journée passée ensemble t’a rendu particulièrement heureux(se) ?'},
 {id:'q11',category:'Amour',text:'Qu’aimerais-tu que l’on prenne davantage le temps de faire à deux ?'},
 {id:'q12',category:'Léger',text:'Quel serait notre week-end parfait, sans contrainte de budget ni d’organisation ?'},
 {id:'q13',category:'Projets',text:'Quel projet un peu fou devrait-on tenter au moins une fois ?'},
 {id:'q14',category:'Famille',text:'Quelle valeur aimerais-tu que nos filles retiennent de notre façon de vivre ensemble ?'},
 {id:'q15',category:'Souvenirs',text:'Quel cadeau ou quelle attention t’a le plus marqué(e), même tout petit ?'},
 {id:'q16',category:'Amour',text:'Qu’est-ce qui te donne le sentiment qu’on forme une bonne équipe ?'},
 {id:'q17',category:'Léger',text:'Si on échangeait nos rôles pendant une journée, qu’est-ce qui te surprendrait le plus ?'},
 {id:'q18',category:'Projets',text:'Quelle nouvelle habitude aimerais-tu qu’on invente ensemble ?'},
 {id:'q19',category:'Famille',text:'Quel moment simple avec les enfants aimerais-tu garder en mémoire pour toujours ?'},
 {id:'q20',category:'Amour',text:'Quelle chose aimerais-tu que je comprenne mieux chez toi ?'},
 {id:'q021',category:"Dilemmes",text:"Tu préfères qu’on gagne 5 millions d’euros mais qu’on doive déménager demain, ou garder exactement notre vie actuelle avec 500 000 euros ?"},
 {id:'q022',category:"Dilemmes",text:"On peut connaître une seule vérité sur notre avenir : tu demandes quoi ?"},
 {id:'q023',category:"Dilemmes",text:"Tu préfères revivre notre première année ensemble ou découvrir directement notre vie dans vingt ans ?"},
 {id:'q024',category:"Dilemmes",text:"On doit partir dans une heure pour une destination inconnue : tu prends quoi dans la valise ?"},
 {id:'q025',category:"Dilemmes",text:"Tu préfères que je lise toutes tes pensées pendant une journée ou que tu lises toutes les miennes ?"},
 {id:'q026',category:"Dilemmes",text:"On reçoit une maison gratuite, mais elle est au milieu de nulle part : on accepte ?"},
 {id:'q027',category:"Dilemmes",text:"Tu préfères ne plus jamais voyager ou ne plus jamais regarder de films et de séries ?"},
 {id:'q028',category:"Dilemmes",text:"Si on devait choisir entre une année sans travailler ou une année à voyager ensemble, tu choisis quoi ?"},
 {id:'q029',category:"Dilemmes",text:"On peut effacer un seul mauvais souvenir de notre histoire : tu le ferais ou tu le garderais pour ce qu’il nous a appris ?"},
 {id:'q030',category:"Dilemmes",text:"Tu préfères qu’on soit célèbres pour une raison ridicule ou anonymes mais incroyablement riches ?"},
 {id:'q031',category:"N’importe quoi",text:"Si j’étais arrêté(e), quelle serait selon toi la raison la plus probable ?"},
 {id:'q032',category:"N’importe quoi",text:"Dans une apocalypse zombie, lequel de nous deux serait encore vivant au bout d’une semaine ? Pourquoi ?"},
 {id:'q033',category:"N’importe quoi",text:"Si notre couple avait une mascotte officielle, ce serait quel animal ?"},
 {id:'q034',category:"N’importe quoi",text:"Quelle est la chose la plus absurde qu’on pourrait acheter ensemble si on avait un budget illimité ?"},
 {id:'q035',category:"N’importe quoi",text:"Si tu devais me remplacer dans mon travail demain, quelle serait ta première catastrophe ?"},
 {id:'q036',category:"N’importe quoi",text:"Quel talent totalement inutile aimerais-tu posséder ?"},
 {id:'q037',category:"N’importe quoi",text:"Si on échangeait nos téléphones pendant une heure, quelle application me ferait le plus rire chez toi ?"},
 {id:'q038',category:"N’importe quoi",text:"Quel serait le pire nom possible pour un restaurant qu’on ouvrirait ensemble ?"},
 {id:'q039',category:"N’importe quoi",text:"Si on devait participer à une émission de télé-réalité, laquelle nous éliminerait en premier ?"},
 {id:'q040',category:"N’importe quoi",text:"Quelle règle complètement idiote devrait devenir obligatoire dans notre maison ?"},
 {id:'q041',category:"Sans filtre",text:"Quelle vérité sur toi as-tu mis longtemps à assumer ?"},
 {id:'q042',category:"Sans filtre",text:"Sur quel sujet aimerais-tu que je te pose plus souvent des questions ?"},
 {id:'q043',category:"Sans filtre",text:"Quelle petite frustration du quotidien mériterait qu’on en parle franchement ?"},
 {id:'q044',category:"Sans filtre",text:"Qu’est-ce que tu aimerais oser davantage, mais que tu repousses toujours ?"},
 {id:'q045',category:"Sans filtre",text:"À quel moment as-tu l’impression que je ne mesure pas tout ce que tu fais ?"},
 {id:'q046',category:"Sans filtre",text:"Quelle habitude chez moi te fatigue vraiment, même si tu n’en fais pas toujours une histoire ?"},
 {id:'q047',category:"Sans filtre",text:"Qu’est-ce qui te manque parfois de ta vie d’avant notre rencontre ?"},
 {id:'q048',category:"Sans filtre",text:"Quelle conversation importante évitons-nous peut-être depuis trop longtemps ?"},
 {id:'q049',category:"Sans filtre",text:"Qu’est-ce qui te ferait te sentir davantage soutenu(e) dans les semaines chargées ?"},
 {id:'q050',category:"Sans filtre",text:"Quelle chose aimerais-tu qu’on arrête de remettre à plus tard ?"},
 {id:'q051',category:"Désaccords",text:"Est-ce qu’il vaut mieux tout se dire, même quand ça blesse, ou parfois garder certaines pensées pour soi ?"},
 {id:'q052',category:"Désaccords",text:"Dans un couple, faut-il tout partager ou garder un jardin secret ?"},
 {id:'q053',category:"Désaccords",text:"L’argent doit-il être totalement commun, totalement séparé, ou un mélange des deux ?"},
 {id:'q054',category:"Désaccords",text:"Est-ce qu’avoir raison est parfois moins important que préserver la paix ?"},
 {id:'q055',category:"Désaccords",text:"Peut-on être un bon parent et avoir besoin de beaucoup de temps sans les enfants ?"},
 {id:'q056',category:"Désaccords",text:"Les écrans à table : tolérance zéro ou souplesse selon les jours ?"},
 {id:'q057',category:"Désaccords",text:"Faut-il planifier les vacances dans les moindres détails ou improviser sur place ?"},
 {id:'q058',category:"Désaccords",text:"Est-ce qu’un couple doit tout faire ensemble pour rester proche ?"},
 {id:'q059',category:"Désaccords",text:"Vaut-il mieux dépenser pour vivre des expériences ou économiser pour être tranquille plus tard ?"},
 {id:'q060',category:"Désaccords",text:"Quand on se dispute, faut-il régler le problème tout de suite ou laisser retomber la pression ?"},
 {id:'q061',category:"Couple",text:"Quelle chose que je fais sans y penser te donne immédiatement le sourire ?"},
 {id:'q062',category:"Couple",text:"À quel moment trouves-tu qu’on fonctionne vraiment comme une équipe ?"},
 {id:'q063',category:"Couple",text:"Quel rendez-vous régulier pourrait devenir notre rituel à nous ?"},
 {id:'q064',category:"Couple",text:"Qu’est-ce qu’on faisait au début de notre relation et qu’on devrait remettre au programme ?"},
 {id:'q065',category:"Couple",text:"Quelle petite attention a beaucoup plus d’effet sur toi qu’un grand cadeau ?"},
 {id:'q066',category:"Couple",text:"Dans quelle situation sommes-nous le plus complémentaires ?"},
 {id:'q067',category:"Couple",text:"Quelle activité pourrais-tu me faire découvrir et dont tu es presque sûr(e) que je vais devenir fan ?"},
 {id:'q068',category:"Couple",text:"Quel sujet pourrait nous faire parler pendant trois heures sans voir le temps passer ?"},
 {id:'q069',category:"Couple",text:"Qu’est-ce qu’on fait mieux aujourd’hui qu’il y a cinq ans ?"},
 {id:'q070',category:"Couple",text:"Si on organisait un rendez-vous surprise chacun notre tour, quelle serait ta règle numéro un ?"},
 {id:'q071',category:"Intimité",text:"Qu’est-ce qui te fait te sentir désiré(e), au-delà des mots ?"},
 {id:'q072',category:"Intimité",text:"Quel geste tendre aimerais-tu voir arriver plus souvent dans nos journées ?"},
 {id:'q073',category:"Intimité",text:"À quel moment te sens-tu le plus proche de moi ?"},
 {id:'q074',category:"Intimité",text:"Qu’est-ce qui t’aide à lâcher prise quand tu as eu une journée difficile ?"},
 {id:'q075',category:"Intimité",text:"Quelle facette de ta personnalité aimerais-tu me montrer davantage ?"},
 {id:'q076',category:"Intimité",text:"Qu’est-ce qui crée le plus de complicité entre nous, même sans parler ?"},
 {id:'q077',category:"Intimité",text:"Quel compliment venant de moi te touche particulièrement ?"},
 {id:'q078',category:"Intimité",text:"Y a-t-il une chose romantique que tu as toujours voulu essayer à deux ?"},
 {id:'q079',category:"Intimité",text:"Comment pourrais-je mieux te faire comprendre que tu comptes pour moi dans les périodes chargées ?"},
 {id:'q080',category:"Intimité",text:"Qu’est-ce qui transforme une soirée ordinaire en vrai moment à deux pour toi ?"},
 {id:'q081',category:"Argent & pouvoir",text:"Si on gagnait 2 millions demain, quelle serait notre toute première décision ?"},
 {id:'q082',category:"Argent & pouvoir",text:"Quel achat important devrait-on s’autoriser sans culpabiliser ?"},
 {id:'q083',category:"Argent & pouvoir",text:"Tu préfères une maison incroyable ou la liberté de voyager plusieurs mois par an ?"},
 {id:'q084',category:"Argent & pouvoir",text:"Quelle dépense te semble totalement inutile alors que beaucoup de gens la trouvent normale ?"},
 {id:'q085',category:"Argent & pouvoir",text:"Si on lançait une entreprise ensemble, quel serait notre domaine et qui ferait quoi ?"},
 {id:'q086',category:"Argent & pouvoir",text:"À partir de quel montant faudrait-il obligatoirement se consulter avant un achat ?"},
 {id:'q087',category:"Argent & pouvoir",text:"Tu préfères gagner beaucoup plus mais avoir moins de temps libre, ou gagner moins et profiter davantage ?"},
 {id:'q088',category:"Argent & pouvoir",text:"Quelle expérience vaut, selon toi, largement plus que son prix ?"},
 {id:'q089',category:"Argent & pouvoir",text:"Si on avait un mois payé sans aucune obligation, comment l’utiliserait-on ?"},
 {id:'q090',category:"Argent & pouvoir",text:"Quel rêve un peu coûteux devrait-on commencer à financer dès maintenant ?"},
 {id:'q091',category:"Famille",text:"Quelle règle familiale devrait-on assouplir à la maison ?"},
 {id:'q092',category:"Famille",text:"Quelle tradition complètement nouvelle pourrait-on inventer avec les filles ?"},
 {id:'q093',category:"Famille",text:"Quel souvenir aimerais-tu que les filles racontent de leur enfance dans vingt ans ?"},
 {id:'q094',category:"Famille",text:"Sur quel point éducatif penses-tu qu’on est très différents et pourtant complémentaires ?"},
 {id:'q095',category:"Famille",text:"Quelle activité familiale serait un désastre hilarant mais qu’on devrait tenter au moins une fois ?"},
 {id:'q096',category:"Famille",text:"Quelle valeur aimerais-tu transmettre surtout par l’exemple, plutôt que par les discours ?"},
 {id:'q097',category:"Famille",text:"Si les filles organisaient notre journée idéale, que nous feraient-elles faire ?"},
 {id:'q098',category:"Famille",text:"Quelle sortie toute simple fonctionne presque à tous les coups avec notre tribu ?"},
 {id:'q099',category:"Famille",text:"Qu’est-ce qu’on pourrait faire pour préserver davantage des moments réservés aux adultes ?"},
 {id:'q100',category:"Famille",text:"Quelle phrase de parent as-tu juré de ne jamais dire et que tu te surprends déjà à dire ?"},
 {id:'q101',category:"Aventure",text:"On part 48 heures sans réservation, sans programme et avec un petit budget : quelle direction prend-on ?"},
 {id:'q102',category:"Aventure",text:"Quelle expérience un peu folle devrait-on vivre avant nos 40 ans ?"},
 {id:'q103',category:"Aventure",text:"Si on pouvait habiter un an dans n’importe quelle région du monde, où irait-on ?"},
 {id:'q104',category:"Aventure",text:"Quel défi physique ou créatif pourrait-on relever ensemble ?"},
 {id:'q105',category:"Aventure",text:"Tu préfères une nuit dans un château hanté, une cabane isolée ou un hôtel de luxe improbable ?"},
 {id:'q106',category:"Aventure",text:"Quel endroit près de chez nous n’a-t-on toujours pas pris le temps de découvrir ?"},
 {id:'q107',category:"Aventure",text:"Si on devait faire un road trip sans prendre l’autoroute, quelle serait notre première étape ?"},
 {id:'q108',category:"Aventure",text:"Quelle activité te tente mais te fait un peu peur ?"},
 {id:'q109',category:"Aventure",text:"Si on avait chacun le droit d’organiser une journée totalement secrète, quelle ambiance choisirais-tu ?"},
 {id:'q110',category:"Aventure",text:"Quel souvenir aimerais-tu qu’on se crée cette année plutôt que d’acheter un objet ?"},
 {id:'q111',category:"Culture pop",text:"Quel personnage de film ou de série serait le pire colocataire pour nous deux ?"},
 {id:'q112',category:"Culture pop",text:"Si notre vie était un film, qui devrait jouer ton rôle et qui jouerait le mien ?"},
 {id:'q113',category:"Culture pop",text:"Quelle chanson devrait être notre générique d’entrée quand on arrive quelque part ?"},
 {id:'q114',category:"Culture pop",text:"Dans quel univers fictif survivrions-nous le mieux : Harry Potter, Star Wars, Jurassic Park ou autre ?"},
 {id:'q115',category:"Culture pop",text:"Quel film tout le monde adore mais que tu pourrais ne plus jamais revoir ?"},
 {id:'q116',category:"Culture pop",text:"Si on participait à un quiz télé en duo, sur quel thème serais-tu notre arme secrète ?"},
 {id:'q117',category:"Culture pop",text:"Quel duo célèbre nous ressemble le plus, même de façon improbable ?"},
 {id:'q118',category:"Culture pop",text:"Quel objet de notre maison mériterait son propre documentaire dramatique ?"},
 {id:'q119',category:"Culture pop",text:"Si on devait inventer un slogan publicitaire pour notre famille, ce serait quoi ?"},
 {id:'q120',category:"Culture pop",text:"Quel plaisir un peu honteux assumes-tu totalement ?"}, {id:'hot01',category:'Hot',text:'Quel détail dans ma tenue ou mon attitude te fait immédiatement de l’effet ?'},
 {id:'hot02',category:'Hot',text:'Tu préfères une soirée où l’on prend notre temps ou un rendez-vous improvisé qui finit tard ?'},
 {id:'hot03',category:'Hot',text:'Quel genre de baiser te donne toujours envie de prolonger le moment ?'},
 {id:'hot04',category:'Hot',text:'Quel endroit inattendu serait particulièrement excitant pour un rendez-vous romantique, tout en restant dans un cadre privé et confortable ?'},
 {id:'hot05',category:'Hot',text:'Quelle ambiance te met le plus facilement dans un état d’esprit séducteur : musique, lumière, parfum ou autre chose ?'},
 {id:'hot06',category:'Hot',text:'Y a-t-il une initiative de séduction que tu aimerais que je prenne plus souvent ?'},
 {id:'hot07',category:'Hot',text:'Quel souvenir de notre intimité te revient avec le plus grand sourire ?'},
 {id:'hot08',category:'Hot',text:'Tu préfères être surpris(e) par une attention sensuelle ou participer à la préparation du moment ?'},
 {id:'hot09',category:'Hot',text:'Quelle tenue aimerais-tu me voir porter pour une soirée rien qu’à nous ?'},
 {id:'hot10',category:'Hot',text:'Quel compliment un peu osé aimerais-tu entendre plus souvent de ma part ?'},
 {id:'hot11',category:'Hot',text:'Quel scénario romantique et audacieux aimerais-tu qu’on mette en scène à deux ?'},
 {id:'hot12',category:'Hot',text:'Qu’est-ce qui te donne le plus confiance en toi et te permet de te sentir désirable ?'},
 {id:'hot13',category:'Hot',text:'Y a-t-il une nouveauté douce ou ludique que tu serais curieux(se) d’explorer ensemble ?'},
 {id:'hot14',category:'Hot',text:'Quel est ton meilleur moyen de me faire comprendre que tu as envie d’un moment à deux ?'},
 {id:'hot15',category:'Hot',text:'Tu préfères une séduction qui dure toute la journée par petits messages ou une surprise au dernier moment ?'},
 {id:'hot16',category:'Hot',text:'Quelle limite ou quel mot de sécurité aimerais-tu qu’on définisse pour pouvoir explorer en toute confiance ?'},
 {id:'hot17',category:'Hot',text:'Quel fantasme romantique — sans obligation de le réaliser — aimerais-tu me raconter ?'},
 {id:'hot18',category:'Hot',text:'Qu’est-ce qui rend un moment intime vraiment réussi pour toi, au-delà du désir ?'},
 {id:'hot19',category:'Hot',text:'Quel jeu de séduction à deux te tenterait : questions coquines, défis, rôles ou autre chose ?'},
 {id:'hot20',category:'Hot',text:'Quelle chose pourrais-je faire pour que tu te sentes pleinement désiré(e), écouté(e) et libre de dire oui ou non ?'},
];
function mergeQuestionBank(existing=[]){const ids=new Set(questions.map(q=>q.id));return [...questions,...existing.filter(q=>q&&q.id&&!ids.has(q.id))]}
const today=()=>new Date().toLocaleDateString('en-CA');
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
function freshState(){const q=questions[(new Date().getDate()+new Date().getMonth())%questions.length];return {schemaVersion:1,appVersion:APP_VERSION,coupleId:'couple-'+uid(),profiles:[{id:'p1',name:'Moi'},{id:'p2',name:'Mélanie'}],activeProfileId:'p1',questions:questions,sessions:[{id:'s-'+today(),date:today(),questionId:q.id,questionText:q.text,answers:{}}],games:[],pendingRelaySwitch:false,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}}
let state=null,db=null,currentCategory='Toutes',toastTimer=null,rouletteQuestionId=null,roulettePreviousId=null;
function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>req.result.createObjectStore(STORE);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function dbGet(){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readonly'),r=tx.objectStore(STORE).get('main');r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>reject(r.error)})}
function dbSet(value){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(value,'main');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}
async function save(){state.updatedAt=new Date().toISOString();await dbSet(state);render()}
function profile(id){return state.profiles.find(p=>p.id===id)||state.profiles[0]}
function otherProfile(id){return state.profiles.find(p=>p.id!==id)||state.profiles[1]}
function currentSession(){let s=[...state.sessions].reverse().find(x=>x.date===today());if(!s){const used=new Set(state.sessions.map(x=>x.questionId));const pool=state.questions.filter(q=>!used.has(q.id));const q=(pool.length?pool:state.questions)[state.sessions.length%(pool.length||state.questions.length)];s={id:'s-'+today(),date:today(),questionId:q.id,questionText:q.text,answers:{}};state.sessions.push(s);dbSet(state)}return s}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function formatDate(d){return new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}
function showToast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
function render(){if(!state)return;const me=profile(state.activeProfileId),other=otherProfile(me.id),s=currentSession(),mine=s.answers[me.id],theirs=s.answers[other.id];document.getElementById('headerProfile').textContent=me.name;document.getElementById('headerAvatar').textContent=me.name.trim().charAt(0).toUpperCase()||'?';document.getElementById('todayLabel').textContent=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}).toUpperCase();document.getElementById('dailyQuestion').textContent=s.questionText;document.getElementById('answerLabel').textContent='Ta réponse, '+me.name;document.getElementById('answerInput').value=mine?.text||'';document.getElementById('answerInput').disabled=!!mine;document.getElementById('charCount').textContent=(mine?.text.length||0)+' / 2500';document.getElementById('responseArea').classList.toggle('hidden',!!mine);document.getElementById('savedState').classList.toggle('hidden',!mine);document.getElementById('savedMessage').textContent=theirs?'Vos deux réponses sont prêtes à être découvertes.':'Il reste à '+other.name+' à répondre.';document.getElementById('coupleStatus').textContent=theirs?'✦ Vos deux réponses sont enregistrées.':'♡ En attente de la réponse de '+other.name+'.';
 const status=document.getElementById('turnDescription');status.textContent=mine&&!theirs?'Tu as répondu. Exporte la sauvegarde pour passer la main à '+other.name+'.':!mine?'C’est au tour de '+me.name+' de répondre.':theirs?'Les deux réponses sont enregistrées. Vous pouvez les découvrir ensemble.':'Le relais est prêt.';
 document.getElementById('turnPeople').innerHTML=state.profiles.map(p=>`<div class="turn-person ${p.id===state.activeProfileId?'active':''}"><span class="avatar">${esc(p.name.charAt(0).toUpperCase())}</span>${esc(p.name)} ${s.answers[p.id]?'✓':'·'}</div>`).join('');renderQuestions();renderHistory();renderGames();}
function renderQuestions(){const count=document.getElementById('bankCount');if(count)count.textContent=state.questions.length+' questions à explorer · choisis ton terrain de jeu.';const cats=['Toutes',...new Set(state.questions.map(q=>q.category))];document.getElementById('categoryFilters').innerHTML=cats.map(c=>`<button class="filter-chip ${c===currentCategory?'active':''}" data-category="${esc(c)}">${esc(c)}</button>`).join('');const rouletteSelect=document.getElementById('rouletteCategory');if(rouletteSelect){const selected=rouletteSelect.value||'Toutes';rouletteSelect.innerHTML=cats.map(c=>`<option value="${esc(c)}">${c==='Toutes'?'Toutes les ambiances':esc(c)}</option>`).join('');rouletteSelect.value=cats.includes(selected)?selected:'Toutes'}const list=state.questions.filter(q=>currentCategory==='Toutes'||q.category===currentCategory);document.getElementById('questionList').innerHTML=list.map((q,i)=>`<button class="question-item" data-question="${esc(q.id)}"><span class="question-number">${String(i+1).padStart(2,'0')}</span><span><strong>${esc(q.text)}</strong><small>${esc(q.category)} · Toucher pour choisir la question du jour</small></span></button>`).join('')}
function spinRoulette(){const category=document.getElementById('rouletteCategory').value;let pool=state.questions.filter(q=>category==='Toutes'||q.category===category);if(pool.length>1&&roulettePreviousId)pool=pool.filter(q=>q.id!==roulettePreviousId);if(!pool.length)pool=state.questions.filter(q=>category==='Toutes'||q.category===category);const q=pool[Math.floor(Math.random()*pool.length)];if(!q)return;rouletteQuestionId=q.id;roulettePreviousId=q.id;document.getElementById('rouletteResult').classList.remove('hidden');document.getElementById('rouletteResultCategory').textContent=q.category;document.getElementById('rouletteResultText').textContent=q.text;document.getElementById('useRouletteQuestion').disabled=false;}
function pickQuestion(categories){const pool=state.questions.filter(q=>categories.includes(q.category));return pool[Math.floor(Math.random()*pool.length)]||state.questions[Math.floor(Math.random()*state.questions.length)];}
function startGame(type){
 const first=profile(state.activeProfileId),second=otherProfile(first.id);let game={id:'g-'+uid(),type,createdAt:new Date().toISOString(),firstProfileId:first.id,entries:{},status:'active'};
 if(type==='duel'){game.question=pickQuestion(['Dilemmes','N’importe quoi','Couple','Sans filtre']);game.phase='guess';}
 if(type==='pari'){game.question=pickQuestion(['Dilemmes','Désaccords','Sans filtre','Couple']);game.phase='predictions';}
 if(type==='soiree'){game.questions=[pickQuestion(['N’importe quoi','Dilemmes']),pickQuestion(['Couple','Sans filtre','Intimité']),pickQuestion(['Hot'])];game.phase='answers';}
 state.games.unshift(game);save().then(()=>{switchView('questions');openGame(game.id)});
}
function gameComplete(g){return g.type==='duel'?!!g.entries[g.firstProfileId]?.guess&&!!g.entries[otherProfile(g.firstProfileId).id]?.answer:!!g.entries[state.profiles[0].id]&&!!g.entries[state.profiles[1].id];}
function renderGames(){const el=document.getElementById('gamesList');if(!el)return;const labels={duel:'Duel',pari:'Pari',soiree:'Soirée'};el.innerHTML=state.games.length?state.games.map(g=>{const done=gameComplete(g);const n=Object.keys(g.entries||{}).length;return `<article class="game-item"><div class="game-meta">${labels[g.type]} · ${done?'Terminé':n?'En cours':'À commencer'}</div><strong>${esc(g.type==='soiree'?'Une soirée en 3 temps':g.question.text)}</strong><small>${done?'Vos réponses sont réunies.':n?'Le relais attend la deuxième personne.':'Prêt à jouer à deux.'}</small><button class="secondary-button" data-game-open="${esc(g.id)}">${done?'Revoir':'Continuer'} →</button></article>`}).join(''):'<div class="empty-state"><span>✧</span>Vos parties apparaîtront ici. Lancez un Duel, un Pari ou une Soirée pour commencer.</div>';}
function openGame(id){const g=state.games.find(x=>x.id===id);if(!g)return;const me=profile(state.activeProfileId),other=otherProfile(me.id),mine=g.entries[me.id],done=gameComplete(g);let title=g.type==='duel'?'Le Duel':g.type==='pari'?'Le Pari':'La Soirée';
 if(done){let html='';if(g.type==='duel'){const targetId=otherProfile(g.firstProfileId).id;html=`<div class="game-question">${esc(g.question.text)}</div><p><b>${esc(profile(g.firstProfileId).name)} avait prédit :</b><br>${esc(g.entries[g.firstProfileId].guess)}</p><p><b>${esc(profile(targetId).name)} a répondu :</b><br>${esc(g.entries[targetId].answer)}</p>`;}else if(g.type==='pari'){html=`<div class="game-question">${esc(g.question.text)}</div>`+state.profiles.map(p=>{const target=otherProfile(p.id);return `<p><b>${esc(p.name)} pensait que ${esc(target.name)} répondrait :</b><br>${esc(g.entries[p.id].prediction)}<br><b>La vraie réponse de ${esc(target.name)} :</b><br>${esc(g.entries[target.id].answer)}</p>`}).join('')+`<p class="game-note">À vous de voir qui connaît le mieux l’autre — sans score imposé !</p>`;}else{html=g.questions.map((q,i)=>`<div class="game-question"><small>ÉTAPE ${i+1}/3 · ${esc(q.category)}</small>${esc(q.text)}</div>`+state.profiles.map(p=>`<p><b>${esc(p.name)} :</b><br>${esc(g.entries[p.id].answers[i])}</p>`).join('')).join('');}openModal(title,'La partie est terminée. Prenez le temps de comparer vos réponses.',html);return;}
 if(g.entries[me.id]){openModal(title,'Ta participation est déjà enregistrée. Exporte la sauvegarde pour passer le relais à '+other.name+'.',`<p>Il reste à ${esc(other.name)} à jouer.</p><button class="primary-button" id="gameClose">Fermer</button>`);document.getElementById('gameClose').onclick=closeModal;return;}
 let fields='';if(g.type==='duel'){const isGuesser=me.id===g.firstProfileId;fields=isGuesser?`<div class="game-question">${esc(g.question.text)}</div><label class="eyebrow">À TON AVIS, QUE VA RÉPONDRE ${esc(other.name.toUpperCase())} ?</label><textarea class="game-textarea" id="gameGuess" maxlength="1800" placeholder="Je pense que…"></textarea>`:`<div class="game-question">${esc(g.question.text)}</div><label class="eyebrow">TA VRAIE RÉPONSE</label><textarea class="game-textarea" id="gameAnswer" maxlength="1800" placeholder="Pour moi…"></textarea>`;}
 if(g.type==='pari'){fields=`<div class="game-question">${esc(g.question.text)}</div><label class="eyebrow">CE QUE TU PENSES QUE ${esc(other.name.toUpperCase())} VA RÉPONDRE</label><textarea class="game-textarea" id="gamePrediction" maxlength="1800" placeholder="Je parie que…"></textarea><label class="eyebrow">ET TOI, TA VRAIE RÉPONSE</label><textarea class="game-textarea" id="gameAnswer" maxlength="1800" placeholder="De mon côté…"></textarea>`;}
 if(g.type==='soiree'){fields=g.questions.map((q,i)=>`<div class="game-question"><small>ÉTAPE ${i+1}/3 · ${esc(q.category)}</small>${esc(q.text)}</div><textarea class="game-textarea" id="gameAnswer${i}" maxlength="1800" placeholder="Ta réponse…"></textarea>`).join('');}
 openModal(title,'À toi de jouer, '+me.name+'. Ta réponse restera masquée jusqu’à ce que l’autre ait joué.',`${fields}<button class="primary-button" id="saveGameEntry" style="width:100%;margin-top:14px">Valider et préparer le relais</button>`);
 document.getElementById('saveGameEntry').onclick=async()=>{let entry={createdAt:new Date().toISOString()};if(g.type==='duel'){if(me.id===g.firstProfileId)entry.guess=document.getElementById('gameGuess').value.trim();else entry.answer=document.getElementById('gameAnswer').value.trim();if(!(entry.guess||entry.answer)){showToast('Écris ta réponse avant de valider.');return}}else if(g.type==='pari'){entry.prediction=document.getElementById('gamePrediction').value.trim();entry.answer=document.getElementById('gameAnswer').value.trim();if(!entry.prediction||!entry.answer){showToast('Complète les deux champs pour valider.');return}}else{entry.answers=g.questions.map((_,i)=>document.getElementById('gameAnswer'+i).value.trim());if(entry.answers.some(x=>!x)){showToast('Réponds aux trois étapes avant de valider.');return}}
 g.entries[me.id]=entry;g.status=gameComplete(g)?'complete':'active';state.pendingRelaySwitch=!gameComplete(g);await save();closeModal();if(gameComplete(g)){showToast('Partie terminée ! Vos réponses sont réunies.')}else{showToast('C’est enregistré. Exporte pour passer le relais à '+other.name+'.')}renderGames();};
}
function renderHistory(){const items=[...state.sessions].sort((a,b)=>b.date.localeCompare(a.date));document.getElementById('historyList').innerHTML=items.map(s=>{const answers=state.profiles.filter(p=>s.answers[p.id]);const complete=answers.length===2;return `<article class="history-item"><small>${formatDate(s.date)} · ${complete?'Deux réponses':'En cours'}</small><strong>${esc(s.questionText)}</strong>${complete?answers.map(p=>`<p class="answer-preview"><b>${esc(p.name)} :</b> ${esc(s.answers[p.id].text)}</p>`).join(''):'<small>Les réponses seront révélées lorsque vous aurez tous les deux répondu.</small>'}</article>`}).join('')||'<div class="empty-state"><span>♡</span>Votre histoire commence ici. Répondez à votre première question !</div>'}
function switchView(name){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+name));document.querySelectorAll('.nav-item').forEach(v=>v.classList.toggle('active',v.dataset.view===name));window.scrollTo({top:0,behavior:'smooth'})}
function openModal(title,description,html){document.getElementById('modalTitle').textContent=title;document.getElementById('modalDescription').textContent=description;document.getElementById('modalContent').innerHTML=html;document.getElementById('modalBackdrop').classList.remove('hidden')}
function closeModal(){document.getElementById('modalBackdrop').classList.add('hidden')}
function switchProfile(){openModal('Qui prend le relais ?', 'Sélectionne le profil de la personne qui utilise ce téléphone.',state.profiles.map(p=>`<button class="profile-choice" data-profile="${esc(p.id)}"><span class="avatar">${esc(p.name.charAt(0).toUpperCase())}</span><strong>${esc(p.name)}</strong>${p.id===state.activeProfileId?'<span style="margin-left:auto;color:#71816d">Actif</span>':''}</button>`).join(''))}
function exportBackup(){const me=profile(state.activeProfileId);const other=otherProfile(me.id);const s=currentSession();const hasAnswered=!!s.answers[me.id];if(state.pendingRelaySwitch||hasAnswered)state.activeProfileId=other.id;state.pendingRelaySwitch=false;const payload={format:'entre-nous-backup',schemaVersion:1,appVersion:APP_VERSION,exportedAt:new Date().toISOString(),exportedBy:me.name,coupleId:state.coupleId,data:state};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='entre-nous-'+today()+'.json';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);dbSet(state);render();showToast('Sauvegarde exportée. Le relais est passé à '+profile(state.activeProfileId).name+'.')}
async function importBackup(file){if(!file)return;try{const raw=JSON.parse(await file.text());if(raw.format!=='entre-nous-backup'||raw.schemaVersion!==1||!raw.data||!Array.isArray(raw.data.profiles)||!Array.isArray(raw.data.sessions)||!Array.isArray(raw.data.questions))throw new Error('Ce fichier ne semble pas être une sauvegarde ENTRE NOUS compatible.');if(raw.data.profiles.length!==2)throw new Error('La sauvegarde doit contenir exactement deux profils.');const ok=confirm('Importer la sauvegarde du '+new Date(raw.exportedAt).toLocaleString('fr-FR')+' ?\n\nLes données actuellement présentes sur ce téléphone seront remplacées.');if(!ok)return;if(state.coupleId!==raw.coupleId){const confirmDifferent=confirm('Attention : cette sauvegarde provient d’un autre espace ENTRE NOUS. Voulez-vous quand même la charger ?');if(!confirmDifferent)return}state=raw.data;state.questions=mergeQuestionBank(state.questions||[]);state.games=Array.isArray(state.games)?state.games:[];state.pendingRelaySwitch=!!state.pendingRelaySwitch;state.appVersion=APP_VERSION;await dbSet(state);render();showToast('Sauvegarde importée. Bonjour '+profile(state.activeProfileId).name+' !');switchView('home')}catch(e){alert('Import impossible : '+e.message)}finally{document.getElementById('importFile').value=''}}
function editNames(){openModal('Vos prénoms','Vous pourrez les modifier à tout moment.',`<label class="eyebrow" for="nameOne">PROFIL 1</label><input class="modal-input" id="nameOne" maxlength="28" value="${esc(state.profiles[0].name)}"><label class="eyebrow" for="nameTwo">PROFIL 2</label><input class="modal-input" id="nameTwo" maxlength="28" value="${esc(state.profiles[1].name)}"><button class="primary-button" id="saveNames" style="width:100%">Enregistrer</button>`);document.getElementById('saveNames').onclick=async()=>{const a=document.getElementById('nameOne').value.trim(),b=document.getElementById('nameTwo').value.trim();if(!a||!b){showToast('Les deux prénoms sont nécessaires.');return}state.profiles[0].name=a;state.profiles[1].name=b;await save();closeModal();showToast('Vos profils sont à jour.')}}
function chooseQuestion(id){const q=state.questions.find(x=>x.id===id);if(!q)return;const existing=currentSession();if(Object.keys(existing.answers).length){if(!confirm('Une réponse a déjà été enregistrée pour la question du jour. Choisir une autre question créera une nouvelle session et conservera l’ancienne dans l’historique. Continuer ?'))return}const s={id:'s-'+today()+'-'+uid(),date:today(),questionId:q.id,questionText:q.text,answers:{}};state.sessions.push(s);save();switchView('home');showToast('Nouvelle question choisie.')}
async function init(){db=await openDB();state=await dbGet();if(!state){state=freshState();await dbSet(state)}else{state.questions=mergeQuestionBank(state.questions||[]);state.games=Array.isArray(state.games)?state.games:[];state.pendingRelaySwitch=!!state.pendingRelaySwitch;state.appVersion=APP_VERSION;await dbSet(state)}render();document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.view)));document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.go)));document.addEventListener('click',e=>{const start=e.target.closest('[data-game-start]');if(start){startGame(start.dataset.gameStart);return}const open=e.target.closest('[data-game-open]');if(open)openGame(open.dataset.gameOpen)});document.getElementById('profileButton').onclick=switchProfile;document.getElementById('modalClose').onclick=closeModal;document.getElementById('modalBackdrop').onclick=e=>{if(e.target.id==='modalBackdrop')closeModal()};document.getElementById('modalContent').addEventListener('click',async e=>{const b=e.target.closest('[data-profile]');if(!b)return;state.activeProfileId=b.dataset.profile;await save();closeModal()});document.getElementById('answerInput').addEventListener('input',e=>document.getElementById('charCount').textContent=e.target.value.length+' / 2500');document.getElementById('saveAnswer').onclick=async()=>{const text=document.getElementById('answerInput').value.trim();if(!text){showToast('Écris quelques mots avant de valider.');return}const s=currentSession();if(s.answers[state.activeProfileId])return;s.answers[state.activeProfileId]={text,createdAt:new Date().toISOString()};await save();showToast('Ta réponse est enregistrée. Pense à exporter pour passer le relais.')};document.getElementById('exportButton').onclick=exportBackup;document.getElementById('importFile').onchange=e=>importBackup(e.target.files[0]);document.getElementById('editNames').onclick=editNames;document.getElementById('resetButton').onclick=async()=>{if(confirm('Effacer toutes les données ENTRE NOUS de ce téléphone ? Cette action est irréversible si aucune sauvegarde JSON n’existe.')){state=freshState();await dbSet(state);render();showToast('Application réinitialisée.')}};document.getElementById('categoryFilters').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b){currentCategory=b.dataset.category;renderQuestions()}});document.getElementById('questionList').addEventListener('click',e=>{const b=e.target.closest('[data-question]');if(b)chooseQuestion(b.dataset.question)});document.getElementById('spinRoulette').onclick=spinRoulette;document.getElementById('useRouletteQuestion').onclick=()=>{if(rouletteQuestionId)chooseQuestion(rouletteQuestionId)};if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});}
init().catch(err=>{document.body.innerHTML='<main style="padding:30px;font-family:sans-serif"><h2>Impossible de démarrer ENTRE NOUS</h2><p>'+esc(err.message)+'</p><p>Ouvre l’application depuis son adresse web sécurisée (HTTPS).</p></main>'});
