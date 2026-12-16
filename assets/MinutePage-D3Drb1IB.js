import{Ft as e,Ki as t,Kr as n,Nt as r,Pt as i,S as a,U as o,Un as s,Vr as c,Yn as l,Yr as u,_ as d,a as f,aa as p,b as m,bn as h,c as g,ci as _,d as v,di as y,dn as b,ea as x,ei as S,f as C,fn as w,g as T,gr as E,h as D,i as O,ia as k,kr as A,l as j,la as M,li as N,m as P,nn as F,o as I,p as L,pi as R,q as z,qr as B,r as V,ra as ee,rr as te,s as H,sa as U,t as ne,ti as re,tn as ie,u as ae,ua as oe,ui as se,un as ce,v as le,wr as W,x as ue,y as de,yn as fe}from"./index-Od74Pksv.js";import{RootDiv as pe}from"./ChallengesPage-PrVR2VPV.js";var G=oe(M(),1),me=1,he=1e4,K=6e4,ge=864e5,_e=252e5,ve=x.slice(0,5),ye={id:`accelerate`,label:`Accelerate`,description:`Make every generator deliver faster.`,type:`clock`},be=e=>{let t=ve.slice(0,e.profile.units.length),n=t.map(e=>({id:e.id,tier:e,type:`block`,label:`Buy ${e.symbol}`,description:`Buy the rest of this level.`})),r=t.map(e=>({id:`speed:${e.id}`,tier:e,type:`speed`,label:`${e.symbol} speed`,description:`Spend generators to speed up this tier.`})),i=t.map(e=>({id:`one:${e.id}`,tier:e,type:`single`,label:`+1 ${e.symbol}`,description:`Buy one generator instead of a full level.`}));return[...n,ye,...r,...i].slice(0,10)},xe=[{name:`Chain reaction`,production:48,clockSpeedPower:1,costMultiplier:1,startBytes:22e5,units:[28,14,1],levels:[2,1,0],progress:[4,2,1],resets:2,clock:2},{name:`Clock rush`,production:32,clockSpeedPower:4,costMultiplier:1,startBytes:65e4,units:[48,15,0],levels:[2,1,0],progress:[3,5,0],resets:1,clock:3,overclock:5},{name:`Bulk order`,production:56,clockSpeedPower:2,costMultiplier:.125,startBytes:12e7,units:[40,16,6,0],levels:[3,1,0,0],progress:[4,5,6,0],resets:3,clock:3},{name:`Heavy output`,production:96,clockSpeedPower:1.5,costMultiplier:1,startBytes:35e8,units:[80,38,20,1,0],levels:[4,3,2,0,0],progress:[2,2,3,1,0],resets:4,clock:4,overclock:5}],Se=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>16,0x85ebca6b),(t^t>>>13)>>>0},Ce=e=>{let t=Math.floor((e-_e)/ge)*ge+_e;return{day:new Date(t).toISOString().slice(0,10),startAt:t,endAt:t+ge}},we=e=>{let t=Se(`minute-to-win-it:v${me}:${e}`),n=xe[t%xe.length],r=90+(t>>>9)%21,i=ve[(t>>>3)%(n.units.length-1)],a=[{kind:`balance`,label:`Peak balance`,measure:`bytes`},{kind:`tier`,label:`Most ${i.symbol} generators`,measure:`count`,tierId:i.id},{kind:`levels`,label:`Most levels completed`,measure:`count`},{kind:`clock`,label:`Highest Accelerate level`,measure:`count`},{kind:`production`,label:`Most Bytes produced`,measure:`bytes`},{kind:`buys`,label:`Most generators bought`,measure:`count`}];return{profile:{...n,startBytes:Math.round(n.startBytes*r/100),units:n.units.map((e,r)=>e+(r<n.units.length-1?(t>>>r*4+5)%Math.max(1,Math.ceil(e/7)):0)),progress:n.progress.map((e,r)=>r<n.progress.length-1?(e+(t>>>r*4+2)%3)%8:e)},objective:a[(t>>>16)%a.length]}},Te=e=>{let t=Ce(e);return{...t,id:`practice-${t.day}`,...we(t.day)}},Ee=e=>({id:`match-v3-${e}`,...we(e)}),q=e=>e.resources[t],De=({profile:e})=>{let n=fe();n.runLevers={production:e.production,costMultiplier:e.costMultiplier,clockSpeedPower:e.clockSpeedPower},n.resources[t]=e.startBytes*8,n.globalTickspeedMultiplier=e.clock,n.scaleUpCount=e.resets,n.scaleUpTargetTierIndex=Math.min(e.resets,e.units.length-1),e.overclock&&(n.overclockCount=1,n.overclockLastClaimCompletedLevels=e.overclock);for(let[t,r]of ve.slice(0,e.units.length).entries()){let i=E(n);n.purchased[r.id]=e.levels[t]*i+e.progress[t],n.owned[r.id]=Math.max(e.units[t],n.purchased[r.id]),n.resources[r.id]=n.owned[r.id],n.purchaseLevels[r.id]=e.levels[t]+1,n.purchaseLevelProgress[r.id]=e.progress[t],n.scaleUpTierCounts[r.id]=Math.max(0,e.resets-t),n.everUnlockedTierIds[r.id]=!0}if(e.units.at(-1)===0&&e.levels.at(-1)===0){let t=ve[e.units.length-2];n.purchaseLevels[t.id]<3&&(n.purchaseLevels[t.id]=3,n.purchased[t.id]=2*E(n)+n.purchaseLevelProgress[t.id],n.owned[t.id]=Math.max(n.owned[t.id],n.purchased[t.id]),n.resources[t.id]=n.owned[t.id])}return n},Oe=e=>Object.values(e).reduce((e,t)=>e+t,0),ke=(e,t,n,r)=>{switch(e.kind){case`tier`:return t.owned[e.tierId]??0;case`clock`:return t.globalTickspeedMultiplier??0;case`levels`:return Oe(t.purchaseLevels)-n.levels;case`buys`:return Oe(t.purchased)-n.purchased;case`production`:return r;default:return q(t)}},Ae=(e,t)=>{let n=De(e),r={levels:Oe(n.purchaseLevels),purchased:Oe(n.purchased)};return{problem:e,game:n,baseline:r,production:0,score:ke(e.objective,n,r,0),startedAt:t,step:0,remaining:10,peak:q(n),finished:!1}},je=(e,t)=>Math.max(0,Math.min(K,K-(t-e.startedAt))),J=(e,t)=>{if(e.finished)return e;let n=Math.floor((K-je(e,t))/250);if(n<=e.step)return e;let{game:r,peak:i,step:a,score:o,production:s}=e;for(;a<n;){let t=q(r);r=B(.25)(r),s+=Math.max(0,q(r)-t),o=Math.max(o,ke(e.problem.objective,r,e.baseline,s)),i=Math.max(i,q(r)),a++}return{...e,game:r,peak:i,score:o,production:s,step:a,finished:a===K/250}},Me=e=>({accelerateLevel:e.game.globalTickspeedMultiplier,balanceProgress:l(q(e.game),s(e.game)),tiers:ve.slice(0,e.problem.profile.units.length).map(t=>({id:t.id,owned:e.game.owned[t.id],levels:e.game.purchaseLevels[t.id]-1,progress:e.game.purchaseLevelProgress[t.id]/E(e.game)*100}))}),Ne=(e,t)=>{if(t.type===`clock`)return te(e);let n=t.tier.id;return t.type===`speed`?A(e,n,(e.tickspeedLevels[n]??1)+1):W(u(e,n),e.purchaseLevels[n],E(e),e.purchaseLevelProgress[n],t.type===`single`?1:2**53-1)},Pe=(e,t)=>(t.type===`clock`?c(e):n(e)(t.tier))&&(t.type===`speed`?e.owned[t.tier.id]:q(e))>=Ne(e,t),Fe=(e,t)=>t.type===`clock`?ce(e):t.type===`speed`?b(t.tier.id)(e):w(t.tier.id,t.type===`single`?1:2**53-1)(e),Ie=e=>be(e.problem).map(t=>({id:t.id,label:t.label,description:t.description,cost:Ne(e.game,t),costUnit:t.type===`speed`?t.tier.symbol:null,affordable:Pe(e.game,t),enabled:!e.finished&&e.remaining>0})),Le=(e,t,n)=>{let r=J(e,n),i=be(r.problem).find(e=>e.id===t);if(n<e.startedAt||r.finished||r.remaining<=0||!i)return r;let a=r.game;if(!Pe(a,i))return r;let o=Fe(a,i);return o===a?r:{...r,game:o,remaining:r.remaining-1,score:Math.max(r.score,ke(r.problem.objective,o,r.baseline,r.production)),peak:Math.max(r.peak,q(a),q(o))}},Re=e=>e.finished&&Number.isFinite(e.score)&&e.score>=0?e.score:null,ze=36e5,Be=`tens:minute:attempt-bank:v1`,Ve=/^match-v[1-9]\d*-[0-9a-f]{32}$/,He=64,Ue=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>He||n.spent.some(e=>typeof e!=`string`||!Ve.test(e)))throw Error(`Invalid attempt bank`);return n},We=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/ze);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*ze}},Ge=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(Be);return{record:We(Ue(n,t),t),raw:n}},Ke=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(Be,r)},qe=(e,t)=>{try{let{record:n,raw:r}=Ge(e,t);return Ke(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+ze}}catch{return null}},Je=(e,t,n)=>{if(typeof t!=`string`||!Ve.test(t))return!1;try{let{record:r,raw:i}=Ge(e,n);return r.spent.includes(t)?!0:r.balance?(Ke(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},Ye=[{order:[`tier02`,`accelerate`,`tier01`,`tier03`],openMs:1250,repeatMs:4250,lastMs:38e3},{order:[`accelerate`,`tier03`,`tier01`,`tier02`],openMs:1750,repeatMs:3750,lastMs:34e3},{order:[`tier03`,`tier02`,`tier01`,`accelerate`],openMs:2500,repeatMs:4500,lastMs:48e3}],Xe=(e,t)=>({id:e,name:`Bot ${t+1}`,bot:!0,botStyle:t%Ye.length}),Ze=e=>({style:e,nextAt:Ye[e].openMs}),Qe=(e,t)=>{let{run:n,actions:r,seq:i,accepted:a,botState:o}=e,s=Ye[o.style],c=o.nextAt,l=Math.min(t-n.startedAt,K);for(;c<=s.lastMs&&c<=l&&n.remaining>0;){n=J(n,n.startedAt+c);let e=Ie(n).filter(e=>e.enabled&&e.affordable),t=(n.problem.objective.kind===`tier`&&e.some(e=>e.id===n.problem.objective.tierId)?n.problem.objective.tierId:null)??s.order.find(t=>e.some(e=>e.id===t))??e[0]?.id;if(t){let e=Le(n,t,n.startedAt+c);e.remaining<n.remaining&&(r=[...r,{id:t,at:c,seq:++i}],a++),n=e}c+=s.repeatMs}return{...e,run:J(n,t),actions:r,seq:i,accepted:a,botState:{...o,nextAt:c}}},$e=he,et=e=>e===`duel`?2:6,tt=(e,t)=>(e===`duel`||e===`group`)&&Number.isInteger(t)&&t>=2&&t<=et(e),nt=({kind:e,seed:t,startAt:n,players:r})=>{if(!tt(e,r.length)||new Set(r.map(e=>e.id)).size!==r.length)return null;let i=Ee(t);return{kind:e,seed:t,problem:i,startAt:n,endAt:n+K,finished:!1,players:new Map(r.map(({id:e,name:t,bot:r=!1,botStyle:a=0})=>[e,{id:e,name:t,bot:r,botState:r?Ze(a):null,accepted:0,seq:0,actions:[],left:!1,run:Ae(i,n)}]))}},rt=(e,t)=>{if(e.finished||t<e.startAt)return e;let n=t>=e.endAt,r=new Map;for(let[n,i]of e.players)r.set(n,i.left?i:i.bot?Qe(i,t):{...i,run:J(i.run,t)});return{...e,players:r,finished:n}},it=(e,t,n,r)=>{let i=e.players.get(t);if(!i||i.left||i.bot||e.finished||r<e.startAt||r>=e.endAt||!Number.isSafeInteger(n?.seq)||n.seq<=i.seq||n.seq>1e3||typeof n?.id!=`string`)return e;let a=Math.floor(r-e.startAt),o=Le(i.run,n.id,e.startAt+a),s=10-o.remaining,c=s>i.accepted?[...i.actions,{id:n.id,seq:n.seq,at:a}]:i.actions,l=new Map(e.players);return l.set(t,{...i,run:o,seq:n.seq,accepted:s,actions:c}),{...e,players:l}},at=(e,t)=>{let n=e.players.get(t);return e.finished||!n||n.left?e:{...e,players:new Map(e.players).set(t,{...n,left:!0})}},ot=e=>{if(!e.finished)return null;let t=[...e.players.values()].map(e=>({id:e.id,name:e.name,bot:e.bot,score:e.left?null:Re(e.run),left:e.left,actions:e.actions})).sort((e,t)=>(t.score??-1)-(e.score??-1)),n=t.filter(e=>e.score!=null),r=n[0]?.score,i=n.length>=2?n.filter(e=>e.score===r).map(e=>e.id):[];return{seed:e.seed,rows:t,winners:i}},st=(e,t,n,r)=>{if(!e||!/^[0-9a-f]{32}$/.test(e.seed)||!Array.isArray(e.rows)||!Array.isArray(e.winners)||e.rows.length<2||e.rows.length>6||new Set(e.rows.map(e=>e.id)).size!==e.rows.length||!e.rows.some(e=>e.id===n))return!1;let i=Ee(e.seed);if(i.id!==t)return!1;let a=-1;for(let t of e.rows){if(!Array.isArray(t.actions)||t.actions.length>10||typeof t.left!=`boolean`)return!1;if(t.left){if(t.score!==null)return!1;continue}let e=Ae(i,0),o=-1,s=0;for(let i of t.actions){if(!Number.isInteger(i?.at)||i.at<0||i.at<o||i.at>=6e4||!Number.isSafeInteger(i.seq)||i.seq<=s||t.id===n&&r.get(i.seq)!==i.id)return!1;let a=Le(e,i.id,i.at);if(a.remaining!==e.remaining-1)return!1;e=a,o=i.at,s=i.seq}let c=Re(J(e,K));if(c===null||t.score!==c)return!1;a=Math.max(a,c)}let o=e.rows.filter(e=>e.score!=null),s=o.length>=2?o.filter(e=>e.score===a).map(e=>e.id).sort():[];return JSON.stringify(s)===JSON.stringify([...e.winners].sort())},ct=(e,n,r)=>{let i=e.players.get(n);return i?{hostNow:r,startAt:e.startAt,endAt:e.endAt,remaining:i.run.remaining,balance:i.run.game.resources[t],peak:i.run.peak,score:i.run.score,problem:{id:e.problem.id,name:e.problem.profile.name,production:e.problem.profile.production,objective:e.problem.objective,resets:e.problem.profile.resets,overclock:e.problem.profile.overclock},choices:Ie(i.run),factory:Me(i.run),results:e.finished?ot(e):null}:null},lt=3,ut=`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`,dt=/^[DG]-[2-9A-HJ-NP-Z]{8}$/,ft=8192,pt=1e4,mt=13e3,ht=18e4,gt=/^[0-9a-f]{32}$/,_t=()=>performance.timeOrigin+performance.now(),vt=e=>e===`D`?`duel`:`group`,yt=(e,t=crypto)=>`${e===`duel`?`D`:`G`}-${Array.from(t.getRandomValues(new Uint8Array(8)),e=>ut[e&31]).join(``)}`,bt=e=>{let t=e.trim().toUpperCase();return dt.test(t)?{code:t,kind:vt(t[0])}:null},xt=async e=>{let t=new TextEncoder().encode(`tens-private-minute-v${lt}:${e}`),n=await crypto.subtle.digest(`SHA-256`,t);return Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,`0`)).join(``)},St=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),Ct=e=>typeof e==`number`&&Number.isFinite(e),Y=e=>Number.isFinite(e)&&e>=0,wt=e=>{if(!e||!Ct(e.hostNow)||!Ct(e.startAt)||e.endAt-e.startAt!==6e4||!Number.isInteger(e.remaining)||e.remaining<0||e.remaining>10||!Y(e.balance)||!Y(e.peak)||!Y(e.score)||e.peak<e.balance||typeof e.problem?.id!=`string`||typeof e.problem?.name!=`string`||!Ct(e.problem?.production)||typeof e.problem?.objective?.label!=`string`||![`bytes`,`count`].includes(e.problem?.objective?.measure)||!Array.isArray(e.choices)||e.choices.length!==10||!Y(e.factory?.balanceProgress)||e.factory.balanceProgress>1||!Number.isInteger(e.factory?.accelerateLevel)||e.factory.accelerateLevel<0||!Array.isArray(e.factory?.tiers)||e.factory.tiers.length<3||e.factory.tiers.length>5||e.factory.tiers.some((e,t)=>e?.id!==x[t].id||!Y(e.owned)||!Number.isInteger(e.levels)||e.levels<0||!Y(e.progress)||e.progress>100)||e.choices.some(e=>typeof e?.id!=`string`||typeof e.label!=`string`||typeof e.description!=`string`||!Ct(e.cost)||typeof e.enabled!=`boolean`||typeof e.affordable!=`boolean`))return null;let{results:t}=e;return t&&(!Array.isArray(t.rows)||t.rows.length<2||t.rows.length>6||!Array.isArray(t.winners)||t.winners.some(e=>!gt.test(e))||t.rows.some(e=>!gt.test(e?.id)||typeof e.name!=`string`||e.score!==null&&!Y(e.score)))?null:e},Tt=({transport:e,kind:t,code:n,creator:r,soloBots:i=0,onChange:a=()=>{},commitAttempt:o=()=>!1,now:s=_t,randomToken:c=St,computeProof:l=xt,every:u=setInterval,stopEvery:d=clearInterval})=>{let f=c(),p=!1,m={phase:`waiting`,creator:r,solo:i>0,attemptConfirmed:!1,canAddBot:!1,people:[],seats:[],ready:0,canStart:!1,frame:null,error:``,code:n,me:f,offset:null},h=null,g=new Map,_=null,v=null,y=null,b=Array.from({length:Math.max(0,Math.min(i,et(t)-1))},(e,t)=>Xe(c(),t)),x=0,S=!1,C=new Map,w=null,T=null,E=!1,D=null,O=null,k=null,A=null,j=new Set,M=e=>{p||(m={...m,...e},a(m))},N=()=>{D!==null&&d(D),D=null},P=t=>{m.phase!==`finished`&&m.phase!==`error`&&(N(),M({phase:`error`,error:t}),Promise.resolve(e.leave()).catch(()=>{}))},F=(t,n={},r)=>{if(p)return;let i=JSON.stringify({v:lt,type:t,...n});i.length>ft||Promise.resolve(e.send({data:i,to:r})).catch(()=>{})},I=(e,t=!1)=>F(`hello`,{nonce:f,creator:r,reply:t,proof:O},e),L=()=>new Map((h?.players??[]).map(e=>[e.id,e.name])),R=()=>[...g.entries()].filter(([e])=>L().has(e)),z=()=>R().filter(([,e])=>e.ready),B=()=>h&&tt(t,h.players.length+b.length+1)&&z().length===h.players.length,V=()=>{if(y||m.frame||m.phase===`error`)return;let e=[{name:h?.localName||`You`,bot:!1,self:!0,ready:!0},...[...L().entries()].map(([e,t])=>({name:t,bot:!1,ready:!!g.get(e)?.ready})),...b.map(e=>({name:e.name,bot:!0,ready:!0}))],n=e.map(e=>e.name);M({people:n,seats:e,ready:r?1+z().length+b.length:1,canStart:r&&B()&&!E,canAddBot:r&&t===`group`&&!!h&&n.length<et(t)&&!E})},ee=()=>{!m.canAddBot||p||y||E||(b=[...b,Xe(c(),b.length)],V())},te=(e,t)=>{v=e,M({phase:e.results?`finished`:`play`,frame:e,offset:t,attemptConfirmed:S})},H=()=>{let e=s();if(e>=y.startAt&&!S){if(!tt(t,[...y.players.values()].filter(e=>!e.left).length)){P(`Not enough players reached the shared start. No attempt was used.`);return}if(e>=y.endAt||!o(y.problem.id)){P(`No attempt could be used. This match won’t start.`);return}S=!0}y=rt(y,e);let n=ct(y,f,e);te(n,0);for(let[t,n]of R()){let r=ct(y,n.nonce,e);!r||y.finished&&j.has(n.nonce)||F(`frame`,{frame:r},t)}y.finished&&(A??=e,(!R().some(([,e])=>y.players.has(e.nonce)&&!j.has(e.nonce))||e-A>=pt)&&N())},U=async()=>{if(!r||p||E||y||!B())return;E=!0;let n=z().map(([e,t])=>({id:t.nonce,name:L().get(e)})),i=n.map(e=>e.id).sort().join(`|`);V();try{let r=await e.seal();if(p)return;if(!r||!Array.isArray(r.players)){P(`Game Center couldn’t confirm who was in the room.`);return}ie(r);let a=z().map(([,e])=>e.nonce).sort().join(`|`);if(!B()||a!==i){P(`The room changed before the round. Share a new code to try again.`);return}if(y=nt({kind:t,seed:c(),startAt:s()+$e,players:[{id:f,name:h.localName||`Host`},...n,...b]}),!y){P(`Game Center couldn’t lock this room.`);return}H()}catch{P(`Game Center couldn’t start the match.`)}finally{E=!1,y||V()}},ne=()=>{!_||T||w&&s()-w.sent<500||(w={nonce:c(),sent:s()},F(`ping`,{nonce:w.nonce},_))},re=()=>{let e=R().filter(([,e])=>e.creator);e.length>+!r?P(`This code has more than one host. Create a new code.`):!r&&e.length&&(_=e[0][0],ne())},ie=e=>{if(p||m.phase===`finished`||m.phase===`error`||!e?.localPlayerId||!Array.isArray(e.players))return;let n=h;h=e,y||(b=b.slice(0,Math.max(0,et(t)-1-e.players.length)));let i=L();(!n||n.players.length!==e.players.length||e.players.some(e=>!n.players.some(t=>t.id===e.id)))&&(k=s()+ht);for(let[e,t]of g)i.has(e)||(g.delete(e),y&&=at(y,t.nonce));if(!r&&_&&!i.has(_))P(`The host disconnected. This round has no result.`);else{for(let e of i.keys())n?.players.some(t=>t.id===e)&&g.has(e)||I(e);V()}},ae=({from:n,data:i}={})=>{if(p||m.phase===`error`||typeof i!=`string`||i.length>ft||!L().has(n))return;let a;try{a=JSON.parse(i)}catch{return}if(!a||a.v!==lt||m.phase===`finished`&&a.type!==(r?`finished-ack`:`frame`))return;if(a.type===`hello`){if(!O||a.proof!==O||y||m.frame||typeof a.creator!=`boolean`||!gt.test(a.nonce)||a.nonce===f||[...g.entries()].some(([e,t])=>e!==n&&t.nonce===a.nonce))return;let e=g.get(n);if(e&&(e.nonce!==a.nonce||e.creator!==a.creator))return;e||g.set(n,{nonce:a.nonce,creator:a.creator,ready:!1}),a.reply||I(n,!0),re(),V();return}let c=g.get(n);if(c){if(r){if(y?.finished&&a.type===`finished-ack`&&a.problem===y.problem.id){j.add(c.nonce);return}a.type===`ping`&&gt.test(a.nonce)&&F(`pong`,{nonce:a.nonce,time:s()},n),a.type===`ready`&&!y&&!c.creator&&(c.ready||(k=s()+ht),c.ready=!0,V(),t===`duel`&&U()),a.type===`tap`&&y&&(y=it(y,c.nonce,a,s()))}else if(n===_&&c.creator){if(a.type===`pong`&&w&&a.nonce===w.nonce&&Ct(a.time)){let e=s(),t=e-w.sent;t>=0&&t<=2e3&&(T=a.time-(w.sent+e)/2,F(`ready`,{},_))}if(a.type===`frame`&&T!==null){let t=wt(a.frame);if(!t||v&&(v.startAt!==t.startAt||v.problem.id!==t.problem.id||v.hostNow>t.hostNow||v.peak>t.peak||v.score>t.score||v.remaining<t.remaining))return;if(t.results){if(v?.results){F(`finished-ack`,{problem:v.problem.id},_);return}if(!st(t.results,t.problem.id,f,C)){P(`The final scores couldn’t be verified.`);return}}if(!S&&t.hostNow>=t.startAt){if(t.results||s()+T>=t.endAt||!o(t.problem.id)){P(`No attempt could be used. You did not enter this match.`);return}S=!0}v||Promise.resolve(e.seal()).catch(()=>{}),te(t,T),t.results&&(F(`finished-ack`,{problem:t.problem.id},_),N())}}}},oe=()=>{if(!(p||m.phase===`error`)){if(y)H();else if(v&&!v.results&&T!==null&&s()+T>v.endAt+mt)P(`The final result didn’t arrive from the host.`);else if(!m.frame){if(k!==null&&s()>=k){P(`This room waited too long to start. Share a new code to try again.`);return}for(let e of L().keys())g.has(e)||I(e);ne(),!r&&T!==null&&_&&F(`ready`,{},_)}}};return{connect:async()=>{M({});try{if(O=await l(n),p)return;let r=await e.connect({kind:t,partyCode:n,onRoster:ie,onPacket:ae,onFailure:()=>P(`The Game Center match disconnected.`)});if(p)return;ie(r),m.phase!==`error`&&(D=u(oe,250)),i>0&&U()}catch{P(`Couldn’t connect to Game Center. Try the code again.`)}},close:()=>{p=!0,N(),Promise.resolve(e.leave()).catch(()=>{})},action:e=>{if(p||m.phase!==`play`||!S||!m.frame?.choices.some(t=>t.id===e&&t.enabled&&t.affordable))return;let t=s(),n=t+(r?0:T??0);n<m.frame.startAt||n>=m.frame.endAt||(r&&y?y=it(y,f,{id:e,seq:++x},t):_&&x<1e3&&(C.set(++x,e),F(`tap`,{id:e,seq:x},_)))},start:U,addBot:ee}},X=R(),Et=p.section`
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

  ${e=>e.$round&&k`
    max-width: 55rem;
    gap: .65rem;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
    box-shadow: none;
    > h1 { text-align: center; }
  `}
  h2, h3, p, dl, dd { margin: 0; }
  p { line-height: 1.45; }
  & > p:empty:not([aria-live]) { display: none; }
`,Dt=p.header`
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

  &::before {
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
`,Ot=ee`
  50% { box-shadow: inset 0 0 0 2px currentColor; }
`,kt=p.section`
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
  h2 { font-size: clamp(.81rem, 3.4vw, 1rem); line-height: 1.2; overflow-wrap: anywhere; }
  .score-line { display: flex; align-items: end; gap: .25rem .5rem; justify-content: space-between; flex-wrap: wrap; }
  .score-value { min-width: 0; display: grid; align-items: baseline; }
  .score-value strong {
    color: var(--mt-peak);
    font: 750 clamp(1.12rem, 4.7vw, 1.58rem)/1.07 var(--mt-display);
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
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
`,At=p.progress`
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
`,jt=p.div`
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
`;function Mt({$remaining:e=0}){return(0,X.jsx)(jt,{"aria-hidden":`true`,children:Array.from({length:10},(t,n)=>(0,X.jsx)(`span`,{"data-remaining":n<e},n))})}var Nt=p.div`
  ${e=>e.$intro&&k`
    && { grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); }
  `}

  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr));
  gap: .48rem;
  min-width: 0;
  &[data-variant='factory'] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  &[data-variant='factory'] > button { text-align: start; }
  @media (min-width: 680px) {
    &[data-variant='factory'] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
`,Pt=k`
  min-width: 0;
  min-height: 44px;
  border-radius: .62rem;
  color: var(--mt-text);
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,Z=p.button`
  ${e=>e.$quiet&&k`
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
`,Ft=p.div`
  display: grid;
  gap: .71rem;
  min-width: 0;

  form {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr));
    align-items: end;
    gap: .42rem .55rem;
    min-width: 0;
    padding-block-start: .65rem;
    border-block-start: 1px solid var(--mt-line);
  }

  label { grid-column: 1 / -1; color: var(--mt-muted); font-size: ${e=>e.theme.type.scale.sm.size}; }
  h3 { font: 700 clamp(1.22rem, 4vw, 1.65rem)/1.12 var(--mt-display); overflow-wrap: anywhere; }
  ol { display: grid; gap: .4rem; margin-block: 0; padding-inline-start: 1.35rem; overflow-wrap: anywhere; }
  small { color: var(--mt-muted); }
`,It=p.input`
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
`,Q=p.p`
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,Lt=p.div`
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
`,Rt=p.ul`
  display: grid;
  list-style: none;
  gap: .36rem;
  margin: 0;
  padding: 0;
  min-width: 0;
`,zt=p.li`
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
`,Bt=p.dialog`
  position: fixed;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  overflow-y: auto;
  padding: calc(.75rem + env(safe-area-inset-top)) clamp(.65rem, 3.5vw, 1.4rem) calc(.75rem + env(safe-area-inset-bottom));
  border: 0;
  background: ${e=>e.theme.color.surface};
  color: ${e=>e.theme.color.text};

  &[open] { display: grid; align-content: start; }
  &::backdrop { background: ${e=>e.theme.color.surface}; }
`,Vt=p.header`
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

`,Ht=p.ul`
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
`,Ut=p.div`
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
`,Wt=()=>({wall:Date.now(),mono:performance.now(),last:0}),Gt=e=>(e.last=Math.max(e.last,performance.now()-e.mono,Date.now()-e.wall),e.last),Kt=e=>{let t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},$=(e,t)=>t===`bytes`?h(e):new Intl.NumberFormat(void 0,{notation:e>=1e6?`compact`:`standard`,maximumFractionDigits:2}).format(e),qt=(e,t)=>`${e.toLocaleString()}${t.measure===`bytes`?` bits`:``}`;function Jt({active:e,children:t}){let n=(0,G.useRef)(null);return(0,G.useLayoutEffect)(()=>{if(!e)return;let t=n.current;return t?.showModal(),()=>{t?.open&&t.close()}},[e]),e?(0,X.jsx)(Bt,{ref:n,"aria-label":`Active Min It round`,onCancel:e=>e.preventDefault(),children:t}):t}var Yt=`tens_min_it_intro`,Xt=()=>{try{return window.localStorage.getItem(Yt)}catch{return null}};function Zt({onPlay:e,onSkip:t}){return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Dt,{children:[(0,X.jsx)(`h2`,{children:`Minute to Win It`}),(0,X.jsx)(`p`,{children:`One free solo round.`})]}),(0,X.jsxs)(Ht,{"aria-label":`Min It format`,children:[(0,X.jsxs)(`li`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,X.jsx)(`strong`,{children:`One goal`})]}),(0,X.jsxs)(`li`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`⏱`}),(0,X.jsx)(`strong`,{children:`60 seconds`})]}),(0,X.jsxs)(`li`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`✦`}),(0,X.jsx)(`strong`,{children:`10 taps`})]})]}),(0,X.jsxs)(Nt,{$intro:!0,children:[(0,X.jsx)(Z,{$primary:!0,onClick:e,children:`Play free round`}),(0,X.jsx)(Z,{$quiet:!0,onClick:t,children:`Not now`})]})]})}var Qt=e=>e.costUnit?`${$(e.cost,`count`)} ${e.costUnit}`:h(e.cost);function $t({choices:e,factory:t,locked:n,onTap:r}){let i=U(),o=new Map(e.map(e=>[e.id,e])),s=o.get(`accelerate`),c=e=>({"aria-label":e.label,"aria-description":`${e.description} Cost: ${Qt(e)}.`,title:e.description,disabled:n||!e.enabled||!e.affordable,onClick:()=>r(e.id),type:`button`});return(0,X.jsxs)(Ut,{role:`group`,"aria-label":`Tournament actions`,children:[s&&(0,X.jsxs)(L,{children:[(0,X.jsxs)(v,{children:[(0,X.jsx)(`h2`,{children:`Accelerate`}),(0,X.jsxs)(ae,{children:[`Level `,t.accelerateLevel]})]}),(0,X.jsxs)(_,{"data-minute-accelerate":!0,...c(s),color:s.affordable?`#3b82f6`:`darkgrey`,children:[(0,X.jsx)(se,{"aria-hidden":`true`,children:`🌐 `}),(0,X.jsx)(y,{children:Qt(s)})]})]}),(0,X.jsx)(le,{"aria-label":`Factory generators`,children:t.tiers.map((e,t)=>{let n=x[t],r=o.get(`speed:${e.id}`),s=o.get(e.id);return(0,X.jsxs)(d,{$accent:i.tierAccents[t%i.tierAccents.length],"aria-label":`${n.name} layer`,children:[(0,X.jsxs)(ue,{children:[(0,X.jsx)(de,{children:(0,X.jsx)(m,{children:n.symbol})}),(0,X.jsx)(T,{title:`Owned`,children:$(e.owned,`count`)})]}),r&&(0,X.jsx)(a,{...c(r),variant:`success`,children:(0,X.jsxs)(N,{children:[`⚡ `,Qt(r)]})}),s&&(0,X.jsxs)(O,{...c(s),variant:`plain`,$progress:e.progress,children:[(0,X.jsxs)(I,{children:[`🛒 `,e.levels]}),(0,X.jsx)(f,{children:Qt(s)})]})]},e.id)})}),e.some(e=>e.id.startsWith(`one:`))&&(0,X.jsx)(Nt,{children:e.filter(e=>e.id.startsWith(`one:`)).map(e=>(0,X.jsxs)(_,{"data-minute-single":!0,...c(e),variant:`plain`,children:[(0,X.jsx)(se,{children:e.label}),(0,X.jsx)(y,{children:Qt(e)})]},e.id))})]})}function en({seed:e,balance:t,score:n,objective:r,remaining:i,choices:a,factory:o,timeLeft:s,prepMs:c=0,waiting:l,eventHaptics:u,onTap:d}){let f=c>0,p=Math.ceil(s/1e3),m=!!(a&&!f&&!l&&p>0),h=m&&p<=10,_=(0,G.useRef)(null);(0,G.useEffect)(()=>{m?_.current!==p&&(_.current=p,u&&!document.hidden&&F(ie(p))):_.current=null},[m,p,u]);let v=re(t),y=S(t);return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(z,{children:`Min It`}),a&&(0,X.jsx)(X.Fragment,{children:(0,X.jsxs)(C,{$raised:!0,"aria-label":`Factory balance`,role:`group`,children:[(0,X.jsxs)(D,{children:[(0,X.jsx)(P,{children:v}),v!==y&&(0,X.jsx)(V,{"aria-label":`balance in bits: ${y}`,children:y})]}),(0,X.jsx)(j,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>(0,X.jsx)(H,{children:(0,X.jsx)(g,{$fraction:Math.min(1,Math.max(0,o.balanceProgress*8-t))})},t))})]})}),a?(0,X.jsxs)(kt,{"aria-label":`Round status`,children:[(0,X.jsxs)(`div`,{"data-stat":`clock`,"data-urgent":h||void 0,children:[(0,X.jsx)(`span`,{className:`stat-label`,children:f?`Starts in`:`Time left`}),(0,X.jsx)(`strong`,{role:`timer`,"aria-label":f?`Preparation countdown`:`Time left`,children:f?Math.ceil(c/1e3):Kt(s)}),(0,X.jsx)(At,{$urgent:h,value:f?Math.min(c,he):s,max:f?he:K,"aria-label":f?`Preparation time remaining`:`Round time remaining`})]}),(0,X.jsxs)(`div`,{"data-stat":`peak`,children:[(0,X.jsxs)(`h2`,{children:[`Goal: `,r.label]}),(0,X.jsxs)(`div`,{className:`score-line`,children:[(0,X.jsxs)(`span`,{className:`score-value`,children:[(0,X.jsx)(`span`,{className:`stat-label`,children:`Score`}),(0,X.jsx)(`strong`,{children:$(n,r.measure)})]}),(0,X.jsxs)(`span`,{className:`seed-multiplier`,"aria-label":`${e.name}: ${e.production} times production`,title:`${e.name}: ×${e.production} production`,children:[`×`,e.production]})]})]}),(0,X.jsxs)(`div`,{"data-stat":`taps`,children:[(0,X.jsxs)(`span`,{className:`tap-label`,children:[(0,X.jsx)(`strong`,{children:i}),` `,(0,X.jsx)(`span`,{children:`taps left`})]}),(0,X.jsx)(Mt,{$remaining:i})]})]}):(0,X.jsx)(Vt,{children:(0,X.jsx)(`div`,{className:`round-objective`,children:(0,X.jsxs)(`h2`,{children:[`Goal: `,r.label]})})}),a&&(0,X.jsxs)(X.Fragment,{children:[l&&!f&&(0,X.jsx)(Q,{role:`status`,children:`Starting together…`}),(0,X.jsx)($t,{choices:a,factory:o,locked:f||l||s===0,onTap:d})]})]})}function tn({allowFriends:t=!1,allowPractice:n=!1,allowBots:a=!1,eventHaptics:o=!1,onRoundActive:s}){let c=t&&e,l=c||a,[u,d]=(0,G.useState)(null),[f,p]=(0,G.useState)(Xt),[m,h]=(0,G.useState)(!1),g=(c||n||a)&&f!==`seen`&&f!==`played`,_=(c||n||a)&&f!==`played`,v=e=>{p(e);try{window.localStorage.setItem(Yt,e)}catch{}},[y,b]=(0,G.useState)(0),[x,S]=(0,G.useState)(0),[C,w]=(0,G.useState)(null),[T,E]=(0,G.useState)(null),[D,O]=(0,G.useState)(``),[k,A]=(0,G.useState)(``),j=(0,G.useRef)(null),M=(0,G.useRef)(null),N=(0,G.useRef)(null),P=(0,G.useRef)(null),F=()=>P.current?Math.round(P.current.wall+performance.now()-P.current.monotonic):NaN,I=T?.phase===`finished`,L=!!u?.finished,R=T?.frame,z=!(!u||u.finished),B=T?.phase===`play`,V=z||B||L||I;(0,G.useLayoutEffect)(()=>(s?.(V),()=>s?.(!1)),[V,s]),(0,G.useEffect)(()=>()=>M.current?.close(),[]),(0,G.useEffect)(()=>{if(!z)return;let e=()=>{let e=Gt(j.current);b(e),d(t=>J(t,e))},t=setInterval(e,125);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[z]),(0,G.useEffect)(()=>{if(!B)return;let e=()=>S(performance.timeOrigin+performance.now());e();let t=setInterval(e,125);return()=>clearInterval(t)},[B]),(0,G.useEffect)(()=>{(L||I)&&N.current?.focus()},[L,I]),(0,G.useEffect)(()=>{if(!l)return;let e=!1,t=!1,n=()=>w(qe(window.localStorage,F())),r=async()=>{if(!t){t=!0;try{let t=await ne();if(e||!t.ok)return;P.current={wall:t.serverNowMs,monotonic:performance.now()},n()}finally{t=!1}}};r();let i=setInterval(n,15e3),a=setInterval(r,6e4),o=()=>{document.hidden||r()};return document.addEventListener(`visibilitychange`,o),()=>{e=!0,clearInterval(i),clearInterval(a),document.removeEventListener(`visibilitychange`,o)}},[l]);let ee=(e=!1)=>{if(e?!_:!n)return;let t=Ae(Te(Date.now()),he);j.current=Wt(),b(0),h(e),d(t),e&&v(`played`)},te=e=>{let t=Gt(j.current);b(t),d(n=>Le(n,e,t))},H=(e,t,n,o=!1)=>{if((o?!a:!c)||M.current)return;A(``);let s=qe(window.localStorage,F());if(w(s),!s?.balance){A(`No attempt is available right now.`);return}let l=Tt({transport:o?r():i(),kind:e,code:t,creator:n,soloBots:+!!o,onChange:E,commitAttempt:e=>{let t=Je(window.localStorage,e,F());return w(qe(window.localStorage,F())),t}});M.current=l,l.connect()},U=()=>{M.current?.close(),M.current=null,E(null),d(null),A(``)},re=()=>{M.current&&U(),H(`duel`,yt(`duel`),!0,!0)},ie=e=>{e.preventDefault();let t=bt(D);t?H(t.kind,t.code,!1):A(`Enter the duel or group code your friend shared.`)},ae=async()=>{try{await navigator.clipboard.writeText(T.code),A(`Code copied.`)}catch{A(`Select and copy the code to share it.`)}},oe=R?Math.max(R.hostNow,(x||performance.timeOrigin+performance.now())+(T.offset??0)):null,se=R?Math.max(0,Math.min(K,R.endAt-oe)):K,ce=!T&&!u,le=ce&&!g,W=R?.results,ue=W?.winners.length?W.winners.length>1?W.winners.includes(T.me)?`You tied for first`:`Tie for first`:W.winners.includes(T.me)?`You won`:`${W.rows[0]?.name} wins`:`No winner`;return(0,X.jsx)(Jt,{active:V,children:(0,X.jsxs)(Et,{"aria-label":`Min It`,$round:!!(u||R&&T.phase!==`error`),children:[ce&&g&&(0,X.jsx)(Zt,{onPlay:()=>ee(!0),onSkip:()=>v(`seen`)}),le&&(0,X.jsx)(Dt,{children:(0,X.jsx)(`h2`,{children:`Minute to Win It`})}),le&&(0,X.jsxs)(Ft,{children:[l&&(0,X.jsx)(X.Fragment,{children:(0,X.jsx)(Q,{children:C?`${C.balance} of 10 attempts available. +1 per hour.`:`Checking your attempts…`})}),c?(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Nt,{children:[(0,X.jsx)(Z,{$primary:!0,disabled:!C?.balance,onClick:()=>H(`duel`,yt(`duel`),!0),children:`Host a duel`}),(0,X.jsx)(Z,{$primary:!0,disabled:!C?.balance,onClick:()=>H(`group`,yt(`group`),!0),children:`Host a group`})]}),(0,X.jsxs)(`form`,{onSubmit:ie,children:[(0,X.jsx)(`label`,{htmlFor:`minute-code`,children:`Friend’s room code`}),(0,X.jsx)(It,{id:`minute-code`,value:D,onChange:e=>O(e.target.value),maxLength:10,autoCorrect:`off`,autoCapitalize:`characters`,spellCheck:`false`,placeholder:`D-XXXXXXXX`}),(0,X.jsx)(Z,{type:`submit`,disabled:!C?.balance,children:`Join friends`})]})]}):(0,X.jsx)(Q,{children:a?`Friends matches need Game Center.`:`Practice preview. Live matches are not available in this build.`}),a&&(0,X.jsx)(Z,{$primary:!c,disabled:!C?.balance,onClick:re,children:`Play a bot`}),_&&(0,X.jsx)(Z,{$primary:!c,onClick:()=>ee(!0),children:`Play free round`}),n&&(0,X.jsx)(Z,{$primary:!c&&!_,onClick:()=>ee(),children:`Start practice`})]}),T?.phase===`waiting`&&(0,X.jsxs)(Ft,{children:[T.solo?(0,X.jsx)(`p`,{children:`Setting up a bot duel…`}):(0,X.jsx)(X.Fragment,{children:(0,X.jsxs)(Lt,{children:[(0,X.jsxs)(`div`,{children:[(0,X.jsx)(`small`,{children:`Private room code`}),(0,X.jsx)(`code`,{children:T.code})]}),(0,X.jsx)(Z,{onClick:ae,children:`Copy code`})]})}),(0,X.jsxs)(Q,{role:`status`,children:[T.people.length||1,` connected · `,T.code.startsWith(`D`)?`Duel starts when both players are ready`:`Group · 2–6 friends`]}),(0,X.jsx)(Rt,{"aria-label":`Connected players`,children:T.seats.map((e,t)=>(0,X.jsxs)(zt,{children:[(0,X.jsx)(`span`,{"data-seat-avatar":!0,"aria-hidden":`true`,children:e.bot?`◆`:e.name.trim().slice(0,1).toUpperCase()||`•`}),(0,X.jsx)(`span`,{children:e.self?`You`:e.name}),(0,X.jsx)(`span`,{"data-seat-status":e.bot?`bot`:e.ready?`ready`:`waiting`,children:e.bot?`Bot`:e.ready?`Ready`:`Connected`})]},t))}),(0,X.jsxs)(Nt,{children:[T.creator&&T.code.startsWith(`G`)&&(0,X.jsx)(Z,{$primary:!0,disabled:!T.canStart,onClick:()=>M.current.start(),children:`Start group`}),T.canAddBot&&(0,X.jsx)(Z,{onClick:()=>M.current.addBot(),children:`Add a bot`}),a&&!T.solo&&T.people.length<=1&&(0,X.jsx)(Z,{onClick:re,children:`Play a bot instead`}),(0,X.jsx)(Z,{onClick:U,children:`Leave room`})]})]}),T?.phase===`error`&&(0,X.jsxs)(Ft,{children:[(0,X.jsx)(`p`,{role:`alert`,children:T.error}),(0,X.jsx)(Z,{onClick:U,children:`Back to Min It`})]}),R&&T.phase!==`error`&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(en,{eventHaptics:o,seed:R.problem,balance:R.balance,score:R.score,objective:R.problem.objective,remaining:R.remaining,timeLeft:se,choices:I?null:R.choices,factory:R.factory,prepMs:Math.max(0,R.startAt-oe),waiting:!T.attemptConfirmed||oe<R.startAt,onTap:e=>M.current?.action(e)}),I&&W&&(0,X.jsxs)(Ft,{children:[(0,X.jsx)(`h3`,{tabIndex:-1,ref:N,children:ue}),(0,X.jsx)(`ol`,{"aria-label":`Match results`,children:W.rows.map(e=>(0,X.jsxs)(`li`,{children:[e.id===T.me?`You`:e.name,`: `,e.score==null?`Forfeit`:(0,X.jsx)(`span`,{title:qt(e.score,R.problem.objective),children:$(e.score,R.problem.objective.measure)})]},e.id))}),(0,X.jsx)(Z,{$primary:!0,onClick:U,children:`Back to Min It`})]})]}),u&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(en,{eventHaptics:o,seed:u.problem.profile,balance:u.game.resources.base,score:u.score,objective:u.problem.objective,remaining:u.remaining,factory:Me(u),prepMs:Math.max(0,u.startedAt-y),timeLeft:je(u,y),choices:z?Ie(u):null,onTap:te}),L&&(0,X.jsxs)(Ft,{children:[(0,X.jsx)(Q,{tabIndex:-1,ref:N,children:`Round complete`}),(0,X.jsxs)(`p`,{children:[m?`Free round score:`:`Practice score:`,` `,(0,X.jsx)(`strong`,{children:$(u.score,u.problem.objective.measure)})]}),(0,X.jsx)(Z,{$primary:!0,onClick:U,children:`Back to Min It`})]})]}),(0,X.jsx)(Q,{"aria-live":`polite`,role:`status`,children:k})]})})}function nn({game:e,allowBots:t,eventHaptics:n,onRoundChange:r}){return(0,X.jsxs)(pe,{children:[(0,X.jsx)(o,{title:`Min It`}),(0,X.jsx)(tn,{allowFriends:!e.devModeActive,allowPractice:!1,allowBots:t,eventHaptics:n,onRoundActive:r},`${e.savesMeta?.activeSlotId}:${e.devModeActive}`)]})}export{nn as default};