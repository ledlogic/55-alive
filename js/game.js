{
const VERSION='2.6.1';
const $v=document.getElementById('ver');if($v)$v.textContent=`55 Alive · version ${VERSION}`;
const RN=['★','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const SU=['♠','♥','♦','♣'];
const NAME_SETS={"random": ["Ada", "Bix", "Cora", "Dex", "Edie", "Finn", "Gus", "Hattie", "George", "Martha", "John", "Abigail", "James", "Dolley", "Abe", "Mary", "Teddy", "Edith", "Franklin", "Eleanor", "Harry", "Bess", "Ike", "Mamie", "Jackie", "Lyndon", "Lady Bird", "Richard", "Pat", "Gerald", "Betty", "Jimmy", "Rosalynn", "Ronald", "Nancy", "Barbara", "Bill", "Hillary", "Laura", "Barack", "Michelle", "Donald", "Melania", "Joe", "Jill", "Floyd", "Harold", "Esther", "Orville", "Jane", "Karl", "Florence", "Iantha", "Wendell", "Al", "Gretchen", "Rudy", "Lola", "Arne", "Susan", "Jesse", "Terry", "Tim", "Mark", "Gwen", "Robert", "Belle", "Gaylord", "Carrie Lee", "Patrick", "Jean", "Lee", "Joyce", "Tony", "Sheila", "Tommy", "Sue Ann", "Scott", "Laurie", "Jim", "Jessica", "Tonette", "Kathy", "Lars", "Ole", "Lena", "Sigrid", "Bjørn", "Astrid", "Knut", "Solveig", "Erik", "Kari", "Gunnar", "Ingrid", "Torvald", "Liv", "Anders", "Marit", "Hans", "Greta", "Fritz", "Liesel", "Klaus", "Heidi", "Otto", "Elke", "Wilhelm", "Hilde", "Dieter", "Ursula", "Gerhard", "Brigitte", "Helmut", "Frieda", "Philip", "Isabel", "Ernst", "Gisela", "Rolf", "Annelise", "Ragnhild", "Torstein", "Ingeborg", "Halvor", "Jan", "Petr", "Pavel", "Tomáš", "Jiří", "Josef", "Václav", "Karel", "Miroslav", "Zdeněk", "Jana", "Marie", "Eva", "Hana", "Lenka", "Kateřina", "Věra", "Alena", "Lucie", "Zuzana", "Oleksandr", "Mykola", "Taras", "Andriy", "Bohdan", "Volodymyr", "Dmytro", "Serhiy", "Yuriy", "Ivan", "Olena", "Oksana", "Nataliya", "Iryna", "Halyna", "Tetiana", "Yulia", "Kateryna", "Svitlana", "Mariya", "João", "Pedro", "Lucas", "Gabriel", "Rafael", "Thiago", "Felipe", "Mateus", "Bruno", "Gustavo", "Ana", "Maria", "Juliana", "Fernanda", "Camila", "Beatriz", "Larissa", "Letícia", "Mariana", "Gabriela", "Venkatesh", "Srinivas", "Ravi", "Suresh", "Ramesh", "Krishna", "Prasad", "Naresh", "Mahesh", "Rajesh", "Lakshmi", "Padma", "Sravani", "Lalitha", "Sirisha", "Swathi", "Anusha", "Bhavani", "Sujatha", "Kavya"], "mn": ["Floyd", "Ada", "Harold", "Esther", "Orville", "Jane", "Karl", "Florence", "Wendell", "Mary", "Al", "Gretchen", "Rudy", "Arne", "Susan", "Jesse", "Terry", "Tim", "Mark", "Gwen"], "wi": ["Robert", "Belle", "Gaylord", "Carrie Lee", "Patrick", "Jean", "Lee", "Joyce", "Tony", "Sheila", "Tommy", "Sue Ann", "Scott", "Laurie", "Jim", "Jessica", "Tonette", "Kathy", "Philip", "Isabel"], "no": ["Lars", "Ole", "Lena", "Sigrid", "Bjørn", "Astrid", "Knut", "Solveig", "Erik", "Kari", "Gunnar", "Ingrid", "Torvald", "Liv", "Anders", "Marit", "Ragnhild", "Torstein", "Ingeborg", "Halvor"], "de": ["Hans", "Greta", "Fritz", "Liesel", "Klaus", "Heidi", "Otto", "Elke", "Wilhelm", "Hilde", "Dieter", "Ursula", "Gerhard", "Brigitte", "Helmut", "Frieda", "Ernst", "Gisela", "Rolf", "Annelise"], "cz": ["Jan", "Petr", "Pavel", "Tomáš", "Jiří", "Josef", "Václav", "Karel", "Miroslav", "Zdeněk", "Jana", "Marie", "Eva", "Hana", "Lenka", "Kateřina", "Věra", "Alena", "Lucie", "Zuzana"], "ua": ["Oleksandr", "Mykola", "Taras", "Andriy", "Bohdan", "Volodymyr", "Dmytro", "Serhiy", "Yuriy", "Ivan", "Olena", "Oksana", "Nataliya", "Iryna", "Halyna", "Tetiana", "Yulia", "Kateryna", "Svitlana", "Mariya"], "br": ["João", "Pedro", "Lucas", "Gabriel", "Rafael", "Thiago", "Felipe", "Mateus", "Bruno", "Gustavo", "Ana", "Maria", "Juliana", "Fernanda", "Camila", "Beatriz", "Larissa", "Letícia", "Mariana", "Gabriela"], "te": ["Venkatesh", "Srinivas", "Ravi", "Suresh", "Ramesh", "Krishna", "Prasad", "Naresh", "Mahesh", "Rajesh", "Lakshmi", "Padma", "Sravani", "Lalitha", "Sirisha", "Swathi", "Anusha", "Bhavani", "Sujatha", "Kavya"]};
const $=id=>document.getElementById(id);
let uid=0,G=null,sel=null,hint=null;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const val=r=>r===1?1:r>=10?10:r;
const isW=(c,wr)=>c.r===0||c.r===wr;
const rankName=r=>({11:'Jacks',12:'Queens',13:'Kings'})[r]||r+'s';
const cardName=c=>c.r===0?'joker':RN[c.r]+SU[c.s];
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]);

function makeDeck(n){const d=[];for(let k=0;k<n;k++){for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({id:uid++,r,s});d.push({id:uid++,r:0,s:-1},{id:uid++,r:0,s:-1})}return shuffle(d)}

// Best way to meld a hand: returns {cost, melds:[{type,cards,wilds,start}], dead:[cards]}
function solve(hand,wr){
  // items carry an effective rank: aces are 1, or 14 once moved to the high end (Q-K-A). No wrapping.
  const nat=hand.filter(c=>!isW(c,wr)).map(card=>({card,r:card.r})).sort((a,b)=>a.r-b.r||a.card.s-b.card.s||a.card.id-b.card.id);
  const wilds=hand.filter(c=>isW(c,wr));
  const memo=new Map();
  function rec(nat,w,formed){
    const key=nat.map(x=>x.card.id+(x.r===14?'h':'')).join(',')+'|'+w+'|'+(formed?1:0);
    if(memo.has(key))return memo.get(key);
    let best;
    if(!nat.length){
      if(w===0)best={cost:0,melds:[],dead:[],extraW:0};
      else if(formed)best={cost:0,melds:[],dead:[],extraW:w};
      else if(w>=3)best={cost:0,melds:[{type:'set',cards:[],w}],dead:[],extraW:0};
      else best={cost:w*val(wr),melds:[],dead:[],extraW:0};
      memo.set(key,best);return best;
    }
    const c=nat[0],rest=nat.slice(1),suit=c.card.s;
    const sub=rec(rest,w,formed);
    best={cost:sub.cost+val(c.card.r),melds:sub.melds,dead:[c.card,...sub.dead],extraW:sub.extraW};
    const tryM=(m,remaining,wl)=>{const s=rec(remaining,wl,true);if(s.cost<best.cost)best={cost:s.cost,melds:[m,...s.melds],dead:s.dead,extraW:s.extraW}};
    // an ace can wait at the high end for a Q-K-A run
    if(c.r===1&&rest.some(x=>x.card.s===suit&&x.r>=2&&x.r<=13&&13-x.r<=w)){
      const s=rec([...rest,{card:c.card,r:14}],w,formed);
      if(s.cost<best.cost)best=s;
    }
    // Sets: try every mix of suits from the other cards of this rank, since which suits stay behind matters for runs
    const same=rest.filter(x=>x.card.r===c.card.r);
    const bySuit=[0,1,2,3].map(su=>same.filter(x=>x.card.s===su));
    const pick=(su,chosen)=>{
      if(best.cost===0)return;
      if(su===4){
        const j=chosen.length,u=Math.max(0,2-j);if(u>w)return;
        const take=new Set(chosen);
        tryM({type:'set',cards:[c.card,...chosen.map(x=>x.card)],w:u},rest.filter(x=>!take.has(x)),w-u);
        return;
      }
      for(let k=0;k<=bySuit[su].length;k++)pick(su+1,[...chosen,...bySuit[su].slice(0,k)]);
    };
    pick(0,[]);
    for(let lead=0;lead<=Math.min(w,c.r-1)&&best.cost>0;lead++){
      const ext=(rank,remaining,wl,len,cards,wu)=>{
        if(len>=3)tryM({type:'run',cards,w:wu,start:c.r-lead},remaining,wl);
        if(rank>14||best.cost===0)return;
        const i=remaining.findIndex(x=>x.r===rank&&x.card.s===suit);
        if(i>=0)ext(rank+1,remaining.filter((_,k)=>k!==i),wl,len+1,[...cards,remaining[i].card],wu);
        if(wl>0)ext(rank+1,remaining,wl-1,len+1,cards,wu+1);
      };
      ext(c.r+1,rest,w-lead,1+lead,[c.card],lead);
    }
    memo.set(key,best);return best;
  }
  const r=rec(nat,wilds.length,false);
  let wi=0;
  const melds=r.melds.map(m=>({type:m.type,start:m.start,cards:[...m.cards],wilds:wilds.slice(wi,wi+=m.w)}));
  if(r.extraW&&melds.length){
    // spare wilds go to a set if there is one, otherwise to a run that still has room (a run can span at most 14 ranks)
    const tgt=melds.find(m=>m.type==='set')||melds.find(m=>m.cards.length+m.wilds.length+r.extraW<=14)||melds[0];
    tgt.wilds.push(...wilds.slice(wi,wi+r.extraW));wi+=r.extraW}
  return {cost:r.cost,melds,dead:[...r.dead,...wilds.slice(wi)]};
}
function meldOrder(m){
  if(m.type!=='run')return[...m.cards,...m.wilds];
  // ace is high unless the run starts at 1; wilds fill gaps, then extend upward to A, then downward (no wrapping)
  const rk=c=>c.r===1?(m.start===1?1:14):c.r;
  const total=m.cards.length+m.wilds.length,ranks=m.cards.map(rk);
  const lo=ranks.length?Math.min(...ranks):m.start;
  const start=Math.max(1,Math.min(lo,15-total));
  const ws=[...m.wilds],out=[];
  for(let r=start;out.length<total&&r<=14;r++){const n=m.cards.find(c=>rk(c)===r);out.push(n||ws.shift())}
  return out.concat(ws).filter(Boolean);
}
function options(hand,wr){
  return hand.map(card=>({card,cost:solve(hand.filter(c=>c!==card),wr).cost}))
    .sort((a,b)=>a.cost-b.cost||(isW(a.card,wr)-isW(b.card,wr))||val(b.card.r)-val(a.card.r));
}

function log(t){const li=document.createElement('li');li.textContent=t;$('log').prepend(li)}
function drawPile(){if(!G.deck.length){const top=G.discard.pop();G.deck=shuffle(G.discard);G.discard=[top];log('The discards are shuffled into a new pile.')}return G.deck.pop()}

function newGame(opps,diff,names){
  const ps=[{name:'You',ai:false},...shuffle([...(NAME_SETS[names]||NAME_SETS.random)]).slice(0,opps).map(n=>({name:n,ai:true}))];
  ps.forEach(p=>{p.total=0;p.scores=[];p.hand=[];p.out=false});
  const styles=['normal','easy','chaotic'];
  ps.forEach(p=>{if(p.ai)p.style=diff==='mixed'?styles[Math.random()*3|0]:diff});
  G={players:ps,decks:ps.length>=7?3:2,diff,n:3,dealer:Math.random()*ps.length|0};
  $('log').innerHTML='';
  log(`New game with ${ps.length} players and ${G.decks} decks.`);
  closeModal();startRound();
}
function startRound(){
  G.wr=G.n;G.deck=makeDeck(G.decks);
  G.players.forEach(p=>{p.hand=G.deck.splice(0,G.n);p.out=false});
  G.discard=[G.deck.pop()];G.outBy=null;G.finalLeft=0;G.drawn=null;
  G.turn=(G.dealer+1)%G.players.length;
  log(`${G.players[G.dealer].name==='You'?'You deal':G.players[G.dealer].name+' deals'} ${G.n} cards each. ${rankName(G.wr)} and jokers are wild.`);
  nextTurn();
}
function nextTurn(){
  sel=null;hint=null;
  const p=G.players[G.turn];
  if(p.ai){G.phase='ai';render();const g=G,t=G.turn;setTimeout(()=>{if(G===g&&G.phase==='ai'&&G.turn===t)aiTurn()},G.outBy===null?650:800)}
  else{G.phase=G.outBy===null?'draw':'final';
    if(G.phase==='final'){G.autoIn=3;const g=G,t=G.turn;const iv=setInterval(()=>{
      if(G!==g||G.phase!=='final'||G.turn!==t){clearInterval(iv);return}
      if(--G.autoIn<=0){clearInterval(iv);humanDraw(false,true)}else render()},1000)}
    render()}
}
function aiTurn(){
  const p=G.players[G.turn],wr=G.wr,easy=p.style==='easy',chaos=p.style==='chaotic';let oops='';
  let how;
  if(G.outBy===null){
    const cur=solve(p.hand,wr).cost,top=G.discard[G.discard.length-1];
    const t=options([...p.hand,top],wr)[0];
    let take=t.cost<cur&&t.card!==top&&!(easy&&Math.random()<.4);
    if(chaos&&Math.random()<.35)take=Math.random()<.5;
    if(take){G.discard.pop();p.hand.push(top);how=`takes the ${cardName(top)}`}
    else{p.hand.push(drawPile());how='draws'}
  }else{p.hand.push(drawPile());how='draws a last card'}
  const opts=options(p.hand,wr);let pick=opts[0];
  if(easy&&pick.cost>0&&Math.random()<.35){const ok=opts.filter(o=>o.cost<=pick.cost+6&&!isW(o.card,wr));pick=ok[Math.random()*ok.length|0]||pick}
  if(chaos&&!(pick.cost===0&&Math.random()<.8)){
    const wl=opts.filter(o=>isW(o.card,wr)),r=Math.random();
    if(wl.length&&r<.12){pick=wl[Math.random()*wl.length|0];oops=' Oops, that was wild!'}
    else if(r<.42){pick=opts[Math.random()*opts.length|0];if(isW(pick.card,wr))oops=' Oops, that was wild!'}
  }
  p.hand=p.hand.filter(c=>c!==pick.card);G.discard.push(pick.card);
  log(`${p.name} ${how} and throws the ${cardName(pick.card)}.${oops}`);
  endTurn(G.turn,G.outBy===null&&solve(p.hand,wr).cost===0);
}
function endTurn(i,wentOut){
  if(wentOut){G.outBy=i;G.finalLeft=G.players.length-1;G.players[i].out=true;log(`${i===0?'You go':G.players[i].name+' goes'} out! Everyone else gets one last draw.`)}
  else if(G.outBy!==null)G.finalLeft--;
  if(G.outBy!==null&&G.finalLeft<=0){G.phase='done';render();const g=G;setTimeout(()=>{if(G===g)endRound()},600);return}
  G.turn=(i+1)%G.players.length;nextTurn();
}
function humanDraw(fromDiscard,auto){
  const me=G.players[0];
  if(fromDiscard){if(G.phase!=='draw')return;G.drawn=G.discard.pop();G.myHow=`take the ${cardName(G.drawn)}`}
  else{if(G.phase!=='draw'&&G.phase!=='final')return;G.drawn=drawPile();G.myHow=G.phase==='final'?(auto?'are dealt a last card automatically':'draw a last card'):'draw'}
  me.hand.push(G.drawn);G.phase=G.phase==='draw'?'discard':'finalDiscard';sel=null;hint=null;render();
}
function humanDiscard(){
  if(sel===null||(G.phase!=='discard'&&G.phase!=='finalDiscard'))return;
  const me=G.players[0],card=me.hand.find(c=>c.id===sel);if(!card)return;
  const final=G.phase==='finalDiscard';
  me.hand=me.hand.filter(c=>c!==card);G.discard.push(card);G.drawn=null;
  log(`You ${G.myHow||'draw'} and throw the ${cardName(card)}.`);
  endTurn(0,!final&&solve(me.hand,G.wr).cost===0);
}
function showHint(){
  const me=G.players[0];
  if(G.phase==='draw'){
    const cur=solve(me.hand,G.wr).cost,top=G.discard[G.discard.length-1],t=options([...me.hand,top],G.wr)[0];
    hint=t.cost<cur&&t.card!==top?`Take the ${cardName(top)}: it cuts you to ${t.cost} points.`:`The ${cardName(top)} doesn't help. Draw from the pile.`;
  }else if(G.phase==='discard'||G.phase==='finalDiscard'){
    const o=options(me.hand,G.wr)[0];sel=o.card.id;hint=`Throw the ${cardName(o.card)}.`;
  }else if(G.phase==='final')hint='Draw from the pile, it is your only choice.';
  render();
}
function endRound(){
  G.players.forEach((p,i)=>{const pts=i===G.outBy?0:solve(p.hand,G.wr).cost;p.last=pts;p.scores.push(pts);p.total+=pts});
  log(`Round ${G.n-2} scores: `+[...G.players].sort((a,b)=>a.last-b.last||a.total-b.total).map(p=>`${p.name} ${p.out?'out, 0':'+'+p.last} (total ${p.total})`).join(', ')+'.');
  const rows=G.players.map((p,i)=>`<div class="res"><div class="hd"><b>${esc(p.name)}</b>${i===G.outBy?' <span class="chip out">out</span>':''}</div><div class="mini">${handHTML(p.hand,false)}</div><div class="pts">+${p.last}<small>total ${p.total}</small></div></div>`).join('');
  const last=G.n===13;
  let head=`<h2>Round ${G.n-2} scored</h2><p>${G.players[G.outBy].name==='You'?'You went':esc(G.players[G.outBy].name)+' went'} out with ${G.n} cards. Unmelded cards count against each player.</p>`;
  if(last){
    const st=[...G.players].sort((a,b)=>a.total-b.total);
    head=`<h2>${st[0].ai?esc(st[0].name)+' wins':'You win!'}</h2><p>Final scores, lowest wins: ${st.map(p=>`${esc(p.name)} ${p.total}`).join(', ')}.</p>`;
    if(!G.saved){G.saved=true;const me=G.players[0];
      saveGame({t:Date.now(),v:VERSION,n:G.players.length,diff:G.diff,score:me.total,place:1+st.filter(p=>p.total<me.total).length,won:st[0].total===me.total,winner:st[0].ai?st[0].name:'You',best:st[0].total});}
  }
  G.dealer=(G.dealer+1)%G.players.length;G.n++;
  openModal(head+rows+`<div class="row"><button class="btn primary" id="goNext" type="button">${last?'Play again':`Deal round ${G.n-2}: ${G.n} cards, ${rankName(G.n)} wild`}</button><button class="btn" id="goScores" type="button">Score sheet</button></div>`);
  $('goNext').onclick=()=>{if(last)setup();else{closeModal();startRound()}};
  $('goScores').onclick=scores;
}

function cardHTML(c,o={}){
  const w=isW(c,G.wr),red=c.s===1||c.s===2;
  const cls=['card',red?'red':'',c.r===0?'jkr':'',w?'wild':'',o.sel?'sel':'',o.isNew?'new':''].join(' ');
  const face=c.r===0?`<span class="cr">★</span><span class="pip jk">JOKER</span>`:`<span class="cr">${RN[c.r]}<br>${SU[c.s]}</span><span class="pip">${SU[c.s]}</span>`;
  const tag=o.btn?'button':'div';
  return `<${tag} class="${cls}"${o.btn?` type="button" data-id="${c.id}" aria-label="${cardName(c)}${w?', wild':''}"`:''}>${face}${w?'<span class="wtag">wild</span>':''}</${tag}>`;
}
function handHTML(hand,live){
  const opt=c=>({btn:live,sel:live&&c.id===sel,isNew:live&&G.drawn&&c.id===G.drawn.id});
  const sortS=a=>[...a].sort((x,y)=>(isW(x,G.wr)-isW(y,G.wr))||x.s-y.s||x.r-y.r);
  if(live&&!$('showMelds').checked)return `<div class="grp"><div class="cards">${sortS(hand).map(c=>cardHTML(c,opt(c))).join('')}</div></div>`;
  const s=solve(hand,G.wr);
  const g=s.melds.map(m=>`<div class="grp meld"><div class="cards">${meldOrder(m).map(c=>cardHTML(c,opt(c))).join('')}</div><span class="lab">${m.type==='run'?'Run':'Set'}</span></div>`);
  if(s.dead.length)g.push(`<div class="grp"><div class="cards">${sortS(s.dead).map(c=>cardHTML(c,opt(c))).join('')}</div><span class="lab">Unmelded · ${s.cost}</span></div>`);
  return g.join('')||'<span class="lab">No cards</span>';
}
function render(){
  if(!G)return;
  const me=G.players[0],ph=G.phase,P=G.players.length;
  $('roundInfo').textContent=`Round ${G.n-2} of 11 · ${G.n} cards · ${rankName(G.wr)} and jokers wild`;
  $('opps').innerHTML=G.players.slice(1).map((p,k)=>{const i=k+1;return `<div class="seat${G.turn===i&&ph!=='done'?' on':''}"><div class="nm">${esc(p.name)}${G.dealer===i?' <span class="chip">dealer</span>':''}${p.style==='chaotic'?' <span class="chip chaos">chaotic</span>':''}${p.out?' <span class="chip out">out</span>':''}</div><div class="backs" aria-label="${p.hand.length} cards">${'<i></i>'.repeat(p.hand.length)}</div><div class="sc">${p.hand.length} cards · total ${p.total}</div></div>`}).join('');
  const deckOk=ph==='draw'||ph==='final',discOk=ph==='draw';
  $('deckBtn').className='pilebtn back'+(deckOk?' ready':'');$('deckBtn').disabled=!deckOk;
  $('deckCount').textContent=`Pile · ${G.deck.length}`;
  const top=G.discard[G.discard.length-1];
  $('discBtn').innerHTML=top?cardHTML(top):'';$('discBtn').className='pilebtn'+(top?'':' empty')+(G.discard.length>1?' stack':'')+(discOk&&top?' ready':'');$('discBtn').disabled=!(discOk&&top);
  const selCard=me.hand.find(c=>c.id===sel);
  let st='';
  if(ph==='draw')st='Your turn. Draw from the pile or take the discard.';
  else if(ph==='discard'||ph==='finalDiscard'){
    if(selCard){const left=solve(me.hand.filter(c=>c!==selCard),G.wr).cost;st=ph==='discard'&&left===0?`Throw the ${cardName(selCard)} and you go out!`:`Throwing the ${cardName(selCard)} leaves ${left} points. Tap it again to throw.`}
    else st=ph==='discard'?'Pick a card to throw away.':'Last card. Throw one, and what is left will be scored.';
  }
  else if(ph==='final')st=`${G.players[G.outBy].name} went out. Drawing your last card in ${G.autoIn}… (or tap the pile).`;
  else if(ph==='ai')st=`${G.players[G.turn].name} is playing…`;
  else if(ph==='done')st='Round over. Counting cards…';
  $('status').textContent=hint||st;
  $('myTotal').textContent=me.total;$('myOut').hidden=!me.out;$('myDealer').hidden=G.dealer!==0;$('myDead').textContent=solve(me.hand,G.wr).cost;
  $('hand').innerHTML=handHTML(me.hand,true);
  $('discardBtn').disabled=!(selCard&&(ph==='discard'||ph==='finalDiscard'));
  $('hintBtn').disabled=!['draw','discard','finalDiscard','final'].includes(ph);
}
// 0 = green, 1 = red, through yellow
const heat=t=>{const h=Math.round(125*(1-t));return `background:light-dark(hsl(${h} 72% 80%),hsl(${h} 55% 27%))`};
const ord=k=>k+(k%100>=11&&k%100<=13?'th':({1:'st',2:'nd',3:'rd'})[k%10]||'th');
function scores(){
  if(!G)return;
  const ps=G.players,rounds=ps[0].scores.length,low=Math.min(...ps.map(p=>p.total)),high=Math.max(...ps.map(p=>p.total));
  let body='';for(let r=0;r<rounds;r++){const hi=Math.max(...ps.map(p=>p.scores[r]));body+=`<tr><td>Round ${r+1} (${r+3} cards)</td>${ps.map(p=>`<td style="${heat(hi?p.scores[r]/hi:0)}">${p.scores[r]}</td>`).join('')}</tr>`}
  if(!rounds)body=`<tr><td colspan="${ps.length+1}">No rounds scored yet.</td></tr>`;
  openModal(`<h2>Score sheet</h2><p>Lowest total wins after the 13-card round. Green is a zero or the lowest score, red is the highest.</p><div class="scroll"><table class="sc"><thead><tr><th>Round</th>${ps.map(p=>`<th>${esc(p.name)}</th>`).join('')}</tr></thead><tbody>${body}</tbody><tfoot><tr><td>Total</td>${ps.map(p=>`<td style="${rounds?heat(high>low?(p.total-low)/(high-low):0):''}">${p.total}</td>`).join('')}</tr>${rounds?`<tr><td>Place</td>${ps.map(p=>{const k=1+ps.filter(q=>q.total<p.total).length,tie=ps.filter(q=>q.total===p.total).length>1;return `<td style="${heat(high>low?(p.total-low)/(high-low):0)}">${tie?'T-':''}${ord(k)}</td>`}).join('')}</tr>`:''}</tfoot></table></div><div class="row"><button class="btn primary" id="closeSc" type="button">Back to the table</button></div>`);
  $('closeSc').onclick=backToTable;
}
function setup(){
  let o=5,d='normal',nm='random';try{o=+(localStorage.getItem('55a-opps')||5);d=localStorage.getItem('55a-diff')||'normal';nm=localStorage.getItem('55a-names')||'random'}catch(e){}
  openModal(`<h2>55 Alive</h2><p class="ver">Version ${VERSION}</p><p>Eleven rounds, from 3 cards up to 13. Each round the card matching the hand size is wild, along with the jokers. Make runs and sets, go out, and keep your leftover points low.</p>
  <div class="row"><label class="field">Computer players<select id="oppSel">${[1,2,3,4,5,6,7,8].map(n=>`<option${n===o?' selected':''}>${n}</option>`).join('')}</select></label>
  <label class="field">Opponents play<select id="diffSel"><option value="normal"${d==='normal'?' selected':''}>Sharp</option><option value="easy"${d==='easy'?' selected':''}>Casual</option><option value="chaotic"${d==='chaotic'?' selected':''}>Chaotic</option><option value="mixed"${d==='mixed'?' selected':''}>Mixed</option></select></label>
  <label class="field">Names<select id="nameSel">${[['random','Random'],['br','Brazilian'],['cz','Czech'],['de','German'],['mn','Minnesota'],['no','Norwegian'],['te','Telugu'],['ua','Ukrainian'],['wi','Wisconsin']].map(([v,t])=>`<option value="${v}"${v===nm?' selected':''}>${t}</option>`).join('')}</select></label>
  <button class="btn primary" id="startBtn" type="button">Deal</button><button class="btn" id="splashHist" type="button">History</button></div>
  <details class="types"><summary><b>Player types</b></summary><dl>
  <div><dt>Sharp</dt><dd>Always makes the best play. Takes the discard only when it helps, and throws the card that leaves the fewest points.</dd></div>
  <div><dt>Casual</dt><dd>Plays well, but sometimes passes up a useful discard or throws a so-so card. Never throws a wild.</dd></div>
  <div><dt>Chaotic <span class="chip chaos">chaotic</span></dt><dd>Often grabs or throws at random, may toss a wild or joker by accident, and sometimes doesn't go out when it could. Marked with an orange badge at the table.</dd></div>
  <div><dt>Mixed</dt><dd>Each computer player is Sharp, Casual or Chaotic at random, so you never quite know who you're up against.</dd></div>
  </dl></details>
  <details class="types"><summary><b>Name sets</b></summary><dl>
  <div><dt>Random</dt><dd>Everyone below, plus presidents and first ladies and a few made-up names, all shuffled together.</dd></div>
  <div><dt>Brazilian</dt><dd>Popular Brazilian first names, like João, Thiago, Gustavo, Fernanda and Letícia.</dd></div>
  <div><dt>Czech</dt><dd>Classic Czech first names, like Jan, Václav, Zdeněk, Kateřina and Věra.</dd></div>
  <div><dt>German</dt><dd>Classic German first names, like Hans, Greta, Fritz, Liesel and Helmut.</dd></div>
  <div><dt>Minnesota</dt><dd>First names of Minnesota governors and first ladies, like Orville, Gretchen, Rudy, Arne and Gwen.</dd></div>
  <div><dt>Norwegian</dt><dd>Classic Norwegian first names, like Lars, Ole, Sigrid, Bjørn and Solveig.</dd></div>
  <div><dt>Telugu</dt><dd>Common Telugu first names from Andhra Pradesh and Telangana, like Venkatesh, Srinivas, Lakshmi, Sravani and Swathi.</dd></div>
  <div><dt>Ukrainian</dt><dd>Classic Ukrainian first names, like Taras, Bohdan, Mykola, Oksana and Halyna.</dd></div>
  <div><dt>Wisconsin</dt><dd>First names of Wisconsin governors and first ladies, like Gaylord, Carrie Lee, Tommy, Tonette and Kathy.</dd></div>
  </dl></details>
  <details class="rules"><summary><b>House rules</b></summary><ul>
  <li>Use two decks with jokers. Seven or more players add a third deck so the 13-card round can be dealt.</li>
  <li>Melds are runs of 3 or more in one suit, or 3 or more of the same rank.</li>
  <li>In a run an ace can be low (A-2-3) or high (Q-K-A), but can't wrap around (K-A-2).</li>
  <li>Cards left outside melds (stranded) score against you.</li>
  <li>Aces score as 1 point.</li>
  <li>Face cards score 10 points.</li>
  <li>A stranded wild or joker counts as the wild rank. A stranded wild or joker is worth 3 points in the 3-card round. It's worth 4 in the 4-card round, and so on up to 10. In the jack, queen and king rounds it's 10, since face cards score 10.</li>
  <li>On your turn take the top discard or draw from the pile, then throw one card away to the discard pile.</li>
  <li>You go out when every card left after your throw is in a meld. Everyone else then draws one last card from the pile only, and throws one.</li>
  <li>Lowest total wins.</li></ul></details>
  <details class="types"><summary><b>Original rule sheet</b></summary><img class="sheetimg" src="img/rules.jpg" alt="Handwritten 55 Alive rule sheet: two decks with jokers, hands from 3 to 13 cards with the matching card wild, runs or sets of 3 or more, others draw one card after someone goes out, face cards count ten, joker same as wild card, ace counts 1." loading="lazy"></details>`,true);
  $('splashHist').onclick=showHistory;
  $('startBtn').onclick=()=>{const n=+$('oppSel').value,df=$('diffSel').value,nm=$('nameSel').value;try{localStorage.setItem('55a-opps',n);localStorage.setItem('55a-diff',df);localStorage.setItem('55a-names',nm)}catch(e){}newGame(n,df,nm)};
}
function loadHist(){try{const h=JSON.parse(localStorage.getItem('55a-history')||'[]');return Array.isArray(h)?h:[]}catch(e){return[]}}
function saveGame(g){try{const h=loadHist();h.unshift(g);localStorage.setItem('55a-history',JSON.stringify(h.slice(0,500)))}catch(e){}}
function showHistory(){
  const all=loadHist(),h=all.filter(g=>g.v===VERSION),n=h.length,older=all.length-n;
  const avg=a=>a.length?(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1):'–';
  const wins=h.filter(g=>g.won).length;
  const best=n?Math.min(...h.map(g=>+g.score)):'–';
  const counts=[...new Set(h.map(g=>+g.n))].sort((a,b)=>a-b);
  const byN=counts.map(k=>{const s=h.filter(g=>+g.n===k);return `<tr><td>${k} players</td><td>${s.length}</td><td>${s.filter(g=>g.won).length}</td><td>${avg(s.map(g=>+g.score))}</td><td>${Math.min(...s.map(g=>+g.score))}</td></tr>`}).join('');
  const recent=all.slice(0,15).map(g=>`<tr><td>${esc(new Date(+g.t).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}))}</td><td>${esc(g.v||'before 2.3.0')}</td><td>${+g.n}</td><td>${({easy:'Casual',chaotic:'Chaotic',mixed:'Mixed'})[g.diff]||'Sharp'}</td><td>${+g.score}</td><td>${+g.place} of ${+g.n}</td><td>${esc(g.winner)}${g.winner==='You'?'':' ('+(+g.best)+')'}</td></tr>`).join('');
  const stats=n?`<p>Version ${VERSION}: ${n} game${n===1?'':'s'} finished in this browser. ${wins} win${wins===1?'':'s'} (${Math.round(wins/n*100)}%), average score ${avg(h.map(g=>+g.score))}, best game ${best}, average place ${avg(h.map(g=>+g.place))}.</p>
  <div class="scroll"><table class="sc"><thead><tr><th>Table size</th><th>Games</th><th>Wins</th><th>Avg score</th><th>Best</th></tr></thead><tbody>${byN}</tbody></table></div>`
  :`<p>No games finished in version ${VERSION} yet. Stats start fresh with each new version.</p>`;
  const note=older?`<p class="ver">Stats count version ${VERSION} only. ${older} game${older===1?'':'s'} from earlier versions ${older===1?'is':'are'} still listed below.</p>`:'';
  openModal(`<h2>Your history</h2>${all.length?`${stats}${note}
  <p style="margin-top:18px"><b>Recent games</b></p>
  <div class="scroll"><table class="sc"><thead><tr><th>Date</th><th>Version</th><th>Players</th><th>Opponents</th><th>You</th><th>Place</th><th>Winner</th></tr></thead><tbody>${recent}</tbody></table></div>`:'<p>No finished games yet. Your results are saved here, in this browser, after each full game.</p>'}
  <div class="row"><button class="btn primary" id="closeH" type="button">Back to the table</button>${all.length?'<button class="btn" id="clearH" type="button">Clear history</button>':''}</div>`);
  $('closeH').onclick=backToTable;
  const c=$('clearH');if(c)c.onclick=()=>{if(c.dataset.sure){try{localStorage.removeItem('55a-history')}catch(e){}showHistory()}else{c.dataset.sure=1;c.textContent='Tap again to erase all history'}};
}
function backToTable(){if(!G||G.n>13)setup();else if(G.phase==='done'&&G.players[0].scores.length===G.n-3){closeModal();startRound()}else closeModal()}
function openModal(h,splash){document.body.classList.toggle('splash',!!splash||!G);$('sheet').innerHTML=h;$('modal').hidden=false;const b=$('sheet').querySelector('.btn.primary');if(b)b.focus()}
function closeModal(){$('modal').hidden=true;document.body.classList.remove('splash')}

$('deckBtn').onclick=()=>humanDraw(false);
$('discBtn').onclick=()=>humanDraw(true);
$('discardBtn').onclick=humanDiscard;
$('hintBtn').onclick=showHint;
$('showMelds').onchange=render;
$('scoresBtn').onclick=scores;
$('histBtn').onclick=showHistory;
$('newBtn').onclick=setup;
$('hand').onclick=e=>{
  const b=e.target.closest('button[data-id]');if(!b||!G)return;
  if(G.phase!=='discard'&&G.phase!=='finalDiscard')return;
  const id=+b.dataset.id;hint=null;
  if(sel===id)humanDiscard();else{sel=id;render()}
};
setup();
}
