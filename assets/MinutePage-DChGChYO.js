import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ar as t,C as n,G as r,Gn as i,In as a,Kr as o,Mt as s,Nt as c,Qi as l,Qr as ee,S as u,Tr as d,Vn as f,Wi as p,Wr as m,Y as h,Zr as g,Zt as _,_ as v,a as y,aa as b,b as x,c as S,ci as C,cn as w,d as T,di as E,f as D,g as te,h as O,hr as k,i as A,ia as j,jr as M,jt as N,l as P,li as F,m as I,mn as L,n as ne,na as R,o as z,oa as B,oi as V,on as H,p as U,pn as re,s as ie,si as ae,sn as oe,ta as se,u as ce,ur as W,v as le,x as ue,y as de}from"./index-De0jeOXx.js";import{n as fe}from"./ChallengesPage-BofUyo81.js";var G=e(B(),1),pe=e=>!Number.isInteger(e)||e<1||e>60?null:e===60?`start`:e>10?`tap`:e%2==0?`light`:`medium`,me=(e,t)=>e.winners.length?e.winners.includes(t)?e.winners.length>1?`tie`:`win`:`loss`:`none`,he=e=>e===`none`?null:e===`loss`||e===`tie`?e:`win`,ge=1,_e=1e4,K=6e4,ve=864e5,q=252e5,ye=l.slice(0,5),be={id:`accelerate`,label:`Accelerate`,description:`Make every generator deliver faster.`,type:`clock`},xe=e=>{let t=ye.slice(0,e.profile.units.length),n=t.map(e=>({id:e.id,tier:e,type:`block`,label:`Buy ${e.symbol}`,description:`Buy the rest of this level.`})),r=t.map(e=>({id:`speed:${e.id}`,tier:e,type:`speed`,label:`${e.symbol} speed`,description:`Spend generators to speed up this tier.`})),i=t.map(e=>({id:`one:${e.id}`,tier:e,type:`single`,label:`+1 ${e.symbol}`,description:`Buy one generator instead of a full level.`}));return[...n,be,...r,...i].slice(0,10)},Se=[{name:`Chain reaction`,production:48,clockSpeedPower:1,costMultiplier:1,startBytes:22e5,units:[28,14,1],levels:[2,1,0],progress:[4,2,1],resets:2,clock:2},{name:`Clock rush`,production:32,clockSpeedPower:4,costMultiplier:1,startBytes:65e4,units:[48,15,0],levels:[2,1,0],progress:[3,5,0],resets:1,clock:3,overclock:5},{name:`Bulk order`,production:56,clockSpeedPower:2,costMultiplier:.125,startBytes:12e7,units:[40,16,6,0],levels:[3,1,0,0],progress:[4,5,6,0],resets:3,clock:3},{name:`Heavy output`,production:96,clockSpeedPower:1.5,costMultiplier:1,startBytes:35e8,units:[80,38,20,1,0],levels:[4,3,2,0,0],progress:[2,2,3,1,0],resets:4,clock:4,overclock:5}],Ce=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>16,0x85ebca6b),(t^t>>>13)>>>0},we=e=>{let t=Math.floor((e-q)/ve)*ve+q;return{day:new Date(t).toISOString().slice(0,10),startAt:t,endAt:t+ve}},Te=e=>{let t=Ce(`minute-to-win-it:v${ge}:${e}`),n=Se[t%Se.length],r=90+(t>>>9)%21,i=ye.filter((e,t)=>n.units[t+1]>0),a=i[(t>>>3)%i.length],o=[{kind:`balance`,label:`Peak balance`,measure:`bytes`},{kind:`production`,label:`Most Bytes produced`,measure:`bytes`}];return a&&o.push({kind:`tier`,label:`Most ${a.symbol} generators`,measure:`count`,tierId:a.id}),{profile:{...n,startBytes:Math.round(n.startBytes*r/100),units:n.units.map((e,r)=>e+(r<n.units.length-1?(t>>>r*4+5)%Math.max(1,Math.ceil(e/7)):0)),progress:n.progress.map((e,r)=>r<n.progress.length-1?(e+(t>>>r*4+2)%3)%8:e)},objective:o[(t>>>16)%o.length]}},Ee=e=>{let t=we(e);return{...t,id:`practice-${t.day}`,...Te(t.day)}},De=e=>({id:`match-v5-${e}`,...Te(e)}),J=e=>e.resources[p],Oe=({profile:e})=>{let t=re();t.runLevers={production:e.production,costMultiplier:e.costMultiplier,clockSpeedPower:e.clockSpeedPower},t.resources[p]=e.startBytes*8,t.globalTickspeedMultiplier=e.clock,t.scaleUpCount=e.resets,t.scaleUpTargetTierIndex=Math.min(e.resets,e.units.length-1),e.overclock&&(t.overclockCount=1,t.overclockLastClaimCompletedLevels=e.overclock);for(let[n,r]of ye.slice(0,e.units.length).entries()){let i=m(t);t.purchased[r.id]=e.levels[n]*i+e.progress[n],t.owned[r.id]=Math.max(e.units[n],t.purchased[r.id]),t.resources[r.id]=t.owned[r.id],t.purchaseLevels[r.id]=e.levels[n]+1,t.purchaseLevelProgress[r.id]=e.progress[n],t.scaleUpTierCounts[r.id]=Math.max(0,e.resets-n),t.everUnlockedTierIds[r.id]=!0}if(e.units.at(-1)===0&&e.levels.at(-1)===0){let n=ye[e.units.length-2];t.purchaseLevels[n.id]<3&&(t.purchaseLevels[n.id]=3,t.purchased[n.id]=2*m(t)+t.purchaseLevelProgress[n.id],t.owned[n.id]=Math.max(t.owned[n.id],t.purchased[n.id]),t.resources[n.id]=t.owned[n.id])}return t},ke=(e,t,n)=>{switch(e.kind){case`tier`:return t.owned[e.tierId]??0;case`production`:return n;default:return J(t)}},Ae=(e,t)=>{let n=Oe(e);return{problem:e,game:n,production:0,score:ke(e.objective,n,0),startedAt:t,step:0,remaining:10,peak:J(n),finished:!1}},je=(e,t)=>Math.max(0,Math.min(K,K-(t-e.startedAt))),Me=(e,t)=>{if(e.finished)return e;let n=Math.floor((K-je(e,t))/250);if(n<=e.step)return e;let{game:r,peak:i,step:a,score:o,production:s}=e;for(;a<n;){let t=J(r);r=M(.25)(r),s+=Math.max(0,J(r)-t),o=Math.max(o,ke(e.problem.objective,r,s)),i=Math.max(i,J(r)),a++}return{...e,game:r,peak:i,score:o,production:s,step:a,finished:a===K/250}},Ne=e=>({accelerateLevel:e.game.globalTickspeedMultiplier,balanceProgress:f(J(e.game),a(e.game)),tiers:ye.slice(0,e.problem.profile.units.length).map(t=>({id:t.id,owned:e.game.owned[t.id],levels:e.game.purchaseLevels[t.id]-1,progress:e.game.purchaseLevelProgress[t.id]/m(e.game)*100}))}),Pe=(e,t)=>{if(t.type===`clock`)return i(e);let n=t.tier.id;return t.type===`speed`?k(e,n,(e.tickspeedLevels[n]??1)+1):W(o(e,n),e.purchaseLevels[n],m(e),e.purchaseLevelProgress[n],t.type===`single`?1:2**53-1)},Fe=(e,n)=>(n.type===`clock`?d(e):t(e)(n.tier))&&(n.type===`speed`?e.owned[n.tier.id]:J(e))>=Pe(e,n),Ie=(e,t)=>t.type===`clock`?H(e):t.type===`speed`?oe(t.tier.id)(e):w(t.tier.id,t.type===`single`?1:2**53-1)(e),Le=e=>xe(e.problem).map(t=>({id:t.id,label:t.label,description:t.description,cost:Pe(e.game,t),costUnit:t.type===`speed`?t.tier.symbol:null,affordable:Fe(e.game,t),enabled:!e.finished&&e.remaining>0})),Re=(e,t,n)=>{let r=Me(e,n),i=xe(r.problem).find(e=>e.id===t);if(n<e.startedAt||r.finished||r.remaining<=0||!i)return r;let a=r.game;if(!Fe(a,i))return r;let o=Ie(a,i);return o===a?r:{...r,game:o,remaining:r.remaining-1,score:Math.max(r.score,ke(r.problem.objective,o,r.production)),peak:Math.max(r.peak,J(a),J(o))}},ze=e=>e.finished&&Number.isFinite(e.score)&&e.score>=0?e.score:null,Be=36e5,Ve=`tens:minute:attempt-bank:v1`,He=/^match-v[1-9]\d*-[0-9a-f]{32}$/,Ue=64,We=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>Ue||n.spent.some(e=>typeof e!=`string`||!He.test(e)))throw Error(`Invalid attempt bank`);return n},Ge=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/Be);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*Be}},Ke=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(Ve);return{record:Ge(We(n,t),t),raw:n}},qe=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(Ve,r)},Je=(e,t)=>{try{let{record:n,raw:r}=Ke(e,t);return qe(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+Be}}catch{return null}},Ye=(e,t,n)=>{if(typeof t!=`string`||!He.test(t))return!1;try{let{record:r,raw:i}=Ke(e,n);return r.spent.includes(t)?!0:r.balance?(qe(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},Xe=[{order:[`tier02`,`accelerate`,`tier01`,`tier03`],openMs:1250,repeatMs:4250,lastMs:38e3},{order:[`accelerate`,`tier03`,`tier01`,`tier02`],openMs:1750,repeatMs:3750,lastMs:34e3},{order:[`tier03`,`tier02`,`tier01`,`accelerate`],openMs:2500,repeatMs:4500,lastMs:48e3}],Ze=(e,t)=>({id:e,name:`Bot ${t+1}`,bot:!0,botStyle:t%Xe.length}),Qe=e=>({style:e,nextAt:Xe[e].openMs}),$e=(e,t)=>{let{run:n,actions:r,seq:i,accepted:a,botState:o}=e,s=Xe[o.style],c=o.nextAt,l=Math.min(t-n.startedAt,K);for(;c<=s.lastMs&&c<=l&&n.remaining>0;){n=Me(n,n.startedAt+c);let e=Le(n).filter(e=>e.enabled&&e.affordable),t=(n.problem.objective.kind===`tier`&&e.some(e=>e.id===n.problem.objective.tierId)?n.problem.objective.tierId:null)??s.order.find(t=>e.some(e=>e.id===t))??e[0]?.id;if(t){let e=Re(n,t,n.startedAt+c);e.remaining<n.remaining&&(r=[...r,{id:t,at:c,seq:++i}],a++),n=e}c+=s.repeatMs}return{...e,run:Me(n,t),actions:r,seq:i,accepted:a,botState:{...o,nextAt:c}}},et=_e,tt=e=>e===`duel`?2:6,nt=(e,t)=>(e===`duel`||e===`group`)&&Number.isInteger(t)&&t>=2&&t<=tt(e),rt=({kind:e,seed:t,startAt:n,players:r})=>{if(!nt(e,r.length)||new Set(r.map(e=>e.id)).size!==r.length)return null;let i=De(t);return{kind:e,seed:t,problem:i,startAt:n,endAt:n+K,finished:!1,players:new Map(r.map(({id:e,name:t,bot:r=!1,botStyle:a=0})=>[e,{id:e,name:t,bot:r,botState:r?Qe(a):null,accepted:0,seq:0,actions:[],left:!1,run:Ae(i,n)}]))}},it=(e,t)=>{if(e.finished||t<e.startAt)return e;let n=t>=e.endAt,r=new Map;for(let[n,i]of e.players)r.set(n,i.left?i:i.bot?$e(i,t):{...i,run:Me(i.run,t)});return{...e,players:r,finished:n}},at=(e,t,n,r)=>{let i=e.players.get(t);if(!i||i.left||i.bot||e.finished||r<e.startAt||r>=e.endAt||!Number.isSafeInteger(n?.seq)||n.seq<=i.seq||n.seq>1e3||typeof n?.id!=`string`)return e;let a=Math.floor(r-e.startAt),o=Re(i.run,n.id,e.startAt+a),s=10-o.remaining,c=s>i.accepted?[...i.actions,{id:n.id,seq:n.seq,at:a}]:i.actions,l=new Map(e.players);return l.set(t,{...i,run:o,seq:n.seq,accepted:s,actions:c}),{...e,players:l}},ot=(e,t)=>{let n=e.players.get(t);return e.finished||!n||n.left?e:{...e,players:new Map(e.players).set(t,{...n,left:!0})}},st=e=>{if(!e.finished)return null;let t=[...e.players.values()].map(e=>({id:e.id,name:e.name,bot:e.bot,score:e.left?null:ze(e.run),left:e.left,actions:e.actions})).sort((e,t)=>(t.score??-1)-(e.score??-1)),n=t.filter(e=>e.score!=null),r=n[0]?.score,i=n.length>=2?n.filter(e=>e.score===r).map(e=>e.id):[];return{seed:e.seed,rows:t,winners:i}},ct=(e,t,n,r)=>{if(!e||!/^[0-9a-f]{32}$/.test(e.seed)||!Array.isArray(e.rows)||!Array.isArray(e.winners)||e.rows.length<2||e.rows.length>6||new Set(e.rows.map(e=>e.id)).size!==e.rows.length||!e.rows.some(e=>e.id===n))return!1;let i=De(e.seed);if(i.id!==t)return!1;let a=-1;for(let t of e.rows){if(!Array.isArray(t.actions)||t.actions.length>10||typeof t.left!=`boolean`)return!1;if(t.left){if(t.score!==null)return!1;continue}let e=Ae(i,0),o=-1,s=0;for(let i of t.actions){if(!Number.isInteger(i?.at)||i.at<0||i.at<o||i.at>=6e4||!Number.isSafeInteger(i.seq)||i.seq<=s||t.id===n&&r.get(i.seq)!==i.id)return!1;let a=Re(e,i.id,i.at);if(a.remaining!==e.remaining-1)return!1;e=a,o=i.at,s=i.seq}let c=ze(Me(e,K));if(c===null||t.score!==c)return!1;a=Math.max(a,c)}let o=e.rows.filter(e=>e.score!=null),s=o.length>=2?o.filter(e=>e.score===a).map(e=>e.id).sort():[];return JSON.stringify(s)===JSON.stringify([...e.winners].sort())},lt=(e,t,n)=>{let r=e.players.get(t);if(!r)return null;let i=null,a=null;return!e.finished&&n>=e.startAt&&(a=[...e.players.values()].map((e,n)=>{let r=!e.left&&Number.isFinite(e.run.score)&&e.run.score>=0;return e.id!==t&&r&&(i=Math.max(i??0,e.run.score)),{seat:n,name:String(e.name??``).slice(0,48),self:e.id===t,score:r?e.run.score:null}})),{hostNow:n,startAt:e.startAt,endAt:e.endAt,remaining:r.run.remaining,balance:r.run.game.resources[p],peak:r.run.peak,score:r.run.score,opponentScore:i,liveScores:a,problem:{id:e.problem.id,name:e.problem.profile.name,production:e.problem.profile.production,objective:e.problem.objective,resets:e.problem.profile.resets,overclock:e.problem.profile.overclock},choices:Le(r.run),factory:Ne(r.run),results:e.finished?st(e):null}},ut=5,dt=`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`,ft=/^[DG]-[2-9A-HJ-NP-Z]{8}$/,pt=8192,mt=1e4,ht=13e3,gt=18e4,_t=/^[0-9a-f]{32}$/,vt=()=>performance.timeOrigin+performance.now(),yt=e=>e===`D`?`duel`:`group`,bt=(e,t=crypto)=>`${e===`duel`?`D`:`G`}-${Array.from(t.getRandomValues(new Uint8Array(8)),e=>dt[e&31]).join(``)}`,xt=e=>{let t=e.trim().toUpperCase();return ft.test(t)?{code:t,kind:yt(t[0])}:null},St=async e=>{let t=new TextEncoder().encode(`tens-private-minute-v${ut}:${e}`),n=await crypto.subtle.digest(`SHA-256`,t);return Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,`0`)).join(``)},Ct=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),wt=e=>typeof e==`number`&&Number.isFinite(e),Y=e=>Number.isFinite(e)&&e>=0,Tt=e=>{if(!e||!wt(e.hostNow)||!wt(e.startAt)||e.endAt-e.startAt!==6e4||!Number.isInteger(e.remaining)||e.remaining<0||e.remaining>10||!Y(e.balance)||!Y(e.peak)||!Y(e.score)||e.peak<e.balance||e.opponentScore!=null&&!Y(e.opponentScore)||typeof e.problem?.id!=`string`||typeof e.problem?.name!=`string`||!wt(e.problem?.production)||typeof e.problem?.objective?.label!=`string`||![`bytes`,`count`].includes(e.problem?.objective?.measure)||!Array.isArray(e.choices)||e.choices.length!==10||!Y(e.factory?.balanceProgress)||e.factory.balanceProgress>1||!Number.isInteger(e.factory?.accelerateLevel)||e.factory.accelerateLevel<0||!Array.isArray(e.factory?.tiers)||e.factory.tiers.length<3||e.factory.tiers.length>5||e.factory.tiers.some((e,t)=>e?.id!==l[t].id||!Y(e.owned)||!Number.isInteger(e.levels)||e.levels<0||!Y(e.progress)||e.progress>100)||e.choices.some(e=>typeof e?.id!=`string`||typeof e.label!=`string`||typeof e.description!=`string`||!wt(e.cost)||typeof e.enabled!=`boolean`||typeof e.affordable!=`boolean`))return null;let{liveScores:t,results:n}=e;if(t!=null){if(!Array.isArray(t)||t.length<2||t.length>6||t.some(e=>!Number.isInteger(e?.seat)||e.seat<0||e.seat>5||typeof e.name!=`string`||e.name.length>48||typeof e.self!=`boolean`||e.score!==null&&!Y(e.score))||new Set(t.map(e=>e.seat)).size!==t.length)return null;let n=t.filter(e=>e.self);if(n.length!==1||n[0].score!==e.score)return null}return n&&(!Array.isArray(n.rows)||n.rows.length<2||n.rows.length>6||!Array.isArray(n.winners)||n.winners.some(e=>!_t.test(e))||n.rows.some(e=>!_t.test(e?.id)||typeof e.name!=`string`||e.score!==null&&!Y(e.score)))?null:e},Et=({transport:e,kind:t,code:n,creator:r,soloBots:i=0,onChange:a=()=>{},commitAttempt:o=()=>!1,now:s=vt,randomToken:c=Ct,computeProof:l=St,every:ee=setInterval,stopEvery:u=clearInterval})=>{let d=c(),f=!1,p={phase:`waiting`,creator:r,solo:i>0,attemptConfirmed:!1,canAddBot:!1,people:[],seats:[],ready:0,canStart:!1,frame:null,error:``,code:n,me:d,offset:null},m=null,h=new Map,g=null,_=null,v=null,y=Array.from({length:Math.max(0,Math.min(i,tt(t)-1))},(e,t)=>Ze(c(),t)),b=0,x=!1,S=new Map,C=null,w=null,T=!1,E=null,D=null,te=null,O=null,k=new Set,A=e=>{f||(p={...p,...e},a(p))},j=()=>{E!==null&&u(E),E=null},M=t=>{p.phase!==`finished`&&p.phase!==`error`&&(j(),A({phase:`error`,error:t}),Promise.resolve(e.leave()).catch(()=>{}))},N=(t,n={},r)=>{if(f)return;let i=JSON.stringify({v:ut,type:t,...n});i.length>pt||Promise.resolve(e.send({data:i,to:r})).catch(()=>{})},P=(e,t=!1)=>N(`hello`,{nonce:d,creator:r,reply:t,proof:D},e),F=()=>new Map((m?.players??[]).map(e=>[e.id,e.name])),I=()=>[...h.entries()].filter(([e])=>F().has(e)),L=()=>I().filter(([,e])=>e.ready),ne=()=>m&&nt(t,m.players.length+y.length+1)&&L().length===m.players.length,R=()=>{if(v||p.frame||p.phase===`error`)return;let e=[{name:m?.localName||`You`,bot:!1,self:!0,ready:!0},...[...F().entries()].map(([e,t])=>({name:t,bot:!1,ready:!!h.get(e)?.ready})),...y.map(e=>({name:e.name,bot:!0,ready:!0}))],n=e.map(e=>e.name);A({people:n,seats:e,ready:r?1+L().length+y.length:1,canStart:r&&ne()&&!T,canAddBot:r&&t===`group`&&!!m&&n.length<tt(t)&&!T})},z=()=>{!p.canAddBot||f||v||T||(y=[...y,Ze(c(),y.length)],R())},B=(e,t)=>{_=e,A({phase:e.results?`finished`:`play`,frame:e,offset:t,attemptConfirmed:x})},V=()=>{let e=s();if(e>=v.startAt&&!x){if(!nt(t,[...v.players.values()].filter(e=>!e.left).length)){M(`Not enough players reached the shared start. No attempt was used.`);return}if(e>=v.endAt||!o(v.problem.id)){M(`No attempt could be used. This match won’t start.`);return}x=!0}v=it(v,e);let n=lt(v,d,e);B(n,0);for(let[t,n]of I()){let r=lt(v,n.nonce,e);!r||v.finished&&k.has(n.nonce)||N(`frame`,{frame:r},t)}v.finished&&(O??=e,(!I().some(([,e])=>v.players.has(e.nonce)&&!k.has(e.nonce))||e-O>=mt)&&j())},H=async()=>{if(!r||f||T||v||!ne())return;T=!0;let n=L().map(([e,t])=>({id:t.nonce,name:F().get(e)})),i=n.map(e=>e.id).sort().join(`|`);R();try{let r=await e.seal();if(f)return;if(!r||!Array.isArray(r.players)){M(`Game Center couldn’t confirm who was in the room.`);return}ie(r);let a=L().map(([,e])=>e.nonce).sort().join(`|`);if(!ne()||a!==i){M(`The room changed before the round. Share a new code to try again.`);return}if(v=rt({kind:t,seed:c(),startAt:s()+et,players:[{id:d,name:m.localName||`Host`},...n,...y]}),!v){M(`Game Center couldn’t lock this room.`);return}V()}catch{M(`Game Center couldn’t start the match.`)}finally{T=!1,v||R()}},U=()=>{!g||w||C&&s()-C.sent<500||(C={nonce:c(),sent:s()},N(`ping`,{nonce:C.nonce},g))},re=()=>{let e=I().filter(([,e])=>e.creator);e.length>+!r?M(`This code has more than one host. Create a new code.`):!r&&e.length&&(g=e[0][0],U())},ie=e=>{if(f||p.phase===`finished`||p.phase===`error`||!e?.localPlayerId||!Array.isArray(e.players))return;let n=m;m=e,v||(y=y.slice(0,Math.max(0,tt(t)-1-e.players.length)));let i=F();(!n||n.players.length!==e.players.length||e.players.some(e=>!n.players.some(t=>t.id===e.id)))&&(te=s()+gt);for(let[e,t]of h)i.has(e)||(h.delete(e),v&&=ot(v,t.nonce));if(!r&&g&&!i.has(g))M(`The host disconnected. This round has no result.`);else{for(let e of i.keys())n?.players.some(t=>t.id===e)&&h.has(e)||P(e);R()}},ae=({from:n,data:i}={})=>{if(f||p.phase===`error`||typeof i!=`string`||i.length>pt||!F().has(n))return;let a;try{a=JSON.parse(i)}catch{return}if(!a||a.v!==ut||p.phase===`finished`&&a.type!==(r?`finished-ack`:`frame`))return;if(a.type===`hello`){if(!D||a.proof!==D||v||p.frame||typeof a.creator!=`boolean`||!_t.test(a.nonce)||a.nonce===d||[...h.entries()].some(([e,t])=>e!==n&&t.nonce===a.nonce))return;let e=h.get(n);if(e&&(e.nonce!==a.nonce||e.creator!==a.creator))return;e||h.set(n,{nonce:a.nonce,creator:a.creator,ready:!1}),a.reply||P(n,!0),re(),R();return}let c=h.get(n);if(c){if(r){if(v?.finished&&a.type===`finished-ack`&&a.problem===v.problem.id){k.add(c.nonce);return}a.type===`ping`&&_t.test(a.nonce)&&N(`pong`,{nonce:a.nonce,time:s()},n),a.type===`ready`&&!v&&!c.creator&&(c.ready||(te=s()+gt),c.ready=!0,R(),t===`duel`&&H()),a.type===`tap`&&v&&(v=at(v,c.nonce,a,s()))}else if(n===g&&c.creator){if(a.type===`pong`&&C&&a.nonce===C.nonce&&wt(a.time)){let e=s(),t=e-C.sent;t>=0&&t<=2e3&&(w=a.time-(C.sent+e)/2,N(`ready`,{},g))}if(a.type===`frame`&&w!==null){let t=Tt(a.frame);if(!t||_&&(_.startAt!==t.startAt||_.problem.id!==t.problem.id||_.hostNow>t.hostNow||_.peak>t.peak||_.score>t.score||_.remaining<t.remaining))return;if(t.results){if(_?.results){N(`finished-ack`,{problem:_.problem.id},g);return}if(!ct(t.results,t.problem.id,d,S)){M(`The final scores couldn’t be verified.`);return}}if(!x&&t.hostNow>=t.startAt){if(t.results||s()+w>=t.endAt||!o(t.problem.id)){M(`No attempt could be used. You did not enter this match.`);return}x=!0}_||Promise.resolve(e.seal()).catch(()=>{}),B(t,w),t.results&&(N(`finished-ack`,{problem:t.problem.id},g),j())}}}},oe=()=>{if(!(f||p.phase===`error`)){if(v)V();else if(_&&!_.results&&w!==null&&s()+w>_.endAt+ht)M(`The final result didn’t arrive from the host.`);else if(!p.frame){if(te!==null&&s()>=te){M(`This room waited too long to start. Share a new code to try again.`);return}for(let e of F().keys())h.has(e)||P(e);U(),!r&&w!==null&&g&&N(`ready`,{},g)}}};return{connect:async()=>{A({});try{if(D=await l(n),f)return;let r=await e.connect({kind:t,partyCode:n,onRoster:ie,onPacket:ae,onFailure:()=>M(`The Game Center match disconnected.`)});if(f)return;ie(r),p.phase!==`error`&&(E=ee(oe,250)),i>0&&H()}catch{M(`Couldn’t connect to Game Center. Try the code again.`)}},close:()=>{f=!0,j(),Promise.resolve(e.leave()).catch(()=>{})},action:e=>{if(f||p.phase!==`play`||!x||!p.frame?.choices.some(t=>t.id===e&&t.enabled&&t.affordable))return;let t=s(),n=t+(r?0:w??0);n<p.frame.startAt||n>=p.frame.endAt||(r&&v?v=at(v,d,{id:e,seq:++b},t):g&&b<1e3&&(S.set(++b,e),N(`tap`,{id:e,seq:b},g)))},start:H,addBot:z}},X=E(),Dt=R.section`
  --mt-accent: ${e=>e.theme.color.accent};
  --mt-surface: ${e=>e.theme.color.surface};
  --mt-text: ${e=>e.theme.color.text};
  --mt-muted: ${e=>e.theme.color.textMuted};
  --mt-peak: ${e=>e.theme.color.warn};
  --mt-ready: ${e=>e.theme.color.good};
  --mt-display: ${e=>e.theme.font.display};
  --mt-mono: ${e=>e.theme.font.mono};
  --mt-line: color-mix(in srgb, var(--mt-accent) 23%, ${e=>e.theme.color.border});
  --mt-panel: color-mix(in srgb, var(--mt-accent) 7%, var(--mt-surface));

  display: grid;
  gap: clamp(.67rem, 2.55vw, 1rem);
  width: 100%;
  max-width: 44rem;
  min-width: 0;
  margin-inline: auto;
  padding: clamp(.72rem, 3vw, 1.22rem);
  border: 1px solid var(--mt-line);
  border-radius: 1.04rem;
  color: var(--mt-text);
  background: linear-gradient(155deg, var(--mt-panel), var(--mt-surface) 75%);
  box-shadow: ${e=>e.theme.shadow.sm};

  ${e=>e.$deck&&j`
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
  `}

  ${e=>e.$round&&j`
    max-width: 55rem;
    gap: .65rem;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
    box-shadow: none;
    > h1 { text-align: center; }
    > .round-heading { display: flex; flex-wrap: wrap; gap: .35rem .65rem; align-items: center; justify-content: space-between; }
    .round-heading h1 { margin: 0; }
  `}
  h2, h3, p, dl, dd { margin: 0; }
  p { line-height: 1.45; }
  & > p:empty:not([aria-live]) { display: none; }
`,Ot=R.header`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  gap: .23rem;
  min-width: 0;
  padding: ${e=>e.$compact?`.58rem .71rem`:`.87rem clamp(.72rem, 2.7vw, 1rem)`};
  border: 1px solid var(--mt-line);
  border-radius: .76rem;
  background:
    radial-gradient(ellipse at 98% 112%, color-mix(in srgb, var(--mt-accent) 20%, transparent), transparent 65%),
    var(--mt-panel);

  &::before,
  > .deck-heading::before {
    content: '';
    position: absolute;
    z-index: -1;
    pointer-events: none;
    inset-block-end: .55rem;
    inset-inline-end: .65rem;
    width: clamp(3.7rem, 22%, 8rem);
    height: 66%;
    background: repeating-linear-gradient(
      90deg,
      color-mix(in srgb, var(--mt-accent) 35%, transparent) 0 7%,
      transparent 7% 10%
    );
    clip-path: polygon(0 90%, 10% 83%, 20% 80%, 30% 73%, 40% 61%, 50% 53%, 60% 45%, 70% 28%, 80% 21%, 90% 6%, 100% 0, 100% 100%, 0 100%);
  }

  [data-kicker] {
    display: flex;
    align-items: center;
    gap: .41rem;
    font: 650 .68rem/1.25 var(--mt-mono);
    text-transform: uppercase;
    letter-spacing: .1em;
  }

  [data-kicker]::before {
    content: '';
    flex: 0 0 .42rem;
    block-size: .42rem;
    border-radius: .12rem;
    background: var(--mt-accent);
    box-shadow: 0 0 .65rem color-mix(in srgb, var(--mt-accent) 48%, transparent);
  }

  h2 {
    font: 700 ${e=>e.$compact?`clamp(1.26rem, 5vw, 1.65rem)`:`clamp(1.49rem, 6.1vw, 2.15rem)`}/1.08 var(--mt-display);
    letter-spacing: -.035em;
    overflow-wrap: anywhere;
  }

  p { color: var(--mt-muted); font-size: ${e=>e.theme.type.scale.sm.size}; }
`,kt=se`
  50% { box-shadow: inset 0 0 0 2px currentColor; }
`,At=R.section`
  display: grid;
  grid-template-columns: minmax(5.6rem, .85fr) minmax(0, 1.4fr);
  align-items: stretch;
  gap: .4rem .72rem;
  min-width: 0;
  padding: .6rem .7rem .5rem;
  border: 1px solid var(--mt-line);
  border-radius: .76rem;
  background: var(--mt-panel);

  .stat-label { font-size: .74rem; line-height: 1.2; color: var(--mt-muted); }
  [data-stat='clock'] {
    display: flex;
    min-width: 0;
    flex-direction: column;
    justify-content: center;
    align-items: start;
    gap: .27rem;
    border-radius: .44rem;
    padding: .28rem .32rem;
  }
  [data-stat='clock'] strong {
    font: 770 clamp(1.85rem, 7.5vw, 2.7rem)/1 var(--mt-mono);
    font-variant-numeric: tabular-nums;
    letter-spacing: -.065em;
  }
  [data-stat='clock'][data-urgent='true'] {
    color: ${e=>e.theme.color.danger};
    box-shadow: inset 0 0 0 1px currentColor;
    animation: ${kt} 1s ease-in-out infinite;
    @media (prefers-reduced-motion: reduce) { animation: none; }
  }
  [data-stat='peak'] {
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: .38rem;
    border-inline-start: 1px solid var(--mt-line);
    padding-inline-start: .7rem;
  }
  &[data-preparing='false'] {
    grid-template-columns: minmax(0, 1fr);
    row-gap: .45rem;
  }
  &[data-preparing='false'] [data-stat='clock'] {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: auto auto minmax(0, 1fr);
    align-items: center;
    gap: .42rem;
    padding: .16rem .24rem;
  }
  &[data-preparing='false'] [data-stat='clock'] strong {
    font-size: 1.13rem;
    letter-spacing: -.025em;
  }
  &[data-preparing='false'] [data-stat='clock'] progress { min-width: 0; }
  &[data-preparing='false'] [data-stat='peak'] {
    border-inline-start: 0;
    padding-inline-start: 0;
  }
  h2 { font-size: clamp(.81rem, 3.4vw, 1rem); line-height: 1.2; overflow-wrap: anywhere; }
  .score-line { display: flex; align-items: end; gap: .25rem .5rem; justify-content: space-between; flex-wrap: wrap; }
  .score-value { min-width: 0; display: grid; align-items: baseline; }
  .score-value strong {
    color: var(--mt-peak);
    font: 750 clamp(1.12rem, 4.7vw, 1.58rem)/1.07 var(--mt-display);
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  &[data-competing] [data-stat='clock'] {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: .28rem .5rem;
    padding: .12rem 0 .1rem;
  }
  &[data-competing] [data-stat='clock'] progress { grid-column: 1 / -1; height: .24rem; }
  &[data-competing] [data-stat='clock'][data-urgent='true'] { padding-inline: .22rem; }
  .live-scores { display: grid; gap: .13rem; list-style: none; margin: 0; padding: 0; }
  .live-scores li {
    display: grid;
    grid-template-columns: 1.5rem minmax(0, 1fr) minmax(0, auto);
    align-items: baseline;
    gap: .4rem;
    padding: .21rem .4rem;
    border-radius: .36rem;
    font-size: .79rem;
    color: var(--mt-text);
  }
  .live-place { color: var(--mt-muted); font: 700 .73rem/1.2 var(--mt-mono); }
  .live-name { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .live-scores strong { font: 700 .9rem/1.08 var(--mt-display); font-variant-numeric: tabular-nums; text-align: end; overflow-wrap: anywhere; }
  .live-scores [data-self] {
    color: var(--mt-peak);
    background: color-mix(in srgb, var(--mt-peak) 11%, transparent);
    box-shadow: inset .16rem 0 var(--mt-peak);
    font-weight: 750;
  }
  .live-scores [data-self] .live-place { color: inherit; }
  .live-scores [data-self] strong { font-size: clamp(1.15rem, 5.2vw, 1.55rem); }
  .live-left { color: var(--mt-muted); text-align: end; }
  .seed-multiplier { color: var(--mt-muted); font: 650 .72rem var(--mt-mono); white-space: nowrap; }
  [data-stat='taps'] {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: .6rem;
    padding-block-start: .47rem;
    border-top: 1px solid var(--mt-line);
  }
  .tap-label { color: var(--mt-muted); white-space: nowrap; font-size: .78rem; }
  .tap-label strong { font: 750 1rem var(--mt-mono); color: var(--mt-text); }
  [data-stat='taps'] > div { flex: 1; margin: 0; min-width: 0; }
`,jt=R.progress`
  --mt-time: ${e=>e.$urgent?e.theme.color.danger:`var(--mt-accent)`};
  appearance: none;
  display: block;
  width: 100%;
  height: .33rem;
  overflow: hidden;
  border: none;
  border-radius: .35rem;
  background: var(--mt-line);
  accent-color: var(--mt-time);
  &::-webkit-progress-bar { border-radius: inherit; background: var(--mt-line); }
  &::-webkit-progress-value {
    border-radius: inherit;
    background: var(--mt-time);
    box-shadow: 0 0 .7rem color-mix(in srgb, var(--mt-time) 42%, transparent);
  }
  &::-moz-progress-bar { border-radius: inherit; background: var(--mt-time); }
`,Mt=R.div`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(2px, 1vw, 5px);
  min-width: 0;
  span {
    block-size: .46rem;
    border: 1px solid var(--mt-line);
    border-radius: .17rem;
    background: var(--mt-surface);
  }
  span[data-remaining='true'] {
    background: color-mix(in srgb, var(--mt-accent) 72%, var(--mt-panel));
    border-color: var(--mt-accent);
    box-shadow: inset 0 1px color-mix(in srgb, white 22%, transparent);
  }
`;function Nt({$remaining:e=0}){return(0,X.jsx)(Mt,{"aria-hidden":`true`,children:Array.from({length:10},(t,n)=>(0,X.jsx)(`span`,{"data-remaining":n<e},n))})}var Pt=R.div`
  ${e=>e.$intro&&j`
    && { grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); }
  `}

  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr));
  gap: .48rem;
  min-width: 0;
  ${e=>e.$modes&&j`grid-template-columns: repeat(${e.$modes}, minmax(0, 1fr));`}
  &[data-variant='factory'] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  &[data-variant='factory'] > button { text-align: start; }
  @media (min-width: 680px) {
    &[data-variant='factory'] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
`,Ft=j`
  min-width: 0;
  min-height: 44px;
  border-radius: .62rem;
  color: var(--mt-text);
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,Z=R.button`
  ${e=>e.$quiet&&j`
    && { border-color: transparent; background: transparent; }
  `}

  ${Ft}
  padding: .48rem .64rem;
  border: 1px solid ${e=>e.$primary?`var(--mt-accent)`:`var(--mt-line)`};
  background: ${e=>e.$primary?`color-mix(in srgb, var(--mt-accent) 16%, var(--mt-surface))`:`var(--mt-surface)`};
  font: inherit;
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 600;
  text-align: center;
  line-height: 1.2;
  overflow-wrap: anywhere;
  cursor: pointer;
  transition: background-color ${e=>e.theme.motion.duration.base}, border-color ${e=>e.theme.motion.duration.base};
  &:hover:not(:disabled) { border-color: var(--mt-accent); background: var(--mt-panel); }
  &:active:not(:disabled) { background: color-mix(in srgb, var(--mt-accent) 25%, var(--mt-surface)); }
  &:disabled { color: var(--mt-muted); background: var(--mt-surface); border-color: var(--mt-line); cursor: not-allowed; }
  small {
    display: block;
    margin-block-start: .22rem;
    color: var(--mt-muted);
    font: 500 .72rem/1.2 var(--mt-mono);
    font-variant-numeric: tabular-nums;
  }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`,It=R.div`
  display: grid;
  gap: .71rem;
  min-width: 0;

  form {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: .42rem .55rem;
    min-width: 0;
    padding-block-start: .65rem;
    border-block-start: 1px solid var(--mt-line);

    input { width: auto; flex: 9 1 9.5em; min-inline-size: min(100%, 9.5em); }
    button { flex: 1 0 auto; }
    label { flex: 0 0 100%; color: var(--mt-muted); font-size: ${e=>e.theme.type.scale.sm.size}; }
  }
  h3 { font: 700 clamp(1.22rem, 4vw, 1.65rem)/1.12 var(--mt-display); overflow-wrap: anywhere; }
  ol { display: grid; gap: .4rem; margin-block: 0; padding-inline-start: 1.35rem; overflow-wrap: anywhere; }
  small { color: var(--mt-muted); }
`,Lt=R.input`
  ${Ft}
  width: 100%;
  padding: .46rem .6rem;
  border: 1px solid var(--mt-line);
  background: var(--mt-surface);
  font: 600 1rem/1.2 var(--mt-mono);
  text-transform: uppercase;
  letter-spacing: .025em;
  caret-color: var(--mt-accent);
  &::placeholder { color: var(--mt-muted); opacity: 1; }
`,Q=R.p`
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,Rt=R(It)`
  gap: .78rem;

  .deck-hud {
    padding: .5rem .72rem .65rem;
    gap: .38rem;
  }
  .deck-hud::before { display: none; }
  .deck-heading {
    position: relative;
    isolation: isolate;
    display: grid;
    gap: .24rem;
    padding-inline-end: 26%;
  }
  .deck-heading::before {
    inset-block-end: 0;
    inset-inline-end: 0;
    height: 90%;
    opacity: .85;
  }
  .deck-hud h2 { font-size: clamp(1.26rem, 5vw, 1.7rem); }
  .deck-hud .rules {
    display: flex;
    gap: .28rem;
    flex-wrap: wrap;
    font: 650 .71rem/1.4 var(--mt-mono);
    color: var(--mt-text);
  }
  .deck-hud .rules span {
    padding: .08rem .32rem;
    border: 1px solid var(--mt-line);
    border-radius: .24rem;
    background: var(--mt-surface);
  }
`,zt=R.section`
  display: grid;
  gap: .58rem;
  min-width: 0;
  padding: .6rem .68rem .74rem;
  border: 1px solid var(--mt-line);
  border-inline-start: 2px solid ${e=>e.$quiet?`var(--mt-line)`:`var(--mt-accent)`};
  border-radius: .76rem;
  background: var(--mt-panel);

  h3 {
    display: flex;
    align-items: center;
    gap: .42rem;
    font: 750 .77rem/1.3 var(--mt-mono);
    text-transform: uppercase;
    letter-spacing: .065em;
  }
  h3 span { color: var(--mt-accent); }

  && form {
    gap: .27rem .45rem;
    padding: .48rem .5rem;
    border: 1px solid var(--mt-line);
    border-radius: .56rem;
    background: ${e=>e.theme.color.surfaceSunken};
  }
  && form label { font: 650 .7rem/1.35 var(--mt-mono); }
  && form input {
    flex: 9 1 9em;
    min-inline-size: min(100%, 9em);
    padding-inline: .45rem;
    border-color: transparent;
    border-radius: .32rem;
    background: transparent;
    letter-spacing: .07em;
  }
  && form button { flex: 1 0 auto; }
`,Bt=R(V)`
  && {
    min-width: 0;
    min-height: 44px;
    padding: .42rem .52rem;
    font-size: .87rem;
    overflow-wrap: anywhere;
  }
  &&[data-mode] {
    display: grid;
    align-content: center;
    justify-items: center;
    gap: .38rem;
    min-height: 5.4rem;
    padding: .42rem .24rem;
  }
  &[data-mode] .key-face { text-align: center; }
  .mode-glyph { width: 2.1rem; height: 1.65rem; }
  .key-symbol { font-size: 1.08rem; line-height: 1; }
  .key-face { display: grid; gap: .18rem; min-width: 0; text-align: start; }
  .key-face small { color: var(--mt-muted); font: 600 .68rem/1.2 var(--mt-mono); }
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,Vt=R.div`
  display: grid;
  gap: .4rem;
  padding-block-start: .4rem;
  border-block-start: 1px solid var(--mt-line);
  font-size: .81rem;

  .attempt-line { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .2rem .6rem; }
  .attempt-line strong, p span { font-family: var(--mt-mono); font-variant-numeric: tabular-nums; }
  .attempt-slots { display: grid; grid-auto-columns: minmax(0, 1fr); grid-auto-flow: column; gap: clamp(2px, 1vw, 5px); }
  .attempt-slots > span {
    height: .46rem;
    border: 1px solid var(--mt-line);
    border-radius: .16rem;
    box-shadow: inset 0 1px 0 rgba(255,255,255,.14);
    background: linear-gradient(to right, var(--mt-accent) var(--attempt-fill), var(--mt-surface) var(--attempt-fill));
  }
  .attempt-slots > span[data-filled='true'] { border-color: var(--mt-accent); }
  &:dir(rtl) .attempt-slots > span {
    background: linear-gradient(to left, var(--mt-accent) var(--attempt-fill), var(--mt-surface) var(--attempt-fill));
  }
  p { color: var(--mt-muted); font-size: .75rem; }
`,Ht=R.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .46rem .72rem;
  min-width: 0;
  padding: .56rem .64rem;
  border: 1px dashed var(--mt-line);
  border-radius: .71rem;
  background: var(--mt-panel);

  & > div { min-width: 0; }
  small, code { display: block; }
  small { font: 600 .69rem/1.2 var(--mt-mono); text-transform: uppercase; letter-spacing: .075em; color: var(--mt-muted); }
  code {
    margin-block-start: .19rem;
    font: 700 clamp(1.03rem, 4.5vw, 1.38rem)/1.12 var(--mt-mono);
    letter-spacing: .035em;
    user-select: all;
    overflow-wrap: anywhere;
  }
  & > button { flex: 0 1 auto; }
`,Ut=R.ul`
  display: grid;
  list-style: none;
  gap: .36rem;
  margin: 0;
  padding: 0;
  min-width: 0;
`,Wt=R.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .24rem .45rem;
  min-inline-size: 0;
  padding: .36rem .52rem;
  border: 1px solid var(--mt-line);
  border-radius: .5rem;
  background: var(--mt-surface);
  overflow-wrap: anywhere;

  & > :not([data-seat-status]):not([data-seat-avatar]) {
    flex: 1 1 4rem;
    min-width: 0;
  }

  [data-seat-avatar] {
    display: grid;
    flex: 0 0 1.45rem;
    block-size: 1.45rem;
    place-items: center;
    border: 1px solid var(--mt-line);
    border-radius: .39rem;
    background: var(--mt-panel);
    color: var(--mt-text);
    font: 700 .7rem/1 var(--mt-mono);
  }

  [data-seat-status] {
    display: inline-flex;
    margin-inline-start: auto;
    align-items: center;
    gap: .2rem;
    padding: .17rem .36rem;
    border-radius: 999px;
    color: var(--mt-text);
    background: var(--mt-panel);
    font: 600 .67rem/1.15 var(--mt-mono);
    text-transform: uppercase;
    letter-spacing: .045em;
  }
  [data-seat-status='ready'] {
    color: var(--mt-ready);
    background: color-mix(in srgb, var(--mt-ready) 7%, var(--mt-surface));
  }
  [data-seat-status='bot'] { border-radius: .23rem; border: 1px dashed var(--mt-line); }
`,Gt=R.dialog`
  position: fixed;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  overflow-y: auto;
  padding: var(--tens-phone-page-top, calc(.75rem + env(safe-area-inset-top))) clamp(.65rem, 3.5vw, 1.4rem) calc(.75rem + env(safe-area-inset-bottom));
  border: 0;
  background: ${e=>e.theme.color.surface};
  color: ${e=>e.theme.color.text};

  &[open] { display: grid; align-content: start; }
  &::backdrop { background: ${e=>e.theme.color.surface}; }
`,Kt=R.header`
  display: grid;
  gap: .48rem;

  .round-objective {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: .45rem;
    padding: .6rem .7rem;
    border-inline-start: 3px solid var(--mt-accent);
    border-radius: .5rem;
    background: var(--mt-panel);
  }
  h2 { margin: 0; font-size: clamp(.96rem, 3.5vw, 1.22rem); overflow-wrap: anywhere; }

`,qt=R.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .4rem;
  padding: 0;
  margin: 0;
  list-style: none;
  li {
    display: grid;
    place-items: center;
    gap: .28rem;
    padding: .55rem .2rem;
    border: 1px solid var(--mt-line);
    border-radius: .65rem;
    text-align: center;
    background: var(--mt-panel);
    font-size: .83rem;
    overflow-wrap: anywhere;
  }
  span { color: var(--mt-accent); font-size: 1.48rem; }
`,Jt=R.div`
  display: grid;
  gap: ${e=>e.theme.space.xs};
  container: game-pane / inline-size;
  & button { min-height: 46px; }
  & [data-minute-accelerate] { font-size: .78rem; padding-inline: .35rem; }
  & [data-minute-accelerate] > span:last-child { flex-shrink: 0; }
  & [data-minute-single] {
    flex-direction: column;
    justify-content: center;
    gap: .15rem;
    padding: .3rem .25rem;
    font-size: .74rem;
    line-height: 1.12;
  }
  & [data-minute-single] > span { flex: 0 0 auto; text-align: center; max-width: 100%; }
`,Yt=()=>({wall:Date.now(),mono:performance.now(),last:0}),Xt=e=>(e.last=Math.max(e.last,performance.now()-e.mono,Date.now()-e.wall),e.last),Zt=e=>{let t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`};function Qt({attempts:e}){if(!e)return(0,X.jsx)(Q,{children:`Checking your attempts…`});let{balance:t,nextAt:n,observedAt:r}=e,i=n===null?null:Math.max(0,n-r),a=i===null?0:Math.max(0,1-i/Be);return(0,X.jsxs)(Vt,{role:`group`,"aria-label":`Attempt bank`,children:[(0,X.jsxs)(`div`,{className:`attempt-line`,children:[(0,X.jsx)(`span`,{children:`Attempts`}),(0,X.jsxs)(`strong`,{children:[t,` of `,10]})]}),(0,X.jsx)(`div`,{className:`attempt-slots`,"aria-hidden":`true`,children:Array.from({length:10},(e,n)=>(0,X.jsx)(`span`,{"data-filled":n<t,style:{"--attempt-fill":`${n<t?100:n===t?a*100:0}%`}},n))}),i!==null&&(0,X.jsxs)(`p`,{children:[`Next attempt in `,(0,X.jsx)(`span`,{children:Zt(i)})]})]})}var $=(e,t)=>t===`bytes`?L(e):new Intl.NumberFormat(void 0,{notation:e>=1e6?`compact`:`standard`,maximumFractionDigits:2}).format(e),$t=(e,t)=>`${e.toLocaleString()}${t.measure===`bytes`?` bits`:``}`;function en({active:e,children:t}){let n=(0,G.useRef)(null);return(0,G.useLayoutEffect)(()=>{if(!e)return;let t=n.current;return t?.showModal(),()=>{t?.open&&t.close()}},[e]),e?(0,X.jsx)(Gt,{ref:n,"aria-label":`Active Min It round`,onCancel:e=>e.preventDefault(),children:t}):t}var tn=`tens_min_it_intro`,nn=()=>{try{return window.localStorage.getItem(tn)}catch{return null}};function rn({onPlay:e,onSkip:t}){return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Ot,{children:[(0,X.jsx)(`h2`,{children:`Minute to Win It`}),(0,X.jsx)(`p`,{children:`One free solo round.`})]}),(0,X.jsxs)(qt,{"aria-label":`Min It format`,children:[(0,X.jsxs)(`li`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,X.jsx)(`strong`,{children:`One goal`})]}),(0,X.jsxs)(`li`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`⏱`}),(0,X.jsx)(`strong`,{children:`60 seconds`})]}),(0,X.jsxs)(`li`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`✦`}),(0,X.jsx)(`strong`,{children:`10 taps`})]})]}),(0,X.jsxs)(Pt,{$intro:!0,children:[(0,X.jsx)(Z,{$primary:!0,onClick:e,children:`Play free round`}),(0,X.jsx)(Z,{$quiet:!0,onClick:t,children:`Not now`})]})]})}function an({mode:e}){return(0,X.jsx)(`svg`,{className:`mode-glyph`,"aria-hidden":`true`,viewBox:`0 0 36 28`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.55`,strokeLinecap:`round`,strokeLinejoin:`round`,children:e===`duel`?(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`path`,{d:`m6 5 4 1 15 15-2 2L8 8 6 5Zm16 14 5-5m-2 7 4 4M30 5l-4 1-6 6m-5 5-4 4 2 2 4-4m-8-5 5 5m-3 2-4 4`}),(0,X.jsx)(`path`,{d:`M17 5h2M5 13v2m26-2v2`,opacity:`.55`})]}):e===`group`?(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`path`,{d:`m18 5-8 14m8-14 8 14M10 19h16`,opacity:`.55`}),(0,X.jsx)(`circle`,{cx:`18`,cy:`6`,r:`4`}),(0,X.jsx)(`circle`,{cx:`9`,cy:`20`,r:`4`}),(0,X.jsx)(`circle`,{cx:`27`,cy:`20`,r:`4`})]}):(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`rect`,{x:`7`,y:`8`,width:`22`,height:`15`,rx:`4`}),(0,X.jsx)(`path`,{d:`M18 3v5m-14 6v4m28-4v4m-20-3h2m8 0h2m-9 4h6`})]})})}var on=e=>e.costUnit?`${$(e.cost,`count`)} ${e.costUnit}`:L(e.cost);function sn({choices:e,factory:t,locked:r,onTap:i}){let a=b(),o=new Map(e.map(e=>[e.id,e])),s=o.get(`accelerate`),c=e=>({"aria-label":e.label,"aria-description":`${e.description} Cost: ${on(e)}.`,title:e.description,disabled:r||!e.enabled||!e.affordable,onClick:()=>i(e.id),type:`button`});return(0,X.jsxs)(Jt,{role:`group`,"aria-label":`Tournament actions`,children:[s&&(0,X.jsxs)(I,{children:[(0,X.jsxs)(D,{children:[(0,X.jsx)(`h2`,{children:`Accelerate`}),(0,X.jsxs)(T,{children:[`Level `,t.accelerateLevel]})]}),(0,X.jsxs)(V,{"data-minute-accelerate":!0,...c(s),color:s.affordable?`#3b82f6`:`darkgrey`,children:[(0,X.jsx)(C,{"aria-hidden":`true`,children:`🌐 `}),(0,X.jsx)(F,{children:on(s)})]})]}),(0,X.jsx)(de,{"aria-label":`Factory generators`,children:t.tiers.map((e,t)=>{let r=l[t],i=o.get(`speed:${e.id}`),s=o.get(e.id);return(0,X.jsxs)(le,{$accent:a.tierAccents[t%a.tierAccents.length],"aria-label":`${r.name} layer`,children:[(0,X.jsxs)(u,{children:[(0,X.jsx)(x,{children:(0,X.jsx)(ue,{children:r.symbol})}),(0,X.jsx)(v,{title:`Owned`,children:$(e.owned,`count`)})]}),i&&(0,X.jsx)(n,{...c(i),variant:`success`,children:(0,X.jsxs)(ae,{children:[`⚡ `,on(i)]})}),s&&(0,X.jsxs)(y,{...c(s),variant:`plain`,$progress:e.progress,children:[(0,X.jsxs)(ie,{children:[`🛒 `,e.levels]}),(0,X.jsx)(z,{children:on(s)})]})]},e.id)})}),e.some(e=>e.id.startsWith(`one:`))&&(0,X.jsx)(Pt,{children:e.filter(e=>e.id.startsWith(`one:`)).map(e=>(0,X.jsxs)(V,{"data-minute-single":!0,...c(e),variant:`plain`,children:[(0,X.jsx)(C,{children:e.label}),(0,X.jsx)(F,{children:on(e)})]},e.id))})]})}function cn({rows:e,objective:t}){let n=[...e].sort((e,t)=>(t.score??-1)-(e.score??-1)||e.seat-t.seat);return(0,X.jsx)(`ol`,{className:`live-scores`,role:`list`,"aria-label":`Live scores`,children:n.map(e=>{let r=e.score==null?null:$(e.score,t.measure),i=r==null?null:1+n.filter(t=>t.score!=null&&t.score>e.score).length,a=i!=null&&n.some(t=>t.seat!==e.seat&&t.score===e.score),o=r!=null&&n.some(n=>n.score!=null&&n.score!==e.score&&$(n.score,t.measure)===r),s=e.self?`You`:e.name||`Player ${e.seat+1}`;return(0,X.jsxs)(`li`,{"data-self":e.self||void 0,children:[(0,X.jsx)(`span`,{className:`live-place`,"aria-label":i==null?void 0:a?`Tied for place ${i}`:`Place ${i}`,children:i==null?`·`:a?`=${i}`:i}),(0,X.jsx)(`span`,{className:`live-name`,title:s,children:s}),r==null?(0,X.jsx)(`span`,{className:`live-left`,children:`Left match`}):(0,X.jsxs)(`strong`,{title:$t(e.score,t),children:[o?`≈`:``,r]})]},e.seat)})})}function ln({seed:e,balance:t,score:n,objective:r,remaining:i,choices:a,factory:o,timeLeft:s,prepMs:c=0,waiting:l,eventHaptics:u,onTap:d,onExitPrep:f,opponentScore:p,liveScores:m}){let v=c>0,y=Math.ceil(s/1e3),b=!!(a&&!v&&!l&&y>0),x=b&&y<=10,C=b?m??(Number.isFinite(p)?[{seat:0,self:!0,score:n},{seat:1,self:!1,name:`Best opponent`,score:p}]:null):null,w=$(n,r.measure),T=(0,X.jsxs)(`span`,{className:`seed-multiplier`,"aria-label":`${e.name}: ${e.production} times production`,title:`${e.name}: ×${e.production} production`,children:[`×`,e.production]}),E=(0,G.useRef)(null);(0,G.useEffect)(()=>{b?E.current!==y&&(E.current=y,u&&!document.hidden&&_(pe(y))):E.current=null},[b,y,u]);let D=ee(t),k=g(t);return(0,X.jsxs)(X.Fragment,{children:[v&&f?(0,X.jsxs)(`div`,{className:`round-heading`,children:[(0,X.jsx)(h,{children:`Min It`}),(0,X.jsx)(Z,{type:`button`,$quiet:!0,onClick:f,children:`Exit countdown`})]}):(0,X.jsx)(h,{children:`Min It`}),a&&(0,X.jsx)(X.Fragment,{children:(0,X.jsxs)(U,{$raised:!0,"aria-label":`Factory balance`,role:`group`,style:C?{"--minute-balance-size":`1.25rem`}:void 0,children:[(0,X.jsxs)(te,{children:[(0,X.jsx)(O,{style:C?{fontSize:`var(--minute-balance-size)`,lineHeight:1.2}:void 0,children:D}),D!==k&&(0,X.jsx)(A,{"aria-label":`balance in bits: ${k}`,children:k})]}),(0,X.jsx)(ce,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>(0,X.jsx)(S,{children:(0,X.jsx)(P,{$fraction:Math.min(1,Math.max(0,o.balanceProgress*8-t))})},t))})]})}),a?(0,X.jsxs)(At,{"aria-label":`Round status`,"data-preparing":v,"data-competing":C||void 0,children:[(0,X.jsxs)(`div`,{"data-stat":`clock`,"data-urgent":x||void 0,children:[C?(0,X.jsxs)(`h2`,{children:[`Goal: `,r.label]}):(0,X.jsx)(`span`,{className:`stat-label`,children:v?`Starts in`:`Time left`}),(0,X.jsx)(`strong`,{role:`timer`,"aria-label":v?`Preparation countdown`:`Time left`,children:v?Math.ceil(c/1e3):Zt(s)}),(0,X.jsx)(jt,{$urgent:x,value:v?Math.min(c,_e):s,max:v?_e:K,"aria-label":v?`Preparation time remaining`:`Round time remaining`})]}),(0,X.jsx)(`div`,{"data-stat":`peak`,children:C?(0,X.jsx)(cn,{rows:C,objective:r}):(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(`h2`,{children:[`Goal: `,r.label]}),(0,X.jsxs)(`div`,{className:`score-line`,children:[(0,X.jsxs)(`span`,{className:`score-value`,children:[(0,X.jsx)(`span`,{className:`stat-label`,children:`Score`}),(0,X.jsx)(`strong`,{children:w})]}),T]})]})}),(0,X.jsxs)(`div`,{"data-stat":`taps`,children:[(0,X.jsxs)(`span`,{className:`tap-label`,children:[(0,X.jsx)(`strong`,{children:i}),` `,(0,X.jsx)(`span`,{children:`taps left`})]}),(0,X.jsx)(Nt,{$remaining:i})]})]}):(0,X.jsx)(Kt,{children:(0,X.jsx)(`div`,{className:`round-objective`,children:(0,X.jsxs)(`h2`,{children:[`Goal: `,r.label]})})}),a&&(0,X.jsxs)(X.Fragment,{children:[l&&!v&&(0,X.jsx)(Q,{role:`status`,children:`Starting together…`}),(0,X.jsx)(sn,{choices:a,factory:o,locked:v||l||s===0,onTap:d})]})]})}function un({allowFriends:e=!1,allowPractice:t=!1,allowBots:n=!1,eventHaptics:r=!1,onRoundActive:i}){let a=e&&c,o=a||n,[l,ee]=(0,G.useState)(null),[u,d]=(0,G.useState)(nn),[f,p]=(0,G.useState)(!1),m=(a||t||n)&&u!==`seen`&&u!==`played`,h=(a||t||n)&&u!==`played`,g=(0,G.useCallback)(e=>{d(e);try{window.localStorage.setItem(tn,e)}catch{}},[]),[v,y]=(0,G.useState)(0),[b,x]=(0,G.useState)(0),[S,C]=(0,G.useState)(null),[w,T]=(0,G.useState)(null),[E,D]=(0,G.useState)(``),[te,O]=(0,G.useState)(``),k=(0,G.useRef)(null),A=(0,G.useRef)(null),j=(0,G.useRef)(null),M=(0,G.useRef)(null),P=(0,G.useCallback)(()=>M.current?Math.round(M.current.wall+performance.now()-M.current.monotonic):NaN,[]),F=(0,G.useCallback)(()=>{let e=P(),t=Je(window.localStorage,e);return C(n=>t?.nextAt===null&&n?.nextAt===null?n:t&&{...t,observedAt:e}),t},[P]),I=!w&&!l,L=I&&!m,R=w?.phase===`finished`,z=!!l?.finished,B=w?.frame,V=!(!l||l.finished),H=l?.startedAt,U=w?.phase===`play`,re=V||U||z||R;(0,G.useLayoutEffect)(()=>(i?.(re),()=>i?.(!1)),[re,i]),(0,G.useEffect)(()=>()=>A.current?.close(),[]),(0,G.useEffect)(()=>{if(!V)return;let e=()=>{let e=k.current;if(!e)return;let t=Xt(e);e.freePending&&t>=H&&(e.freePending=!1,g(`played`)),y(t),ee(e=>Me(e,t))},t=setInterval(e,125);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[V,H,g]),(0,G.useEffect)(()=>{if(!U)return;let e=()=>x(performance.timeOrigin+performance.now());e();let t=setInterval(e,125);return()=>clearInterval(t)},[U]),(0,G.useEffect)(()=>{(z||R)&&j.current?.focus()},[z,R]);let ie=R&&B?.results?me(B.results,w.me):null,ae=z||R&&!!B?.results;(0,G.useEffect)(()=>{ae&&r&&!document.hidden&&_(he(ie))},[ae]),(0,G.useEffect)(()=>{if(!o)return;let e=!1,t=!1,n=async()=>{if(!t){t=!0;try{let t=await ne();if(e||!t.ok)return;M.current={wall:t.serverNowMs,monotonic:performance.now()},F()}finally{t=!1}}};n();let r=setInterval(n,6e4),i=()=>{document.hidden||n()};return document.addEventListener(`visibilitychange`,i),()=>{e=!0,clearInterval(r),document.removeEventListener(`visibilitychange`,i)}},[o,F]),(0,G.useEffect)(()=>{if(!o||!L)return;let e=()=>{document.hidden||F()};e();let t=setInterval(e,1e3);return()=>clearInterval(t)},[o,L,F]);let oe=(e=!1)=>{if(e?!h:!t)return;let n=Ae(Ee(Date.now()),_e);k.current={...Yt(),freePending:e},y(0),p(e),ee(n)},se=e=>{let t=Xt(k.current);y(t),ee(n=>Re(n,e,t))},ce=(e,t,r,i=!1)=>{if((i?!n:!a)||A.current)return;if(O(``),!F()?.balance){O(`No attempt is available right now.`);return}let o=Et({transport:i?N():s(),kind:e,code:t,creator:r,soloBots:+!!i,onChange:T,commitAttempt:e=>{let t=Ye(window.localStorage,e,P());return F(),t}});A.current=o,o.connect()},W=()=>{A.current?.close(),A.current=null,T(null),k.current=null,ee(null),O(``)},le=()=>{k.current&&Xt(k.current)<H&&W()},ue=()=>{w?.solo&&B&&Math.max(B.hostNow,performance.timeOrigin+performance.now())<B.startAt&&W()},de=()=>{A.current&&W(),ce(`duel`,bt(`duel`),!0,!0)},fe=e=>{e.preventDefault();let t=xt(E);t?ce(t.kind,t.code,!1):O(`Enter the duel or group code your friend shared.`)},pe=async()=>{try{await navigator.clipboard.writeText(w.code),O(`Code copied.`)}catch{O(`Select and copy the code to share it.`)}},ge=B?Math.max(B.hostNow,(b||performance.timeOrigin+performance.now())+(w.offset??0)):null,ve=B?Math.max(0,Math.min(K,B.endAt-ge)):K,q=B?.results,ye=q?.winners.length?q.winners.length>1?q.winners.includes(w.me)?`You tied for first`:`Tie for first`:q.winners.includes(w.me)?`You won`:`${q.rows[0]?.name} wins`:`No winner`;return(0,X.jsx)(en,{active:re,children:(0,X.jsxs)(Dt,{"aria-label":`Min It`,$deck:L,$round:!!(l||B&&w.phase!==`error`),children:[I&&m&&(0,X.jsx)(rn,{onPlay:()=>oe(!0),onSkip:()=>g(`seen`)}),L&&(0,X.jsxs)(Rt,{children:[(0,X.jsxs)(Ot,{$compact:!0,className:`deck-hud`,children:[(0,X.jsxs)(`div`,{className:`deck-heading`,children:[(0,X.jsx)(`h2`,{children:`Minute to Win It`}),(0,X.jsxs)(`p`,{className:`rules`,children:[(0,X.jsx)(`span`,{children:`60s`}),(0,X.jsx)(`span`,{children:`10 taps`})]})]}),o&&(0,X.jsx)(Qt,{attempts:S})]}),(a||n)&&(0,X.jsxs)(zt,{"aria-label":`Match`,children:[(0,X.jsxs)(`h3`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`⚔`}),` Match`]}),(0,X.jsxs)(Pt,{$modes:(a?2:0)+Number(n),children:[a&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Bt,{"data-mode":`duel`,"aria-label":`Host a duel`,variant:`info`,disabled:!S?.balance,onClick:()=>ce(`duel`,bt(`duel`),!0),children:[(0,X.jsx)(an,{mode:`duel`}),(0,X.jsxs)(`span`,{className:`key-face`,children:[`Duel`,(0,X.jsx)(`small`,{"aria-hidden":`true`,children:`1 vs 1`})]})]}),(0,X.jsxs)(Bt,{"data-mode":`group`,"aria-label":`Host a group`,variant:`smart`,disabled:!S?.balance,onClick:()=>ce(`group`,bt(`group`),!0),children:[(0,X.jsx)(an,{mode:`group`}),(0,X.jsxs)(`span`,{className:`key-face`,children:[`Group`,(0,X.jsx)(`small`,{"aria-hidden":`true`,children:`2–6 players`})]})]})]}),n&&(0,X.jsxs)(Bt,{"data-mode":`bot`,"aria-label":`Play a bot`,variant:`primary`,disabled:!S?.balance,onClick:de,children:[(0,X.jsx)(an,{mode:`bot`}),(0,X.jsxs)(`span`,{className:`key-face`,children:[`Bot`,(0,X.jsx)(`small`,{"aria-hidden":`true`,children:`vs CPU`})]})]})]}),a?(0,X.jsxs)(`form`,{onSubmit:fe,children:[(0,X.jsx)(`label`,{htmlFor:`minute-code`,children:`Friend’s room code`}),(0,X.jsx)(Lt,{id:`minute-code`,value:E,onChange:e=>D(e.target.value),maxLength:10,autoCorrect:`off`,autoCapitalize:`characters`,spellCheck:`false`,placeholder:`D-XXXXXXXX`}),(0,X.jsx)(Bt,{variant:`primary`,type:`submit`,disabled:!S?.balance,children:`Join friends`})]}):(0,X.jsx)(Q,{children:`Friends matches need Game Center.`})]}),(h||t)&&(0,X.jsxs)(zt,{$quiet:!0,"aria-label":`Solo`,children:[(0,X.jsxs)(`h3`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`▷`}),` Solo`]}),(0,X.jsxs)(Pt,{children:[h&&(0,X.jsx)(Bt,{variant:`primary`,onClick:()=>oe(!0),children:`Play free round`}),t&&(0,X.jsx)(Bt,{variant:h?`neutral`:`primary`,onClick:()=>oe(),children:`Start practice`})]})]}),!a&&!n&&(0,X.jsx)(Q,{children:`Practice preview. Live matches are not available in this build.`})]}),w?.phase===`waiting`&&(0,X.jsxs)(It,{children:[w.solo?(0,X.jsx)(`p`,{children:`Setting up a bot duel…`}):(0,X.jsx)(X.Fragment,{children:(0,X.jsxs)(Ht,{children:[(0,X.jsxs)(`div`,{children:[(0,X.jsx)(`small`,{children:`Private room code`}),(0,X.jsx)(`code`,{children:w.code})]}),(0,X.jsx)(Z,{onClick:pe,children:`Copy code`})]})}),(0,X.jsxs)(Q,{role:`status`,children:[w.people.length||1,` connected · `,w.code.startsWith(`D`)?`Duel starts when both players are ready`:`Group · 2–6 friends`]}),(0,X.jsx)(Ut,{"aria-label":`Connected players`,children:w.seats.map((e,t)=>(0,X.jsxs)(Wt,{children:[(0,X.jsx)(`span`,{"data-seat-avatar":!0,"aria-hidden":`true`,children:e.bot?`◆`:e.name.trim().slice(0,1).toUpperCase()||`•`}),(0,X.jsx)(`span`,{children:e.self?`You`:e.name}),(0,X.jsx)(`span`,{"data-seat-status":e.bot?`bot`:e.ready?`ready`:`waiting`,children:e.bot?`Bot`:e.ready?`Ready`:`Connected`})]},t))}),(0,X.jsxs)(Pt,{children:[w.creator&&w.code.startsWith(`G`)&&(0,X.jsx)(Z,{$primary:!0,disabled:!w.canStart,onClick:()=>A.current.start(),children:`Start group`}),w.canAddBot&&(0,X.jsx)(Z,{onClick:()=>A.current.addBot(),children:`Add a bot`}),n&&!w.solo&&w.people.length<=1&&(0,X.jsx)(Z,{onClick:de,children:`Play a bot instead`}),(0,X.jsx)(Z,{onClick:W,children:`Leave room`})]})]}),w?.phase===`error`&&(0,X.jsxs)(It,{children:[(0,X.jsx)(`p`,{role:`alert`,children:w.error}),(0,X.jsx)(Z,{onClick:W,children:`Back to Min It`})]}),B&&w.phase!==`error`&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(ln,{eventHaptics:r,seed:B.problem,balance:B.balance,score:B.score,objective:B.problem.objective,remaining:B.remaining,timeLeft:ve,choices:R?null:B.choices,factory:B.factory,prepMs:Math.max(0,B.startAt-ge),waiting:!w.attemptConfirmed||ge<B.startAt,opponentScore:B.opponentScore,liveScores:B.liveScores,onTap:e=>A.current?.action(e),onExitPrep:w.solo&&U?ue:void 0}),R&&q&&(0,X.jsxs)(It,{children:[(0,X.jsx)(`h3`,{tabIndex:-1,ref:j,children:ye}),(0,X.jsx)(`ol`,{"aria-label":`Match results`,children:q.rows.map(e=>(0,X.jsxs)(`li`,{children:[e.id===w.me?`You`:e.name,`: `,e.score==null?`Forfeit`:(0,X.jsx)(`span`,{title:$t(e.score,B.problem.objective),children:$(e.score,B.problem.objective.measure)})]},e.id))}),(0,X.jsx)(Z,{$primary:!0,onClick:W,children:`Back to Min It`})]})]}),l&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(ln,{eventHaptics:r,seed:l.problem.profile,balance:l.game.resources.base,score:l.score,objective:l.problem.objective,remaining:l.remaining,factory:Ne(l),prepMs:Math.max(0,l.startedAt-v),timeLeft:je(l,v),choices:V?Le(l):null,onTap:se,onExitPrep:V?le:void 0}),z&&(0,X.jsxs)(It,{children:[(0,X.jsx)(Q,{tabIndex:-1,ref:j,children:`Round complete`}),(0,X.jsxs)(`p`,{children:[f?`Free round score:`:`Practice score:`,` `,(0,X.jsx)(`strong`,{children:$(l.score,l.problem.objective.measure)})]}),(0,X.jsx)(Z,{$primary:!0,onClick:W,children:`Back to Min It`})]})]}),(0,X.jsx)(Q,{"aria-live":`polite`,role:`status`,children:te})]})})}function dn({game:e,allowBots:t,eventHaptics:n,onRoundChange:i}){return(0,X.jsxs)(fe,{children:[(0,X.jsx)(r,{title:`Min It`}),(0,X.jsx)(un,{allowFriends:!e.devModeActive,allowPractice:!1,allowBots:t,eventHaptics:n,onRoundActive:i},`${e.savesMeta?.activeSlotId}:${e.devModeActive}`)]})}export{dn as default};