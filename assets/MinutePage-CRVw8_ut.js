import{Bn as e,C as t,Er as n,G as r,Kn as i,Kr as a,Mt as o,Nt as s,Qr as c,Qt as l,Rr as u,S as d,Ui as f,Ur as p,Wr as m,Y as h,Zi as g,Zr as _,Zt as v,_ as y,_n as b,a as x,aa as S,ai as C,b as w,c as T,ci as E,cn as ee,d as D,ea as O,er as k,f as A,g as j,gn as M,h as N,i as P,ia as te,jt as F,l as I,m as L,n as ne,na as R,o as z,oa as B,oi as re,on as V,p as ie,pr as H,s as ae,si as U,sn as W,ta as G,u as oe,ui as se,v as ce,x as le,xr as ue,y as de}from"./index-Bt8zHFuY.js";import{RootDiv as K}from"./ChallengesPage-BCNy8Xp8.js";var q=B(S(),1),fe=1,pe=1e4,J=6e4,me=864e5,he=252e5,ge=g.slice(0,5),_e={id:`accelerate`,label:`Accelerate`,description:`Make every generator deliver faster.`,type:`clock`},ve=e=>{let t=ge.slice(0,e.profile.units.length),n=t.map(e=>({id:e.id,tier:e,type:`block`,label:`Buy ${e.symbol}`,description:`Buy the rest of this level.`})),r=t.map(e=>({id:`speed:${e.id}`,tier:e,type:`speed`,label:`${e.symbol} speed`,description:`Spend generators to speed up this tier.`})),i=t.map(e=>({id:`one:${e.id}`,tier:e,type:`single`,label:`+1 ${e.symbol}`,description:`Buy one generator instead of a full level.`}));return[...n,_e,...r,...i].slice(0,10)},ye=[{name:`Chain reaction`,production:48,clockSpeedPower:1,costMultiplier:1,startBytes:22e5,units:[28,14,1],levels:[2,1,0],progress:[4,2,1],resets:2,clock:2},{name:`Clock rush`,production:32,clockSpeedPower:4,costMultiplier:1,startBytes:65e4,units:[48,15,0],levels:[2,1,0],progress:[3,5,0],resets:1,clock:3,overclock:5},{name:`Bulk order`,production:56,clockSpeedPower:2,costMultiplier:.125,startBytes:12e7,units:[40,16,6,0],levels:[3,1,0,0],progress:[4,5,6,0],resets:3,clock:3},{name:`Heavy output`,production:96,clockSpeedPower:1.5,costMultiplier:1,startBytes:35e8,units:[80,38,20,1,0],levels:[4,3,2,0,0],progress:[2,2,3,1,0],resets:4,clock:4,overclock:5}],be=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>16,0x85ebca6b),(t^t>>>13)>>>0},xe=e=>{let t=Math.floor((e-he)/me)*me+he;return{day:new Date(t).toISOString().slice(0,10),startAt:t,endAt:t+me}},Se=e=>{let t=be(`minute-to-win-it:v${fe}:${e}`),n=ye[t%ye.length],r=90+(t>>>9)%21,i=ge.filter((e,t)=>n.units[t+1]>0),a=i[(t>>>3)%i.length],o=[{kind:`balance`,label:`Peak balance`,measure:`bytes`},{kind:`production`,label:`Most Bytes produced`,measure:`bytes`}];return a&&o.push({kind:`tier`,label:`Most ${a.symbol} generators`,measure:`count`,tierId:a.id}),{profile:{...n,startBytes:Math.round(n.startBytes*r/100),units:n.units.map((e,r)=>e+(r<n.units.length-1?(t>>>r*4+5)%Math.max(1,Math.ceil(e/7)):0)),progress:n.progress.map((e,r)=>r<n.progress.length-1?(e+(t>>>r*4+2)%3)%8:e)},objective:o[(t>>>16)%o.length]}},Ce=e=>{let t=xe(e);return{...t,id:`practice-${t.day}`,...Se(t.day)}},we=e=>({id:`match-v5-${e}`,...Se(e)}),Y=e=>e.resources[f],Te=({profile:e})=>{let t=M();t.runLevers={production:e.production,costMultiplier:e.costMultiplier,clockSpeedPower:e.clockSpeedPower},t.resources[f]=e.startBytes*8,t.globalTickspeedMultiplier=e.clock,t.scaleUpCount=e.resets,t.scaleUpTargetTierIndex=Math.min(e.resets,e.units.length-1),e.overclock&&(t.overclockCount=1,t.overclockLastClaimCompletedLevels=e.overclock);for(let[n,r]of ge.slice(0,e.units.length).entries()){let i=H(t);t.purchased[r.id]=e.levels[n]*i+e.progress[n],t.owned[r.id]=Math.max(e.units[n],t.purchased[r.id]),t.resources[r.id]=t.owned[r.id],t.purchaseLevels[r.id]=e.levels[n]+1,t.purchaseLevelProgress[r.id]=e.progress[n],t.scaleUpTierCounts[r.id]=Math.max(0,e.resets-n),t.everUnlockedTierIds[r.id]=!0}if(e.units.at(-1)===0&&e.levels.at(-1)===0){let n=ge[e.units.length-2];t.purchaseLevels[n.id]<3&&(t.purchaseLevels[n.id]=3,t.purchased[n.id]=2*H(t)+t.purchaseLevelProgress[n.id],t.owned[n.id]=Math.max(t.owned[n.id],t.purchased[n.id]),t.resources[n.id]=t.owned[n.id])}return t},Ee=(e,t,n)=>{switch(e.kind){case`tier`:return t.owned[e.tierId]??0;case`production`:return n;default:return Y(t)}},De=(e,t)=>{let n=Te(e);return{problem:e,game:n,production:0,score:Ee(e.objective,n,0),startedAt:t,step:0,remaining:10,peak:Y(n),finished:!1}},Oe=(e,t)=>Math.max(0,Math.min(J,J-(t-e.startedAt))),ke=(e,t)=>{if(e.finished)return e;let n=Math.floor((J-Oe(e,t))/250);if(n<=e.step)return e;let{game:r,peak:i,step:a,score:o,production:s}=e;for(;a<n;){let t=Y(r);r=m(.25)(r),s+=Math.max(0,Y(r)-t),o=Math.max(o,Ee(e.problem.objective,r,s)),i=Math.max(i,Y(r)),a++}return{...e,game:r,peak:i,score:o,production:s,step:a,finished:a===J/250}},Ae=t=>({accelerateLevel:t.game.globalTickspeedMultiplier,balanceProgress:i(Y(t.game),e(t.game)),tiers:ge.slice(0,t.problem.profile.units.length).map(e=>({id:e.id,owned:t.game.owned[e.id],levels:t.game.purchaseLevels[e.id]-1,progress:t.game.purchaseLevelProgress[e.id]/H(t.game)*100}))}),je=(e,t)=>{if(t.type===`clock`)return k(e);let r=t.tier.id;return t.type===`speed`?n(e,r,(e.tickspeedLevels[r]??1)+1):ue(a(e,r),e.purchaseLevels[r],H(e),e.purchaseLevelProgress[r],t.type===`single`?1:2**53-1)},Me=(e,t)=>(t.type===`clock`?u(e):p(e)(t.tier))&&(t.type===`speed`?e.owned[t.tier.id]:Y(e))>=je(e,t),Ne=(e,t)=>t.type===`clock`?V(e):t.type===`speed`?W(t.tier.id)(e):ee(t.tier.id,t.type===`single`?1:2**53-1)(e),Pe=e=>ve(e.problem).map(t=>({id:t.id,label:t.label,description:t.description,cost:je(e.game,t),costUnit:t.type===`speed`?t.tier.symbol:null,affordable:Me(e.game,t),enabled:!e.finished&&e.remaining>0})),Fe=(e,t,n)=>{let r=ke(e,n),i=ve(r.problem).find(e=>e.id===t);if(n<e.startedAt||r.finished||r.remaining<=0||!i)return r;let a=r.game;if(!Me(a,i))return r;let o=Ne(a,i);return o===a?r:{...r,game:o,remaining:r.remaining-1,score:Math.max(r.score,Ee(r.problem.objective,o,r.production)),peak:Math.max(r.peak,Y(a),Y(o))}},Ie=e=>e.finished&&Number.isFinite(e.score)&&e.score>=0?e.score:null,Le=36e5,Re=`tens:minute:attempt-bank:v1`,ze=/^match-v[1-9]\d*-[0-9a-f]{32}$/,Be=64,Ve=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>Be||n.spent.some(e=>typeof e!=`string`||!ze.test(e)))throw Error(`Invalid attempt bank`);return n},He=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/Le);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*Le}},Ue=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(Re);return{record:He(Ve(n,t),t),raw:n}},We=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(Re,r)},Ge=(e,t)=>{try{let{record:n,raw:r}=Ue(e,t);return We(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+Le}}catch{return null}},Ke=(e,t,n)=>{if(typeof t!=`string`||!ze.test(t))return!1;try{let{record:r,raw:i}=Ue(e,n);return r.spent.includes(t)?!0:r.balance?(We(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},qe=[{order:[`tier02`,`accelerate`,`tier01`,`tier03`],openMs:1250,repeatMs:4250,lastMs:38e3},{order:[`accelerate`,`tier03`,`tier01`,`tier02`],openMs:1750,repeatMs:3750,lastMs:34e3},{order:[`tier03`,`tier02`,`tier01`,`accelerate`],openMs:2500,repeatMs:4500,lastMs:48e3}],Je=(e,t)=>({id:e,name:`Bot ${t+1}`,bot:!0,botStyle:t%qe.length}),Ye=e=>({style:e,nextAt:qe[e].openMs}),Xe=(e,t)=>{let{run:n,actions:r,seq:i,accepted:a,botState:o}=e,s=qe[o.style],c=o.nextAt,l=Math.min(t-n.startedAt,J);for(;c<=s.lastMs&&c<=l&&n.remaining>0;){n=ke(n,n.startedAt+c);let e=Pe(n).filter(e=>e.enabled&&e.affordable),t=(n.problem.objective.kind===`tier`&&e.some(e=>e.id===n.problem.objective.tierId)?n.problem.objective.tierId:null)??s.order.find(t=>e.some(e=>e.id===t))??e[0]?.id;if(t){let e=Fe(n,t,n.startedAt+c);e.remaining<n.remaining&&(r=[...r,{id:t,at:c,seq:++i}],a++),n=e}c+=s.repeatMs}return{...e,run:ke(n,t),actions:r,seq:i,accepted:a,botState:{...o,nextAt:c}}},Ze=pe,Qe=e=>e===`duel`?2:6,$e=(e,t)=>(e===`duel`||e===`group`)&&Number.isInteger(t)&&t>=2&&t<=Qe(e),et=({kind:e,seed:t,startAt:n,players:r})=>{if(!$e(e,r.length)||new Set(r.map(e=>e.id)).size!==r.length)return null;let i=we(t);return{kind:e,seed:t,problem:i,startAt:n,endAt:n+J,finished:!1,players:new Map(r.map(({id:e,name:t,bot:r=!1,botStyle:a=0})=>[e,{id:e,name:t,bot:r,botState:r?Ye(a):null,accepted:0,seq:0,actions:[],left:!1,run:De(i,n)}]))}},tt=(e,t)=>{if(e.finished||t<e.startAt)return e;let n=t>=e.endAt,r=new Map;for(let[n,i]of e.players)r.set(n,i.left?i:i.bot?Xe(i,t):{...i,run:ke(i.run,t)});return{...e,players:r,finished:n}},nt=(e,t,n,r)=>{let i=e.players.get(t);if(!i||i.left||i.bot||e.finished||r<e.startAt||r>=e.endAt||!Number.isSafeInteger(n?.seq)||n.seq<=i.seq||n.seq>1e3||typeof n?.id!=`string`)return e;let a=Math.floor(r-e.startAt),o=Fe(i.run,n.id,e.startAt+a),s=10-o.remaining,c=s>i.accepted?[...i.actions,{id:n.id,seq:n.seq,at:a}]:i.actions,l=new Map(e.players);return l.set(t,{...i,run:o,seq:n.seq,accepted:s,actions:c}),{...e,players:l}},rt=(e,t)=>{let n=e.players.get(t);return e.finished||!n||n.left?e:{...e,players:new Map(e.players).set(t,{...n,left:!0})}},it=e=>{if(!e.finished)return null;let t=[...e.players.values()].map(e=>({id:e.id,name:e.name,bot:e.bot,score:e.left?null:Ie(e.run),left:e.left,actions:e.actions})).sort((e,t)=>(t.score??-1)-(e.score??-1)),n=t.filter(e=>e.score!=null),r=n[0]?.score,i=n.length>=2?n.filter(e=>e.score===r).map(e=>e.id):[];return{seed:e.seed,rows:t,winners:i}},at=(e,t,n,r)=>{if(!e||!/^[0-9a-f]{32}$/.test(e.seed)||!Array.isArray(e.rows)||!Array.isArray(e.winners)||e.rows.length<2||e.rows.length>6||new Set(e.rows.map(e=>e.id)).size!==e.rows.length||!e.rows.some(e=>e.id===n))return!1;let i=we(e.seed);if(i.id!==t)return!1;let a=-1;for(let t of e.rows){if(!Array.isArray(t.actions)||t.actions.length>10||typeof t.left!=`boolean`)return!1;if(t.left){if(t.score!==null)return!1;continue}let e=De(i,0),o=-1,s=0;for(let i of t.actions){if(!Number.isInteger(i?.at)||i.at<0||i.at<o||i.at>=6e4||!Number.isSafeInteger(i.seq)||i.seq<=s||t.id===n&&r.get(i.seq)!==i.id)return!1;let a=Fe(e,i.id,i.at);if(a.remaining!==e.remaining-1)return!1;e=a,o=i.at,s=i.seq}let c=Ie(ke(e,J));if(c===null||t.score!==c)return!1;a=Math.max(a,c)}let o=e.rows.filter(e=>e.score!=null),s=o.length>=2?o.filter(e=>e.score===a).map(e=>e.id).sort():[];return JSON.stringify(s)===JSON.stringify([...e.winners].sort())},ot=(e,t,n)=>{let r=e.players.get(t);if(!r)return null;let i=null,a=null;return!e.finished&&n>=e.startAt&&(a=[...e.players.values()].map((e,n)=>{let r=!e.left&&Number.isFinite(e.run.score)&&e.run.score>=0;return e.id!==t&&r&&(i=Math.max(i??0,e.run.score)),{seat:n,name:String(e.name??``).slice(0,48),self:e.id===t,score:r?e.run.score:null}})),{hostNow:n,startAt:e.startAt,endAt:e.endAt,remaining:r.run.remaining,balance:r.run.game.resources[f],peak:r.run.peak,score:r.run.score,opponentScore:i,liveScores:a,problem:{id:e.problem.id,name:e.problem.profile.name,production:e.problem.profile.production,objective:e.problem.objective,resets:e.problem.profile.resets,overclock:e.problem.profile.overclock},choices:Pe(r.run),factory:Ae(r.run),results:e.finished?it(e):null}},st=5,ct=`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`,lt=/^[DG]-[2-9A-HJ-NP-Z]{8}$/,ut=8192,dt=1e4,ft=13e3,pt=18e4,mt=/^[0-9a-f]{32}$/,ht=()=>performance.timeOrigin+performance.now(),gt=e=>e===`D`?`duel`:`group`,_t=(e,t=crypto)=>`${e===`duel`?`D`:`G`}-${Array.from(t.getRandomValues(new Uint8Array(8)),e=>ct[e&31]).join(``)}`,vt=e=>{let t=e.trim().toUpperCase();return lt.test(t)?{code:t,kind:gt(t[0])}:null},yt=async e=>{let t=new TextEncoder().encode(`tens-private-minute-v${st}:${e}`),n=await crypto.subtle.digest(`SHA-256`,t);return Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,`0`)).join(``)},bt=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),xt=e=>typeof e==`number`&&Number.isFinite(e),X=e=>Number.isFinite(e)&&e>=0,St=e=>{if(!e||!xt(e.hostNow)||!xt(e.startAt)||e.endAt-e.startAt!==6e4||!Number.isInteger(e.remaining)||e.remaining<0||e.remaining>10||!X(e.balance)||!X(e.peak)||!X(e.score)||e.peak<e.balance||e.opponentScore!=null&&!X(e.opponentScore)||typeof e.problem?.id!=`string`||typeof e.problem?.name!=`string`||!xt(e.problem?.production)||typeof e.problem?.objective?.label!=`string`||![`bytes`,`count`].includes(e.problem?.objective?.measure)||!Array.isArray(e.choices)||e.choices.length!==10||!X(e.factory?.balanceProgress)||e.factory.balanceProgress>1||!Number.isInteger(e.factory?.accelerateLevel)||e.factory.accelerateLevel<0||!Array.isArray(e.factory?.tiers)||e.factory.tiers.length<3||e.factory.tiers.length>5||e.factory.tiers.some((e,t)=>e?.id!==g[t].id||!X(e.owned)||!Number.isInteger(e.levels)||e.levels<0||!X(e.progress)||e.progress>100)||e.choices.some(e=>typeof e?.id!=`string`||typeof e.label!=`string`||typeof e.description!=`string`||!xt(e.cost)||typeof e.enabled!=`boolean`||typeof e.affordable!=`boolean`))return null;let{liveScores:t,results:n}=e;if(t!=null){if(!Array.isArray(t)||t.length<2||t.length>6||t.some(e=>!Number.isInteger(e?.seat)||e.seat<0||e.seat>5||typeof e.name!=`string`||e.name.length>48||typeof e.self!=`boolean`||e.score!==null&&!X(e.score))||new Set(t.map(e=>e.seat)).size!==t.length)return null;let n=t.filter(e=>e.self);if(n.length!==1||n[0].score!==e.score)return null}return n&&(!Array.isArray(n.rows)||n.rows.length<2||n.rows.length>6||!Array.isArray(n.winners)||n.winners.some(e=>!mt.test(e))||n.rows.some(e=>!mt.test(e?.id)||typeof e.name!=`string`||e.score!==null&&!X(e.score)))?null:e},Ct=({transport:e,kind:t,code:n,creator:r,soloBots:i=0,onChange:a=()=>{},commitAttempt:o=()=>!1,now:s=ht,randomToken:c=bt,computeProof:l=yt,every:u=setInterval,stopEvery:d=clearInterval})=>{let f=c(),p=!1,m={phase:`waiting`,creator:r,solo:i>0,attemptConfirmed:!1,canAddBot:!1,people:[],seats:[],ready:0,canStart:!1,frame:null,error:``,code:n,me:f,offset:null},h=null,g=new Map,_=null,v=null,y=null,b=Array.from({length:Math.max(0,Math.min(i,Qe(t)-1))},(e,t)=>Je(c(),t)),x=0,S=!1,C=new Map,w=null,T=null,E=!1,ee=null,D=null,O=null,k=null,A=new Set,j=e=>{p||(m={...m,...e},a(m))},M=()=>{ee!==null&&d(ee),ee=null},N=t=>{m.phase!==`finished`&&m.phase!==`error`&&(M(),j({phase:`error`,error:t}),Promise.resolve(e.leave()).catch(()=>{}))},P=(t,n={},r)=>{if(p)return;let i=JSON.stringify({v:st,type:t,...n});i.length>ut||Promise.resolve(e.send({data:i,to:r})).catch(()=>{})},te=(e,t=!1)=>P(`hello`,{nonce:f,creator:r,reply:t,proof:D},e),F=()=>new Map((h?.players??[]).map(e=>[e.id,e.name])),I=()=>[...g.entries()].filter(([e])=>F().has(e)),L=()=>I().filter(([,e])=>e.ready),ne=()=>h&&$e(t,h.players.length+b.length+1)&&L().length===h.players.length,R=()=>{if(y||m.frame||m.phase===`error`)return;let e=[{name:h?.localName||`You`,bot:!1,self:!0,ready:!0},...[...F().entries()].map(([e,t])=>({name:t,bot:!1,ready:!!g.get(e)?.ready})),...b.map(e=>({name:e.name,bot:!0,ready:!0}))],n=e.map(e=>e.name);j({people:n,seats:e,ready:r?1+L().length+b.length:1,canStart:r&&ne()&&!E,canAddBot:r&&t===`group`&&!!h&&n.length<Qe(t)&&!E})},z=()=>{!m.canAddBot||p||y||E||(b=[...b,Je(c(),b.length)],R())},B=(e,t)=>{v=e,j({phase:e.results?`finished`:`play`,frame:e,offset:t,attemptConfirmed:S})},re=()=>{let e=s();if(e>=y.startAt&&!S){if(!$e(t,[...y.players.values()].filter(e=>!e.left).length)){N(`Not enough players reached the shared start. No attempt was used.`);return}if(e>=y.endAt||!o(y.problem.id)){N(`No attempt could be used. This match won’t start.`);return}S=!0}y=tt(y,e);let n=ot(y,f,e);B(n,0);for(let[t,n]of I()){let r=ot(y,n.nonce,e);!r||y.finished&&A.has(n.nonce)||P(`frame`,{frame:r},t)}y.finished&&(k??=e,(!I().some(([,e])=>y.players.has(e.nonce)&&!A.has(e.nonce))||e-k>=dt)&&M())},V=async()=>{if(!r||p||E||y||!ne())return;E=!0;let n=L().map(([e,t])=>({id:t.nonce,name:F().get(e)})),i=n.map(e=>e.id).sort().join(`|`);R();try{let r=await e.seal();if(p)return;if(!r||!Array.isArray(r.players)){N(`Game Center couldn’t confirm who was in the room.`);return}ae(r);let a=L().map(([,e])=>e.nonce).sort().join(`|`);if(!ne()||a!==i){N(`The room changed before the round. Share a new code to try again.`);return}if(y=et({kind:t,seed:c(),startAt:s()+Ze,players:[{id:f,name:h.localName||`Host`},...n,...b]}),!y){N(`Game Center couldn’t lock this room.`);return}re()}catch{N(`Game Center couldn’t start the match.`)}finally{E=!1,y||R()}},ie=()=>{!_||T||w&&s()-w.sent<500||(w={nonce:c(),sent:s()},P(`ping`,{nonce:w.nonce},_))},H=()=>{let e=I().filter(([,e])=>e.creator);e.length>+!r?N(`This code has more than one host. Create a new code.`):!r&&e.length&&(_=e[0][0],ie())},ae=e=>{if(p||m.phase===`finished`||m.phase===`error`||!e?.localPlayerId||!Array.isArray(e.players))return;let n=h;h=e,y||(b=b.slice(0,Math.max(0,Qe(t)-1-e.players.length)));let i=F();(!n||n.players.length!==e.players.length||e.players.some(e=>!n.players.some(t=>t.id===e.id)))&&(O=s()+pt);for(let[e,t]of g)i.has(e)||(g.delete(e),y&&=rt(y,t.nonce));if(!r&&_&&!i.has(_))N(`The host disconnected. This round has no result.`);else{for(let e of i.keys())n?.players.some(t=>t.id===e)&&g.has(e)||te(e);R()}},U=({from:n,data:i}={})=>{if(p||m.phase===`error`||typeof i!=`string`||i.length>ut||!F().has(n))return;let a;try{a=JSON.parse(i)}catch{return}if(!a||a.v!==st||m.phase===`finished`&&a.type!==(r?`finished-ack`:`frame`))return;if(a.type===`hello`){if(!D||a.proof!==D||y||m.frame||typeof a.creator!=`boolean`||!mt.test(a.nonce)||a.nonce===f||[...g.entries()].some(([e,t])=>e!==n&&t.nonce===a.nonce))return;let e=g.get(n);if(e&&(e.nonce!==a.nonce||e.creator!==a.creator))return;e||g.set(n,{nonce:a.nonce,creator:a.creator,ready:!1}),a.reply||te(n,!0),H(),R();return}let c=g.get(n);if(c){if(r){if(y?.finished&&a.type===`finished-ack`&&a.problem===y.problem.id){A.add(c.nonce);return}a.type===`ping`&&mt.test(a.nonce)&&P(`pong`,{nonce:a.nonce,time:s()},n),a.type===`ready`&&!y&&!c.creator&&(c.ready||(O=s()+pt),c.ready=!0,R(),t===`duel`&&V()),a.type===`tap`&&y&&(y=nt(y,c.nonce,a,s()))}else if(n===_&&c.creator){if(a.type===`pong`&&w&&a.nonce===w.nonce&&xt(a.time)){let e=s(),t=e-w.sent;t>=0&&t<=2e3&&(T=a.time-(w.sent+e)/2,P(`ready`,{},_))}if(a.type===`frame`&&T!==null){let t=St(a.frame);if(!t||v&&(v.startAt!==t.startAt||v.problem.id!==t.problem.id||v.hostNow>t.hostNow||v.peak>t.peak||v.score>t.score||v.remaining<t.remaining))return;if(t.results){if(v?.results){P(`finished-ack`,{problem:v.problem.id},_);return}if(!at(t.results,t.problem.id,f,C)){N(`The final scores couldn’t be verified.`);return}}if(!S&&t.hostNow>=t.startAt){if(t.results||s()+T>=t.endAt||!o(t.problem.id)){N(`No attempt could be used. You did not enter this match.`);return}S=!0}v||Promise.resolve(e.seal()).catch(()=>{}),B(t,T),t.results&&(P(`finished-ack`,{problem:t.problem.id},_),M())}}}},W=()=>{if(!(p||m.phase===`error`)){if(y)re();else if(v&&!v.results&&T!==null&&s()+T>v.endAt+ft)N(`The final result didn’t arrive from the host.`);else if(!m.frame){if(O!==null&&s()>=O){N(`This room waited too long to start. Share a new code to try again.`);return}for(let e of F().keys())g.has(e)||te(e);ie(),!r&&T!==null&&_&&P(`ready`,{},_)}}};return{connect:async()=>{j({});try{if(D=await l(n),p)return;let r=await e.connect({kind:t,partyCode:n,onRoster:ae,onPacket:U,onFailure:()=>N(`The Game Center match disconnected.`)});if(p)return;ae(r),m.phase!==`error`&&(ee=u(W,250)),i>0&&V()}catch{N(`Couldn’t connect to Game Center. Try the code again.`)}},close:()=>{p=!0,M(),Promise.resolve(e.leave()).catch(()=>{})},action:e=>{if(p||m.phase!==`play`||!S||!m.frame?.choices.some(t=>t.id===e&&t.enabled&&t.affordable))return;let t=s(),n=t+(r?0:T??0);n<m.frame.startAt||n>=m.frame.endAt||(r&&y?y=nt(y,f,{id:e,seq:++x},t):_&&x<1e3&&(C.set(++x,e),P(`tap`,{id:e,seq:x},_)))},start:V,addBot:z}},Z=se(),wt=R.section`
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

  ${e=>e.$deck&&G`
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
  `}

  ${e=>e.$round&&G`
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
`,Tt=R.header`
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
`,Et=O`
  50% { box-shadow: inset 0 0 0 2px currentColor; }
`,Dt=R.section`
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
    animation: ${Et} 1s ease-in-out infinite;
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
`,Ot=R.progress`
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
`,kt=R.div`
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
`;function At({$remaining:e=0}){return(0,Z.jsx)(kt,{"aria-hidden":`true`,children:Array.from({length:10},(t,n)=>(0,Z.jsx)(`span`,{"data-remaining":n<e},n))})}var jt=R.div`
  ${e=>e.$intro&&G`
    && { grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); }
  `}

  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr));
  gap: .48rem;
  min-width: 0;
  ${e=>e.$modes&&G`grid-template-columns: repeat(${e.$modes}, minmax(0, 1fr));`}
  &[data-variant='factory'] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  &[data-variant='factory'] > button { text-align: start; }
  @media (min-width: 680px) {
    &[data-variant='factory'] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
`,Mt=G`
  min-width: 0;
  min-height: 44px;
  border-radius: .62rem;
  color: var(--mt-text);
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,Q=R.button`
  ${e=>e.$quiet&&G`
    && { border-color: transparent; background: transparent; }
  `}

  ${Mt}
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
`,Nt=R.div`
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
`,Pt=R.input`
  ${Mt}
  width: 100%;
  padding: .46rem .6rem;
  border: 1px solid var(--mt-line);
  background: var(--mt-surface);
  font: 600 1rem/1.2 var(--mt-mono);
  text-transform: uppercase;
  letter-spacing: .025em;
  caret-color: var(--mt-accent);
  &::placeholder { color: var(--mt-muted); opacity: 1; }
`,Ft=R.p`
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,It=R(Nt)`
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
`,Lt=R.section`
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
`,Rt=R(C)`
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
`,zt=R.div`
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
`,Bt=R.div`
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
`,Vt=R.ul`
  display: grid;
  list-style: none;
  gap: .36rem;
  margin: 0;
  padding: 0;
  min-width: 0;
`,Ht=R.li`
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
`,Ut=R.dialog`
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
`,Wt=R.header`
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

`,Gt=R.ul`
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
`,Kt=R.div`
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
`,qt=()=>({wall:Date.now(),mono:performance.now(),last:0}),Jt=e=>(e.last=Math.max(e.last,performance.now()-e.mono,Date.now()-e.wall),e.last),Yt=e=>{let t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`};function Xt({attempts:e}){if(!e)return(0,Z.jsx)(Ft,{children:`Checking your attempts…`});let{balance:t,nextAt:n,observedAt:r}=e,i=n===null?null:Math.max(0,n-r),a=i===null?0:Math.max(0,1-i/Le);return(0,Z.jsxs)(zt,{role:`group`,"aria-label":`Attempt bank`,children:[(0,Z.jsxs)(`div`,{className:`attempt-line`,children:[(0,Z.jsx)(`span`,{children:`Attempts`}),(0,Z.jsxs)(`strong`,{children:[t,` of `,10]})]}),(0,Z.jsx)(`div`,{className:`attempt-slots`,"aria-hidden":`true`,children:Array.from({length:10},(e,n)=>(0,Z.jsx)(`span`,{"data-filled":n<t,style:{"--attempt-fill":`${n<t?100:n===t?a*100:0}%`}},n))}),i!==null&&(0,Z.jsxs)(`p`,{children:[`Next attempt in `,(0,Z.jsx)(`span`,{children:Yt(i)})]})]})}var $=(e,t)=>t===`bytes`?b(e):new Intl.NumberFormat(void 0,{notation:e>=1e6?`compact`:`standard`,maximumFractionDigits:2}).format(e),Zt=(e,t)=>`${e.toLocaleString()}${t.measure===`bytes`?` bits`:``}`;function Qt({active:e,children:t}){let n=(0,q.useRef)(null);return(0,q.useLayoutEffect)(()=>{if(!e)return;let t=n.current;return t?.showModal(),()=>{t?.open&&t.close()}},[e]),e?(0,Z.jsx)(Ut,{ref:n,"aria-label":`Active Min It round`,onCancel:e=>e.preventDefault(),children:t}):t}var $t=`tens_min_it_intro`,en=()=>{try{return window.localStorage.getItem($t)}catch{return null}};function tn({onPlay:e,onSkip:t}){return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(Tt,{children:[(0,Z.jsx)(`h2`,{children:`Minute to Win It`}),(0,Z.jsx)(`p`,{children:`One free solo round.`})]}),(0,Z.jsxs)(Gt,{"aria-label":`Min It format`,children:[(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,Z.jsx)(`strong`,{children:`One goal`})]}),(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`⏱`}),(0,Z.jsx)(`strong`,{children:`60 seconds`})]}),(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`✦`}),(0,Z.jsx)(`strong`,{children:`10 taps`})]})]}),(0,Z.jsxs)(jt,{$intro:!0,children:[(0,Z.jsx)(Q,{$primary:!0,onClick:e,children:`Play free round`}),(0,Z.jsx)(Q,{$quiet:!0,onClick:t,children:`Not now`})]})]})}function nn({mode:e}){return(0,Z.jsx)(`svg`,{className:`mode-glyph`,"aria-hidden":`true`,viewBox:`0 0 36 28`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.55`,strokeLinecap:`round`,strokeLinejoin:`round`,children:e===`duel`?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`m6 5 4 1 15 15-2 2L8 8 6 5Zm16 14 5-5m-2 7 4 4M30 5l-4 1-6 6m-5 5-4 4 2 2 4-4m-8-5 5 5m-3 2-4 4`}),(0,Z.jsx)(`path`,{d:`M17 5h2M5 13v2m26-2v2`,opacity:`.55`})]}):e===`group`?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`m18 5-8 14m8-14 8 14M10 19h16`,opacity:`.55`}),(0,Z.jsx)(`circle`,{cx:`18`,cy:`6`,r:`4`}),(0,Z.jsx)(`circle`,{cx:`9`,cy:`20`,r:`4`}),(0,Z.jsx)(`circle`,{cx:`27`,cy:`20`,r:`4`})]}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`rect`,{x:`7`,y:`8`,width:`22`,height:`15`,rx:`4`}),(0,Z.jsx)(`path`,{d:`M18 3v5m-14 6v4m28-4v4m-20-3h2m8 0h2m-9 4h6`})]})})}var rn=e=>e.costUnit?`${$(e.cost,`count`)} ${e.costUnit}`:b(e.cost);function an({choices:e,factory:n,locked:r,onTap:i}){let a=te(),o=new Map(e.map(e=>[e.id,e])),s=o.get(`accelerate`),c=e=>({"aria-label":e.label,"aria-description":`${e.description} Cost: ${rn(e)}.`,title:e.description,disabled:r||!e.enabled||!e.affordable,onClick:()=>i(e.id),type:`button`});return(0,Z.jsxs)(Kt,{role:`group`,"aria-label":`Tournament actions`,children:[s&&(0,Z.jsxs)(L,{children:[(0,Z.jsxs)(A,{children:[(0,Z.jsx)(`h2`,{children:`Accelerate`}),(0,Z.jsxs)(D,{children:[`Level `,n.accelerateLevel]})]}),(0,Z.jsxs)(C,{"data-minute-accelerate":!0,...c(s),color:s.affordable?`#3b82f6`:`darkgrey`,children:[(0,Z.jsx)(U,{"aria-hidden":`true`,children:`🌐 `}),(0,Z.jsx)(E,{children:rn(s)})]})]}),(0,Z.jsx)(de,{"aria-label":`Factory generators`,children:n.tiers.map((e,n)=>{let r=g[n],i=o.get(`speed:${e.id}`),s=o.get(e.id);return(0,Z.jsxs)(ce,{$accent:a.tierAccents[n%a.tierAccents.length],"aria-label":`${r.name} layer`,children:[(0,Z.jsxs)(d,{children:[(0,Z.jsx)(w,{children:(0,Z.jsx)(le,{children:r.symbol})}),(0,Z.jsx)(y,{title:`Owned`,children:$(e.owned,`count`)})]}),i&&(0,Z.jsx)(t,{...c(i),variant:`success`,children:(0,Z.jsxs)(re,{children:[`⚡ `,rn(i)]})}),s&&(0,Z.jsxs)(x,{...c(s),variant:`plain`,$progress:e.progress,children:[(0,Z.jsxs)(ae,{children:[`🛒 `,e.levels]}),(0,Z.jsx)(z,{children:rn(s)})]})]},e.id)})}),e.some(e=>e.id.startsWith(`one:`))&&(0,Z.jsx)(jt,{children:e.filter(e=>e.id.startsWith(`one:`)).map(e=>(0,Z.jsxs)(C,{"data-minute-single":!0,...c(e),variant:`plain`,children:[(0,Z.jsx)(U,{children:e.label}),(0,Z.jsx)(E,{children:rn(e)})]},e.id))})]})}function on({rows:e,objective:t}){let n=[...e].sort((e,t)=>(t.score??-1)-(e.score??-1)||e.seat-t.seat);return(0,Z.jsx)(`ol`,{className:`live-scores`,role:`list`,"aria-label":`Live scores`,children:n.map(e=>{let r=e.score==null?null:$(e.score,t.measure),i=r==null?null:1+n.filter(t=>t.score!=null&&t.score>e.score).length,a=i!=null&&n.some(t=>t.seat!==e.seat&&t.score===e.score),o=r!=null&&n.some(n=>n.score!=null&&n.score!==e.score&&$(n.score,t.measure)===r),s=e.self?`You`:e.name||`Player ${e.seat+1}`;return(0,Z.jsxs)(`li`,{"data-self":e.self||void 0,children:[(0,Z.jsx)(`span`,{className:`live-place`,"aria-label":i==null?void 0:a?`Tied for place ${i}`:`Place ${i}`,children:i==null?`·`:a?`=${i}`:i}),(0,Z.jsx)(`span`,{className:`live-name`,title:s,children:s}),r==null?(0,Z.jsx)(`span`,{className:`live-left`,children:`Left match`}):(0,Z.jsxs)(`strong`,{title:Zt(e.score,t),children:[o?`≈`:``,r]})]},e.seat)})})}function sn({seed:e,balance:t,score:n,objective:r,remaining:i,choices:a,factory:o,timeLeft:s,prepMs:u=0,waiting:d,eventHaptics:f,onTap:p,onExitPrep:m,opponentScore:g,liveScores:y}){let b=u>0,x=Math.ceil(s/1e3),S=!!(a&&!b&&!d&&x>0),C=S&&x<=10,w=S?y??(Number.isFinite(g)?[{seat:0,self:!0,score:n},{seat:1,self:!1,name:`Best opponent`,score:g}]:null):null,E=$(n,r.measure),ee=(0,Z.jsxs)(`span`,{className:`seed-multiplier`,"aria-label":`${e.name}: ${e.production} times production`,title:`${e.name}: ×${e.production} production`,children:[`×`,e.production]}),D=(0,q.useRef)(null);(0,q.useEffect)(()=>{S?D.current!==x&&(D.current=x,f&&!document.hidden&&l(v(x))):D.current=null},[S,x,f]);let O=c(t),k=_(t);return(0,Z.jsxs)(Z.Fragment,{children:[b&&m?(0,Z.jsxs)(`div`,{className:`round-heading`,children:[(0,Z.jsx)(h,{children:`Min It`}),(0,Z.jsx)(Q,{type:`button`,$quiet:!0,onClick:m,children:`Exit countdown`})]}):(0,Z.jsx)(h,{children:`Min It`}),a&&(0,Z.jsx)(Z.Fragment,{children:(0,Z.jsxs)(ie,{$raised:!0,"aria-label":`Factory balance`,role:`group`,style:w?{"--minute-balance-size":`1.25rem`}:void 0,children:[(0,Z.jsxs)(j,{children:[(0,Z.jsx)(N,{style:w?{fontSize:`var(--minute-balance-size)`,lineHeight:1.2}:void 0,children:O}),O!==k&&(0,Z.jsx)(P,{"aria-label":`balance in bits: ${k}`,children:k})]}),(0,Z.jsx)(oe,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>(0,Z.jsx)(T,{children:(0,Z.jsx)(I,{$fraction:Math.min(1,Math.max(0,o.balanceProgress*8-t))})},t))})]})}),a?(0,Z.jsxs)(Dt,{"aria-label":`Round status`,"data-preparing":b,"data-competing":w||void 0,children:[(0,Z.jsxs)(`div`,{"data-stat":`clock`,"data-urgent":C||void 0,children:[w?(0,Z.jsxs)(`h2`,{children:[`Goal: `,r.label]}):(0,Z.jsx)(`span`,{className:`stat-label`,children:b?`Starts in`:`Time left`}),(0,Z.jsx)(`strong`,{role:`timer`,"aria-label":b?`Preparation countdown`:`Time left`,children:b?Math.ceil(u/1e3):Yt(s)}),(0,Z.jsx)(Ot,{$urgent:C,value:b?Math.min(u,pe):s,max:b?pe:J,"aria-label":b?`Preparation time remaining`:`Round time remaining`})]}),(0,Z.jsx)(`div`,{"data-stat":`peak`,children:w?(0,Z.jsx)(on,{rows:w,objective:r}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`h2`,{children:[`Goal: `,r.label]}),(0,Z.jsxs)(`div`,{className:`score-line`,children:[(0,Z.jsxs)(`span`,{className:`score-value`,children:[(0,Z.jsx)(`span`,{className:`stat-label`,children:`Score`}),(0,Z.jsx)(`strong`,{children:E})]}),ee]})]})}),(0,Z.jsxs)(`div`,{"data-stat":`taps`,children:[(0,Z.jsxs)(`span`,{className:`tap-label`,children:[(0,Z.jsx)(`strong`,{children:i}),` `,(0,Z.jsx)(`span`,{children:`taps left`})]}),(0,Z.jsx)(At,{$remaining:i})]})]}):(0,Z.jsx)(Wt,{children:(0,Z.jsx)(`div`,{className:`round-objective`,children:(0,Z.jsxs)(`h2`,{children:[`Goal: `,r.label]})})}),a&&(0,Z.jsxs)(Z.Fragment,{children:[d&&!b&&(0,Z.jsx)(Ft,{role:`status`,children:`Starting together…`}),(0,Z.jsx)(an,{choices:a,factory:o,locked:b||d||s===0,onTap:p})]})]})}function cn({allowFriends:e=!1,allowPractice:t=!1,allowBots:n=!1,eventHaptics:r=!1,onRoundActive:i}){let a=e&&s,c=a||n,[l,u]=(0,q.useState)(null),[d,f]=(0,q.useState)(en),[p,m]=(0,q.useState)(!1),h=(a||t||n)&&d!==`seen`&&d!==`played`,g=(a||t||n)&&d!==`played`,_=(0,q.useCallback)(e=>{f(e);try{window.localStorage.setItem($t,e)}catch{}},[]),[v,y]=(0,q.useState)(0),[b,x]=(0,q.useState)(0),[S,C]=(0,q.useState)(null),[w,T]=(0,q.useState)(null),[E,ee]=(0,q.useState)(``),[D,O]=(0,q.useState)(``),k=(0,q.useRef)(null),A=(0,q.useRef)(null),j=(0,q.useRef)(null),M=(0,q.useRef)(null),N=(0,q.useCallback)(()=>M.current?Math.round(M.current.wall+performance.now()-M.current.monotonic):NaN,[]),P=(0,q.useCallback)(()=>{let e=N(),t=Ge(window.localStorage,e);return C(n=>t?.nextAt===null&&n?.nextAt===null?n:t&&{...t,observedAt:e}),t},[N]),te=!w&&!l,I=te&&!h,L=w?.phase===`finished`,R=!!l?.finished,z=w?.frame,B=!(!l||l.finished),re=l?.startedAt,V=w?.phase===`play`,ie=B||V||R||L;(0,q.useLayoutEffect)(()=>(i?.(ie),()=>i?.(!1)),[ie,i]),(0,q.useEffect)(()=>()=>A.current?.close(),[]),(0,q.useEffect)(()=>{if(!B)return;let e=()=>{let e=k.current;if(!e)return;let t=Jt(e);e.freePending&&t>=re&&(e.freePending=!1,_(`played`)),y(t),u(e=>ke(e,t))},t=setInterval(e,125);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[B,re,_]),(0,q.useEffect)(()=>{if(!V)return;let e=()=>x(performance.timeOrigin+performance.now());e();let t=setInterval(e,125);return()=>clearInterval(t)},[V]),(0,q.useEffect)(()=>{(R||L)&&j.current?.focus()},[R,L]),(0,q.useEffect)(()=>{if(!c)return;let e=!1,t=!1,n=async()=>{if(!t){t=!0;try{let t=await ne();if(e||!t.ok)return;M.current={wall:t.serverNowMs,monotonic:performance.now()},P()}finally{t=!1}}};n();let r=setInterval(n,6e4),i=()=>{document.hidden||n()};return document.addEventListener(`visibilitychange`,i),()=>{e=!0,clearInterval(r),document.removeEventListener(`visibilitychange`,i)}},[c,P]),(0,q.useEffect)(()=>{if(!c||!I)return;let e=()=>{document.hidden||P()};e();let t=setInterval(e,1e3);return()=>clearInterval(t)},[c,I,P]);let H=(e=!1)=>{if(e?!g:!t)return;let n=De(Ce(Date.now()),pe);k.current={...qt(),freePending:e},y(0),m(e),u(n)},ae=e=>{let t=Jt(k.current);y(t),u(n=>Fe(n,e,t))},U=(e,t,r,i=!1)=>{if((i?!n:!a)||A.current)return;if(O(``),!P()?.balance){O(`No attempt is available right now.`);return}let s=Ct({transport:i?F():o(),kind:e,code:t,creator:r,soloBots:+!!i,onChange:T,commitAttempt:e=>{let t=Ke(window.localStorage,e,N());return P(),t}});A.current=s,s.connect()},W=()=>{A.current?.close(),A.current=null,T(null),k.current=null,u(null),O(``)},G=()=>{k.current&&Jt(k.current)<re&&W()},oe=()=>{w?.solo&&z&&Math.max(z.hostNow,performance.timeOrigin+performance.now())<z.startAt&&W()},se=()=>{A.current&&W(),U(`duel`,_t(`duel`),!0,!0)},ce=e=>{e.preventDefault();let t=vt(E);t?U(t.kind,t.code,!1):O(`Enter the duel or group code your friend shared.`)},le=async()=>{try{await navigator.clipboard.writeText(w.code),O(`Code copied.`)}catch{O(`Select and copy the code to share it.`)}},ue=z?Math.max(z.hostNow,(b||performance.timeOrigin+performance.now())+(w.offset??0)):null,de=z?Math.max(0,Math.min(J,z.endAt-ue)):J,K=z?.results,fe=K?.winners.length?K.winners.length>1?K.winners.includes(w.me)?`You tied for first`:`Tie for first`:K.winners.includes(w.me)?`You won`:`${K.rows[0]?.name} wins`:`No winner`;return(0,Z.jsx)(Qt,{active:ie,children:(0,Z.jsxs)(wt,{"aria-label":`Min It`,$deck:I,$round:!!(l||z&&w.phase!==`error`),children:[te&&h&&(0,Z.jsx)(tn,{onPlay:()=>H(!0),onSkip:()=>_(`seen`)}),I&&(0,Z.jsxs)(It,{children:[(0,Z.jsxs)(Tt,{$compact:!0,className:`deck-hud`,children:[(0,Z.jsxs)(`div`,{className:`deck-heading`,children:[(0,Z.jsx)(`h2`,{children:`Minute to Win It`}),(0,Z.jsxs)(`p`,{className:`rules`,children:[(0,Z.jsx)(`span`,{children:`60s`}),(0,Z.jsx)(`span`,{children:`10 taps`})]})]}),c&&(0,Z.jsx)(Xt,{attempts:S})]}),(a||n)&&(0,Z.jsxs)(Lt,{"aria-label":`Match`,children:[(0,Z.jsxs)(`h3`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`⚔`}),` Match`]}),(0,Z.jsxs)(jt,{$modes:(a?2:0)+Number(n),children:[a&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(Rt,{"data-mode":`duel`,"aria-label":`Host a duel`,variant:`info`,disabled:!S?.balance,onClick:()=>U(`duel`,_t(`duel`),!0),children:[(0,Z.jsx)(nn,{mode:`duel`}),(0,Z.jsxs)(`span`,{className:`key-face`,children:[`Duel`,(0,Z.jsx)(`small`,{"aria-hidden":`true`,children:`1 vs 1`})]})]}),(0,Z.jsxs)(Rt,{"data-mode":`group`,"aria-label":`Host a group`,variant:`smart`,disabled:!S?.balance,onClick:()=>U(`group`,_t(`group`),!0),children:[(0,Z.jsx)(nn,{mode:`group`}),(0,Z.jsxs)(`span`,{className:`key-face`,children:[`Group`,(0,Z.jsx)(`small`,{"aria-hidden":`true`,children:`2–6 players`})]})]})]}),n&&(0,Z.jsxs)(Rt,{"data-mode":`bot`,"aria-label":`Play a bot`,variant:`primary`,disabled:!S?.balance,onClick:se,children:[(0,Z.jsx)(nn,{mode:`bot`}),(0,Z.jsxs)(`span`,{className:`key-face`,children:[`Bot`,(0,Z.jsx)(`small`,{"aria-hidden":`true`,children:`vs CPU`})]})]})]}),a?(0,Z.jsxs)(`form`,{onSubmit:ce,children:[(0,Z.jsx)(`label`,{htmlFor:`minute-code`,children:`Friend’s room code`}),(0,Z.jsx)(Pt,{id:`minute-code`,value:E,onChange:e=>ee(e.target.value),maxLength:10,autoCorrect:`off`,autoCapitalize:`characters`,spellCheck:`false`,placeholder:`D-XXXXXXXX`}),(0,Z.jsx)(Rt,{variant:`primary`,type:`submit`,disabled:!S?.balance,children:`Join friends`})]}):(0,Z.jsx)(Ft,{children:`Friends matches need Game Center.`})]}),(g||t)&&(0,Z.jsxs)(Lt,{$quiet:!0,"aria-label":`Solo`,children:[(0,Z.jsxs)(`h3`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`▷`}),` Solo`]}),(0,Z.jsxs)(jt,{children:[g&&(0,Z.jsx)(Rt,{variant:`primary`,onClick:()=>H(!0),children:`Play free round`}),t&&(0,Z.jsx)(Rt,{variant:g?`neutral`:`primary`,onClick:()=>H(),children:`Start practice`})]})]}),!a&&!n&&(0,Z.jsx)(Ft,{children:`Practice preview. Live matches are not available in this build.`})]}),w?.phase===`waiting`&&(0,Z.jsxs)(Nt,{children:[w.solo?(0,Z.jsx)(`p`,{children:`Setting up a bot duel…`}):(0,Z.jsx)(Z.Fragment,{children:(0,Z.jsxs)(Bt,{children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`small`,{children:`Private room code`}),(0,Z.jsx)(`code`,{children:w.code})]}),(0,Z.jsx)(Q,{onClick:le,children:`Copy code`})]})}),(0,Z.jsxs)(Ft,{role:`status`,children:[w.people.length||1,` connected · `,w.code.startsWith(`D`)?`Duel starts when both players are ready`:`Group · 2–6 friends`]}),(0,Z.jsx)(Vt,{"aria-label":`Connected players`,children:w.seats.map((e,t)=>(0,Z.jsxs)(Ht,{children:[(0,Z.jsx)(`span`,{"data-seat-avatar":!0,"aria-hidden":`true`,children:e.bot?`◆`:e.name.trim().slice(0,1).toUpperCase()||`•`}),(0,Z.jsx)(`span`,{children:e.self?`You`:e.name}),(0,Z.jsx)(`span`,{"data-seat-status":e.bot?`bot`:e.ready?`ready`:`waiting`,children:e.bot?`Bot`:e.ready?`Ready`:`Connected`})]},t))}),(0,Z.jsxs)(jt,{children:[w.creator&&w.code.startsWith(`G`)&&(0,Z.jsx)(Q,{$primary:!0,disabled:!w.canStart,onClick:()=>A.current.start(),children:`Start group`}),w.canAddBot&&(0,Z.jsx)(Q,{onClick:()=>A.current.addBot(),children:`Add a bot`}),n&&!w.solo&&w.people.length<=1&&(0,Z.jsx)(Q,{onClick:se,children:`Play a bot instead`}),(0,Z.jsx)(Q,{onClick:W,children:`Leave room`})]})]}),w?.phase===`error`&&(0,Z.jsxs)(Nt,{children:[(0,Z.jsx)(`p`,{role:`alert`,children:w.error}),(0,Z.jsx)(Q,{onClick:W,children:`Back to Min It`})]}),z&&w.phase!==`error`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(sn,{eventHaptics:r,seed:z.problem,balance:z.balance,score:z.score,objective:z.problem.objective,remaining:z.remaining,timeLeft:de,choices:L?null:z.choices,factory:z.factory,prepMs:Math.max(0,z.startAt-ue),waiting:!w.attemptConfirmed||ue<z.startAt,opponentScore:z.opponentScore,liveScores:z.liveScores,onTap:e=>A.current?.action(e),onExitPrep:w.solo&&V?oe:void 0}),L&&K&&(0,Z.jsxs)(Nt,{children:[(0,Z.jsx)(`h3`,{tabIndex:-1,ref:j,children:fe}),(0,Z.jsx)(`ol`,{"aria-label":`Match results`,children:K.rows.map(e=>(0,Z.jsxs)(`li`,{children:[e.id===w.me?`You`:e.name,`: `,e.score==null?`Forfeit`:(0,Z.jsx)(`span`,{title:Zt(e.score,z.problem.objective),children:$(e.score,z.problem.objective.measure)})]},e.id))}),(0,Z.jsx)(Q,{$primary:!0,onClick:W,children:`Back to Min It`})]})]}),l&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(sn,{eventHaptics:r,seed:l.problem.profile,balance:l.game.resources.base,score:l.score,objective:l.problem.objective,remaining:l.remaining,factory:Ae(l),prepMs:Math.max(0,l.startedAt-v),timeLeft:Oe(l,v),choices:B?Pe(l):null,onTap:ae,onExitPrep:B?G:void 0}),R&&(0,Z.jsxs)(Nt,{children:[(0,Z.jsx)(Ft,{tabIndex:-1,ref:j,children:`Round complete`}),(0,Z.jsxs)(`p`,{children:[p?`Free round score:`:`Practice score:`,` `,(0,Z.jsx)(`strong`,{children:$(l.score,l.problem.objective.measure)})]}),(0,Z.jsx)(Q,{$primary:!0,onClick:W,children:`Back to Min It`})]})]}),(0,Z.jsx)(Ft,{"aria-live":`polite`,role:`status`,children:D})]})})}function ln({game:e,allowBots:t,eventHaptics:n,onRoundChange:i}){return(0,Z.jsxs)(K,{children:[(0,Z.jsx)(r,{title:`Min It`}),(0,Z.jsx)(cn,{allowFriends:!e.devModeActive,allowPractice:!1,allowBots:t,eventHaptics:n,onRoundActive:i},`${e.savesMeta?.activeSlotId}:${e.devModeActive}`)]})}export{ln as default};