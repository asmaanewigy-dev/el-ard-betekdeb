// الأرض بتكدب — كود اللعبة كله
{
const T=30,VW=960,VH=420;let W=32,H=14,camX=0,camY=0;const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
// ---- اللغات: عربي وإنجليزي ----
let LANG=(()=>{try{const v=localStorage.getItem('ardLang');if(v==='ar'||v==='en')return v}catch(e){}return /^ar/i.test(navigator.language||'ar')?'ar':'en'})();
const isAr=()=>LANG==='ar';
// الأرقام: هندي في العربي، وعادي في الإنجليزي
const num=n=>isAr()?ar(n):String(n);
const STR={
 ar:{title:'الأرض بتكدب',tagline:'وصّل بندق للباب. كل حاجة شكلها آمن… لحد ما تدوس عليها. احفظ الفخاخ، واستخدم دماغك.',board:'ساحة اللعب',
  sLvl:'المستوى',sDeaths:'موتات المستوى',sTotal:'إجمالي',sBest:'أحسن وقت',bHint:'تلميح',bReveal:'كشف الفخاخ',bShare:'شارك نتيجتك',bRestart:'من الأول',
  muteOn:'الصوت: شغّال',muteOff:'الصوت: مقفول',musicOn:'الموسيقى: شغّالة',musicOff:'الموسيقى: مقفولة',bSkin:'شكل بندق',skColors:'الألوان',skHats:'القبعات',skNone:'من غير',skLocked:w=>'🔒 يتفتح لما تخلّص عالم '+num(w),skNew:n=>'🎁 اتفتحلك: '+n+'! اضغط «شكل بندق»',
  items:{green:'أخضر',orange:'برتقاني',blue:'أزرق',pink:'بمبي',purple:'بنفسجي',gold:'دهبي',cap:'كاب',party:'طرطور',cowboy:'قبعة كاوبوي',wizard:'قبعة ساحر',crown:'تاج',teal:'تركواز',red:'أحمر',tarboosh:'طربوش',halo:'هالة'},copied:'اتنسخ ✓',copyFail:'ماعرفتش أنسخ',
  hControlsT:'التحكم',hControls:'<kbd>←</kbd> <kbd>→</kbd> للحركة، <kbd>Space</kbd> أو <kbd>↑</kbd> للنط، <kbd>R</kbd> تعيد المستوى، <kbd>M</kbd> تقفل الصوت أو تفتحه. على الموبايل استخدم الأزرار.',
  hMemoryT:'الذاكرة',hMemory:'مفيش علامات ولا آثار. الفخاخ بتفضل في نفس مكانها، فإنت اللي لازم تفتكرها.',
  hFloorsT:'التروس والأدوار',hFloors:'كل مستوى عمارة: تمشي في الدور لآخره، وتطلع للدور اللي فوق بسلم أو أسانسير أو صخرة بتطلع بيك. التروس بتطلع من الحيطة والسقف والأرض. العلم في أول كل دور بيحفظ مكانك، و<kbd>R</kbd> بترجعك لأول المستوى.',
  hHelpT:'المساعدات',hHelp:'بعد ٥ موتات يفتح لك تلميح بالكلام، وبعد ١٠ موتات تلميح تاني وتقدر تكشف كل الفخاخ ثانيتين بس.',
  won:'<strong>مبروك!</strong> اضغط «من الأول» لو عايز تجرب تخلّصها بموتات أقل.',
  hintIn:n=>'التلميح يفتح بعد <strong>'+num(n)+'</strong> '+(n===1?'موتة':'موتات')+' كمان.',
  hintReady:'فيه تلميح جاهز. اضغط «تلميح» لو محتاجه.',hintN:i=>'تلميح '+num(i),
  lvlTitle:(n,name)=>'المستوى '+num(n)+': '+name,world:w=>'عالم '+w,
  cleared:d=>'عدّيت! بعد '+num(d)+' موتة',time:t=>'الوقت: '+t,record:'🏆 رقم قياسي جديد!',bestWas:t=>'(أحسن وقت: '+t+')',
  nextKey:'اضغط Enter أو المس الشاشة للمستوى اللي بعده',anyKey:'اضغط Enter أو المس الشاشة',shareNudge:'أو اضغط «شارك نتيجتك» تحت وتحدّى صحابك',
  gameDone:'خلّصت اللعبة!',gameDoneSub:n=>'إجمالي الموتات: '+num(n)+'. الأرض كدبت كتير… بس إنت كنت أذكى.',shareNudge2:'اضغط «شارك نتيجتك» وتحدّى صحابك',
  diePillar:'عمود الشوك طلعلك!',dieSaw:'الترس ماسابكش!',dieDoor:'ده باب مزيف يا ذكي!',dieFlag:'العلم ده كان كداب!',dieCeil:'شوك السقف كان مستنيك!',dieCrush:'المكبس فرمك!',dieChase:'الترس لحقك!',revMsg:'الأسهم اتعكست!',darkMsg:'النور قطع!',
  taunts:['إيه ده؟ ماشفتهاش جاية؟','الأرض بتكدب… قلنالك.','تاني؟','متزعلش، كلنا وقعنا هنا.','ركّز، الفخ ده كان باين.','بندق زعلان منك.','الذاكرة يا صاحبي!'],
  shareEnd:(L,d)=>'خلّصت الـ '+num(L)+' مستوى في «الأرض بتكدب» بـ '+num(d)+' موتة بس 😈',
  shareDone:(n,d,t,rec)=>'عدّيت المستوى '+num(n)+' في «الأرض بتكدب» بعد '+num(d)+' موتة، في '+t+(rec?' 🏆':'')+' 😈',
  shareAt:(n,L,d)=>'وصلت للمستوى '+num(n)+' من '+num(L)+' في «الأرض بتكدب»'+(d?'، ومت '+num(d)+' مرة لحد دلوقتي 😅':'، ولسه مامتّش ولا مرة 😎'),
  shareTail:'تقدر تعمل أحسن؟ ',
  ask:(u,n)=>'لسه مش عارف تعدّي؟ <a href="'+u+'" target="_blank" rel="noopener">اسأل هنا</a>، واكتب رقم المستوى ('+num(n)+').'},
 en:{title:'The Ground Lies',tagline:'Get Bonduq to the door. Everything looks safe… until you step on it. Remember the traps and use your head.',board:'Game board',
  sLvl:'Level',sDeaths:'Level deaths',sTotal:'Total',sBest:'Best time',bHint:'Hint',bReveal:'Reveal traps',bShare:'Share your score',bRestart:'Start over',
  muteOn:'Sound: on',muteOff:'Sound: off',musicOn:'Music: on',musicOff:'Music: off',bSkin:'Bonduq’s look',skColors:'Colors',skHats:'Hats',skNone:'None',skLocked:w=>'🔒 Unlocks after world '+w,skNew:n=>'🎁 Unlocked: '+n+'! Press “Bonduq’s look”',
  items:{green:'Green',orange:'Orange',blue:'Blue',pink:'Pink',purple:'Purple',gold:'Gold',cap:'Cap',party:'Party hat',cowboy:'Cowboy hat',wizard:'Wizard hat',crown:'Crown',teal:'Teal',red:'Red',tarboosh:'Tarboosh',halo:'Halo'},copied:'Copied ✓',copyFail:'Couldn’t copy',
  hControlsT:'Controls',hControls:'<kbd>←</kbd> <kbd>→</kbd> to move, <kbd>Space</kbd> or <kbd>↑</kbd> to jump, <kbd>R</kbd> restarts the level, <kbd>M</kbd> turns sound on or off. On phones, use the buttons.',
  hMemoryT:'Memory',hMemory:'No marks, no traces. The traps stay in the same place, so you have to remember them.',
  hFloorsT:'Gears and floors',hFloors:'Every level is a building: walk to the end of the floor, then go up by stairs, a lift or a rock that carries you. Gears come out of the walls, ceiling and floor. The flag at the start of each floor saves your spot, and <kbd>R</kbd> takes you back to the start of the level.',
  hHelpT:'Help',hHelp:'After 5 deaths a written hint unlocks. After 10 deaths you get a second hint and can reveal every trap for two seconds.',
  won:'<strong>Congrats!</strong> Press “Start over” to try finishing with fewer deaths.',
  hintIn:n=>'Hint unlocks after <strong>'+n+'</strong> more '+(n===1?'death':'deaths')+'.',
  hintReady:'A hint is ready. Press “Hint” if you need it.',hintN:i=>'Hint '+i,
  lvlTitle:(n,name)=>'Level '+n+': '+name,world:w=>w+' World',
  cleared:d=>'Cleared! After '+d+(d===1?' death':' deaths'),time:t=>'Time: '+t,record:'🏆 New record!',bestWas:t=>'(Best: '+t+')',
  nextKey:'Press Enter or tap the screen for the next level',anyKey:'Press Enter or tap the screen',shareNudge:'Or press “Share your score” below and challenge your friends',
  gameDone:'You beat the game!',gameDoneSub:n=>'Total deaths: '+n+'. The ground lied a lot… but you were smarter.',shareNudge2:'Press “Share your score” and challenge your friends',
  diePillar:'The spike pillar got you!',dieSaw:'The gear got you!',dieDoor:'That’s a fake door, genius!',dieFlag:'That flag was lying!',dieCeil:'The ceiling spikes were waiting!',dieCrush:'The press flattened you!',dieChase:'The gear caught you!',revMsg:'Controls flipped!',darkMsg:'Lights out!',
  taunts:['What? Didn’t see that coming?','The ground lies… we told you.','Again?','Don’t worry, we all fell here.','Focus, that trap was obvious.','Bonduq is upset with you.','Memory, my friend!'],
  shareEnd:(L,d)=>'I beat all '+L+' levels of “The Ground Lies” with only '+d+(d===1?' death':' deaths')+' 😈',
  shareDone:(n,d,t,rec)=>'I cleared level '+n+' of “The Ground Lies” after '+d+(d===1?' death':' deaths')+', in '+t+(rec?' 🏆':'')+' 😈',
  shareAt:(n,L,d)=>'I reached level '+n+' of '+L+' in “The Ground Lies”'+(d?' and died '+d+(d===1?' time':' times')+' so far 😅':' without dying once 😎'),
  shareTail:'Can you do better? ',
  ask:(u,n)=>'Still stuck? <a href="'+u+'" target="_blank" rel="noopener">Ask here</a> and mention the level number ('+n+').'}};
const tx=(k,...a)=>{const v=STR[LANG][k];return typeof v==='function'?v(...a):v};
// وقت بالفريمات (٦٠ في الثانية) ← ٠:١٢٫٣
const fmtT=f=>{const d=Math.round(f/6),m=Math.floor(d/600),x=(d%600/10).toFixed(1);const t=m+':'+(x<10?'0':'')+x;return isAr()?ar(t).replace('.','٫'):t};
const $=id=>document.getElementById(id);

// ---- المستويات ----
// op: [حرف, عمود, صف, عرض, ارتفاع]
// # أرض  c أرض بتقع  f أرض مزيفة  ^ شوك  h شوك مستخبي  B حجر في السقف  x بلوك مخفي
// ---- المستويات: كل مستوى عمارة من دورين أو أكتر ----
// بتمشي في الدور لآخره، وتطلع للدور اللي فوق (سلم، أو سلم فيه بلاطة ماشية، أو أسانسير، أو صخرة بتطلع بيك)،
// وتمشي في الاتجاه التاني، وهكذا لحد الباب في آخر دور. الفخاخ بتتختار وتترتب بشكل مختلف في كل مستوى.
function rng(seed){return()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const NAMES=['أول خطوة','الباب الخجول','السقف بيسمع','سلّم الخيانة','الامتحان','متصدّقش الباب','الممر الضيق','نص الطريق','الطريق الطويل','سقف ورا سقف','سلالم وحفر','النفق','الأبواب الكدابة','الجسر','المطر','المفترق',
 'البرج','فوق وتحت','السلم الطويل','الدور التاني','السطوح','نط وانزل','الدور العالي','الشبابيك','العمارة','الأسانسير العطلان','الهضبة','الجبل','الوادي','الكوبري العالي','المتاهة','الصبر','خطوة بخطوة','ماتبصّش تحت','السحاب','المنارة','القلعة','الدرج','السور','الشجرة','العش','القمة','النزلة','الطلعة','الحبل','الهوا','الغيمة','الصقر','الليل','الختام',
 'الشوك الكداب','العلم الخاين','متنطّش','الترامبولين','آخر الغابة','الأسهم المقلوبة','شمال يمين','الموجة','المكبس','قاع البحر','السكر المر','الترس الجعان','المطاردة','غزل البنات','النور قطع','في الضلمة','القصر','الحرس','قبل الأخير','النهاية؟'];
const NAMES_EN=['First Step', 'The Shy Door', 'The Ceiling Listens', 'Stairs of Betrayal', 'The Exam', 'Don’t Trust the Door', 'The Narrow Hall', 'Halfway', 'The Long Road', 'Ceiling After Ceiling', 'Stairs and Pits', 'The Tunnel', 'Lying Doors', 'The Bridge', 'The Rain', 'The Crossroads', 'The Tower', 'Up and Down', 'The Long Stairs', 'The Second Floor', 'The Rooftop', 'Jump and Drop', 'The High Floor', 'The Windows', 'The Building', 'The Broken Lift', 'The Plateau', 'The Mountain', 'The Valley', 'The High Bridge', 'The Maze', 'Patience', 'Step by Step', 'Don’t Look Down', 'The Clouds', 'The Lighthouse', 'The Castle', 'The Staircase', 'The Wall', 'The Tree', 'The Nest', 'The Summit', 'The Descent', 'The Climb', 'The Rope', 'The Wind', 'The Cloud', 'The Falcon', 'The Night', 'The Finale',
 'The Lying Spikes', 'The Traitor Flag', 'Don’t Jump', 'The Trampoline', 'End of the Jungle', 'Backwards Arrows', 'Left Is Right', 'The Wave', 'The Press', 'The Seabed', 'Bitter Sugar', 'The Hungry Gear', 'The Chase', 'Cotton Candy', 'Power Cut', 'In the Dark', 'The Palace', 'The Guards', 'Almost There', 'The End?'];
// كل فخ: من أنهي مستوى بيظهر، وعرضه بالبلاط، واسمه في التلميح
const PIECES={
  spike:[1,3,'شوك'],hidden:[1,1,'شوكة مستخبية'],pit:[1,3,'حفرة'],collapse:[1,3,'أرض بتقع'],fake:[1,2,'أرض مزيفة'],
  sink:[3,6,'صخرة بتغطس'],mover:[3,7,'صخرة ماشية فوق حفرة'],rock:[4,3,'حجر بيقع'],sawFloor:[4,5,'ترس ماشي في الأرض'],
  fdoor:[6,1,'باب مزيف'],icicle:[6,3,'شوك نازل من السقف'],delay:[8,3,'أرض بتقع بعد ما تقف عليها'],sawPop:[8,3,'ترس بيطلع من الأرض'],
  xpit:[10,3,'حفرة فوقها بلوك مخفي'],sawDrop:[10,3,'ترس نازل من السقف'],pillar:[10,1,'عمود شوك بيطلع'],
  spikeLand:[14,6,'شوك وبعده شوكة مستخبية مكان ما هتنزل'],pitFake:[14,4,'حفرة وبعدها أرض مزيفة'],trickRock:[18,6,'صخرة بتهرب منك'],
  // الفخاخ الجديدة (من المستوى ٥١)
  fakeSpike:[51,3,'شوك مزيف تحت شوك حقيقي واطي'],fakeFlag:[52,1,'علم حفظ مزيف'],spring:[54,3,'بلاطة بتنطّك في شوك السقف'],
  reverse:[56,4,'بلاطة بتعكس الأسهم قبل حفرة'],crusher:[59,2,'مكبس بينزل من السقف'],chaser:[62,3,'ترس بيجري وراك'],lightsOut:[65,2,'النور بيقطع لحد الدور اللي بعده']
};
const NEWP=['fakeSpike','fakeFlag','spring','reverse','crusher','chaser','lightsOut'];
const PIECE_EN={spike:'spikes',hidden:'a hidden spike',pit:'a pit',collapse:'falling floor',fake:'fake floor',
  sink:'a sinking rock',mover:'a rock moving over a pit',rock:'a falling rock',sawFloor:'a gear moving along the floor',
  fdoor:'a fake door',icicle:'spikes falling from the ceiling',delay:'floor that falls after you stand on it',sawPop:'a gear popping out of the floor',
  xpit:'a pit with a hidden block above it',sawDrop:'a gear dropping from the ceiling',pillar:'a spike pillar shooting up',
  spikeLand:'spikes followed by a hidden spike right where you land',pitFake:'a pit followed by fake floor',trickRock:'a rock that runs away from you',
  fakeSpike:'fake spikes under real low spikes',fakeFlag:'a fake checkpoint flag',spring:'a tile that launches you into ceiling spikes',
  reverse:'a tile that flips your controls before a pit',crusher:'a press slamming down from the ceiling',chaser:'a gear that chases you',lightsOut:'the lights go out until the next floor'};
const CLIMB_EN={stairs:'stairs',rock:'a rock that carries you up when you stand on it',lift:'a lift',moving:'stairs with a moving step',rockBack:'a rock that carries you up and drops back fast',liftDrop:'a lift that falls if you stay on it'};
// floors: لكل دور، قايمة الفخاخ وطريقة الطلوع ← تلميحين بالعربي أو الإنجليزي
function makeHints(floors){
  const lines=floors.map((names,f)=>{
    const parts=names.map(t=>{
      if(t==='door')return isAr()?'والباب بيتنطط':'and the door jumps away';
      if(typeof t==='object')return isAr()?CLIMB[t.climb][1]+' للدور اللي فوق'+(t.saw?'، وترس بيطلع من الحيطة جنبه':'')
        :CLIMB_EN[t.climb]+' to the next floor'+(t.saw?', with a gear coming out of the wall next to it':'');
      return isAr()?PIECES[t][2]:PIECE_EN[t]});
    return isAr()?'الدور '+ar(f+1)+': '+parts.join('، '):'Floor '+(f+1)+': '+parts.join(', ')});
  const half=Math.ceil(lines.length/2);
  return [lines.slice(0,half).join('. ')+'.',lines.slice(half).join('. ')+'.']}
const CLIMB={stairs:[1,'سلم'],rock:[1,'صخرة بتطلع بيك لما تقف عليها'],lift:[3,'أسانسير'],moving:[6,'سلم فيه بلاطة ماشية'],rockBack:[12,'صخرة بتطلع بيك وترجع تنزل بسرعة'],liftDrop:[16,'أسانسير بيقع لو فضلت عليه']};
function gen(k){
  const R=rng(k*7919+13),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),d=(k-1)/49;
  // المستويات الجديدة (بعد ٥٠): لحد ٦ أدوار، والفخاخ أقرب لبعض
  const NEW=k>50,F=Math.min(NEW?6:5,2+Math.floor(d*3.2+R()*.9)),W=Math.min(92,34+Math.floor(d*46)+ri(0,8)),H=8*F+5;
  const ops=[['#',0,0,1,H],['#',W-1,0,1,H]],late=[],fake=[],saws=[],movers=[],flags=[],floors=[],fflags=[],revs=[],crush=[],darks=[];
  const pool=Object.keys(PIECES).filter(t=>PIECES[t][0]<=k),used={};
  const climbs=Object.keys(CLIMB).filter(t=>CLIMB[t][0]<=k);
  let door,alt=null,lastClimb='';
  for(let f=0;f<F;f++){
    const dir=f%2?-1:1,gf=H-2-8*f,s=gf-1,top=f===F-1,ceil=top?null:gf-8;
    const C=u=>dir>0?u:W-1-u,span=(u,w)=>dir>0?u:W-1-(u+w-1);
    const put=(ch,u,row,w=1,h=1,arr=ops)=>arr.push([ch,span(u,w),row,w,h]);
    const X=u=>C(u)*T+15,PX=(u,w)=>span(u,w)*T,names=[];
    const hole=(u,w)=>put('.',u,gf,w,f?1:2);
    if(f>0){put('#',9,gf,W-10,1);flags.push([C(10),s])}
    let u=f===0?4:13,last='';const uEnd=top?W-8:W-13,fu=new Set();
    for(let tries=0;tries<80;tries++){
      // اختار فخ مختلف عن اللي قبله، ومايتكررش أكتر من مرتين في المستوى
      let t;
      // في المستويات الجديدة: كل دور بيبدأ بفخ من الجداد، ويفضّل اللي لسه ماظهرش في المستوى
      if(NEW&&tries===0){const all=NEWP.filter(n=>PIECES[n][0]<=k),fr=all.filter(n=>!used[n]),src=fr.length?fr:all;t=src[Math.floor(R()*src.length)]}
      else t=pool[Math.floor(R()*pool.length)];
      if(t===last||(used[t]||0)>=2||(NEW&&fu.has(t)))continue;
      if(top&&(t==='sawDrop'))t='sawFloor';
      // قبل الفخ الجديد مسافة زيادة، عشان ماتقعش فيه وانت نازل من نطة
      const off=(NEW?ri(1,2):ri(1,3))+(NEWP.includes(t)?2:0),b=u+off,w=PIECES[t][1];
      if(b+w+2>uEnd)break;
      if(t==='spike'){put('^',b,s,ri(1,d>.4?3:2),1)}
      else if(t==='hidden'){put('h',b,s)}
      else if(t==='pit')hole(b,ri(2,3));
      else if(t==='collapse'){const n=ri(1,3);put('c',b,gf,n,1);if(!f)put('f',b,gf+1,n,1)}
      else if(t==='fake')put('f',b,gf,ri(1,2),f?1:2);
      else if(t==='sink'){hole(b,6);movers.push({kind:'sink',x:PX(b+2,2),y:gf*T,w:2*T,look:'rock'})}
      else if(t==='mover'){hole(b,7);movers.push({kind:'loop',ax:PX(b,2),ay:gf*T,bx:PX(b+5,2),by:gf*T,w:2*T,per:ri(130,190),ph:R(),look:'rock'})}
      else if(t==='trickRock'){hole(b,6);movers.push({kind:'flee',ax:PX(b+1,2),ay:gf*T,bx:PX(b+3,2),by:gf*T+40,w:2*T,look:'rock',dist:2.2*T,dir})}
      else if(t==='rock'){if(top){put('#',b,s-5,3,1);put('B',b+1,s-5,1,1,late)}else late.push(['B',span(b+1,1),ceil,1,1,'ceil'])}
      else if(t==='icicle'){const row=top?s-5:ceil+1;if(top)put('#',b,s-6,3,1);late.push(['v',span(b+1,1),row,1,1,'ceil'])}
      else if(t==='delay'){const n=ri(2,3);put('d',b,gf,n,1);if(!f)put('f',b,gf+1,n,1)}
      else if(t==='fdoor')fake.push([C(b),s]);
      else if(t==='xpit'){hole(b,3);put('x',b+1,s-1)}
      else if(t==='sawFloor')saws.push({ax:X(b),ay:gf*T+4,bx:X(b+4),by:gf*T+4,per:ri(80,130),ph:R(),r:16});
      else if(t==='sawPop')saws.push({ax:X(b+1),ay:gf*T+22,bx:X(b+1),by:gf*T-15,per:10,ph:0,r:15,trig:2.3*T,fy:gf*T});
      else if(t==='sawDrop')saws.push({ax:X(b+1),ay:(ceil+1)*T-18,bx:X(b+1),by:gf*T-16,per:ri(100,150),ph:R(),r:15});
      else if(t==='pillar')saws.push({pil:1,ax:X(b),ay:gf*T,bx:X(b),by:gf*T-2*T,per:8,ph:0,r:0,trig:2.4*T,fy:gf*T});
      else if(t==='spikeLand'){put('^',b,s,2,1);put('h',b+4,s)}
      else if(t==='pitFake'){hole(b,2);put('f',b+2,gf,1,f?1:2)}
      else if(t==='fakeSpike'){put('k',b,s,3,1);put('n',b,s-1,3,1)}
      else if(t==='fakeFlag')fflags.push([C(b),s]);
      else if(t==='spring'){put('j',b+1,gf,1,1);put('#',b,s-7,3,1);put('n',b,s-6,3,1)}
      else if(t==='reverse'){revs.push([C(b),s]);hole(b+2,2)}
      else if(t==='crusher'){if(top)put('#',b,s-7,2,1);crush.push({x:PX(b,2),top:(s-6)*T,floor:gf*T})}
      else if(t==='chaser')saws.push({follow:1,ax:X(b+1),ay:(s-4)*T,bx:X(b+1),by:(s-4)*T,per:1,ph:0,r:15,trig:3.2*T,fy:gf*T,lo:(s-6)*T+16,hi:gf*T-16});
      else if(t==='lightsOut')darks.push([C(b),s]);
      names.push(t);used[t]=(used[t]||0)+1;fu.add(t);last=t;u=b+w+ri(2,4);
    }
    if(!top){
      // طريقة الطلوع: مختلفة عن الدور اللي قبله
      let cl;do cl=climbs[Math.floor(R()*climbs.length)];while(cl===lastClimb&&climbs.length>1);lastClimb=cl;
      if(cl==='stairs'){put('#',W-3,gf-2,2,1);put('#',W-6,gf-4,2,1);put('#',W-9,gf-6,2,1)}
      else if(cl==='moving'){put('#',W-3,gf-2,2,1);put('#',W-9,gf-6,2,1);movers.push({kind:'loop',ax:PX(W-7,2),ay:(gf-4)*T,bx:PX(W-4,2),by:(gf-4)*T,w:2*T,per:ri(120,170),ph:R(),look:'rock'})}
      else if(cl==='lift'||cl==='liftDrop')movers.push({kind:cl==='lift'?'loop':'drop',ax:PX(W-9,3),ay:gf*T,bx:PX(W-9,3),by:(gf-8)*T,w:3*T,per:ri(200,260),ph:R(),look:'lift'});
      else{hole(W-9,2);movers.push({kind:cl==='rock'?'ride':'back',ax:PX(W-9,2),ay:gf*T,bx:PX(W-9,2),by:(gf-8)*T,w:2*T,look:'rock'})}
      const h={climb:cl,saw:false};
      if(d>.1&&R()<.3+d*.6){saws.push({ax:X(W-1),ay:(gf-5)*T+15,bx:X(W-5),by:(gf-5)*T+15,per:ri(90,140),ph:R(),r:15});h.saw=true}
      names.push(h);
    }else{
      door=[C(W-4),s];
      // آخر مستوى: الباب دايماً بيهرب
      if(k===70||d>.4&&R()<.4){alt=[C(W-2),s];names.push('door')}
    }
    floors.push(names);
  }
  ops.push(...late);
  return{name:NAMES[k-1],w:W,h:H,F,start:[1,H-3],door,alt,trig:3,fake,ops,saws,movers,flags,fflags,revs,crush,darks,
    // التلميحات بتتكتب باللغة اللي مختارها اللاعب وقت ما يفتحها
    get hints(){return makeHints(floors)}};
}
const LV=[];for(let k=1;k<=70;k++)LV.push(gen(k));
// ---- الصوت (متولّد بالكود، من غير ملفات) ----
let AC=null,muted=false;
try{muted=localStorage.getItem('ardMute')==='1'}catch(e){}
function au(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}}if(AC.state==='suspended')AC.resume().catch(()=>{})}
addEventListener('keydown',au);addEventListener('pointerdown',au);
function tone(f1,f2,dur,type='square',vol=.1,delay=0){
  if(muted||!AC)return;const t=AC.currentTime+delay,o=AC.createOscillator(),v=AC.createGain();
  o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(v).connect(AC.destination);o.start(t);o.stop(t+dur+.02)}
function noise(dur,vol=.2,freq=800,delay=0){
  if(muted||!AC)return;const t=AC.currentTime+delay,n=Math.floor(AC.sampleRate*dur),b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const src=AC.createBufferSource(),f=AC.createBiquadFilter(),v=AC.createGain();src.buffer=b;f.type='lowpass';f.frequency.value=freq;
  v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+dur);
  src.connect(f).connect(v).connect(AC.destination);src.start(t)}
const SFX={
  jump:()=>tone(300,620,.12,'square',.06),
  die:()=>{tone(420,55,.45,'sawtooth',.12);noise(.25,.15,900)},
  spring:()=>{tone(220,880,.22,'square',.07)},
  crumble:()=>{noise(.4,.2,450);tone(140,70,.3,'triangle',.08)},
  spike:()=>{tone(1400,500,.07,'triangle',.12);noise(.06,.1,3000)},
  rock:()=>tone(220,90,.35,'sawtooth',.06),
  thud:()=>{noise(.2,.35,180);tone(90,45,.2,'sine',.25)},
  bonk:()=>tone(160,95,.12,'square',.1),
  saw:()=>{tone(900,1400,.25,'sawtooth',.05);noise(.2,.08,4000)},
  flag:()=>[0,.08].forEach((d,i)=>tone(660+i*220,660+i*220,.1,'triangle',.08,d)),
  door:()=>[0,.07,.14].forEach((d,i)=>tone(500+i*220,560+i*220,.06,'square',.05,d)),
  fake:()=>[0,.13,.26,.39].forEach((d,i)=>tone(340-i*30,240-i*30,.1,'square',.07,d)),
  win:()=>[523,659,784,1046].forEach((f,i)=>tone(f,f*1.01,.16,'square',.07,i*.1))
};
// ---- الموسيقى: لحن لكل عالم، متولّد بالكود ----
// كل عالم: سرعة، ونغمة الأساس، والسلم، وتتابع الكوردات، وشكل الموجة
const MUSIC=[
 {bpm:96, root:57,scale:[0,2,4,7,9],     prog:[0,3,4,2],lead:'triangle',bass:'sine'},     // الغروب: هادي ودافي
 {bpm:122,root:60,scale:[0,2,4,5,7,9,11],prog:[0,4,5,3],lead:'square',  bass:'triangle'}, // النهار: مبهج
 {bpm:104,root:62,scale:[0,1,4,5,7,8,10],prog:[0,1,0,6],lead:'sawtooth',bass:'triangle'}, // الصحرا: مقام حجاز
 {bpm:84, root:55,scale:[0,2,3,7,8],     prog:[0,3,4,0],lead:'sine',    bass:'sine'},     // الليل: هادي وغامض
 {bpm:110,root:64,scale:[0,2,4,7,9],     prog:[0,2,3,4],lead:'triangle',bass:'sine'},     // التلج: خفيف
 {bpm:138,root:52,scale:[0,1,3,5,7,8,10],prog:[0,1,5,4],lead:'sawtooth',bass:'square'},   // البركان: سريع وتقيل
 {bpm:116,root:59,scale:[0,2,3,5,7,9,10],prog:[0,3,1,4],lead:'square',  bass:'triangle'}, // البنفسجي
 {bpm:92, root:57,scale:[0,2,3,5,7,8,10],prog:[0,5,3,4],lead:'triangle',bass:'sine'},     // الخريف: حزين شوية
 {bpm:100,root:60,scale:[0,2,4,6,7,9,11],prog:[0,1,4,2],lead:'sine',    bass:'triangle'}, // الفضا: حالم
 {bpm:128,root:62,scale:[0,2,4,5,7,9,11],prog:[0,5,3,4],lead:'square',  bass:'triangle'}, // الفجر
 {bpm:112,root:57,scale:[0,2,4,7,9],     prog:[0,4,3,4],lead:'square',  bass:'triangle'}, // الغابة: طبول وخطوات
 {bpm:88, root:55,scale:[0,2,4,5,7,9,11],prog:[0,5,3,4],lead:'sine',    bass:'sine'},     // البحر: بطيء وعايم
 {bpm:132,root:64,scale:[0,2,4,7,9],     prog:[0,3,4,3],lead:'square',  bass:'square'},   // الحلويات: لعب عيال
 {bpm:120,root:50,scale:[0,2,3,5,7,8,11],prog:[0,5,4,0],lead:'sawtooth',bass:'triangle'}  // القصر: الختام
];
let musicOn=true;try{musicOn=localStorage.getItem('ardMusic')!=='0'}catch(e){}
let mGain=null,mWorld=-1,mStep=0,mNext=0,mMel=null;
const hz=n=>440*2**((n-69)/12);
function mNote(n,t,dur,type,vol){
  const o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.value=hz(n);
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(vol,t+.01);v.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(v).connect(mGain);o.start(t);o.stop(t+dur+.02)}
function mHat(t){const n=Math.floor(AC.sampleRate*.03),b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),v=AC.createGain();s.buffer=b;f.type='highpass';f.frequency.value=6000;v.gain.setValueAtTime(.025,t);v.gain.exponentialRampToValueAtTime(.001,t+.03);s.connect(f).connect(v).connect(mGain);s.start(t)}
// لحن ثابت لكل عالم: ٤ مازورات، ٨ نوتات في كل مازورة
function makeMelody(w){const R=rng(w*1013+7),M=MUSIC[w],L=M.scale.length,out=[];let deg=2;
  for(let i=0;i<32;i++){if(R()<(i%2?.45:.2)){out.push(null);continue}deg=Math.max(0,Math.min(L*2-1,deg+Math.floor(R()*5)-2));out.push(deg)}return out}
const deg2n=(M,d)=>M.root+12*Math.floor(d/M.scale.length)+M.scale[((d%M.scale.length)+M.scale.length)%M.scale.length];
function musicTick(){
  if(!AC||AC.state!=='running')return;
  if(!mGain){mGain=AC.createGain();mGain.gain.value=1;mGain.connect(AC.destination)}
  if(muted||!musicOn){mNext=0;return}
  const w=Math.floor(S.lvl/5)%MUSIC.length,M=MUSIC[w],st=30/M.bpm;
  if(w!==mWorld){mWorld=w;mStep=0;mMel=makeMelody(w);mNext=0}
  if(mNext<AC.currentTime)mNext=AC.currentTime+.05;
  while(mNext<AC.currentTime+.2){
    const i=mStep%32,bar=Math.floor(i/8),ch=M.prog[bar],t=mNext;
    if(i%4===0)mNote(deg2n(M,ch)-24,t,st*3.5,M.bass,.09);          // الباص
    if(i%8===4)mNote(deg2n(M,ch+2)-12,t,st*1.5,'triangle',.03);     // نوتة من الكورد
    if(mMel[i]!==null)mNote(deg2n(M,mMel[i]+ch),t,st*.9,M.lead,M.lead==='sine'?.05:.025); // اللحن
    if(i%2)mHat(t);
    mNext+=st;mStep++}
}
setInterval(musicTick,50);
// الموسيقى بتوطى لما بندق يموت وترجع تاني
function musicDuck(){if(!mGain||!AC)return;const t=AC.currentTime;mGain.gain.cancelScheduledValues(t);mGain.gain.setTargetAtTime(.25,t,.05);mGain.gain.setTargetAtTime(1,t+.9,.3)}
function setMusic(m){musicOn=m;try{localStorage.setItem('ardMusic',m?'1':'0')}catch(e){}$('bMusic').textContent=tx(m?'musicOn':'musicOff');$('bMusic').setAttribute('aria-pressed',String(!m))}
function setMute(m){muted=m;try{localStorage.setItem('ardMute',m?'1':'0')}catch(e){}$('bMute').textContent=tx(m?'muteOff':'muteOn');$('bMute').setAttribute('aria-pressed',String(m))}


// ---- الحالة ----
const fresh=()=>({v:3,lvl:0,t:0,best:Array(LV.length).fill(0),deaths:Array(LV.length).fill(0),total:0,marks:Array.from({length:LV.length},()=>[]),won:false});
const fix=s=>{if(!s||!Array.isArray(s.deaths))return null;if(typeof s.t!=='number')s.t=0;if(!Array.isArray(s.best))s.best=[];while(s.best.length<LV.length)s.best.push(0);if(s.v!==3){s.cp=null;s.v=3}while(s.deaths.length<LV.length)s.deaths.push(0);s.marks=Array.from({length:LV.length},()=>[]);if(s.won&&s.lvl<LV.length-1){s.won=false;s.lvl++}return s};
let S=fresh();
try{const s=JSON.parse(localStorage.getItem('ardSave')||'null');const f=fix(s);if(f)S=f}catch(e){}
let vList=[],SW=[],MV=[],delayT=new Map(),tL=0,msg2='',g,p,ents,popped,shown,door,doorMoved,cList,hList,bList,state,timer,msg,parts,reveal=0,intro=0,frame=0,shake=0,redFlash=0,CR=[],FF=[],REV=[],DK=[],dark=0,darkT=0,sprung=new Set(),trig=new Set();

function build(){
  const L=LV[S.lvl];W=L.w||32;H=L.h||14;TH=THEMES[Math.floor(S.lvl/5)%THEMES.length];paintBg();camX=0;camY=H*T-VH;
  g=Array.from({length:H},(_,r)=>Array(W).fill(r>=H-2?'#':'.'));
  for(const [ch,c,r,w=1,h=1,only] of L.ops)for(let y=r;y<r+h;y++)for(let x=c;x<c+w;x++){
    // حجر أو شوك في السقف: بس لو السقف موجود فعلاً هنا
    if(only==='ceil'&&!(ch==='B'?g[y][x]==='#':g[y-1]?.[x]==='#'||g[y-1]?.[x]==='B'))continue;
    g[y][x]=ch}
  cList=[];hList=[];bList=[];vList=[];
  g.forEach((row,r)=>row.forEach((t,c)=>{if(t==='c')cList.push([c,r]);if(t==='h')hList.push([c,r]);if(t==='B')bList.push([c,r]);if(t==='v')vList.push([c,r])}));
  popped=new Set();shown=new Set();ents=[];parts=[];
  door={c:L.door[0],r:L.door[1]};doorMoved=false;
  p={x:L.start[0]*T+4,y:L.start[1]*T+4,w:22,h:26,vx:0,vy:0,on:false,face:1,coy:0,buf:0,walk:0,rev:0,spr:0};
  CR=(L.crush||[]).map(o=>({...o,y:o.top+10,st:0,t:0,vy:0}));FF=L.fflags||[];REV=L.revs||[];DK=L.darks||[];dark=0;darkT=0;sprung=new Set();trig=new Set();
  if(S.cp&&S.cp.lvl===S.lvl){p.x=S.cp.c*T+4;p.y=S.cp.r*T+4;camX=Math.max(0,Math.min(W*T-VW,p.x-VW*.4));camY=Math.max(0,Math.min(H*T-VH,p.y-VH*.55))}
  SW=(L.saws||[]).map(o=>({...o,x:o.ax,y:o.ay,act:!o.trig,t0:0,a:0}));tL=0;
  MV=(L.movers||[]).map(o=>({...o,ax:o.ax??o.x,ay:o.ay??o.y,x:o.ax??o.x,y:o.ay??o.y,st:0,t:0}));p.plat=null;delayT=new Map();
  state='play';intro=S.cp&&S.cp.lvl===S.lvl?0:120;msg='';
  ui();
}
function save(){try{localStorage.setItem('ardSave',JSON.stringify(S))}catch(e){}}

// ---- التصادم ----
const solidT=t=>t==='#'||t==='c'||t==='x'||t==='B'||t==='d'||t==='j';
function solid(c,r){if(c<0||c>=W)return true;if(r<0||r>=H)return false;return solidT(g[r][c])}
function hitTiles(o,cb){const c0=Math.floor(o.x/T),c1=Math.floor((o.x+o.w-.01)/T),r0=Math.floor(o.y/T),r1=Math.floor((o.y+o.h-.01)/T);
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)if(solid(c,r)){cb(c,r);return true}return false}

// ---- التحكم ----
const K={l:0,r:0,j:0};
addEventListener('keydown',e=>{
  if(['ArrowLeft','ArrowRight','ArrowUp',' ','Spacebar'].includes(e.key)&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))e.preventDefault();
  if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A')K.l=1;
  if(e.key==='ArrowRight'||e.key==='d'||e.key==='D')K.r=1;
  if(e.key==='ArrowUp'||e.key===' '||e.key==='w'||e.key==='W'){if(!K.j)p.buf=8;K.j=1}
  if(e.key==='r'||e.key==='R'){S.cp=null;S.t=0;build()}
  if(e.key==='m'||e.key==='M')setMute(!muted);
  if(e.key==='Enter'&&state==='done')next();
});
addEventListener('keyup',e=>{
  if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A')K.l=0;
  if(e.key==='ArrowRight'||e.key==='d'||e.key==='D')K.r=0;
  if(e.key==='ArrowUp'||e.key===' '||e.key==='w'||e.key==='W')K.j=0;
});
const hold=(id,k)=>{const b=$(id);
  b.addEventListener('pointerdown',e=>{e.preventDefault();if(k==='j'&&!K.j)p.buf=8;K[k]=1;b.setPointerCapture(e.pointerId)});
  for(const ev of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>K[k]=0)};
hold('tl','l');hold('tr','r');hold('tj','j');
cv.addEventListener('pointerdown',()=>{cv.focus();if(state==='done')next()});

// ---- الموت والفوز ----
function die(){
  if(state!=='play')return;
  state='dead';timer=55;
  // بندق بيتنطر لفوق ويلف ويقع، والشاشة بتتهز وتنوّر أحمر
  p.dvx=-p.face*2.2;p.vy=-8.5;p.rot=0;shake=14;redFlash=10;
  msg2?SFX.fake():SFX.die();musicDuck();
  S.deaths[S.lvl]++;S.total++;
  S.marks[S.lvl].push([Math.round(p.x+p.w/2),Math.round(p.y+p.h/2)]);
  if(S.marks[S.lvl].length>40)S.marks[S.lvl].shift();
  {const tt=tx('taunts');msg=msg2||tt[(S.total*7)%tt.length]}msg2='';
  for(let i=0;i<22;i++)parts.push({c:skinColor().body,x:p.x+11,y:p.y+13,vx:(Math.random()-.5)*7,vy:-Math.random()*7,l:45});
  save();ui();
}
let newBest=false,newUnlock=null;
function win(){state='done';SFX.win();
  // أحسن وقت للمستوى ده
  newBest=!S.best[S.lvl]||S.t<S.best[S.lvl];if(newBest)S.best[S.lvl]=S.t;
  // خلّصت عالم؟ افتح الحاجة اللي بعدها
  newUnlock=null;const n=Math.min(UNLOCKS.length,Math.floor((S.lvl+1)/5));if(n>SKIN.unl){SKIN.unl=n;newUnlock=UNLOCKS[n-1];saveSkin();renderSkins()}
  save();ui()}
function next(){
  S.cp=null;S.t=0;
  if(S.lvl<LV.length-1){S.lvl++;build();save()}
  else{S.won=true;state='end';ui()}
}

// ---- التحديث ----
function step(){
  frame++;if(intro>0)intro--;if(reveal>0){reveal--;if(!reveal)ui()}
  for(const q of parts){q.x+=q.vx;q.y+=q.vy;q.vy+=.35;q.l--}parts=parts.filter(q=>q.l>0);
  stepEnts();
  if(state==='play'||state==='dead')S.t++;
  if(shake>0)shake--;if(redFlash>0)redFlash--;
  if(state==='dead'){p.x+=p.dvx;p.y+=p.vy;p.vy=Math.min(p.vy+.5,12);p.rot-=.2*p.face;if(--timer<=0)build();return}
  if(state!=='play')return;

  const acc=p.on?.9:.6,max=3.3;
  // بلاطة العكس: شمال بقى يمين ويمين بقى شمال لفترة
  const kl=p.rev>0?K.r:K.l,kr=p.rev>0?K.l:K.r;if(p.rev>0)p.rev--;if(p.spr>0)p.spr--;if(darkT>0)darkT--;
  if(kl&&!kr){p.vx=Math.max(p.vx-acc,-max);p.face=-1}
  else if(kr&&!kl){p.vx=Math.min(p.vx+acc,max);p.face=1}
  else p.vx*=p.on?.6:.9;
  if(Math.abs(p.vx)<.05)p.vx=0;
  if(p.on)p.coy=6;else if(p.coy>0)p.coy--;
  if(p.buf>0)p.buf--;
  if(p.buf>0&&p.coy>0){p.vy=-9.5;p.buf=0;p.coy=0;p.on=false;SFX.jump()}
  if(!K.j&&p.vy<-3&&!p.spr)p.vy+=.6;
  p.vy=Math.min(p.vy+.5,12);

  // الصخور والبلاطات اللي بتتحرك
  stepMovers();
  const pf=p.y+p.h;
  p.x+=p.vx;
  hitTiles(p,(c,r)=>{if(g[r]?.[c]==='x')shown.add(c+','+r);const lip=p.y+p.h-r*T;if(lip>0&&lip<=8&&!solid(c,r-1)){p.y=r*T-p.h;return}p.x=p.vx>0?c*T-p.w:(c+1)*T;p.vx=0});
  p.y+=p.vy;p.on=false;
  hitTiles(p,(c,r)=>{if(g[r]?.[c]==='x')shown.add(c+','+r);if(p.vy<-1)SFX.bonk();if(p.vy>0){p.y=r*T-p.h;p.on=true}else p.y=(r+1)*T;p.vy=0});
  // النزول على صخرة: من فوق بس (تقدر تنط من تحتها وتعدّي)
  p.plat=null;
  if(p.vy>=0)for(const m of MV){if(m.gone)continue;const f2=p.y+p.h;
    if(pf<=m.y+Math.max(0,m.dy||0)+1&&f2>=m.y&&p.x+p.w>m.x+2&&p.x<m.x+m.w-2){p.y=m.y-p.h;p.vy=0;p.on=true;p.plat=m;break}}
  if(p.on&&p.vx)p.walk+=Math.abs(p.vx);

  const cx=p.x+p.w/2,feet=p.y+p.h;
  // أرض بتقع
  for(const [c,r] of cList)if(g[r][c]==='c'&&Math.abs(feet-r*T)<4&&cx>c*T-24&&cx<c*T+T+18){g[r][c]='.';if(g[r+1]?.[c]==='f')g[r+1][c]='.';ents.push({k:'c',x:c*T,y:r*T,vy:0});SFX.crumble()}
  // أرض بتقع بعد ما تقف عليها بشوية
  if(p.on&&!p.plat){const r=Math.round(feet/T);for(let c=Math.floor(p.x/T);c<=Math.floor((p.x+p.w-1)/T);c++)if(g[r]?.[c]==='d'&&!delayT.has(c+','+r))delayT.set(c+','+r,tL)}
  for(const [key,t0] of delayT)if(tL-t0===24){const [c,r]=key.split(',').map(Number);if(g[r][c]==='d'){g[r][c]='.';if(g[r+1]?.[c]==='f')g[r+1][c]='.';ents.push({k:'c',x:c*T,y:r*T,vy:0});SFX.crumble()}}
  // بلاطة بتنطّك لفوق (شكلها أرض عادية)
  if(p.on&&!p.plat){const r=Math.round(feet/T);for(let c=Math.floor(p.x/T);c<=Math.floor((p.x+p.w-1)/T);c++)if(g[r]?.[c]==='j'){p.vy=-17;p.on=false;p.spr=40;sprung.add(c+','+r);SFX.spring();break}}
  // بلاطة العكس، والنور اللي بيقطع
  for(const [c,r] of REV){const key='r'+c+','+r;if(!trig.has(key)&&Math.abs(cx-(c*T+15))<15&&Math.abs(feet-(r+1)*T)<6){trig.add(key);p.rev=150;SFX.door()}}
  for(const [c,r] of DK){const key='d'+c+','+r;if(!trig.has(key)&&Math.abs(cx-(c*T+15))<15&&Math.abs(feet-(r+1)*T)<10){trig.add(key);dark=1;darkT=70;SFX.bonk()}}
  // شوك نازل من السقف
  for(const [c,r] of vList)if(g[r][c]==='v'&&Math.abs(cx-(c*T+15))<26&&p.y>r*T&&p.y<r*T+8*T){g[r][c]='.';ents.push({k:'V',x:c*T,y:r*T,vy:0});SFX.spike()}
  // شوك مستخبي
  for(const [c,r] of hList){const key=c+','+r;if(!popped.has(key)&&Math.abs(cx-(c*T+15))<44&&Math.abs(feet-(r+1)*T)<46){popped.add(key);SFX.spike()}}
  // حجر السقف
  for(const [c,r] of bList)if(g[r][c]==='B'&&cx>c*T-46&&cx<c*T+T+6&&p.y>r*T&&p.y<r*T+9*T){g[r][c]='.';ents.push({k:'B',x:c*T,y:r*T,vy:0});SFX.rock()}
  // الباب بيهرب
  const L=LV[S.lvl];
  if(L.alt&&!doorMoved&&Math.abs(cx-(door.c*T+15))<L.trig*T&&Math.abs(feet-(door.r+1)*T)<60){doorMoved=true;door={c:L.alt[0],r:L.alt[1]};SFX.door();for(let i=0;i<12;i++)parts.push({x:L.door[0]*T+15,y:L.door[1]*T+10,vx:(Math.random()-.5)*5,vy:-Math.random()*4,l:30,c:'#ffcc29'})}

  // التروس
  tL++;
  for(const o of SW){
    // ترس بيصحى ويجري وراك ٥ ثواني، وبعدين بيتعب ويقع
    if(o.follow){
      if(!o.act&&!o.done&&Math.abs(cx-o.ax)<o.trig&&Math.abs(feet-o.fy)<40){o.act=true;o.t0=tL;SFX.saw()}
      if(o.act){const life=tL-o.t0;
        if(life<300){const dx=cx-o.x,dy=p.y+13-o.y,dd=Math.hypot(dx,dy)||1,sp=Math.min(1.9,.5+life*.02);o.x+=dx/dd*sp;o.y=Math.max(o.lo,Math.min(o.hi,o.y+dy/dd*sp))}
        else{o.y+=6;if(o.y>H*T+40){o.act=false;o.done=1}}}
      o.a+=o.act?.35:.04;continue}
    if(!o.act&&(!o.pil||tL-o.t0>140||!o.t0)&&Math.abs(cx-o.ax)<o.trig&&Math.abs(feet-o.fy)<40){o.act=true;o.t0=tL;SFX.saw()}
    if(o.pil&&o.act&&tL-o.t0>110){o.act=false}
    const k=!o.act?0:o.pil?Math.min(1,(tL-o.t0)/o.per,Math.max(0,(110-(tL-o.t0))/20)):o.trig?Math.min(1,(tL-o.t0)/o.per):.5-.5*Math.cos(2*Math.PI*(tL/o.per+o.ph));
    o.x=o.ax+(o.bx-o.ax)*k;o.y=o.ay+(o.by-o.ay)*k;o.a+=.25;
  }
  // المكبس: بينزل لما تقرّب، يقعد شوية، ويطلع بالراحة
  for(const o of CR){
    if(o.st===0){if(Math.abs(cx-(o.x+T))<2.3*T&&feet<=o.floor+2&&feet>o.top){o.st=1;o.vy=0;SFX.saw()}}
    else if(o.st===1){o.vy=Math.min(o.vy+1.5,18);o.y+=o.vy;if(o.y>=o.floor){o.y=o.floor;o.st=2;o.t=0;shake=Math.max(shake,6);SFX.thud()}}
    else if(o.st===2){if(++o.t>40)o.st=3}
    else if(o.st===3){o.y-=2;if(o.y<=o.top+10){o.y=o.top+10;o.st=4;o.t=0}}
    else if(++o.t>30)o.st=0}
  // علم الحفظ: لما توصل أول الدور، لو مُت بترجع هنا
  for(const [fc,fr] of (L.flags||[]))if(!(S.cp&&S.cp.lvl===S.lvl&&S.cp.r<=fr)&&Math.abs(cx-(fc*T+15))<20&&Math.abs(feet-(fr+1)*T)<6){S.cp={lvl:S.lvl,c:fc,r:fr};dark=0;save();SFX.flag()}

  // الموت
  if(p.y>H*T+20)return die();
  for(const o of SW){if(o.pil){if(o.y<o.ay-4&&p.x+p.w>o.x-11&&p.x<o.x+11&&feet>o.y+6&&p.y<o.ay){msg2=tx('diePillar');return die()}continue}const nx=Math.max(p.x,Math.min(o.x,p.x+p.w)),ny=Math.max(p.y,Math.min(o.y,feet));if((nx-o.x)**2+(ny-o.y)**2<(o.r-4)**2){msg2=tx(o.follow?'dieChase':'dieSaw');return die()}}
  for(let r=Math.floor(p.y/T);r<=Math.floor((feet-1)/T);r++)for(let c=Math.floor(p.x/T);c<=Math.floor((p.x+p.w-1)/T);c++){
    const t=g[r]?.[c];
    if((t==='^'||(t==='h'&&popped.has(c+','+r)))&&feet>r*T+14&&p.x+p.w>c*T+4&&p.x<c*T+T-4)return die();
    if(t==='n'&&p.y<r*T+17&&p.x+p.w>c*T+4&&p.x<c*T+T-4){msg2=tx('dieCeil');return die()}
  }
  for(const e of ents)if((e.k==='B'||e.k==='V')&&e.vy>0&&p.x+p.w>e.x+3&&p.x<e.x+T-3&&p.y<e.y+T-2&&feet>e.y+4)return die();
  for(const o of CR)if((o.st===1||o.st===2)&&p.x+p.w>o.x+3&&p.x<o.x+2*T-3&&p.y<o.y+10&&feet>o.top){msg2=tx('dieCrush');return die()}
  for(const [fc,fr] of FF)if(Math.abs(cx-(fc*T+15))<14&&Math.abs(feet-(fr+1)*T)<8){msg2=tx('dieFlag');return die()}
  for(const [fc,fr] of (L.fake||[]))if(Math.abs(cx-(fc*T+15))<12&&Math.abs(feet-(fr+1)*T)<6){msg2=tx('dieDoor');return die()}
  // الفوز
  if(Math.abs(cx-(door.c*T+15))<12&&Math.abs(feet-(door.r+1)*T)<6)win();
}
function stepMovers(){
  const cx=p.x+p.w/2;
  for(const m of MV){
    const ox=m.x,oy=m.y,on=p.plat===m;m.t++;
    if(m.kind==='loop'){const k=Math.max(0,Math.min(1,1.25*(.5-.5*Math.cos(2*Math.PI*(tL/m.per+m.ph)))-.125));m.x=m.ax+(m.bx-m.ax)*k;m.y=m.ay+(m.by-m.ay)*k}
    else if(m.kind==='sink'){if(on&&!m.st){m.st=1;SFX.crumble()}if(m.st){m.y+=m.y-m.ay<70?1.3:5;if(m.y>H*T+60)m.gone=1}}
    else if(m.kind==='ride'||m.kind==='back'){
      if(m.st===0&&on){m.st=1;SFX.rock()}
      if(m.st===1){m.y=Math.max(m.by,m.y-1.7);if(m.y===m.by){m.st=2;m.t=0}}
      if(m.st===2&&m.kind==='back'&&m.t>35){m.st=3}
      if(m.st===3){m.y=Math.min(m.ay,m.y+7);if(m.y===m.ay)m.st=0}}
    else if(m.kind==='drop'){ // أسانسير بيطلع، ولو فضلت عليه فوق بيقع
      if(m.st===0){const k=Math.max(0,Math.min(1,1.25*(.5-.5*Math.cos(2*Math.PI*(tL/m.per+m.ph)))-.125));m.y=m.ay+(m.by-m.ay)*k;if(on&&m.y-m.by<4){m.st=1;m.t=0}}
      else if(m.st===1){m.y=m.by;if(m.t>25){m.st=2;SFX.rock()}}
      else{m.y=Math.min(m.ay,m.y+8);if(m.y===m.ay){m.st=0}}}
    else if(m.kind==='flee'){ // صخرة بتهرب لما تقرّب منها
      if(!m.st&&Math.abs(cx-(m.x+m.w/2))<m.dist+m.w/2&&Math.abs(p.y+p.h-m.y)<50){m.st=1;SFX.door()}
      if(m.st){m.x+=(m.bx-m.x)*.18;m.y+=(m.by-m.y)*.03}}
    m.dx=m.x-ox;m.dy=m.y-oy;
    if(on){p.x+=m.dx;p.y+=m.dy}
  }
}
function stepEnts(){
  for(const e of ents){
    if(e.vy===null)continue;
    e.vy=Math.min(e.vy+(e.k==='B'?.7:.45),14);e.y+=e.vy;
    if(e.k==='V'){const c=Math.round(e.x/T),r=Math.floor((e.y+T)/T);if(r<H&&solid(c,r))e.dead=1}
    if(e.k==='B'){const c=Math.round(e.x/T),r=Math.floor((e.y+T)/T);
      if(r<H&&solid(c,r)){e.y=(r-1)*T;e.vy=null;g[r-1][c]='#';e.dead=1;SFX.thud()}}
    if(e.y>H*T+40)e.dead=1;
  }
  ents=ents.filter(e=>!e.dead);
}

// ---- الرسم ----
// كل ٥ مستويات ليهم ألوان مختلفة (١٠ عوالم)
// sky سما، sun شمس أو قمر، cloud سحاب، h1 وh2 تلال، tile أرض، inner جوه البلاطة، top حافة الأرض، spike شوك، ink الكلام
const THEMES=[
 {name:'الغروب',en:'Sunset',sky:'#ffd6c9',sun:'#ffb3a1',cloud:'#fff2ec',h1:'#f7a08d',h2:'#e9806f',tile:'#3d1832',inner:'#55223f',top:'#e4472b',spike:'#fff4e6',ink:'#3d1832'},
 {name:'النهار',en:'Day',sky:'#bfe6ff',sun:'#fff1a8',cloud:'#ffffff',h1:'#9fd0f0',h2:'#7fb6de',tile:'#5a3a22',inner:'#6e4a2e',top:'#4caf2f',spike:'#ffffff',ink:'#1d3557'},
 {name:'الصحرا',en:'Desert',sky:'#ffe7b3',sun:'#fff7d6',cloud:'#fffaf0',h1:'#f4c77d',h2:'#e0a85a',tile:'#7a3f17',inner:'#94511f',top:'#f2a93b',spike:'#fff8e7',ink:'#5a2e0e'},
 {name:'الليل',en:'Night',sky:'#151a3d',sun:'#f3efd2',cloud:'#262d5e',h1:'#232a5c',h2:'#1b2150',tile:'#0b0d22',inner:'#1a1f45',top:'#8b7cff',spike:'#e8e6ff',ink:'#f3efd2',stars:1},
 {name:'التلج',en:'Snow',sky:'#e1f3ff',sun:'#ffffff',cloud:'#ffffff',h1:'#c4e2f5',h2:'#a7cfe8',tile:'#244e70',inner:'#2f6690',top:'#f2fbff',spike:'#ffffff',ink:'#163a57'},
 {name:'البركان',en:'Volcano',sky:'#3a1414',sun:'#ff7a2e',cloud:'#552020',h1:'#5c1d1d',h2:'#481616',tile:'#1b0c0c',inner:'#2b1414',top:'#ff5a1f',spike:'#ffd3b0',ink:'#ffe2cc'},
 {name:'البنفسجي',en:'Violet',sky:'#e8d8ff',sun:'#ffc6e0',cloud:'#f8f0ff',h1:'#c9a9f0',h2:'#a98ad8',tile:'#3a2266',inner:'#4b2f80',top:'#ff5fa8',spike:'#ffffff',ink:'#2a1650'},
 {name:'الخريف',en:'Autumn',sky:'#fde6c4',sun:'#ffcf8a',cloud:'#fff6ea',h1:'#d99a5b',h2:'#b8743c',tile:'#3b2414',inner:'#4f3220',top:'#d9541e',spike:'#fff3e2',ink:'#3b2414'},
 {name:'الفضا',en:'Space',sky:'#0b0b18',sun:'#b48cff',cloud:'#17172e',h1:'#1d1a3a',h2:'#151230',tile:'#262636',inner:'#34344a',top:'#00c8ff',spike:'#e6f7ff',ink:'#e6e6ff',stars:1},
 {name:'الفجر',en:'Dawn',sky:'#ffdbe9',sun:'#fff0b3',cloud:'#ffffff',h1:'#f4b0c7',h2:'#e48fab',tile:'#4a1d3a',inner:'#61284c',top:'#ff9a3c',spike:'#fff6ec',ink:'#4a1d3a'},
 // العوالم الجديدة (٥١–٧٠)
 {name:'الغابة',en:'Jungle',sky:'#cdeccf',sun:'#fff3b0',cloud:'#f0fff0',h1:'#6fbf73',h2:'#3f8f4a',tile:'#2a3d1c',inner:'#3a5426',top:'#8bd346',spike:'#fffbe8',ink:'#1f3314'},
 {name:'البحر',en:'Sea',sky:'#0f4c75',sun:'#bfe9ff',cloud:'#1b6a9c',h1:'#13597f',h2:'#0d4666',tile:'#0a2a40',inner:'#123c59',top:'#3fe0d0',spike:'#e8fbff',ink:'#e8fbff',stars:1},
 {name:'الحلويات',en:'Candy',sky:'#ffe3f1',sun:'#ffffff',cloud:'#ffffff',h1:'#ffb8d9',h2:'#ff94c6',tile:'#7a2e5a',inner:'#9a3d73',top:'#7fe0ff',spike:'#ffffff',ink:'#5a1f43'},
 {name:'القصر',en:'Palace',sky:'#2a1a3d',sun:'#ffd86b',cloud:'#3a2757',h1:'#3b2656',h2:'#2f1e47',tile:'#1c1230',inner:'#2b1d47',top:'#ffcc29',spike:'#fff3c4',ink:'#ffe9a8',stars:1}
];
let TH=THEMES[0];
const bg=document.createElement('canvas');bg.width=960;bg.height=420;
function paintBg(){const b=bg.getContext('2d');b.fillStyle=TH.sky;b.fillRect(0,0,960,420);
 if(TH.stars){const R=rng(7);b.fillStyle=TH.sun;for(let i=0;i<70;i++){b.globalAlpha=.3+R()*.7;b.fillRect(R()*960,R()*300,R()<.2?3:2,R()<.2?3:2)}b.globalAlpha=1}
 b.fillStyle=TH.sun;b.beginPath();b.arc(760,120,64,0,7);b.fill();
 if(TH.stars){b.fillStyle=TH.sky;b.beginPath();b.arc(786,104,56,0,7);b.fill()}
 b.fillStyle=TH.cloud;for(const [x,y,s] of [[140,70,1],[420,50,.8],[600,95,.6]]){b.beginPath();b.ellipse(x,y,46*s,16*s,0,0,7);b.ellipse(x+26*s,y-10*s,28*s,16*s,0,0,7);b.fill()}}

function tile(c,r,dash){
  const x=c*T,y=r*T;
  ctx.fillStyle=TH.tile;ctx.fillRect(x,y,T,T);
  ctx.fillStyle=TH.inner;ctx.fillRect(x+3,y+8,T-6,T-11);
  if(!solid(c,r-1)&&g[r-1]?.[c]!=='f'){ctx.fillStyle=TH.top;ctx.fillRect(x,y,T,6)}
  if(dash){ctx.strokeStyle='#ffcc29';ctx.setLineDash([5,4]);ctx.lineWidth=3;ctx.strokeRect(x+2,y+2,T-4,T-4);ctx.setLineDash([])}
}
function spikes(c,r,col=TH.spike){const x=c*T,y=r*T;ctx.fillStyle=col;ctx.beginPath();
  for(let i=0;i<3;i++){ctx.moveTo(x+i*10,y+T);ctx.lineTo(x+i*10+5,y+12);ctx.lineTo(x+i*10+10,y+T)}ctx.fill()}
function pillar(x,y,base){if(y>=base-1)return;ctx.fillStyle=TH.spike;ctx.fillRect(x-9,y+8,18,base-y-8);ctx.beginPath();ctx.moveTo(x-11,y+10);ctx.lineTo(x,y-2);ctx.lineTo(x+11,y+10);ctx.fill();ctx.fillStyle=TH.inner;for(let yy=y+16;yy<base;yy+=12)ctx.fillRect(x-9,yy,18,2)}
function rockAt(x,y,w,look){ctx.fillStyle=TH.tile;ctx.fillRect(x,y,w,look==='lift'?14:T);ctx.fillStyle=look==='lift'?TH.top:TH.inner;ctx.fillRect(x+3,y+(look==='lift'?4:8),w-6,look==='lift'?6:T-11);ctx.fillStyle=TH.top;ctx.fillRect(x,y,w,5);
  if(look==='lift'){ctx.fillStyle=TH.ink;ctx.globalAlpha=.35;ctx.fillRect(x+6,y-200,2,200);ctx.fillRect(x+w-8,y-200,2,200);ctx.globalAlpha=1}}
function icicle(c,r,col=TH.spike){const x=c*T,y=r*T;ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<3;i++){ctx.moveTo(x+i*10,y);ctx.lineTo(x+i*10+5,y+18);ctx.lineTo(x+i*10+10,y)}ctx.fill()}
function gear(x,y,r,a){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='#d5dbe1';ctx.beginPath();
  for(let i=0;i<20;i++){const q=i*Math.PI/10,rr=i%2?r:r-5;ctx.lineTo(Math.cos(q)*rr,Math.sin(q)*rr)}ctx.fill();
  ctx.fillStyle='#8a96a3';ctx.beginPath();ctx.arc(0,0,r*.55,0,7);ctx.fill();
  ctx.fillStyle='#d5dbe1';ctx.beginPath();ctx.arc(0,0,r*.2,0,7);ctx.fill();ctx.restore()}
function drawDoor(c,r){const x=c*T-2,y=r*T-22;
  ctx.fillStyle='#ffcc29';ctx.beginPath();ctx.moveTo(x,y+52);ctx.lineTo(x,y+16);ctx.arc(x+17,y+16,17,Math.PI,0);ctx.lineTo(x+34,y+52);ctx.fill();
  ctx.fillStyle='#3d1832';ctx.beginPath();ctx.moveTo(x+7,y+52);ctx.lineTo(x+7,y+18);ctx.arc(x+17,y+18,10,Math.PI,0);ctx.lineTo(x+27,y+52);ctx.fill();
  ctx.fillStyle='#ffcc29';ctx.beginPath();ctx.arc(x+22,y+38,2,0,7);ctx.fill()}
// ---- ألوان وقبعات بندق: كل عالم تخلّصه بيفتحلك حاجة ----
const COLORS={green:{body:'#25d366',dark:'#128c4a',light:'#8af0b0',mouth:'#0d5c32'},
  orange:{body:'#ff8c2a',dark:'#c45a0c',light:'#ffc48f',mouth:'#6e2c00'},blue:{body:'#3aa0ff',dark:'#1a64b8',light:'#9fd2ff',mouth:'#0b3566'},
  pink:{body:'#ff5fa8',dark:'#c22f72',light:'#ffb3d6',mouth:'#6b1240'},purple:{body:'#9b6bff',dark:'#5e35c9',light:'#cfb8ff',mouth:'#2e1370'},
  gold:{body:'#ffcc29',dark:'#c99400',light:'#fff0a8',mouth:'#6b4b00'},
  teal:{body:'#19c3b3',dark:'#0b7f75',light:'#8ff0e6',mouth:'#063f3a'},red:{body:'#ff4d4d',dark:'#b81f1f',light:'#ffb0b0',mouth:'#5c0b0b'}};
// بالترتيب: اللي بيتفتح بعد العالم ١، ٢، ٣…
const UNLOCKS=[['color','orange'],['hat','cap'],['color','blue'],['hat','party'],['color','pink'],['hat','cowboy'],['color','purple'],['hat','wizard'],['color','gold'],['hat','crown'],['color','teal'],['hat','tarboosh'],['color','red'],['hat','halo']];
let SKIN={color:'green',hat:'',unl:0};
try{const v=JSON.parse(localStorage.getItem('ardSkin')||'null');if(v&&COLORS[v.color])SKIN={color:v.color,hat:v.hat||'',unl:+v.unl||0}}catch(e){}
// اللي لعب قبل كده ياخد اللي فتحه بالمستويات اللي عدّاها
SKIN.unl=Math.max(SKIN.unl,Math.min(UNLOCKS.length,Math.floor((S.won?LV.length:S.lvl)/5)));
const saveSkin=()=>{try{localStorage.setItem('ardSkin',JSON.stringify(SKIN))}catch(e){}};
const skinColor=()=>COLORS[SKIN.color]||COLORS.green;
function drawHat(x,y){
  const h=SKIN.hat,cx=x+p.w/2,f=p.face;if(!h)return;
  if(h==='cap'){ctx.fillStyle='#e4472b';ctx.beginPath();ctx.arc(cx,y+4,9,Math.PI,0);ctx.fill();ctx.fillRect(cx+f*3-(f<0?10:0),y+2,10,3)}
  else if(h==='party'){ctx.fillStyle='#ff5fa8';ctx.beginPath();ctx.moveTo(cx-7,y+2);ctx.lineTo(cx,y-16);ctx.lineTo(cx+7,y+2);ctx.fill();
    ctx.strokeStyle='#ffcc29';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-4,y-4);ctx.lineTo(cx+4,y-7);ctx.stroke();ctx.fillStyle='#ffcc29';ctx.beginPath();ctx.arc(cx,y-16,3,0,7);ctx.fill()}
  else if(h==='cowboy'){ctx.fillStyle='#8a5a2b';ctx.beginPath();ctx.ellipse(cx,y+2,15,3.5,0,0,7);ctx.fill();ctx.beginPath();ctx.roundRect(cx-7,y-9,14,11,4);ctx.fill();
    ctx.fillStyle='#3d1832';ctx.fillRect(cx-7,y-1,14,2)}
  else if(h==='wizard'){ctx.fillStyle='#5e35c9';ctx.beginPath();ctx.moveTo(cx-10,y+3);ctx.lineTo(cx-f*4,y-20);ctx.lineTo(cx+10,y+3);ctx.fill();
    ctx.fillStyle='#ffcc29';ctx.font='9px sans-serif';ctx.textAlign='center';ctx.fillText('★',cx,y-3)}
  else if(h==='crown'){ctx.fillStyle='#ffcc29';ctx.beginPath();ctx.moveTo(cx-9,y+2);ctx.lineTo(cx-9,y-8);ctx.lineTo(cx-4.5,y-3);ctx.lineTo(cx,y-10);ctx.lineTo(cx+4.5,y-3);ctx.lineTo(cx+9,y-8);ctx.lineTo(cx+9,y+2);ctx.fill();
    ctx.fillStyle='#e4472b';ctx.beginPath();ctx.arc(cx,y-2,1.8,0,7);ctx.fill()}
  else if(h==='tarboosh'){ctx.fillStyle='#c8102e';ctx.beginPath();ctx.moveTo(cx-8,y+2);ctx.lineTo(cx-6,y-11);ctx.lineTo(cx+6,y-11);ctx.lineTo(cx+8,y+2);ctx.fill();
    ctx.strokeStyle='#1a1a1a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,y-11);ctx.quadraticCurveTo(cx-f*7,y-10,cx-f*8,y-2);ctx.stroke()}
  else if(h==='halo'){ctx.strokeStyle='#ffcc29';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(cx,y-9,9,3,0,0,7);ctx.stroke()}
}
function drawPlayer(){
  const x=p.x,y=p.y,bob=p.on&&p.vx?Math.sin(p.walk/5)*1.5:0,leg=p.on&&p.vx?Math.sin(p.walk/5)*4:0,K=skinColor();
  ctx.fillStyle=K.dark;ctx.fillRect(x+4+leg,y+p.h-5,5,6);ctx.fillRect(x+p.w-9-leg,y+p.h-5,5,6);
  ctx.fillStyle=K.body;ctx.beginPath();ctx.roundRect(x,y+bob,p.w,p.h-4,9);ctx.fill();
  ctx.fillStyle=K.light;ctx.beginPath();ctx.ellipse(x+7,y+7+bob,4,3,0,0,7);ctx.fill();
  const ex=x+p.w/2+p.face*3;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex,y+10+bob,6,0,7);ctx.fill();
  ctx.fillStyle='#3d1832';ctx.beginPath();ctx.arc(ex+p.face*2,y+10+bob,3,0,7);ctx.fill();
  // وهو بيموت: عينه X وبقه مفتوح
  if(state==='dead'){const ey=y+10+bob;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex,ey,6,0,7);ctx.fill();
    ctx.strokeStyle='#3d1832';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ex-3,ey-3);ctx.lineTo(ex+3,ey+3);ctx.moveTo(ex+3,ey-3);ctx.lineTo(ex-3,ey+3);ctx.stroke();
    ctx.fillStyle=K.mouth;ctx.beginPath();ctx.ellipse(x+p.w/2+p.face*2,y+19+bob,2.5,3,0,0,7);ctx.fill();drawHat(x,y+bob);return}
  // مزاج بندق: كل ما يموت أكتر في المستوى، بيتعب أكتر
  const d=S.deaths[S.lvl],mood=state==='done'?-1:d>=20?3:d>=10?2:d>=5?1:0,cx=x+p.w/2,ey=y+10+bob;
  if(mood>=1){ // جفن نازل
    ctx.fillStyle=K.body;ctx.beginPath();ctx.rect(ex-7,ey-7,14,mood>=3?7:5);ctx.fill();
    ctx.strokeStyle=K.dark;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(ex-6,ey-7+(mood>=3?7:5));ctx.lineTo(ex+6,ey-7+(mood>=3?7:5));ctx.stroke()}
  if(mood>=2){ // حاجب مكشّر
    ctx.strokeStyle='#3d1832';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ex-6*p.face,ey-9);ctx.lineTo(ex+5*p.face,ey-6);ctx.stroke()}
  if(mood===2){ // نقطة عرق
    ctx.fillStyle='#8fd3ff';ctx.beginPath();ctx.ellipse(cx-p.face*9,y+5+bob+(frame%40)/10,2,3,0,0,7);ctx.fill()}
  if(mood>=3){ // دموع
    ctx.fillStyle='#8fd3ff';const ty=(frame%30)/30*10;ctx.beginPath();ctx.ellipse(ex-p.face*2,ey+6+ty,1.6,2.4,0,0,7);ctx.fill()}
  // البق
  ctx.strokeStyle=K.mouth;ctx.lineWidth=1.6;ctx.beginPath();const mx=cx+p.face*2,my=y+19+bob;
  if(mood<0){ctx.fillStyle=K.mouth;ctx.arc(mx,my-1,3.5,0,Math.PI);ctx.fill()}       // مبسوط جداً بعد ما يعدّي
  else if(mood===0)ctx.arc(mx,my-2,2.5,.2,Math.PI-.2);                                  // ابتسامة
  else if(mood===1){ctx.moveTo(mx-2.5,my);ctx.lineTo(mx+2.5,my)}                        // زهقان
  else if(mood===2)ctx.arc(mx,my+2,2.5,Math.PI+.3,-.3);                                 // متضايق
  else{ctx.moveTo(mx-3,my);for(let i=1;i<=6;i++)ctx.lineTo(mx-3+i,my+(i%2?-1.2:1.2))}   // منهار
  ctx.stroke();
  if(!SKIN.hat){ctx.strokeStyle='#ffcc29';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+p.w/2,y+bob);ctx.quadraticCurveTo(x+p.w/2-p.face*6,y-8+bob,x+p.w/2-p.face*10,y-6+bob);ctx.stroke()}
  drawHat(x,y+bob);
}
function hills(col,base,amp,k){
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,420);
  const dy=(H*T-VH-camY)*k*.6;
  for(let x=0;x<=VW;x+=20){const w=x+camX*k;ctx.lineTo(x,dy+base-Math.sin(w/110)*amp-Math.sin(w/37)*amp*.2)}
  ctx.lineTo(VW,420);ctx.fill()}
function draw(){
  // الكاميرا بتمشي ورا بندق
  if(state!=='dead'){
  const goal=Math.max(0,Math.min(W*T-VW,p.x+p.w/2-VW*.4));
  camX+=(goal-camX)*.15;if(Math.abs(goal-camX)<.5)camX=goal;
  const gy=Math.max(0,Math.min(H*T-VH,p.y+p.h/2-VH*.55));
  camY+=(gy-camY)*.12;if(Math.abs(gy-camY)<.5)camY=gy}
  ctx.drawImage(bg,0,0);
  hills(TH.h1,300,40,.25);hills(TH.h2,335,26,.5);
  const L=LV[S.lvl],rv=reveal>0;
  const sh=shake/2.5;ctx.save();ctx.translate(-Math.round(camX)+(Math.random()-.5)*sh,-Math.round(camY)+(Math.random()-.5)*sh);
  const c0=Math.max(0,Math.floor(camX/T)-1),c1=Math.min(W,c0+VW/T+3);
  const r0=Math.max(0,Math.floor(camY/T)-1),r1=Math.min(H,r0+VH/T+3);
  for(const o of SW){if(o.pil)pillar(o.x,o.y,o.ay);else gear(o.x,o.y,o.r,o.a);
    // الترس اللي بيجري وراك ليه عينين: نايمة لحد ما يصحى
    if(o.follow&&!o.done){const lx=Math.sign(p.x+p.w/2-o.x)*1.5;for(const e of[-5,5]){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(o.x+e,o.y-1,3.6,0,7);ctx.fill();
      if(o.act){ctx.fillStyle='#e42b2b';ctx.beginPath();ctx.arc(o.x+e+lx,o.y-1,2,0,7);ctx.fill()}else{ctx.fillStyle='#8a96a3';ctx.fillRect(o.x+e-4,o.y-3,8,3)}}}}
  for(const o of CR){const h=o.y-o.top;ctx.fillStyle=TH.tile;ctx.fillRect(o.x,o.top,2*T,h);ctx.fillStyle=TH.inner;ctx.fillRect(o.x+4,o.top,2*T-8,Math.max(0,h-6));
    ctx.fillStyle=TH.spike;ctx.beginPath();for(let i=0;i<6;i++){ctx.moveTo(o.x+i*10,o.y);ctx.lineTo(o.x+i*10+5,o.y+11);ctx.lineTo(o.x+i*10+10,o.y)}ctx.fill()}
  for(const [fc,fr] of FF){const x=fc*T+12,y=(fr+1)*T;ctx.fillStyle=TH.ink;ctx.fillRect(x,y-34,3,34);ctx.fillStyle='#ffcc29';ctx.beginPath();ctx.moveTo(x+3,y-34);ctx.lineTo(x+20,y-28);ctx.lineTo(x+3,y-22);ctx.fill();
    if(rv){ctx.strokeStyle='#e42b2b';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-6,y-36);ctx.lineTo(x+20,y-4);ctx.moveTo(x+20,y-36);ctx.lineTo(x-6,y-4);ctx.stroke()}}
  if(rv){ctx.font='22px sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffcc29';for(const [c,r] of REV)ctx.fillText('⇄',c*T+15,r*T+22);for(const [c,r] of DK)ctx.fillText('💡',c*T+15,r*T+22)}
  for(const [fc,fr] of (L.flags||[])){const on=S.cp&&S.cp.lvl===S.lvl&&S.cp.r<=fr,x=fc*T+12,y=(fr+1)*T;
    ctx.fillStyle=TH.ink;ctx.fillRect(x,y-34,3,34);ctx.fillStyle=on?'#25d366':'#ffcc29';ctx.beginPath();ctx.moveTo(x+3,y-34);ctx.lineTo(x+20,y-28);ctx.lineTo(x+3,y-22);ctx.fill()}
  for(let r=r0;r<r1;r++)for(let c=c0;c<c1;c++){const t=g[r][c];
    if(t==='#'||t==='B'||t==='c')tile(c,r,rv&&t!=='#');
    else if(t==='f'){tile(c,r,rv);if(rv){ctx.globalAlpha=.55;ctx.fillStyle=TH.sky;ctx.fillRect(c*T,r*T,T,T);ctx.globalAlpha=1}}
    else if(t==='d')tile(c,r,rv);
    else if(t==='v')icicle(c,r,rv?'#ffcc29':TH.spike);
    else if(t==='x'&&(shown.has(c+','+r)||rv)){tile(c,r,rv&&!shown.has(c+','+r))}
    else if(t==='^')spikes(c,r);
    else if(t==='k'){spikes(c,r);if(rv){ctx.strokeStyle='#ffcc29';ctx.setLineDash([5,4]);ctx.lineWidth=3;ctx.strokeRect(c*T+2,r*T+10,T-4,T-12);ctx.setLineDash([])}}
    else if(t==='n'){if(!solid(c,r-1)){ctx.fillStyle=TH.tile;ctx.fillRect(c*T,r*T,T,5)}icicle(c,r)}
    else if(t==='j'){tile(c,r,rv);if(rv||sprung.has(c+','+r)){const x=c*T,y=r*T;ctx.strokeStyle='#ffcc29';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+4,y);for(let i=1;i<=4;i++)ctx.lineTo(x+(i%2?T-4:4),y-i*3);ctx.stroke()}}
    else if(t==='h'){if(popped.has(c+','+r))spikes(c,r);else if(rv){ctx.globalAlpha=.6;spikes(c,r,'#ffcc29');ctx.globalAlpha=1}}
  }
  for(const m of MV)if(!m.gone)rockAt(m.x,m.y,m.w,m.look);
  for(const e of ents){if(e.k==='V'){ctx.save();ctx.translate(e.x,e.y);ctx.fillStyle=TH.spike;ctx.beginPath();for(let i=0;i<3;i++){ctx.moveTo(i*10,0);ctx.lineTo(i*10+5,18);ctx.lineTo(i*10+10,0)}ctx.fill();ctx.restore();continue}ctx.save();ctx.translate(e.x,e.y);ctx.fillStyle=TH.tile;ctx.fillRect(0,0,T,T);ctx.fillStyle=TH.inner;ctx.fillRect(3,8,T-6,T-11);ctx.restore()}
  if(rv&&L.alt&&!doorMoved){ctx.globalAlpha=.5;drawDoor(L.alt[0],L.alt[1]);ctx.globalAlpha=1}
  for(const [fc,fr] of (L.fake||[])){drawDoor(fc,fr);if(rv){ctx.strokeStyle='#ffcc29';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(fc*T,fr*T-14);ctx.lineTo(fc*T+30,fr*T+24);ctx.moveTo(fc*T+30,fr*T-14);ctx.lineTo(fc*T,fr*T+24);ctx.stroke()}}
  drawDoor(door.c,door.r);
  if(state==='play'||state==='done')drawPlayer();
  if(p.rev>0&&state==='play'){ctx.fillStyle='#9b6bff';ctx.font='20px sans-serif';ctx.textAlign='center';ctx.fillText('⇄',p.x+p.w/2,p.y-14-(SKIN.hat?14:0))}
  else if(state==='dead'&&timer>8){const cx=p.x+p.w/2,cy=p.y+p.h/2;ctx.save();ctx.translate(cx,cy);ctx.rotate(p.rot);ctx.translate(-cx,-cy);drawPlayer();ctx.restore()}
  for(const q of parts){ctx.fillStyle=q.c||'#25d366';ctx.fillRect(q.x,q.y,5,5)}
  ctx.restore();
  // النور قطع: مافيش غير دايرة صغيرة حوالين بندق
  if(dark&&(state==='play'||state==='dead')){const sx=p.x+p.w/2-Math.round(camX),sy=p.y+p.h/2-Math.round(camY),gr=ctx.createRadialGradient(sx,sy,35,sx,sy,115);
    gr.addColorStop(0,'rgba(4,4,12,0)');gr.addColorStop(1,'rgba(4,4,12,.96)');ctx.fillStyle=gr;ctx.fillRect(0,0,960,420)}
  if(state==='play'&&(darkT>0||p.rev>100)){ctx.textAlign='center';ctx.direction=isAr()?'rtl':'ltr';ctx.font='30px Lalezar, Cairo';ctx.fillStyle='#ffcc29';ctx.fillText(tx(darkT>0?'darkMsg':'revMsg'),480,70)}
  if(redFlash>0){ctx.fillStyle='rgba(228,43,43,'+(redFlash/10*.35)+')';ctx.fillRect(0,0,960,420)}
  // شريط المسافة: فاضل قد إيه على الباب
  if(W>32){let f=Math.min(1,Math.max(0,(p.x+p.w/2)/(door.c*T+15)));
    if(L.F){const fl=Math.max(0,Math.min(L.F-1,Math.round((H-2-(p.y+p.h)/T)/8))),u=fl%2?W-1-(p.x+p.w/2)/T:(p.x+p.w/2)/T;f=Math.min(1,Math.max(0,(fl*W+u)/(L.F*W)))}
    ctx.globalAlpha=.3;ctx.fillStyle=TH.ink;ctx.fillRect(330,14,300,8);ctx.globalAlpha=1;ctx.fillStyle='#25d366';ctx.fillRect(330,14,300*f,8);
    ctx.fillStyle='#ffcc29';ctx.fillRect(624,10,8,16)}
  if(state!=='end'){ctx.textAlign='left';ctx.direction='ltr';ctx.font='22px Lalezar, Cairo';ctx.fillStyle=TH.ink;ctx.fillText('⏱ '+fmtT(S.t),44,30)}
  ctx.textAlign='center';ctx.direction=isAr()?'rtl':'ltr';
  if(intro>0&&state==='play'){ctx.globalAlpha=Math.min(1,intro/30);ctx.fillStyle=TH.sky;ctx.beginPath();ctx.roundRect(250,106,460,96,16);ctx.fill();ctx.fillStyle=TH.ink;ctx.font='40px Lalezar, Cairo';ctx.fillText(tx('lvlTitle',S.lvl+1,isAr()?L.name:NAMES_EN[S.lvl]),480,150);ctx.font='22px Cairo';ctx.fillText(tx('world',isAr()?TH.name:TH.en),480,186);ctx.globalAlpha=1}
  if(state==='dead'){ctx.fillStyle=TH.sky;ctx.beginPath();ctx.roundRect(200,112,560,56,16);ctx.fill();ctx.fillStyle=TH.ink;ctx.font='36px Lalezar, Cairo';ctx.fillText(msg,480,150)}
  if(state==='done'||state==='end'){
    ctx.fillStyle='rgba(61,24,50,.82)';ctx.fillRect(0,0,960,420);ctx.fillStyle='#ffcc29';ctx.font='52px Lalezar, Cairo';
    if(state==='done'){ctx.fillText(tx('cleared',S.deaths[S.lvl]),480,160);ctx.fillStyle=newBest?'#25d366':'#fff';ctx.font='26px Lalezar, Cairo';ctx.fillText(tx('time',fmtT(S.t))+'  '+(newBest?tx('record'):tx('bestWas',fmtT(S.best[S.lvl]))),480,205);ctx.fillStyle='#fff';ctx.font='24px Cairo';ctx.fillText(tx(S.lvl<LV.length-1?'nextKey':'anyKey'),480,250);ctx.fillStyle='#ffcc29';ctx.font='20px Cairo';ctx.fillText(tx('shareNudge'),480,280);
      if(newUnlock){ctx.fillStyle='#25d366';ctx.font='26px Lalezar, Cairo';ctx.fillText(tx('skNew',tx('items')[newUnlock[1]]),480,325)}}
    else{ctx.fillText(tx('gameDone'),480,180);ctx.fillStyle='#fff';ctx.font='26px Cairo';ctx.fillText(tx('gameDoneSub',S.total),480,232);ctx.fillStyle='#ffcc29';ctx.font='22px Cairo';ctx.fillText(tx('shareNudge2'),480,280)}
  }
}

// ---- الواجهة ----
function ui(){
  const d=S.deaths[S.lvl],L=LV[S.lvl];
  $('sLvl').textContent=num(S.lvl+1)+'/'+num(LV.length);$('sDeaths').textContent=num(d);$('sTotal').textContent=num(S.total);$('sBest').textContent=S.best[S.lvl]?fmtT(S.best[S.lvl]):'—';
  $('bHint').disabled=d<5;$('bHint').classList.toggle('glow',d>=5);
  $('bShare').classList.toggle('glow',state==='done'||state==='end');
  $('bReveal').disabled=d<10||reveal>0;$('bReveal').classList.toggle('glow',d>=10);
  const h=$('hint');
  if(state==='end')h.innerHTML=tx('won');
  else if(d<5)h.innerHTML=tx('hintIn',5-d);
  else if(!h.dataset.open||h.dataset.open!=S.lvl+':'+(d>=10?2:1))h.innerHTML=tx('hintReady');
}
// ---- شارك نتيجتك ----
const ASK_URL='https://github.com/asmaanewigy-dev/el-ard-betekdeb/discussions/11';
const GAME_URL='https://asmaanewigy-dev.github.io/el-ard-betekdeb/';
function shareText(){
  const n=S.lvl+1,d=S.deaths[S.lvl];
  let t;
  if(state==='end')t=tx('shareEnd',LV.length,S.total);
  else if(state==='done')t=tx('shareDone',n,d,fmtT(S.t),newBest);
  else t=tx('shareAt',n,LV.length,S.total);
  return t+'\n'+tx('shareTail')+GAME_URL}
function flash(b,txt){const old=b.dataset.label||b.textContent;b.dataset.label=old;b.textContent=txt;clearTimeout(b._t);b._t=setTimeout(()=>{b.textContent=b.dataset.t?tx(b.dataset.t):old},1800)}
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}catch(e){}
  const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();
  let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}
$('bShare').onclick=async()=>{
  const b=$('bShare'),t=shareText();
  // على الموبايل: قايمة المشاركة بتاعة الجهاز (واتساب وغيره)
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({text:t})}catch(e){}cv.focus();return}
  flash(b,tx(await copyText(t)?'copied':'copyFail'));cv.focus()};
$('bHint').onclick=()=>{const d=S.deaths[S.lvl],L=LV[S.lvl],n=d>=10?2:1;$('hint').dataset.open=S.lvl+':'+n;
  $('hint').innerHTML=L.hints.slice(0,n).map((t,i)=>'<strong>'+tx('hintN',i+1)+':</strong> '+t).join('<br>')
    +(n===2?'<br>'+tx('ask',ASK_URL,S.lvl+1):'');cv.focus()};
$('bMute').onclick=()=>{setMute(!muted);au();cv.focus()};
$('bMusic').onclick=()=>{setMusic(!musicOn);au();cv.focus()};
$('bReveal').onclick=()=>{reveal=120;ui();cv.focus()};
$('bRestart').onclick=()=>{S=fresh();$('hint').dataset.open='';save();build();cv.focus()};

// ---- اللوب ----
let last=performance.now(),accT=0;
function loop(now){accT+=Math.min(100,now-last);last=now;while(accT>=1000/60){step();accT-=1000/60}draw();requestAnimationFrame(loop)}
window.claude?.hot?.snapshot?.(()=>S);
setMute(muted);
// تبديل اللغة: بيغيّر كل الكلام والاتجاه، والاختيار بيتحفظ
function applyLang(){
  const de=document.documentElement;de.lang=LANG;de.dir=isAr()?'rtl':'ltr';document.title=tx('title');
  document.querySelectorAll('[data-t]').forEach(e=>{e.innerHTML=tx(e.dataset.t)});
  document.querySelectorAll('[data-t-aria]').forEach(e=>e.setAttribute('aria-label',tx(e.dataset.tAria)));
  const b=$('bLang');b.textContent=isAr()?'English':'عربي';b.lang=isAr()?'en':'ar';
  setMute(muted);setMusic(musicOn);renderSkins();$('hint').dataset.open='';ui()}
// لوحة شكل بندق
const HAT_ICON={'':'—',cap:'🧢',party:'🥳',cowboy:'🤠',wizard:'🧙',crown:'👑',tarboosh:'🎩',halo:'😇'};
function renderSkins(){
  const box=$('skins'),I=tx('items'),btn=(kind,id,i)=>{
    const locked=i>=0&&i>=SKIN.unl,on=kind==='color'?SKIN.color===id:SKIN.hat===id,name=id?I[id]:tx('skNone');
    const face=kind==='color'?'<span class="sw" style="background:'+COLORS[id].body+'"></span>':HAT_ICON[id];
    return '<button data-kind="'+kind+'" data-id="'+id+'" aria-pressed="'+on+'" '+(locked?'disabled ':'')+'title="'+(locked?tx('skLocked',i+1):name)+'" aria-label="'+name+(locked?' — '+tx('skLocked',i+1):'')+'">'+(locked?'🔒':face)+'</button>'};
  const idx=(k,id)=>UNLOCKS.findIndex(u=>u[0]===k&&u[1]===id);
  box.innerHTML='<h3>'+tx('skColors')+'</h3><div class="row">'+Object.keys(COLORS).map(c=>btn('color',c,c==='green'?-1:idx('color',c))).join('')+'</div>'
    +'<h3>'+tx('skHats')+'</h3><div class="row">'+Object.keys(HAT_ICON).map(h=>btn('hat',h,h?idx('hat',h):-1)).join('')+'</div>';
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.kind==='color')SKIN.color=b.dataset.id;else SKIN.hat=b.dataset.id;saveSkin();renderSkins();box.querySelector('[aria-pressed="true"][data-kind="'+b.dataset.kind+'"]')?.focus()})}
$('bSkin').onclick=()=>{const box=$('skins'),open=box.hidden;box.hidden=!open;$('bSkin').setAttribute('aria-expanded',String(open));if(open)renderSkins();else cv.focus()};
$('bLang').onclick=()=>{LANG=isAr()?'en':'ar';try{localStorage.setItem('ardLang',LANG)}catch(e){}applyLang();cv.focus()};
applyLang();
const start=d=>{const f=fix(d);if(f)S=f;build();requestAnimationFrame(loop)};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??null);
}
