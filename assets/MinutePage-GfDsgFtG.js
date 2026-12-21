import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ar as t,At as n,Bn as r,C as i,Fn as a,G as o,Gn as s,Gr as c,Mt as l,S as u,Ui as d,Ur as f,Xr as p,Xt as m,Y as h,Zi as g,Zr as _,_ as v,a as y,aa as b,ai as x,an as S,b as C,c as w,ci as T,d as E,ea as D,f as O,fn as k,g as A,h as j,hr as M,i as N,ia as P,jt as F,kr as I,l as L,m as R,n as ee,o as z,oi as B,on as V,p as H,pn as te,ra as U,s as ne,si as re,sn as W,ta as G,u as ie,ui as K,ur as ae,v as oe,wr as se,x as ce,y as le}from"./index-CFN6gZBp.js";import{n as ue}from"./ChallengesPage-X9b7PcI9.js";var q=e(b(),1),de=e=>!Number.isInteger(e)||e<1||e>60?null:e===60?`start`:e>10?`tap`:e%2==0?`light`:`medium`,fe=(e,t)=>e.winners.length?e.winners.includes(t)?e.winners.length>1?`tie`:`win`:`loss`:`none`,pe=e=>e===`none`?null:e===`loss`||e===`tie`?e:`win`,J=1,me=1e4,Y=6e4,he=864e5,ge=252e5,_e=g.slice(0,5),ve={id:`accelerate`,label:`Accelerate`,description:`Make every generator deliver faster.`,type:`clock`},ye=e=>{let t=_e.slice(0,e.profile.units.length),n=t.map(e=>({id:e.id,tier:e,type:`block`,label:`Buy ${e.symbol}`,description:`Buy the rest of this level.`})),r=t.map(e=>({id:`speed:${e.id}`,tier:e,type:`speed`,label:`${e.symbol} speed`,description:`Spend generators to speed up this tier.`})),i=t.map(e=>({id:`one:${e.id}`,tier:e,type:`single`,label:`+1 ${e.symbol}`,description:`Buy one generator instead of a full level.`}));return[...n,ve,...r,...i].slice(0,10)},be=[{name:`Chain reaction`,production:48,clockSpeedPower:1,costMultiplier:1,startBytes:22e5,units:[28,14,1],levels:[2,1,0],progress:[4,2,1],resets:2,clock:2},{name:`Clock rush`,production:32,clockSpeedPower:4,costMultiplier:1,startBytes:65e4,units:[48,15,0],levels:[2,1,0],progress:[3,5,0],resets:1,clock:3,overclock:5},{name:`Bulk order`,production:56,clockSpeedPower:2,costMultiplier:.125,startBytes:12e7,units:[40,16,6,0],levels:[3,1,0,0],progress:[4,5,6,0],resets:3,clock:3},{name:`Heavy output`,production:96,clockSpeedPower:1.5,costMultiplier:1,startBytes:35e8,units:[80,38,20,1,0],levels:[4,3,2,0,0],progress:[2,2,3,1,0],resets:4,clock:4,overclock:5}],xe=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>16,0x85ebca6b),(t^t>>>13)>>>0},Se=e=>{let t=Math.floor((e-ge)/he)*he+ge;return{day:new Date(t).toISOString().slice(0,10),startAt:t,endAt:t+he}},Ce=e=>{let t=xe(`minute-to-win-it:v${J}:${e}`),n=be[t%be.length],r=90+(t>>>9)%21,i=_e.filter((e,t)=>n.units[t+1]>0),a=i[(t>>>3)%i.length],o=[{kind:`balance`,label:`Peak balance`,measure:`bytes`},{kind:`production`,label:`Most Bytes produced`,measure:`bytes`}];return a&&o.push({kind:`tier`,label:`Most ${a.symbol} generators`,measure:`count`,tierId:a.id}),{profile:{...n,startBytes:Math.round(n.startBytes*r/100),units:n.units.map((e,r)=>e+(r<n.units.length-1?(t>>>r*4+5)%Math.max(1,Math.ceil(e/7)):0)),progress:n.progress.map((e,r)=>r<n.progress.length-1?(e+(t>>>r*4+2)%3)%8:e)},objective:o[(t>>>16)%o.length]}},we=e=>{let t=Se(e);return{...t,id:`practice-${t.day}`,...Ce(t.day)}},Te=e=>({id:`match-v5-${e}`,...Ce(e)}),X=e=>e.resources[d],Ee=({profile:e})=>{let t=k();t.runLevers={production:e.production,costMultiplier:e.costMultiplier,clockSpeedPower:e.clockSpeedPower},t.resources[d]=e.startBytes*8,t.globalTickspeedMultiplier=e.clock,t.scaleUpCount=e.resets,t.scaleUpTargetTierIndex=Math.min(e.resets,e.units.length-1),e.overclock&&(t.overclockCount=1,t.overclockLastClaimCompletedLevels=e.overclock);for(let[n,r]of _e.slice(0,e.units.length).entries()){let i=f(t);t.purchased[r.id]=e.levels[n]*i+e.progress[n],t.owned[r.id]=Math.max(e.units[n],t.purchased[r.id]),t.resources[r.id]=t.owned[r.id],t.purchaseLevels[r.id]=e.levels[n]+1,t.purchaseLevelProgress[r.id]=e.progress[n],t.scaleUpTierCounts[r.id]=Math.max(0,e.resets-n),t.everUnlockedTierIds[r.id]=!0}if(e.units.at(-1)===0&&e.levels.at(-1)===0){let n=_e[e.units.length-2];t.purchaseLevels[n.id]<3&&(t.purchaseLevels[n.id]=3,t.purchased[n.id]=2*f(t)+t.purchaseLevelProgress[n.id],t.owned[n.id]=Math.max(t.owned[n.id],t.purchased[n.id]),t.resources[n.id]=t.owned[n.id])}return t},De=(e,t,n)=>{switch(e.kind){case`tier`:return t.owned[e.tierId]??0;case`production`:return n;default:return X(t)}},Oe=(e,t)=>{let n=Ee(e);return{problem:e,game:n,production:0,score:De(e.objective,n,0),startedAt:t,step:0,remaining:10,peak:X(n),finished:!1}},ke=(e,t)=>Math.max(0,Math.min(Y,Y-(t-e.startedAt))),Ae=(e,n)=>{if(e.finished)return e;let r=Math.floor((Y-ke(e,n))/250);if(r<=e.step)return e;let{game:i,peak:a,step:o,score:s,production:c}=e;for(;o<r;){let n=X(i);i=t(.25)(i),c+=Math.max(0,X(i)-n),s=Math.max(s,De(e.problem.objective,i,c)),a=Math.max(a,X(i)),o++}return{...e,game:i,peak:a,score:s,production:c,step:o,finished:o===Y/250}},je=e=>({accelerateLevel:e.game.globalTickspeedMultiplier,balanceProgress:r(X(e.game),a(e.game)),tiers:_e.slice(0,e.problem.profile.units.length).map(t=>({id:t.id,owned:e.game.owned[t.id],levels:e.game.purchaseLevels[t.id]-1,progress:e.game.purchaseLevelProgress[t.id]/f(e.game)*100}))}),Me=(e,t)=>{if(t.type===`clock`)return s(e);let n=t.tier.id;return t.type===`speed`?M(e,n,(e.tickspeedLevels[n]??1)+1):ae(c(e,n),e.purchaseLevels[n],f(e),e.purchaseLevelProgress[n],t.type===`single`?1:2**53-1)},Ne=(e,t)=>(t.type===`clock`?se(e):I(e)(t.tier))&&(t.type===`speed`?e.owned[t.tier.id]:X(e))>=Me(e,t),Pe=(e,t)=>t.type===`clock`?S(e):t.type===`speed`?V(t.tier.id)(e):W(t.tier.id,t.type===`single`?1:2**53-1)(e),Fe=e=>ye(e.problem).map(t=>({id:t.id,label:t.label,description:t.description,cost:Me(e.game,t),costUnit:t.type===`speed`?t.tier.symbol:null,affordable:Ne(e.game,t),enabled:!e.finished&&e.remaining>0})),Ie=(e,t,n)=>{let r=Ae(e,n),i=ye(r.problem).find(e=>e.id===t);if(n<e.startedAt||r.finished||r.remaining<=0||!i)return r;let a=r.game;if(!Ne(a,i))return r;let o=Pe(a,i);return o===a?r:{...r,game:o,remaining:r.remaining-1,score:Math.max(r.score,De(r.problem.objective,o,r.production)),peak:Math.max(r.peak,X(a),X(o))}},Le=e=>e.finished&&Number.isFinite(e.score)&&e.score>=0?e.score:null,Re=36e5,ze=`tens:minute:attempt-bank:v1`,Be=/^match-v[1-9]\d*-[0-9a-f]{32}$/,Ve=64,He=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>Ve||n.spent.some(e=>typeof e!=`string`||!Be.test(e)))throw Error(`Invalid attempt bank`);return n},Ue=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/Re);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*Re}},We=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(ze);return{record:Ue(He(n,t),t),raw:n}},Ge=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(ze,r)},Ke=(e,t)=>{try{let{record:n,raw:r}=We(e,t);return Ge(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+Re}}catch{return null}},qe=(e,t,n)=>{if(typeof t!=`string`||!Be.test(t))return!1;try{let{record:r,raw:i}=We(e,n);return r.spent.includes(t)?!0:r.balance?(Ge(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},Je=[{order:[`tier02`,`accelerate`,`tier01`,`tier03`],openMs:1250,repeatMs:4250,lastMs:38e3},{order:[`accelerate`,`tier03`,`tier01`,`tier02`],openMs:1750,repeatMs:3750,lastMs:34e3},{order:[`tier03`,`tier02`,`tier01`,`accelerate`],openMs:2500,repeatMs:4500,lastMs:48e3}],Ye=(e,t)=>({id:e,name:`Bot ${t+1}`,bot:!0,botStyle:t%Je.length}),Xe=e=>({style:e,nextAt:Je[e].openMs}),Ze=(e,t)=>{let{run:n,actions:r,seq:i,accepted:a,botState:o}=e,s=Je[o.style],c=o.nextAt,l=Math.min(t-n.startedAt,Y);for(;c<=s.lastMs&&c<=l&&n.remaining>0;){n=Ae(n,n.startedAt+c);let e=Fe(n).filter(e=>e.enabled&&e.affordable),t=(n.problem.objective.kind===`tier`&&e.some(e=>e.id===n.problem.objective.tierId)?n.problem.objective.tierId:null)??s.order.find(t=>e.some(e=>e.id===t))??e[0]?.id;if(t){let e=Ie(n,t,n.startedAt+c);e.remaining<n.remaining&&(r=[...r,{id:t,at:c,seq:++i}],a++),n=e}c+=s.repeatMs}return{...e,run:Ae(n,t),actions:r,seq:i,accepted:a,botState:{...o,nextAt:c}}},Qe=me,$e=e=>e===`duel`?2:6,et=(e,t)=>(e===`duel`||e===`group`)&&Number.isInteger(t)&&t>=2&&t<=$e(e),tt=({kind:e,seed:t,startAt:n,players:r})=>{if(!et(e,r.length)||new Set(r.map(e=>e.id)).size!==r.length)return null;let i=Te(t);return{kind:e,seed:t,problem:i,startAt:n,endAt:n+Y,finished:!1,players:new Map(r.map(({id:e,name:t,bot:r=!1,botStyle:a=0})=>[e,{id:e,name:t,bot:r,botState:r?Xe(a):null,accepted:0,seq:0,actions:[],left:!1,run:Oe(i,n)}]))}},nt=(e,t)=>{if(e.finished||t<e.startAt)return e;let n=t>=e.endAt,r=new Map;for(let[n,i]of e.players)r.set(n,i.left?i:i.bot?Ze(i,t):{...i,run:Ae(i.run,t)});return{...e,players:r,finished:n}},rt=(e,t,n,r)=>{let i=e.players.get(t);if(!i||i.left||i.bot||e.finished||r<e.startAt||r>=e.endAt||!Number.isSafeInteger(n?.seq)||n.seq<=i.seq||n.seq>1e3||typeof n?.id!=`string`)return e;let a=Math.floor(r-e.startAt),o=Ie(i.run,n.id,e.startAt+a),s=10-o.remaining,c=s>i.accepted?[...i.actions,{id:n.id,seq:n.seq,at:a}]:i.actions,l=new Map(e.players);return l.set(t,{...i,run:o,seq:n.seq,accepted:s,actions:c}),{...e,players:l}},it=(e,t)=>{let n=e.players.get(t);return e.finished||!n||n.left?e:{...e,players:new Map(e.players).set(t,{...n,left:!0})}},at=e=>{if(!e.finished)return null;let t=[...e.players.values()].map(e=>({id:e.id,name:e.name,bot:e.bot,score:e.left?null:Le(e.run),left:e.left,actions:e.actions})).sort((e,t)=>(t.score??-1)-(e.score??-1)),n=t.filter(e=>e.score!=null),r=n[0]?.score,i=n.length>=2?n.filter(e=>e.score===r).map(e=>e.id):[];return{seed:e.seed,rows:t,winners:i}},ot=(e,t,n,r)=>{if(!e||!/^[0-9a-f]{32}$/.test(e.seed)||!Array.isArray(e.rows)||!Array.isArray(e.winners)||e.rows.length<2||e.rows.length>6||new Set(e.rows.map(e=>e.id)).size!==e.rows.length||!e.rows.some(e=>e.id===n))return!1;let i=Te(e.seed);if(i.id!==t)return!1;let a=-1;for(let t of e.rows){if(!Array.isArray(t.actions)||t.actions.length>10||typeof t.left!=`boolean`)return!1;if(t.left){if(t.score!==null)return!1;continue}let e=Oe(i,0),o=-1,s=0;for(let i of t.actions){if(!Number.isInteger(i?.at)||i.at<0||i.at<o||i.at>=6e4||!Number.isSafeInteger(i.seq)||i.seq<=s||t.id===n&&r.get(i.seq)!==i.id)return!1;let a=Ie(e,i.id,i.at);if(a.remaining!==e.remaining-1)return!1;e=a,o=i.at,s=i.seq}let c=Le(Ae(e,Y));if(c===null||t.score!==c)return!1;a=Math.max(a,c)}let o=e.rows.filter(e=>e.score!=null),s=o.length>=2?o.filter(e=>e.score===a).map(e=>e.id).sort():[];return JSON.stringify(s)===JSON.stringify([...e.winners].sort())},st=(e,t,n)=>{let r=e.players.get(t);if(!r)return null;let i=null,a=null;return!e.finished&&n>=e.startAt&&(a=[...e.players.values()].map((e,n)=>{let r=!e.left&&Number.isFinite(e.run.score)&&e.run.score>=0;return e.id!==t&&r&&(i=Math.max(i??0,e.run.score)),{seat:n,name:String(e.name??``).slice(0,48),self:e.id===t,score:r?e.run.score:null}})),{hostNow:n,startAt:e.startAt,endAt:e.endAt,remaining:r.run.remaining,balance:r.run.game.resources[d],peak:r.run.peak,score:r.run.score,opponentScore:i,liveScores:a,problem:{id:e.problem.id,name:e.problem.profile.name,production:e.problem.profile.production,objective:e.problem.objective,resets:e.problem.profile.resets,overclock:e.problem.profile.overclock},choices:Fe(r.run),factory:je(r.run),results:e.finished?at(e):null}},ct=5,lt=`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`,ut=/^[DG]-[2-9A-HJ-NP-Z]{8}$/,dt=8192,ft=1e4,pt=13e3,mt=18e4,ht=/^[0-9a-f]{32}$/,gt=()=>performance.timeOrigin+performance.now(),_t=e=>e===`D`?`duel`:`group`,vt=(e,t=crypto)=>`${e===`duel`?`D`:`G`}-${Array.from(t.getRandomValues(new Uint8Array(8)),e=>lt[e&31]).join(``)}`,yt=e=>{let t=e.trim().toUpperCase();return ut.test(t)?{code:t,kind:_t(t[0])}:null},bt=async e=>{let t=new TextEncoder().encode(`tens-private-minute-v${ct}:${e}`),n=await crypto.subtle.digest(`SHA-256`,t);return Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,`0`)).join(``)},xt=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),St=e=>typeof e==`number`&&Number.isFinite(e),Z=e=>Number.isFinite(e)&&e>=0,Ct=e=>{if(!e||!St(e.hostNow)||!St(e.startAt)||e.endAt-e.startAt!==6e4||!Number.isInteger(e.remaining)||e.remaining<0||e.remaining>10||!Z(e.balance)||!Z(e.peak)||!Z(e.score)||e.peak<e.balance||e.opponentScore!=null&&!Z(e.opponentScore)||typeof e.problem?.id!=`string`||typeof e.problem?.name!=`string`||!St(e.problem?.production)||typeof e.problem?.objective?.label!=`string`||![`bytes`,`count`].includes(e.problem?.objective?.measure)||!Array.isArray(e.choices)||e.choices.length!==10||!Z(e.factory?.balanceProgress)||e.factory.balanceProgress>1||!Number.isInteger(e.factory?.accelerateLevel)||e.factory.accelerateLevel<0||!Array.isArray(e.factory?.tiers)||e.factory.tiers.length<3||e.factory.tiers.length>5||e.factory.tiers.some((e,t)=>e?.id!==g[t].id||!Z(e.owned)||!Number.isInteger(e.levels)||e.levels<0||!Z(e.progress)||e.progress>100)||e.choices.some(e=>typeof e?.id!=`string`||typeof e.label!=`string`||typeof e.description!=`string`||!St(e.cost)||typeof e.enabled!=`boolean`||typeof e.affordable!=`boolean`))return null;let{liveScores:t,results:n}=e;if(t!=null){if(!Array.isArray(t)||t.length<2||t.length>6||t.some(e=>!Number.isInteger(e?.seat)||e.seat<0||e.seat>5||typeof e.name!=`string`||e.name.length>48||typeof e.self!=`boolean`||e.score!==null&&!Z(e.score))||new Set(t.map(e=>e.seat)).size!==t.length)return null;let n=t.filter(e=>e.self);if(n.length!==1||n[0].score!==e.score)return null}return n&&(!Array.isArray(n.rows)||n.rows.length<2||n.rows.length>6||!Array.isArray(n.winners)||n.winners.some(e=>!ht.test(e))||n.rows.some(e=>!ht.test(e?.id)||typeof e.name!=`string`||e.score!==null&&!Z(e.score)))?null:e},wt=({transport:e,kind:t,code:n,creator:r,soloBots:i=0,onChange:a=()=>{},commitAttempt:o=()=>!1,now:s=gt,randomToken:c=xt,computeProof:l=bt,every:u=setInterval,stopEvery:d=clearInterval})=>{let f=c(),p=!1,m={phase:`waiting`,creator:r,solo:i>0,attemptConfirmed:!1,canAddBot:!1,people:[],seats:[],ready:0,canStart:!1,frame:null,error:``,code:n,me:f,offset:null},h=null,g=new Map,_=null,v=null,y=null,b=Array.from({length:Math.max(0,Math.min(i,$e(t)-1))},(e,t)=>Ye(c(),t)),x=0,S=!1,C=new Map,w=null,T=null,E=!1,D=null,O=null,k=null,A=null,j=new Set,M=e=>{p||(m={...m,...e},a(m))},N=()=>{D!==null&&d(D),D=null},P=t=>{m.phase!==`finished`&&m.phase!==`error`&&(N(),M({phase:`error`,error:t}),Promise.resolve(e.leave()).catch(()=>{}))},F=(t,n={},r)=>{if(p)return;let i=JSON.stringify({v:ct,type:t,...n});i.length>dt||Promise.resolve(e.send({data:i,to:r})).catch(()=>{})},I=(e,t=!1)=>F(`hello`,{nonce:f,creator:r,reply:t,proof:O},e),L=()=>new Map((h?.players??[]).map(e=>[e.id,e.name])),R=()=>[...g.entries()].filter(([e])=>L().has(e)),ee=()=>R().filter(([,e])=>e.ready),z=()=>h&&et(t,h.players.length+b.length+1)&&ee().length===h.players.length,B=()=>{if(y||m.frame||m.phase===`error`)return;let e=[{name:h?.localName||`You`,bot:!1,self:!0,ready:!0},...[...L().entries()].map(([e,t])=>({name:t,bot:!1,ready:!!g.get(e)?.ready})),...b.map(e=>({name:e.name,bot:!0,ready:!0}))],n=e.map(e=>e.name);M({people:n,seats:e,ready:r?1+ee().length+b.length:1,canStart:r&&z()&&!E,canAddBot:r&&t===`group`&&!!h&&n.length<$e(t)&&!E})},V=()=>{!m.canAddBot||p||y||E||(b=[...b,Ye(c(),b.length)],B())},H=(e,t)=>{v=e,M({phase:e.results?`finished`:`play`,frame:e,offset:t,attemptConfirmed:S})},te=()=>{let e=s();if(e>=y.startAt&&!S){if(!et(t,[...y.players.values()].filter(e=>!e.left).length)){P(`Not enough players reached the shared start. No attempt was used.`);return}if(e>=y.endAt||!o(y.problem.id)){P(`No attempt could be used. This match won’t start.`);return}S=!0}y=nt(y,e);let n=st(y,f,e);H(n,0);for(let[t,n]of R()){let r=st(y,n.nonce,e);!r||y.finished&&j.has(n.nonce)||F(`frame`,{frame:r},t)}y.finished&&(A??=e,(!R().some(([,e])=>y.players.has(e.nonce)&&!j.has(e.nonce))||e-A>=ft)&&N())},U=async()=>{if(!r||p||E||y||!z())return;E=!0;let n=ee().map(([e,t])=>({id:t.nonce,name:L().get(e)})),i=n.map(e=>e.id).sort().join(`|`);B();try{let r=await e.seal();if(p)return;if(!r||!Array.isArray(r.players)){P(`Game Center couldn’t confirm who was in the room.`);return}W(r);let a=ee().map(([,e])=>e.nonce).sort().join(`|`);if(!z()||a!==i){P(`The room changed before the round. Share a new code to try again.`);return}if(y=tt({kind:t,seed:c(),startAt:s()+Qe,players:[{id:f,name:h.localName||`Host`},...n,...b]}),!y){P(`Game Center couldn’t lock this room.`);return}te()}catch{P(`Game Center couldn’t start the match.`)}finally{E=!1,y||B()}},ne=()=>{!_||T||w&&s()-w.sent<500||(w={nonce:c(),sent:s()},F(`ping`,{nonce:w.nonce},_))},re=()=>{let e=R().filter(([,e])=>e.creator);e.length>+!r?P(`This code has more than one host. Create a new code.`):!r&&e.length&&(_=e[0][0],ne())},W=e=>{if(p||m.phase===`finished`||m.phase===`error`||!e?.localPlayerId||!Array.isArray(e.players))return;let n=h;h=e,y||(b=b.slice(0,Math.max(0,$e(t)-1-e.players.length)));let i=L();(!n||n.players.length!==e.players.length||e.players.some(e=>!n.players.some(t=>t.id===e.id)))&&(k=s()+mt);for(let[e,t]of g)i.has(e)||(g.delete(e),y&&=it(y,t.nonce));if(!r&&_&&!i.has(_))P(`The host disconnected. This round has no result.`);else{for(let e of i.keys())n?.players.some(t=>t.id===e)&&g.has(e)||I(e);B()}},G=({from:n,data:i}={})=>{if(p||m.phase===`error`||typeof i!=`string`||i.length>dt||!L().has(n))return;let a;try{a=JSON.parse(i)}catch{return}if(!a||a.v!==ct||m.phase===`finished`&&a.type!==(r?`finished-ack`:`frame`))return;if(a.type===`hello`){if(!O||a.proof!==O||y||m.frame||typeof a.creator!=`boolean`||!ht.test(a.nonce)||a.nonce===f||[...g.entries()].some(([e,t])=>e!==n&&t.nonce===a.nonce))return;let e=g.get(n);if(e&&(e.nonce!==a.nonce||e.creator!==a.creator))return;e||g.set(n,{nonce:a.nonce,creator:a.creator,ready:!1}),a.reply||I(n,!0),re(),B();return}let c=g.get(n);if(c){if(r){if(y?.finished&&a.type===`finished-ack`&&a.problem===y.problem.id){j.add(c.nonce);return}a.type===`ping`&&ht.test(a.nonce)&&F(`pong`,{nonce:a.nonce,time:s()},n),a.type===`ready`&&!y&&!c.creator&&(c.ready||(k=s()+mt),c.ready=!0,B(),t===`duel`&&U()),a.type===`tap`&&y&&(y=rt(y,c.nonce,a,s()))}else if(n===_&&c.creator){if(a.type===`pong`&&w&&a.nonce===w.nonce&&St(a.time)){let e=s(),t=e-w.sent;t>=0&&t<=2e3&&(T=a.time-(w.sent+e)/2,F(`ready`,{},_))}if(a.type===`frame`&&T!==null){let t=Ct(a.frame);if(!t||v&&(v.startAt!==t.startAt||v.problem.id!==t.problem.id||v.hostNow>t.hostNow||v.peak>t.peak||v.score>t.score||v.remaining<t.remaining))return;if(t.results){if(v?.results){F(`finished-ack`,{problem:v.problem.id},_);return}if(!ot(t.results,t.problem.id,f,C)){P(`The final scores couldn’t be verified.`);return}}if(!S&&t.hostNow>=t.startAt){if(t.results||s()+T>=t.endAt||!o(t.problem.id)){P(`No attempt could be used. You did not enter this match.`);return}S=!0}v||Promise.resolve(e.seal()).catch(()=>{}),H(t,T),t.results&&(F(`finished-ack`,{problem:t.problem.id},_),N())}}}},ie=()=>{if(!(p||m.phase===`error`)){if(y)te();else if(v&&!v.results&&T!==null&&s()+T>v.endAt+pt)P(`The final result didn’t arrive from the host.`);else if(!m.frame){if(k!==null&&s()>=k){P(`This room waited too long to start. Share a new code to try again.`);return}for(let e of L().keys())g.has(e)||I(e);ne(),!r&&T!==null&&_&&F(`ready`,{},_)}}};return{connect:async()=>{M({});try{if(O=await l(n),p)return;let r=await e.connect({kind:t,partyCode:n,onRoster:W,onPacket:G,onFailure:()=>P(`The Game Center match disconnected.`)});if(p)return;W(r),m.phase!==`error`&&(D=u(ie,250)),i>0&&U()}catch{P(`Couldn’t connect to Game Center. Try the code again.`)}},close:()=>{p=!0,N(),Promise.resolve(e.leave()).catch(()=>{})},action:e=>{if(p||m.phase!==`play`||!S||!m.frame?.choices.some(t=>t.id===e&&t.enabled&&t.affordable))return;let t=s(),n=t+(r?0:T??0);n<m.frame.startAt||n>=m.frame.endAt||(r&&y?y=rt(y,f,{id:e,seq:++x},t):_&&x<1e3&&(C.set(++x,e),F(`tap`,{id:e,seq:x},_)))},start:U,addBot:V}},Tt=(e,t,n)=>{let r=(0,q.useRef)(e);(0,q.useEffect)(()=>{let i=e&&!r.current;r.current=e,i&&n&&t&&!document.hidden&&m(t)},[e])},Q=K(),Et=G.section`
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

  ${e=>e.$deck&&U`
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
  `}

  ${e=>e.$round&&U`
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
`,Dt=G.header`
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
`,Ot=D`
  50% { box-shadow: inset 0 0 0 2px currentColor; }
`,kt=G.section`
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
    animation: ${Ot} 1s ease-in-out infinite;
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
`,At=G.progress`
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
`,jt=G.div`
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
`;function Mt({$remaining:e=0}){return(0,Q.jsx)(jt,{"aria-hidden":`true`,children:Array.from({length:10},(t,n)=>(0,Q.jsx)(`span`,{"data-remaining":n<e},n))})}var Nt=G.div`
  ${e=>e.$intro&&U`
    && { grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); }
  `}

  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr));
  gap: .48rem;
  min-width: 0;
  ${e=>e.$modes&&U`grid-template-columns: repeat(${e.$modes}, minmax(0, 1fr));`}
  &[data-variant='factory'] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  &[data-variant='factory'] > button { text-align: start; }
  @media (min-width: 680px) {
    &[data-variant='factory'] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
`,Pt=U`
  min-width: 0;
  min-height: 44px;
  border-radius: .62rem;
  color: var(--mt-text);
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,$=G.button`
  ${e=>e.$quiet&&U`
    && { border-color: transparent; background: transparent; }
  `}

  ${Pt}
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
`,Ft=G.div`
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
`,It=G.input`
  ${Pt}
  width: 100%;
  padding: .46rem .6rem;
  border: 1px solid var(--mt-line);
  background: var(--mt-surface);
  font: 600 1rem/1.2 var(--mt-mono);
  text-transform: uppercase;
  letter-spacing: .025em;
  caret-color: var(--mt-accent);
  &::placeholder { color: var(--mt-muted); opacity: 1; }
`,Lt=G.p`
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,Rt=G(Ft)`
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
`,zt=G.section`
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
`,Bt=G(x)`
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
`,Vt=G.div`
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
`,Ht=G.div`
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
`,Ut=G.ul`
  display: grid;
  list-style: none;
  gap: .36rem;
  margin: 0;
  padding: 0;
  min-width: 0;
`,Wt=G.li`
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
`,Gt=G.dialog`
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
`,Kt=G.header`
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

`,qt=G.ul`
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
`,Jt=G.div`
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
`,Yt=()=>({wall:Date.now(),mono:performance.now(),last:0}),Xt=e=>(e.last=Math.max(e.last,performance.now()-e.mono,Date.now()-e.wall),e.last),Zt=e=>{let t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`};function Qt({attempts:e}){if(!e)return(0,Q.jsx)(Lt,{children:`Checking your attempts…`});let{balance:t,nextAt:n,observedAt:r}=e,i=n===null?null:Math.max(0,n-r),a=i===null?0:Math.max(0,1-i/Re);return(0,Q.jsxs)(Vt,{role:`group`,"aria-label":`Attempt bank`,children:[(0,Q.jsxs)(`div`,{className:`attempt-line`,children:[(0,Q.jsx)(`span`,{children:`Attempts`}),(0,Q.jsxs)(`strong`,{children:[t,` of `,10]})]}),(0,Q.jsx)(`div`,{className:`attempt-slots`,"aria-hidden":`true`,children:Array.from({length:10},(e,n)=>(0,Q.jsx)(`span`,{"data-filled":n<t,style:{"--attempt-fill":`${n<t?100:n===t?a*100:0}%`}},n))}),i!==null&&(0,Q.jsxs)(`p`,{children:[`Next attempt in `,(0,Q.jsx)(`span`,{children:Zt(i)})]})]})}var $t=(e,t)=>t===`bytes`?te(e):new Intl.NumberFormat(void 0,{notation:e>=1e6?`compact`:`standard`,maximumFractionDigits:2}).format(e),en=(e,t)=>`${e.toLocaleString()}${t.measure===`bytes`?` bits`:``}`;function tn({active:e,children:t}){let n=(0,q.useRef)(null);return(0,q.useLayoutEffect)(()=>{if(!e)return;let t=n.current;return t?.showModal(),()=>{t?.open&&t.close()}},[e]),e?(0,Q.jsx)(Gt,{ref:n,"aria-label":`Active Min It round`,onCancel:e=>e.preventDefault(),children:t}):t}var nn=`tens_min_it_intro`,rn=()=>{try{return window.localStorage.getItem(nn)}catch{return null}};function an({onPlay:e,onSkip:t}){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Dt,{children:[(0,Q.jsx)(`h2`,{children:`Minute to Win It`}),(0,Q.jsx)(`p`,{children:`One free solo round.`})]}),(0,Q.jsxs)(qt,{"aria-label":`Min It format`,children:[(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,Q.jsx)(`strong`,{children:`One goal`})]}),(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,children:`⏱`}),(0,Q.jsx)(`strong`,{children:`60 seconds`})]}),(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,children:`✦`}),(0,Q.jsx)(`strong`,{children:`10 taps`})]})]}),(0,Q.jsxs)(Nt,{$intro:!0,children:[(0,Q.jsx)($,{$primary:!0,onClick:e,children:`Play free round`}),(0,Q.jsx)($,{$quiet:!0,onClick:t,children:`Not now`})]})]})}function on({mode:e}){return(0,Q.jsx)(`svg`,{className:`mode-glyph`,"aria-hidden":`true`,viewBox:`0 0 36 28`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.55`,strokeLinecap:`round`,strokeLinejoin:`round`,children:e===`duel`?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`path`,{d:`m6 5 4 1 15 15-2 2L8 8 6 5Zm16 14 5-5m-2 7 4 4M30 5l-4 1-6 6m-5 5-4 4 2 2 4-4m-8-5 5 5m-3 2-4 4`}),(0,Q.jsx)(`path`,{d:`M17 5h2M5 13v2m26-2v2`,opacity:`.55`})]}):e===`group`?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`path`,{d:`m18 5-8 14m8-14 8 14M10 19h16`,opacity:`.55`}),(0,Q.jsx)(`circle`,{cx:`18`,cy:`6`,r:`4`}),(0,Q.jsx)(`circle`,{cx:`9`,cy:`20`,r:`4`}),(0,Q.jsx)(`circle`,{cx:`27`,cy:`20`,r:`4`})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`rect`,{x:`7`,y:`8`,width:`22`,height:`15`,rx:`4`}),(0,Q.jsx)(`path`,{d:`M18 3v5m-14 6v4m28-4v4m-20-3h2m8 0h2m-9 4h6`})]})})}var sn=e=>e.costUnit?`${$t(e.cost,`count`)} ${e.costUnit}`:te(e.cost);function cn({choices:e,factory:t,locked:n,onTap:r}){let a=P(),o=new Map(e.map(e=>[e.id,e])),s=o.get(`accelerate`),c=e=>({"aria-label":e.label,"aria-description":`${e.description} Cost: ${sn(e)}.`,title:e.description,disabled:n||!e.enabled||!e.affordable,onClick:()=>r(e.id),type:`button`});return(0,Q.jsxs)(Jt,{role:`group`,"aria-label":`Tournament actions`,children:[s&&(0,Q.jsxs)(R,{children:[(0,Q.jsxs)(O,{children:[(0,Q.jsx)(`h2`,{children:`Accelerate`}),(0,Q.jsxs)(E,{children:[`Level `,t.accelerateLevel]})]}),(0,Q.jsxs)(x,{"data-minute-accelerate":!0,...c(s),color:s.affordable?`#3b82f6`:`darkgrey`,children:[(0,Q.jsx)(re,{"aria-hidden":`true`,children:`🌐 `}),(0,Q.jsx)(T,{children:sn(s)})]})]}),(0,Q.jsx)(le,{"aria-label":`Factory generators`,children:t.tiers.map((e,t)=>{let n=g[t],r=o.get(`speed:${e.id}`),s=o.get(e.id);return(0,Q.jsxs)(oe,{$accent:a.tierAccents[t%a.tierAccents.length],"aria-label":`${n.name} layer`,children:[(0,Q.jsxs)(u,{children:[(0,Q.jsx)(C,{children:(0,Q.jsx)(ce,{children:n.symbol})}),(0,Q.jsx)(v,{title:`Owned`,children:$t(e.owned,`count`)})]}),r&&(0,Q.jsx)(i,{...c(r),variant:`success`,children:(0,Q.jsxs)(B,{children:[`⚡ `,sn(r)]})}),s&&(0,Q.jsxs)(y,{...c(s),variant:`plain`,$progress:e.progress,children:[(0,Q.jsxs)(ne,{children:[`🛒 `,e.levels]}),(0,Q.jsx)(z,{children:sn(s)})]})]},e.id)})}),e.some(e=>e.id.startsWith(`one:`))&&(0,Q.jsx)(Nt,{children:e.filter(e=>e.id.startsWith(`one:`)).map(e=>(0,Q.jsxs)(x,{"data-minute-single":!0,...c(e),variant:`plain`,children:[(0,Q.jsx)(re,{children:e.label}),(0,Q.jsx)(T,{children:sn(e)})]},e.id))})]})}function ln({rows:e,objective:t}){let n=[...e].sort((e,t)=>(t.score??-1)-(e.score??-1)||e.seat-t.seat);return(0,Q.jsx)(`ol`,{className:`live-scores`,role:`list`,"aria-label":`Live scores`,children:n.map(e=>{let r=e.score==null?null:$t(e.score,t.measure),i=r==null?null:1+n.filter(t=>t.score!=null&&t.score>e.score).length,a=i!=null&&n.some(t=>t.seat!==e.seat&&t.score===e.score),o=r!=null&&n.some(n=>n.score!=null&&n.score!==e.score&&$t(n.score,t.measure)===r),s=e.self?`You`:e.name||`Player ${e.seat+1}`;return(0,Q.jsxs)(`li`,{"data-self":e.self||void 0,children:[(0,Q.jsx)(`span`,{className:`live-place`,"aria-label":i==null?void 0:a?`Tied for place ${i}`:`Place ${i}`,children:i==null?`·`:a?`=${i}`:i}),(0,Q.jsx)(`span`,{className:`live-name`,title:s,children:s}),r==null?(0,Q.jsx)(`span`,{className:`live-left`,children:`Left match`}):(0,Q.jsxs)(`strong`,{title:en(e.score,t),children:[o?`≈`:``,r]})]},e.seat)})})}function un({seed:e,balance:t,score:n,objective:r,remaining:i,choices:a,factory:o,timeLeft:s,prepMs:c=0,waiting:l,eventHaptics:u,onTap:d,onExitPrep:f,opponentScore:g,liveScores:v}){let y=c>0,b=Math.ceil(s/1e3),x=!!(a&&!y&&!l&&b>0),S=x&&b<=10,C=x?v??(Number.isFinite(g)?[{seat:0,self:!0,score:n},{seat:1,self:!1,name:`Best opponent`,score:g}]:null):null,T=$t(n,r.measure),E=(0,Q.jsxs)(`span`,{className:`seed-multiplier`,"aria-label":`${e.name}: ${e.production} times production`,title:`${e.name}: ×${e.production} production`,children:[`×`,e.production]}),D=(0,q.useRef)(null);(0,q.useEffect)(()=>{x?D.current!==b&&(D.current=b,u&&!document.hidden&&m(de(b))):D.current=null},[x,b,u]);let O=_(t),k=p(t);return(0,Q.jsxs)(Q.Fragment,{children:[y&&f?(0,Q.jsxs)(`div`,{className:`round-heading`,children:[(0,Q.jsx)(h,{children:`Min It`}),(0,Q.jsx)($,{type:`button`,$quiet:!0,onClick:f,children:`Exit countdown`})]}):(0,Q.jsx)(h,{children:`Min It`}),a&&(0,Q.jsx)(Q.Fragment,{children:(0,Q.jsxs)(H,{$raised:!0,"aria-label":`Factory balance`,role:`group`,style:C?{"--minute-balance-size":`1.25rem`}:void 0,children:[(0,Q.jsxs)(A,{children:[(0,Q.jsx)(j,{style:C?{fontSize:`var(--minute-balance-size)`,lineHeight:1.2}:void 0,children:O}),O!==k&&(0,Q.jsx)(N,{"aria-label":`balance in bits: ${k}`,children:k})]}),(0,Q.jsx)(ie,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>(0,Q.jsx)(w,{children:(0,Q.jsx)(L,{$fraction:Math.min(1,Math.max(0,o.balanceProgress*8-t))})},t))})]})}),a?(0,Q.jsxs)(kt,{"aria-label":`Round status`,"data-preparing":y,"data-competing":C||void 0,children:[(0,Q.jsxs)(`div`,{"data-stat":`clock`,"data-urgent":S||void 0,children:[C?(0,Q.jsxs)(`h2`,{children:[`Goal: `,r.label]}):(0,Q.jsx)(`span`,{className:`stat-label`,children:y?`Starts in`:`Time left`}),(0,Q.jsx)(`strong`,{role:`timer`,"aria-label":y?`Preparation countdown`:`Time left`,children:y?Math.ceil(c/1e3):Zt(s)}),(0,Q.jsx)(At,{$urgent:S,value:y?Math.min(c,me):s,max:y?me:Y,"aria-label":y?`Preparation time remaining`:`Round time remaining`})]}),(0,Q.jsx)(`div`,{"data-stat":`peak`,children:C?(0,Q.jsx)(ln,{rows:C,objective:r}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`h2`,{children:[`Goal: `,r.label]}),(0,Q.jsxs)(`div`,{className:`score-line`,children:[(0,Q.jsxs)(`span`,{className:`score-value`,children:[(0,Q.jsx)(`span`,{className:`stat-label`,children:`Score`}),(0,Q.jsx)(`strong`,{children:T})]}),E]})]})}),(0,Q.jsxs)(`div`,{"data-stat":`taps`,children:[(0,Q.jsxs)(`span`,{className:`tap-label`,children:[(0,Q.jsx)(`strong`,{children:i}),` `,(0,Q.jsx)(`span`,{children:`taps left`})]}),(0,Q.jsx)(Mt,{$remaining:i})]})]}):(0,Q.jsx)(Kt,{children:(0,Q.jsx)(`div`,{className:`round-objective`,children:(0,Q.jsxs)(`h2`,{children:[`Goal: `,r.label]})})}),a&&(0,Q.jsxs)(Q.Fragment,{children:[l&&!y&&(0,Q.jsx)(Lt,{role:`status`,children:`Starting together…`}),(0,Q.jsx)(cn,{choices:a,factory:o,locked:y||l||s===0,onTap:d})]})]})}function dn({allowFriends:e=!1,allowPractice:t=!1,allowBots:r=!1,eventHaptics:i=!1,onRoundActive:a}){let o=e&&l,s=o||r,[c,u]=(0,q.useState)(null),[d,f]=(0,q.useState)(rn),[p,m]=(0,q.useState)(!1),h=(o||t||r)&&d!==`seen`&&d!==`played`,g=(o||t||r)&&d!==`played`,_=(0,q.useCallback)(e=>{f(e);try{window.localStorage.setItem(nn,e)}catch{}},[]),[v,y]=(0,q.useState)(0),[b,x]=(0,q.useState)(0),[S,C]=(0,q.useState)(null),[w,T]=(0,q.useState)(null),[E,D]=(0,q.useState)(``),[O,k]=(0,q.useState)(``),A=(0,q.useRef)(null),j=(0,q.useRef)(null),M=(0,q.useRef)(null),N=(0,q.useRef)(null),P=(0,q.useCallback)(()=>N.current?Math.round(N.current.wall+performance.now()-N.current.monotonic):NaN,[]),I=(0,q.useCallback)(()=>{let e=P(),t=Ke(window.localStorage,e);return C(n=>t?.nextAt===null&&n?.nextAt===null?n:t&&{...t,observedAt:e}),t},[P]),L=!w&&!c,R=L&&!h,z=w?.phase===`finished`,B=!!c?.finished,V=w?.frame,H=!(!c||c.finished),te=c?.startedAt,U=w?.phase===`play`,ne=H||U||B||z;(0,q.useLayoutEffect)(()=>(a?.(ne),()=>a?.(!1)),[ne,a]),(0,q.useEffect)(()=>()=>j.current?.close(),[]),(0,q.useEffect)(()=>{if(!H)return;let e=()=>{let e=A.current;if(!e)return;let t=Xt(e);e.freePending&&t>=te&&(e.freePending=!1,_(`played`)),y(t),u(e=>Ae(e,t))},t=setInterval(e,125);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[H,te,_]),(0,q.useEffect)(()=>{if(!U)return;let e=()=>x(performance.timeOrigin+performance.now());e();let t=setInterval(e,125);return()=>clearInterval(t)},[U]),(0,q.useEffect)(()=>{(B||z)&&M.current?.focus()},[B,z]);let re=z&&V?.results?fe(V.results,w.me):null;Tt(B||z&&!!V?.results,pe(re),i),(0,q.useEffect)(()=>{if(!s)return;let e=!1,t=!1,n=async()=>{if(!t){t=!0;try{let t=await ee();if(e||!t.ok)return;N.current={wall:t.serverNowMs,monotonic:performance.now()},I()}finally{t=!1}}};n();let r=setInterval(n,6e4),i=()=>{document.hidden||n()};return document.addEventListener(`visibilitychange`,i),()=>{e=!0,clearInterval(r),document.removeEventListener(`visibilitychange`,i)}},[s,I]),(0,q.useEffect)(()=>{if(!s||!R)return;let e=()=>{document.hidden||I()};e();let t=setInterval(e,1e3);return()=>clearInterval(t)},[s,R,I]);let W=(e=!1)=>{if(e?!g:!t)return;let n=Oe(we(Date.now()),me);A.current={...Yt(),freePending:e},y(0),m(e),u(n)},G=e=>{let t=Xt(A.current);y(t),u(n=>Ie(n,e,t))},ie=(e,t,i,a=!1)=>{if((a?!r:!o)||j.current)return;if(k(``),!I()?.balance){k(`No attempt is available right now.`);return}let s=wt({transport:a?n():F(),kind:e,code:t,creator:i,soloBots:+!!a,onChange:T,commitAttempt:e=>{let t=qe(window.localStorage,e,P());return I(),t}});j.current=s,s.connect()},K=()=>{j.current?.close(),j.current=null,T(null),A.current=null,u(null),k(``)},ae=()=>{A.current&&Xt(A.current)<te&&K()},oe=()=>{w?.solo&&V&&Math.max(V.hostNow,performance.timeOrigin+performance.now())<V.startAt&&K()},se=()=>{j.current&&K(),ie(`duel`,vt(`duel`),!0,!0)},ce=e=>{e.preventDefault();let t=yt(E);t?ie(t.kind,t.code,!1):k(`Enter the duel or group code your friend shared.`)},le=async()=>{try{await navigator.clipboard.writeText(w.code),k(`Code copied.`)}catch{k(`Select and copy the code to share it.`)}},ue=V?Math.max(V.hostNow,(b||performance.timeOrigin+performance.now())+(w.offset??0)):null,de=V?Math.max(0,Math.min(Y,V.endAt-ue)):Y,J=V?.results,he=J?.winners.length?J.winners.length>1?J.winners.includes(w.me)?`You tied for first`:`Tie for first`:J.winners.includes(w.me)?`You won`:`${J.rows[0]?.name} wins`:`No winner`;return(0,Q.jsx)(tn,{active:ne,children:(0,Q.jsxs)(Et,{"aria-label":`Min It`,$deck:R,$round:!!(c||V&&w.phase!==`error`),children:[L&&h&&(0,Q.jsx)(an,{onPlay:()=>W(!0),onSkip:()=>_(`seen`)}),R&&(0,Q.jsxs)(Rt,{children:[(0,Q.jsxs)(Dt,{$compact:!0,className:`deck-hud`,children:[(0,Q.jsxs)(`div`,{className:`deck-heading`,children:[(0,Q.jsx)(`h2`,{children:`Minute to Win It`}),(0,Q.jsxs)(`p`,{className:`rules`,children:[(0,Q.jsx)(`span`,{children:`60s`}),(0,Q.jsx)(`span`,{children:`10 taps`})]})]}),s&&(0,Q.jsx)(Qt,{attempts:S})]}),(o||r)&&(0,Q.jsxs)(zt,{"aria-label":`Match`,children:[(0,Q.jsxs)(`h3`,{children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,children:`⚔`}),` Match`]}),(0,Q.jsxs)(Nt,{$modes:(o?2:0)+Number(r),children:[o&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Bt,{"data-mode":`duel`,"aria-label":`Host a duel`,variant:`info`,disabled:!S?.balance,onClick:()=>ie(`duel`,vt(`duel`),!0),children:[(0,Q.jsx)(on,{mode:`duel`}),(0,Q.jsxs)(`span`,{className:`key-face`,children:[`Duel`,(0,Q.jsx)(`small`,{"aria-hidden":`true`,children:`1 vs 1`})]})]}),(0,Q.jsxs)(Bt,{"data-mode":`group`,"aria-label":`Host a group`,variant:`smart`,disabled:!S?.balance,onClick:()=>ie(`group`,vt(`group`),!0),children:[(0,Q.jsx)(on,{mode:`group`}),(0,Q.jsxs)(`span`,{className:`key-face`,children:[`Group`,(0,Q.jsx)(`small`,{"aria-hidden":`true`,children:`2–6 players`})]})]})]}),r&&(0,Q.jsxs)(Bt,{"data-mode":`bot`,"aria-label":`Play a bot`,variant:`primary`,disabled:!S?.balance,onClick:se,children:[(0,Q.jsx)(on,{mode:`bot`}),(0,Q.jsxs)(`span`,{className:`key-face`,children:[`Bot`,(0,Q.jsx)(`small`,{"aria-hidden":`true`,children:`vs CPU`})]})]})]}),o?(0,Q.jsxs)(`form`,{onSubmit:ce,children:[(0,Q.jsx)(`label`,{htmlFor:`minute-code`,children:`Friend’s room code`}),(0,Q.jsx)(It,{id:`minute-code`,value:E,onChange:e=>D(e.target.value),maxLength:10,autoCorrect:`off`,autoCapitalize:`characters`,spellCheck:`false`,placeholder:`D-XXXXXXXX`}),(0,Q.jsx)(Bt,{variant:`primary`,type:`submit`,disabled:!S?.balance,children:`Join friends`})]}):(0,Q.jsx)(Lt,{children:`Friends matches need Game Center.`})]}),(g||t)&&(0,Q.jsxs)(zt,{$quiet:!0,"aria-label":`Solo`,children:[(0,Q.jsxs)(`h3`,{children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,children:`▷`}),` Solo`]}),(0,Q.jsxs)(Nt,{children:[g&&(0,Q.jsx)(Bt,{variant:`primary`,onClick:()=>W(!0),children:`Play free round`}),t&&(0,Q.jsx)(Bt,{variant:g?`neutral`:`primary`,onClick:()=>W(),children:`Start practice`})]})]}),!o&&!r&&(0,Q.jsx)(Lt,{children:`Practice preview. Live matches are not available in this build.`})]}),w?.phase===`waiting`&&(0,Q.jsxs)(Ft,{children:[w.solo?(0,Q.jsx)(`p`,{children:`Setting up a bot duel…`}):(0,Q.jsx)(Q.Fragment,{children:(0,Q.jsxs)(Ht,{children:[(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`small`,{children:`Private room code`}),(0,Q.jsx)(`code`,{children:w.code})]}),(0,Q.jsx)($,{onClick:le,children:`Copy code`})]})}),(0,Q.jsxs)(Lt,{role:`status`,children:[w.people.length||1,` connected · `,w.code.startsWith(`D`)?`Duel starts when both players are ready`:`Group · 2–6 friends`]}),(0,Q.jsx)(Ut,{"aria-label":`Connected players`,children:w.seats.map((e,t)=>(0,Q.jsxs)(Wt,{children:[(0,Q.jsx)(`span`,{"data-seat-avatar":!0,"aria-hidden":`true`,children:e.bot?`◆`:e.name.trim().slice(0,1).toUpperCase()||`•`}),(0,Q.jsx)(`span`,{children:e.self?`You`:e.name}),(0,Q.jsx)(`span`,{"data-seat-status":e.bot?`bot`:e.ready?`ready`:`waiting`,children:e.bot?`Bot`:e.ready?`Ready`:`Connected`})]},t))}),(0,Q.jsxs)(Nt,{children:[w.creator&&w.code.startsWith(`G`)&&(0,Q.jsx)($,{$primary:!0,disabled:!w.canStart,onClick:()=>j.current.start(),children:`Start group`}),w.canAddBot&&(0,Q.jsx)($,{onClick:()=>j.current.addBot(),children:`Add a bot`}),r&&!w.solo&&w.people.length<=1&&(0,Q.jsx)($,{onClick:se,children:`Play a bot instead`}),(0,Q.jsx)($,{onClick:K,children:`Leave room`})]})]}),w?.phase===`error`&&(0,Q.jsxs)(Ft,{children:[(0,Q.jsx)(`p`,{role:`alert`,children:w.error}),(0,Q.jsx)($,{onClick:K,children:`Back to Min It`})]}),V&&w.phase!==`error`&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(un,{eventHaptics:i,seed:V.problem,balance:V.balance,score:V.score,objective:V.problem.objective,remaining:V.remaining,timeLeft:de,choices:z?null:V.choices,factory:V.factory,prepMs:Math.max(0,V.startAt-ue),waiting:!w.attemptConfirmed||ue<V.startAt,opponentScore:V.opponentScore,liveScores:V.liveScores,onTap:e=>j.current?.action(e),onExitPrep:w.solo&&U?oe:void 0}),z&&J&&(0,Q.jsxs)(Ft,{children:[(0,Q.jsx)(`h3`,{tabIndex:-1,ref:M,children:he}),(0,Q.jsx)(`ol`,{"aria-label":`Match results`,children:J.rows.map(e=>(0,Q.jsxs)(`li`,{children:[e.id===w.me?`You`:e.name,`: `,e.score==null?`Forfeit`:(0,Q.jsx)(`span`,{title:en(e.score,V.problem.objective),children:$t(e.score,V.problem.objective.measure)})]},e.id))}),(0,Q.jsx)($,{$primary:!0,onClick:K,children:`Back to Min It`})]})]}),c&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(un,{eventHaptics:i,seed:c.problem.profile,balance:c.game.resources.base,score:c.score,objective:c.problem.objective,remaining:c.remaining,factory:je(c),prepMs:Math.max(0,c.startedAt-v),timeLeft:ke(c,v),choices:H?Fe(c):null,onTap:G,onExitPrep:H?ae:void 0}),B&&(0,Q.jsxs)(Ft,{children:[(0,Q.jsx)(Lt,{tabIndex:-1,ref:M,children:`Round complete`}),(0,Q.jsxs)(`p`,{children:[p?`Free round score:`:`Practice score:`,` `,(0,Q.jsx)(`strong`,{children:$t(c.score,c.problem.objective.measure)})]}),(0,Q.jsx)($,{$primary:!0,onClick:K,children:`Back to Min It`})]})]}),(0,Q.jsx)(Lt,{"aria-live":`polite`,role:`status`,children:O})]})})}function fn({game:e,allowBots:t,eventHaptics:n,onRoundChange:r}){return(0,Q.jsxs)(ue,{children:[(0,Q.jsx)(o,{title:`Min It`}),(0,Q.jsx)(dn,{allowFriends:!e.devModeActive,allowPractice:!1,allowBots:t,eventHaptics:n,onRoundActive:r},`${e.savesMeta?.activeSlotId}:${e.devModeActive}`)]})}export{fn as default};