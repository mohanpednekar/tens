import{$i as e,$r as t,Br as n,C as r,Cr as i,Gi as a,Gr as o,Hn as s,Jn as c,Jr as l,K as ee,Kr as te,Mt as u,Nt as d,Or as f,Pt as p,S as m,X as h,_ as g,a as _,b as v,c as y,ca as b,ci as x,d as S,dn as C,ei as w,en as T,f as E,fi as D,g as O,h as k,hr as A,i as j,ia as M,l as N,li as P,ln as F,m as I,n as ne,na as L,nr as R,o as z,oa as B,p as re,ra as V,s as H,sa as ie,si as U,tn as W,u as ae,ui as oe,un as se,v as ce,vn as le,x as G,y as ue,yn as de}from"./index-Dg--Iz8P.js";import{RootDiv as fe}from"./ChallengesPage-C6pLRNuT.js";var K=b(ie(),1),pe=1,me=1e4,q=6e4,he=864e5,ge=252e5,_e=e.slice(0,5),ve={id:`accelerate`,label:`Accelerate`,description:`Make every generator deliver faster.`,type:`clock`},ye=e=>{let t=_e.slice(0,e.profile.units.length),n=t.map(e=>({id:e.id,tier:e,type:`block`,label:`Buy ${e.symbol}`,description:`Buy the rest of this level.`})),r=t.map(e=>({id:`speed:${e.id}`,tier:e,type:`speed`,label:`${e.symbol} speed`,description:`Spend generators to speed up this tier.`})),i=t.map(e=>({id:`one:${e.id}`,tier:e,type:`single`,label:`+1 ${e.symbol}`,description:`Buy one generator instead of a full level.`}));return[...n,ve,...r,...i].slice(0,10)},be=[{name:`Chain reaction`,production:48,clockSpeedPower:1,costMultiplier:1,startBytes:22e5,units:[28,14,1],levels:[2,1,0],progress:[4,2,1],resets:2,clock:2},{name:`Clock rush`,production:32,clockSpeedPower:4,costMultiplier:1,startBytes:65e4,units:[48,15,0],levels:[2,1,0],progress:[3,5,0],resets:1,clock:3,overclock:5},{name:`Bulk order`,production:56,clockSpeedPower:2,costMultiplier:.125,startBytes:12e7,units:[40,16,6,0],levels:[3,1,0,0],progress:[4,5,6,0],resets:3,clock:3},{name:`Heavy output`,production:96,clockSpeedPower:1.5,costMultiplier:1,startBytes:35e8,units:[80,38,20,1,0],levels:[4,3,2,0,0],progress:[2,2,3,1,0],resets:4,clock:4,overclock:5}],xe=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>16,0x85ebca6b),(t^t>>>13)>>>0},Se=e=>{let t=Math.floor((e-ge)/he)*he+ge;return{day:new Date(t).toISOString().slice(0,10),startAt:t,endAt:t+he}},Ce=e=>{let t=xe(`minute-to-win-it:v${pe}:${e}`),n=be[t%be.length],r=90+(t>>>9)%21,i=_e.filter((e,t)=>n.units[t+1]>0),a=i[(t>>>3)%i.length],o=[{kind:`balance`,label:`Peak balance`,measure:`bytes`},{kind:`production`,label:`Most Bytes produced`,measure:`bytes`}];return a&&o.push({kind:`tier`,label:`Most ${a.symbol} generators`,measure:`count`,tierId:a.id}),{profile:{...n,startBytes:Math.round(n.startBytes*r/100),units:n.units.map((e,r)=>e+(r<n.units.length-1?(t>>>r*4+5)%Math.max(1,Math.ceil(e/7)):0)),progress:n.progress.map((e,r)=>r<n.progress.length-1?(e+(t>>>r*4+2)%3)%8:e)},objective:o[(t>>>16)%o.length]}},we=e=>{let t=Se(e);return{...t,id:`practice-${t.day}`,...Ce(t.day)}},Te=e=>({id:`match-v5-${e}`,...Ce(e)}),J=e=>e.resources[a],Ee=({profile:e})=>{let t=le();t.runLevers={production:e.production,costMultiplier:e.costMultiplier,clockSpeedPower:e.clockSpeedPower},t.resources[a]=e.startBytes*8,t.globalTickspeedMultiplier=e.clock,t.scaleUpCount=e.resets,t.scaleUpTargetTierIndex=Math.min(e.resets,e.units.length-1),e.overclock&&(t.overclockCount=1,t.overclockLastClaimCompletedLevels=e.overclock);for(let[n,r]of _e.slice(0,e.units.length).entries()){let i=A(t);t.purchased[r.id]=e.levels[n]*i+e.progress[n],t.owned[r.id]=Math.max(e.units[n],t.purchased[r.id]),t.resources[r.id]=t.owned[r.id],t.purchaseLevels[r.id]=e.levels[n]+1,t.purchaseLevelProgress[r.id]=e.progress[n],t.scaleUpTierCounts[r.id]=Math.max(0,e.resets-n),t.everUnlockedTierIds[r.id]=!0}if(e.units.at(-1)===0&&e.levels.at(-1)===0){let n=_e[e.units.length-2];t.purchaseLevels[n.id]<3&&(t.purchaseLevels[n.id]=3,t.purchased[n.id]=2*A(t)+t.purchaseLevelProgress[n.id],t.owned[n.id]=Math.max(t.owned[n.id],t.purchased[n.id]),t.resources[n.id]=t.owned[n.id])}return t},De=(e,t,n)=>{switch(e.kind){case`tier`:return t.owned[e.tierId]??0;case`production`:return n;default:return J(t)}},Oe=(e,t)=>{let n=Ee(e);return{problem:e,game:n,production:0,score:De(e.objective,n,0),startedAt:t,step:0,remaining:10,peak:J(n),finished:!1}},ke=(e,t)=>Math.max(0,Math.min(q,q-(t-e.startedAt))),Y=(e,t)=>{if(e.finished)return e;let n=Math.floor((q-ke(e,t))/250);if(n<=e.step)return e;let{game:r,peak:i,step:a,score:o,production:s}=e;for(;a<n;){let t=J(r);r=te(.25)(r),s+=Math.max(0,J(r)-t),o=Math.max(o,De(e.problem.objective,r,s)),i=Math.max(i,J(r)),a++}return{...e,game:r,peak:i,score:o,production:s,step:a,finished:a===q/250}},Ae=e=>({accelerateLevel:e.game.globalTickspeedMultiplier,balanceProgress:c(J(e.game),s(e.game)),tiers:_e.slice(0,e.problem.profile.units.length).map(t=>({id:t.id,owned:e.game.owned[t.id],levels:e.game.purchaseLevels[t.id]-1,progress:e.game.purchaseLevelProgress[t.id]/A(e.game)*100}))}),je=(e,t)=>{if(t.type===`clock`)return R(e);let n=t.tier.id;return t.type===`speed`?f(e,n,(e.tickspeedLevels[n]??1)+1):i(l(e,n),e.purchaseLevels[n],A(e),e.purchaseLevelProgress[n],t.type===`single`?1:2**53-1)},Me=(e,t)=>(t.type===`clock`?n(e):o(e)(t.tier))&&(t.type===`speed`?e.owned[t.tier.id]:J(e))>=je(e,t),Ne=(e,t)=>t.type===`clock`?F(e):t.type===`speed`?se(t.tier.id)(e):C(t.tier.id,t.type===`single`?1:2**53-1)(e),Pe=e=>ye(e.problem).map(t=>({id:t.id,label:t.label,description:t.description,cost:je(e.game,t),costUnit:t.type===`speed`?t.tier.symbol:null,affordable:Me(e.game,t),enabled:!e.finished&&e.remaining>0})),Fe=(e,t,n)=>{let r=Y(e,n),i=ye(r.problem).find(e=>e.id===t);if(n<e.startedAt||r.finished||r.remaining<=0||!i)return r;let a=r.game;if(!Me(a,i))return r;let o=Ne(a,i);return o===a?r:{...r,game:o,remaining:r.remaining-1,score:Math.max(r.score,De(r.problem.objective,o,r.production)),peak:Math.max(r.peak,J(a),J(o))}},Ie=e=>e.finished&&Number.isFinite(e.score)&&e.score>=0?e.score:null,Le=36e5,Re=`tens:minute:attempt-bank:v1`,ze=/^match-v[1-9]\d*-[0-9a-f]{32}$/,Be=64,Ve=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>Be||n.spent.some(e=>typeof e!=`string`||!ze.test(e)))throw Error(`Invalid attempt bank`);return n},He=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/Le);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*Le}},Ue=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(Re);return{record:He(Ve(n,t),t),raw:n}},We=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(Re,r)},Ge=(e,t)=>{try{let{record:n,raw:r}=Ue(e,t);return We(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+Le}}catch{return null}},Ke=(e,t,n)=>{if(typeof t!=`string`||!ze.test(t))return!1;try{let{record:r,raw:i}=Ue(e,n);return r.spent.includes(t)?!0:r.balance?(We(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},qe=[{order:[`tier02`,`accelerate`,`tier01`,`tier03`],openMs:1250,repeatMs:4250,lastMs:38e3},{order:[`accelerate`,`tier03`,`tier01`,`tier02`],openMs:1750,repeatMs:3750,lastMs:34e3},{order:[`tier03`,`tier02`,`tier01`,`accelerate`],openMs:2500,repeatMs:4500,lastMs:48e3}],Je=(e,t)=>({id:e,name:`Bot ${t+1}`,bot:!0,botStyle:t%qe.length}),Ye=e=>({style:e,nextAt:qe[e].openMs}),Xe=(e,t)=>{let{run:n,actions:r,seq:i,accepted:a,botState:o}=e,s=qe[o.style],c=o.nextAt,l=Math.min(t-n.startedAt,q);for(;c<=s.lastMs&&c<=l&&n.remaining>0;){n=Y(n,n.startedAt+c);let e=Pe(n).filter(e=>e.enabled&&e.affordable),t=(n.problem.objective.kind===`tier`&&e.some(e=>e.id===n.problem.objective.tierId)?n.problem.objective.tierId:null)??s.order.find(t=>e.some(e=>e.id===t))??e[0]?.id;if(t){let e=Fe(n,t,n.startedAt+c);e.remaining<n.remaining&&(r=[...r,{id:t,at:c,seq:++i}],a++),n=e}c+=s.repeatMs}return{...e,run:Y(n,t),actions:r,seq:i,accepted:a,botState:{...o,nextAt:c}}},Ze=me,Qe=e=>e===`duel`?2:6,$e=(e,t)=>(e===`duel`||e===`group`)&&Number.isInteger(t)&&t>=2&&t<=Qe(e),et=({kind:e,seed:t,startAt:n,players:r})=>{if(!$e(e,r.length)||new Set(r.map(e=>e.id)).size!==r.length)return null;let i=Te(t);return{kind:e,seed:t,problem:i,startAt:n,endAt:n+q,finished:!1,players:new Map(r.map(({id:e,name:t,bot:r=!1,botStyle:a=0})=>[e,{id:e,name:t,bot:r,botState:r?Ye(a):null,accepted:0,seq:0,actions:[],left:!1,run:Oe(i,n)}]))}},tt=(e,t)=>{if(e.finished||t<e.startAt)return e;let n=t>=e.endAt,r=new Map;for(let[n,i]of e.players)r.set(n,i.left?i:i.bot?Xe(i,t):{...i,run:Y(i.run,t)});return{...e,players:r,finished:n}},nt=(e,t,n,r)=>{let i=e.players.get(t);if(!i||i.left||i.bot||e.finished||r<e.startAt||r>=e.endAt||!Number.isSafeInteger(n?.seq)||n.seq<=i.seq||n.seq>1e3||typeof n?.id!=`string`)return e;let a=Math.floor(r-e.startAt),o=Fe(i.run,n.id,e.startAt+a),s=10-o.remaining,c=s>i.accepted?[...i.actions,{id:n.id,seq:n.seq,at:a}]:i.actions,l=new Map(e.players);return l.set(t,{...i,run:o,seq:n.seq,accepted:s,actions:c}),{...e,players:l}},rt=(e,t)=>{let n=e.players.get(t);return e.finished||!n||n.left?e:{...e,players:new Map(e.players).set(t,{...n,left:!0})}},it=e=>{if(!e.finished)return null;let t=[...e.players.values()].map(e=>({id:e.id,name:e.name,bot:e.bot,score:e.left?null:Ie(e.run),left:e.left,actions:e.actions})).sort((e,t)=>(t.score??-1)-(e.score??-1)),n=t.filter(e=>e.score!=null),r=n[0]?.score,i=n.length>=2?n.filter(e=>e.score===r).map(e=>e.id):[];return{seed:e.seed,rows:t,winners:i}},at=(e,t,n,r)=>{if(!e||!/^[0-9a-f]{32}$/.test(e.seed)||!Array.isArray(e.rows)||!Array.isArray(e.winners)||e.rows.length<2||e.rows.length>6||new Set(e.rows.map(e=>e.id)).size!==e.rows.length||!e.rows.some(e=>e.id===n))return!1;let i=Te(e.seed);if(i.id!==t)return!1;let a=-1;for(let t of e.rows){if(!Array.isArray(t.actions)||t.actions.length>10||typeof t.left!=`boolean`)return!1;if(t.left){if(t.score!==null)return!1;continue}let e=Oe(i,0),o=-1,s=0;for(let i of t.actions){if(!Number.isInteger(i?.at)||i.at<0||i.at<o||i.at>=6e4||!Number.isSafeInteger(i.seq)||i.seq<=s||t.id===n&&r.get(i.seq)!==i.id)return!1;let a=Fe(e,i.id,i.at);if(a.remaining!==e.remaining-1)return!1;e=a,o=i.at,s=i.seq}let c=Ie(Y(e,q));if(c===null||t.score!==c)return!1;a=Math.max(a,c)}let o=e.rows.filter(e=>e.score!=null),s=o.length>=2?o.filter(e=>e.score===a).map(e=>e.id).sort():[];return JSON.stringify(s)===JSON.stringify([...e.winners].sort())},ot=(e,t,n)=>{let r=e.players.get(t);return r?{hostNow:n,startAt:e.startAt,endAt:e.endAt,remaining:r.run.remaining,balance:r.run.game.resources[a],peak:r.run.peak,score:r.run.score,problem:{id:e.problem.id,name:e.problem.profile.name,production:e.problem.profile.production,objective:e.problem.objective,resets:e.problem.profile.resets,overclock:e.problem.profile.overclock},choices:Pe(r.run),factory:Ae(r.run),results:e.finished?it(e):null}:null},st=5,ct=`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`,lt=/^[DG]-[2-9A-HJ-NP-Z]{8}$/,ut=8192,dt=1e4,ft=13e3,pt=18e4,mt=/^[0-9a-f]{32}$/,ht=()=>performance.timeOrigin+performance.now(),gt=e=>e===`D`?`duel`:`group`,_t=(e,t=crypto)=>`${e===`duel`?`D`:`G`}-${Array.from(t.getRandomValues(new Uint8Array(8)),e=>ct[e&31]).join(``)}`,vt=e=>{let t=e.trim().toUpperCase();return lt.test(t)?{code:t,kind:gt(t[0])}:null},yt=async e=>{let t=new TextEncoder().encode(`tens-private-minute-v${st}:${e}`),n=await crypto.subtle.digest(`SHA-256`,t);return Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,`0`)).join(``)},bt=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),xt=e=>typeof e==`number`&&Number.isFinite(e),X=e=>Number.isFinite(e)&&e>=0,St=t=>{if(!t||!xt(t.hostNow)||!xt(t.startAt)||t.endAt-t.startAt!==6e4||!Number.isInteger(t.remaining)||t.remaining<0||t.remaining>10||!X(t.balance)||!X(t.peak)||!X(t.score)||t.peak<t.balance||typeof t.problem?.id!=`string`||typeof t.problem?.name!=`string`||!xt(t.problem?.production)||typeof t.problem?.objective?.label!=`string`||![`bytes`,`count`].includes(t.problem?.objective?.measure)||!Array.isArray(t.choices)||t.choices.length!==10||!X(t.factory?.balanceProgress)||t.factory.balanceProgress>1||!Number.isInteger(t.factory?.accelerateLevel)||t.factory.accelerateLevel<0||!Array.isArray(t.factory?.tiers)||t.factory.tiers.length<3||t.factory.tiers.length>5||t.factory.tiers.some((t,n)=>t?.id!==e[n].id||!X(t.owned)||!Number.isInteger(t.levels)||t.levels<0||!X(t.progress)||t.progress>100)||t.choices.some(e=>typeof e?.id!=`string`||typeof e.label!=`string`||typeof e.description!=`string`||!xt(e.cost)||typeof e.enabled!=`boolean`||typeof e.affordable!=`boolean`))return null;let{results:n}=t;return n&&(!Array.isArray(n.rows)||n.rows.length<2||n.rows.length>6||!Array.isArray(n.winners)||n.winners.some(e=>!mt.test(e))||n.rows.some(e=>!mt.test(e?.id)||typeof e.name!=`string`||e.score!==null&&!X(e.score)))?null:t},Ct=({transport:e,kind:t,code:n,creator:r,soloBots:i=0,onChange:a=()=>{},commitAttempt:o=()=>!1,now:s=ht,randomToken:c=bt,computeProof:l=yt,every:ee=setInterval,stopEvery:te=clearInterval})=>{let u=c(),d=!1,f={phase:`waiting`,creator:r,solo:i>0,attemptConfirmed:!1,canAddBot:!1,people:[],seats:[],ready:0,canStart:!1,frame:null,error:``,code:n,me:u,offset:null},p=null,m=new Map,h=null,g=null,_=null,v=Array.from({length:Math.max(0,Math.min(i,Qe(t)-1))},(e,t)=>Je(c(),t)),y=0,b=!1,x=new Map,S=null,C=null,w=!1,T=null,E=null,D=null,O=null,k=new Set,A=e=>{d||(f={...f,...e},a(f))},j=()=>{T!==null&&te(T),T=null},M=t=>{f.phase!==`finished`&&f.phase!==`error`&&(j(),A({phase:`error`,error:t}),Promise.resolve(e.leave()).catch(()=>{}))},N=(t,n={},r)=>{if(d)return;let i=JSON.stringify({v:st,type:t,...n});i.length>ut||Promise.resolve(e.send({data:i,to:r})).catch(()=>{})},P=(e,t=!1)=>N(`hello`,{nonce:u,creator:r,reply:t,proof:E},e),F=()=>new Map((p?.players??[]).map(e=>[e.id,e.name])),I=()=>[...m.entries()].filter(([e])=>F().has(e)),ne=()=>I().filter(([,e])=>e.ready),L=()=>p&&$e(t,p.players.length+v.length+1)&&ne().length===p.players.length,R=()=>{if(_||f.frame||f.phase===`error`)return;let e=[{name:p?.localName||`You`,bot:!1,self:!0,ready:!0},...[...F().entries()].map(([e,t])=>({name:t,bot:!1,ready:!!m.get(e)?.ready})),...v.map(e=>({name:e.name,bot:!0,ready:!0}))],n=e.map(e=>e.name);A({people:n,seats:e,ready:r?1+ne().length+v.length:1,canStart:r&&L()&&!w,canAddBot:r&&t===`group`&&!!p&&n.length<Qe(t)&&!w})},z=()=>{!f.canAddBot||d||_||w||(v=[...v,Je(c(),v.length)],R())},B=(e,t)=>{g=e,A({phase:e.results?`finished`:`play`,frame:e,offset:t,attemptConfirmed:b})},re=()=>{let e=s();if(e>=_.startAt&&!b){if(!$e(t,[..._.players.values()].filter(e=>!e.left).length)){M(`Not enough players reached the shared start. No attempt was used.`);return}if(e>=_.endAt||!o(_.problem.id)){M(`No attempt could be used. This match won’t start.`);return}b=!0}_=tt(_,e);let n=ot(_,u,e);B(n,0);for(let[t,n]of I()){let r=ot(_,n.nonce,e);!r||_.finished&&k.has(n.nonce)||N(`frame`,{frame:r},t)}_.finished&&(O??=e,(!I().some(([,e])=>_.players.has(e.nonce)&&!k.has(e.nonce))||e-O>=dt)&&j())},V=async()=>{if(!r||d||w||_||!L())return;w=!0;let n=ne().map(([e,t])=>({id:t.nonce,name:F().get(e)})),i=n.map(e=>e.id).sort().join(`|`);R();try{let r=await e.seal();if(d)return;if(!r||!Array.isArray(r.players)){M(`Game Center couldn’t confirm who was in the room.`);return}U(r);let a=ne().map(([,e])=>e.nonce).sort().join(`|`);if(!L()||a!==i){M(`The room changed before the round. Share a new code to try again.`);return}if(_=et({kind:t,seed:c(),startAt:s()+Ze,players:[{id:u,name:p.localName||`Host`},...n,...v]}),!_){M(`Game Center couldn’t lock this room.`);return}re()}catch{M(`Game Center couldn’t start the match.`)}finally{w=!1,_||R()}},H=()=>{!h||C||S&&s()-S.sent<500||(S={nonce:c(),sent:s()},N(`ping`,{nonce:S.nonce},h))},ie=()=>{let e=I().filter(([,e])=>e.creator);e.length>+!r?M(`This code has more than one host. Create a new code.`):!r&&e.length&&(h=e[0][0],H())},U=e=>{if(d||f.phase===`finished`||f.phase===`error`||!e?.localPlayerId||!Array.isArray(e.players))return;let n=p;p=e,_||(v=v.slice(0,Math.max(0,Qe(t)-1-e.players.length)));let i=F();(!n||n.players.length!==e.players.length||e.players.some(e=>!n.players.some(t=>t.id===e.id)))&&(D=s()+pt);for(let[e,t]of m)i.has(e)||(m.delete(e),_&&=rt(_,t.nonce));if(!r&&h&&!i.has(h))M(`The host disconnected. This round has no result.`);else{for(let e of i.keys())n?.players.some(t=>t.id===e)&&m.has(e)||P(e);R()}},W=({from:n,data:i}={})=>{if(d||f.phase===`error`||typeof i!=`string`||i.length>ut||!F().has(n))return;let a;try{a=JSON.parse(i)}catch{return}if(!a||a.v!==st||f.phase===`finished`&&a.type!==(r?`finished-ack`:`frame`))return;if(a.type===`hello`){if(!E||a.proof!==E||_||f.frame||typeof a.creator!=`boolean`||!mt.test(a.nonce)||a.nonce===u||[...m.entries()].some(([e,t])=>e!==n&&t.nonce===a.nonce))return;let e=m.get(n);if(e&&(e.nonce!==a.nonce||e.creator!==a.creator))return;e||m.set(n,{nonce:a.nonce,creator:a.creator,ready:!1}),a.reply||P(n,!0),ie(),R();return}let c=m.get(n);if(c){if(r){if(_?.finished&&a.type===`finished-ack`&&a.problem===_.problem.id){k.add(c.nonce);return}a.type===`ping`&&mt.test(a.nonce)&&N(`pong`,{nonce:a.nonce,time:s()},n),a.type===`ready`&&!_&&!c.creator&&(c.ready||(D=s()+pt),c.ready=!0,R(),t===`duel`&&V()),a.type===`tap`&&_&&(_=nt(_,c.nonce,a,s()))}else if(n===h&&c.creator){if(a.type===`pong`&&S&&a.nonce===S.nonce&&xt(a.time)){let e=s(),t=e-S.sent;t>=0&&t<=2e3&&(C=a.time-(S.sent+e)/2,N(`ready`,{},h))}if(a.type===`frame`&&C!==null){let t=St(a.frame);if(!t||g&&(g.startAt!==t.startAt||g.problem.id!==t.problem.id||g.hostNow>t.hostNow||g.peak>t.peak||g.score>t.score||g.remaining<t.remaining))return;if(t.results){if(g?.results){N(`finished-ack`,{problem:g.problem.id},h);return}if(!at(t.results,t.problem.id,u,x)){M(`The final scores couldn’t be verified.`);return}}if(!b&&t.hostNow>=t.startAt){if(t.results||s()+C>=t.endAt||!o(t.problem.id)){M(`No attempt could be used. You did not enter this match.`);return}b=!0}g||Promise.resolve(e.seal()).catch(()=>{}),B(t,C),t.results&&(N(`finished-ack`,{problem:t.problem.id},h),j())}}}},ae=()=>{if(!(d||f.phase===`error`)){if(_)re();else if(g&&!g.results&&C!==null&&s()+C>g.endAt+ft)M(`The final result didn’t arrive from the host.`);else if(!f.frame){if(D!==null&&s()>=D){M(`This room waited too long to start. Share a new code to try again.`);return}for(let e of F().keys())m.has(e)||P(e);H(),!r&&C!==null&&h&&N(`ready`,{},h)}}};return{connect:async()=>{A({});try{if(E=await l(n),d)return;let r=await e.connect({kind:t,partyCode:n,onRoster:U,onPacket:W,onFailure:()=>M(`The Game Center match disconnected.`)});if(d)return;U(r),f.phase!==`error`&&(T=ee(ae,250)),i>0&&V()}catch{M(`Couldn’t connect to Game Center. Try the code again.`)}},close:()=>{d=!0,j(),Promise.resolve(e.leave()).catch(()=>{})},action:e=>{if(d||f.phase!==`play`||!b||!f.frame?.choices.some(t=>t.id===e&&t.enabled&&t.affordable))return;let t=s(),n=t+(r?0:C??0);n<f.frame.startAt||n>=f.frame.endAt||(r&&_?_=nt(_,u,{id:e,seq:++y},t):h&&y<1e3&&(x.set(++y,e),N(`tap`,{id:e,seq:y},h)))},start:V,addBot:z}},Z=D(),wt=M.section`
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

  ${e=>e.$deck&&V`
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
  `}

  ${e=>e.$round&&V`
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
`,Tt=M.header`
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
`,Et=L`
  50% { box-shadow: inset 0 0 0 2px currentColor; }
`,Dt=M.section`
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
`,Ot=M.progress`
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
`,kt=M.div`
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
`;function At({$remaining:e=0}){return(0,Z.jsx)(kt,{"aria-hidden":`true`,children:Array.from({length:10},(t,n)=>(0,Z.jsx)(`span`,{"data-remaining":n<e},n))})}var jt=M.div`
  ${e=>e.$intro&&V`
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
`,Mt=V`
  min-width: 0;
  min-height: 44px;
  border-radius: .62rem;
  color: var(--mt-text);
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,Q=M.button`
  ${e=>e.$quiet&&V`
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
`,Nt=M.div`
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
`,Pt=M.input`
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
`,$=M.p`
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,Ft=M(Nt)`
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
    font: 600 .71rem/1.4 var(--mt-mono);
    color: var(--mt-muted);
  }
`,It=M.section`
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
`,Lt=M(U)`
  && {
    min-width: 0;
    min-height: 44px;
    padding: .42rem .52rem;
    font-size: .87rem;
    overflow-wrap: anywhere;
  }
  .key-symbol { font-size: 1.08rem; line-height: 1; }
  .key-face { display: grid; gap: .18rem; min-width: 0; text-align: start; }
  .key-face small { color: var(--mt-muted); font: 600 .68rem/1.2 var(--mt-mono); }
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,Rt=M.div`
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
`,zt=M.div`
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
`,Bt=M.ul`
  display: grid;
  list-style: none;
  gap: .36rem;
  margin: 0;
  padding: 0;
  min-width: 0;
`,Vt=M.li`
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
`,Ht=M.dialog`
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
`,Ut=M.header`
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

`,Wt=M.ul`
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
`,Gt=M.div`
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
`,Kt=()=>({wall:Date.now(),mono:performance.now(),last:0}),qt=e=>(e.last=Math.max(e.last,performance.now()-e.mono,Date.now()-e.wall),e.last),Jt=e=>{let t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`};function Yt({attempts:e}){if(!e)return(0,Z.jsx)($,{children:`Checking your attempts…`});let{balance:t,nextAt:n,observedAt:r}=e,i=n===null?null:Math.max(0,n-r),a=i===null?0:Math.max(0,1-i/Le);return(0,Z.jsxs)(Rt,{role:`group`,"aria-label":`Attempt bank`,children:[(0,Z.jsxs)(`div`,{className:`attempt-line`,children:[(0,Z.jsx)(`span`,{children:`Attempts`}),(0,Z.jsxs)(`strong`,{children:[t,` of `,10]})]}),(0,Z.jsx)(`div`,{className:`attempt-slots`,"aria-hidden":`true`,children:Array.from({length:10},(e,n)=>(0,Z.jsx)(`span`,{"data-filled":n<t,style:{"--attempt-fill":`${n<t?100:n===t?a*100:0}%`}},n))}),i!==null&&(0,Z.jsxs)(`p`,{children:[`Next attempt in `,(0,Z.jsx)(`span`,{children:Jt(i)})]})]})}var Xt=(e,t)=>t===`bytes`?de(e):new Intl.NumberFormat(void 0,{notation:e>=1e6?`compact`:`standard`,maximumFractionDigits:2}).format(e),Zt=(e,t)=>`${e.toLocaleString()}${t.measure===`bytes`?` bits`:``}`;function Qt({active:e,children:t}){let n=(0,K.useRef)(null);return(0,K.useLayoutEffect)(()=>{if(!e)return;let t=n.current;return t?.showModal(),()=>{t?.open&&t.close()}},[e]),e?(0,Z.jsx)(Ht,{ref:n,"aria-label":`Active Min It round`,onCancel:e=>e.preventDefault(),children:t}):t}var $t=`tens_min_it_intro`,en=()=>{try{return window.localStorage.getItem($t)}catch{return null}};function tn({onPlay:e,onSkip:t}){return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(Tt,{children:[(0,Z.jsx)(`h2`,{children:`Minute to Win It`}),(0,Z.jsx)(`p`,{children:`One free solo round.`})]}),(0,Z.jsxs)(Wt,{"aria-label":`Min It format`,children:[(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,Z.jsx)(`strong`,{children:`One goal`})]}),(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`⏱`}),(0,Z.jsx)(`strong`,{children:`60 seconds`})]}),(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`✦`}),(0,Z.jsx)(`strong`,{children:`10 taps`})]})]}),(0,Z.jsxs)(jt,{$intro:!0,children:[(0,Z.jsx)(Q,{$primary:!0,onClick:e,children:`Play free round`}),(0,Z.jsx)(Q,{$quiet:!0,onClick:t,children:`Not now`})]})]})}var nn=e=>e.costUnit?`${Xt(e.cost,`count`)} ${e.costUnit}`:de(e.cost);function rn({choices:t,factory:n,locked:i,onTap:a}){let o=B(),s=new Map(t.map(e=>[e.id,e])),c=s.get(`accelerate`),l=e=>({"aria-label":e.label,"aria-description":`${e.description} Cost: ${nn(e)}.`,title:e.description,disabled:i||!e.enabled||!e.affordable,onClick:()=>a(e.id),type:`button`});return(0,Z.jsxs)(Gt,{role:`group`,"aria-label":`Tournament actions`,children:[c&&(0,Z.jsxs)(I,{children:[(0,Z.jsxs)(E,{children:[(0,Z.jsx)(`h2`,{children:`Accelerate`}),(0,Z.jsxs)(S,{children:[`Level `,n.accelerateLevel]})]}),(0,Z.jsxs)(U,{"data-minute-accelerate":!0,...l(c),color:c.affordable?`#3b82f6`:`darkgrey`,children:[(0,Z.jsx)(P,{"aria-hidden":`true`,children:`🌐 `}),(0,Z.jsx)(oe,{children:nn(c)})]})]}),(0,Z.jsx)(ue,{"aria-label":`Factory generators`,children:n.tiers.map((t,n)=>{let i=e[n],a=s.get(`speed:${t.id}`),c=s.get(t.id);return(0,Z.jsxs)(ce,{$accent:o.tierAccents[n%o.tierAccents.length],"aria-label":`${i.name} layer`,children:[(0,Z.jsxs)(m,{children:[(0,Z.jsx)(v,{children:(0,Z.jsx)(G,{children:i.symbol})}),(0,Z.jsx)(g,{title:`Owned`,children:Xt(t.owned,`count`)})]}),a&&(0,Z.jsx)(r,{...l(a),variant:`success`,children:(0,Z.jsxs)(x,{children:[`⚡ `,nn(a)]})}),c&&(0,Z.jsxs)(_,{...l(c),variant:`plain`,$progress:t.progress,children:[(0,Z.jsxs)(H,{children:[`🛒 `,t.levels]}),(0,Z.jsx)(z,{children:nn(c)})]})]},t.id)})}),t.some(e=>e.id.startsWith(`one:`))&&(0,Z.jsx)(jt,{children:t.filter(e=>e.id.startsWith(`one:`)).map(e=>(0,Z.jsxs)(U,{"data-minute-single":!0,...l(e),variant:`plain`,children:[(0,Z.jsx)(P,{children:e.label}),(0,Z.jsx)(oe,{children:nn(e)})]},e.id))})]})}function an({seed:e,balance:n,score:r,objective:i,remaining:a,choices:o,factory:s,timeLeft:c,prepMs:l=0,waiting:ee,eventHaptics:te,onTap:u}){let d=l>0,f=Math.ceil(c/1e3),p=!!(o&&!d&&!ee&&f>0),m=p&&f<=10,g=(0,K.useRef)(null);(0,K.useEffect)(()=>{p?g.current!==f&&(g.current=f,te&&!document.hidden&&W(T(f))):g.current=null},[p,f,te]);let _=w(n),v=t(n);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(h,{children:`Min It`}),o&&(0,Z.jsx)(Z.Fragment,{children:(0,Z.jsxs)(re,{$raised:!0,"aria-label":`Factory balance`,role:`group`,children:[(0,Z.jsxs)(O,{children:[(0,Z.jsx)(k,{children:_}),_!==v&&(0,Z.jsx)(j,{"aria-label":`balance in bits: ${v}`,children:v})]}),(0,Z.jsx)(ae,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>(0,Z.jsx)(y,{children:(0,Z.jsx)(N,{$fraction:Math.min(1,Math.max(0,s.balanceProgress*8-t))})},t))})]})}),o?(0,Z.jsxs)(Dt,{"aria-label":`Round status`,children:[(0,Z.jsxs)(`div`,{"data-stat":`clock`,"data-urgent":m||void 0,children:[(0,Z.jsx)(`span`,{className:`stat-label`,children:d?`Starts in`:`Time left`}),(0,Z.jsx)(`strong`,{role:`timer`,"aria-label":d?`Preparation countdown`:`Time left`,children:d?Math.ceil(l/1e3):Jt(c)}),(0,Z.jsx)(Ot,{$urgent:m,value:d?Math.min(l,me):c,max:d?me:q,"aria-label":d?`Preparation time remaining`:`Round time remaining`})]}),(0,Z.jsxs)(`div`,{"data-stat":`peak`,children:[(0,Z.jsxs)(`h2`,{children:[`Goal: `,i.label]}),(0,Z.jsxs)(`div`,{className:`score-line`,children:[(0,Z.jsxs)(`span`,{className:`score-value`,children:[(0,Z.jsx)(`span`,{className:`stat-label`,children:`Score`}),(0,Z.jsx)(`strong`,{children:Xt(r,i.measure)})]}),(0,Z.jsxs)(`span`,{className:`seed-multiplier`,"aria-label":`${e.name}: ${e.production} times production`,title:`${e.name}: ×${e.production} production`,children:[`×`,e.production]})]})]}),(0,Z.jsxs)(`div`,{"data-stat":`taps`,children:[(0,Z.jsxs)(`span`,{className:`tap-label`,children:[(0,Z.jsx)(`strong`,{children:a}),` `,(0,Z.jsx)(`span`,{children:`taps left`})]}),(0,Z.jsx)(At,{$remaining:a})]})]}):(0,Z.jsx)(Ut,{children:(0,Z.jsx)(`div`,{className:`round-objective`,children:(0,Z.jsxs)(`h2`,{children:[`Goal: `,i.label]})})}),o&&(0,Z.jsxs)(Z.Fragment,{children:[ee&&!d&&(0,Z.jsx)($,{role:`status`,children:`Starting together…`}),(0,Z.jsx)(rn,{choices:o,factory:s,locked:d||ee||c===0,onTap:u})]})]})}function on({allowFriends:e=!1,allowPractice:t=!1,allowBots:n=!1,eventHaptics:r=!1,onRoundActive:i}){let a=e&&p,o=a||n,[s,c]=(0,K.useState)(null),[l,ee]=(0,K.useState)(en),[te,f]=(0,K.useState)(!1),m=(a||t||n)&&l!==`seen`&&l!==`played`,h=(a||t||n)&&l!==`played`,g=e=>{ee(e);try{window.localStorage.setItem($t,e)}catch{}},[_,v]=(0,K.useState)(0),[y,b]=(0,K.useState)(0),[x,S]=(0,K.useState)(null),[C,w]=(0,K.useState)(null),[T,E]=(0,K.useState)(``),[D,O]=(0,K.useState)(``),k=(0,K.useRef)(null),A=(0,K.useRef)(null),j=(0,K.useRef)(null),M=(0,K.useRef)(null),N=(0,K.useCallback)(()=>M.current?Math.round(M.current.wall+performance.now()-M.current.monotonic):NaN,[]),P=(0,K.useCallback)(()=>{let e=N(),t=Ge(window.localStorage,e);return S(n=>t?.nextAt===null&&n?.nextAt===null?n:t&&{...t,observedAt:e}),t},[N]),F=!C&&!s,I=F&&!m,L=C?.phase===`finished`,R=!!s?.finished,z=C?.frame,B=!(!s||s.finished),re=C?.phase===`play`,V=B||re||R||L;(0,K.useLayoutEffect)(()=>(i?.(V),()=>i?.(!1)),[V,i]),(0,K.useEffect)(()=>()=>A.current?.close(),[]),(0,K.useEffect)(()=>{if(!B)return;let e=()=>{let e=qt(k.current);v(e),c(t=>Y(t,e))},t=setInterval(e,125);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[B]),(0,K.useEffect)(()=>{if(!re)return;let e=()=>b(performance.timeOrigin+performance.now());e();let t=setInterval(e,125);return()=>clearInterval(t)},[re]),(0,K.useEffect)(()=>{(R||L)&&j.current?.focus()},[R,L]),(0,K.useEffect)(()=>{if(!o)return;let e=!1,t=!1,n=async()=>{if(!t){t=!0;try{let t=await ne();if(e||!t.ok)return;M.current={wall:t.serverNowMs,monotonic:performance.now()},P()}finally{t=!1}}};n();let r=setInterval(n,6e4),i=()=>{document.hidden||n()};return document.addEventListener(`visibilitychange`,i),()=>{e=!0,clearInterval(r),document.removeEventListener(`visibilitychange`,i)}},[o,P]),(0,K.useEffect)(()=>{if(!o||!I)return;let e=()=>{document.hidden||P()};e();let t=setInterval(e,1e3);return()=>clearInterval(t)},[o,I,P]);let H=(e=!1)=>{if(e?!h:!t)return;let n=Oe(we(Date.now()),me);k.current=Kt(),v(0),f(e),c(n),e&&g(`played`)},ie=e=>{let t=qt(k.current);v(t),c(n=>Fe(n,e,t))},U=(e,t,r,i=!1)=>{if((i?!n:!a)||A.current)return;if(O(``),!P()?.balance){O(`No attempt is available right now.`);return}let o=Ct({transport:i?u():d(),kind:e,code:t,creator:r,soloBots:+!!i,onChange:w,commitAttempt:e=>{let t=Ke(window.localStorage,e,N());return P(),t}});A.current=o,o.connect()},W=()=>{A.current?.close(),A.current=null,w(null),c(null),O(``)},ae=()=>{A.current&&W(),U(`duel`,_t(`duel`),!0,!0)},oe=e=>{e.preventDefault();let t=vt(T);t?U(t.kind,t.code,!1):O(`Enter the duel or group code your friend shared.`)},se=async()=>{try{await navigator.clipboard.writeText(C.code),O(`Code copied.`)}catch{O(`Select and copy the code to share it.`)}},ce=z?Math.max(z.hostNow,(y||performance.timeOrigin+performance.now())+(C.offset??0)):null,le=z?Math.max(0,Math.min(q,z.endAt-ce)):q,G=z?.results,ue=G?.winners.length?G.winners.length>1?G.winners.includes(C.me)?`You tied for first`:`Tie for first`:G.winners.includes(C.me)?`You won`:`${G.rows[0]?.name} wins`:`No winner`;return(0,Z.jsx)(Qt,{active:V,children:(0,Z.jsxs)(wt,{"aria-label":`Min It`,$deck:I,$round:!!(s||z&&C.phase!==`error`),children:[F&&m&&(0,Z.jsx)(tn,{onPlay:()=>H(!0),onSkip:()=>g(`seen`)}),I&&(0,Z.jsxs)(Ft,{children:[(0,Z.jsxs)(Tt,{$compact:!0,className:`deck-hud`,children:[(0,Z.jsxs)(`div`,{className:`deck-heading`,children:[(0,Z.jsx)(`h2`,{children:`Minute to Win It`}),(0,Z.jsx)(`p`,{className:`rules`,children:`60s · 10 taps`})]}),o&&(0,Z.jsx)(Yt,{attempts:x})]}),(a||n)&&(0,Z.jsxs)(It,{"aria-label":`Match`,children:[(0,Z.jsxs)(`h3`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`⚔`}),` Match`]}),(0,Z.jsxs)(jt,{children:[a&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(Lt,{variant:`info`,disabled:!x?.balance,onClick:()=>U(`duel`,_t(`duel`),!0),children:(0,Z.jsxs)(`span`,{className:`key-face`,children:[`Host a duel`,(0,Z.jsx)(`small`,{"aria-hidden":`true`,children:`1 vs 1`})]})}),(0,Z.jsx)(Lt,{variant:`smart`,disabled:!x?.balance,onClick:()=>U(`group`,_t(`group`),!0),children:(0,Z.jsxs)(`span`,{className:`key-face`,children:[`Host a group`,(0,Z.jsx)(`small`,{"aria-hidden":`true`,children:`2–6 players`})]})})]}),n&&(0,Z.jsx)(Lt,{variant:a?`neutral`:`primary`,disabled:!x?.balance,onClick:ae,children:`Play a bot`})]}),a?(0,Z.jsxs)(`form`,{onSubmit:oe,children:[(0,Z.jsx)(`label`,{htmlFor:`minute-code`,children:`Friend’s room code`}),(0,Z.jsx)(Pt,{id:`minute-code`,value:T,onChange:e=>E(e.target.value),maxLength:10,autoCorrect:`off`,autoCapitalize:`characters`,spellCheck:`false`,placeholder:`D-XXXXXXXX`}),(0,Z.jsx)(Lt,{variant:`primary`,type:`submit`,disabled:!x?.balance,children:`Join friends`})]}):(0,Z.jsx)($,{children:`Friends matches need Game Center.`})]}),(h||t)&&(0,Z.jsxs)(It,{$quiet:!0,"aria-label":`Solo`,children:[(0,Z.jsxs)(`h3`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`▷`}),` Solo`]}),(0,Z.jsxs)(jt,{children:[h&&(0,Z.jsx)(Lt,{variant:`primary`,onClick:()=>H(!0),children:`Play free round`}),t&&(0,Z.jsx)(Lt,{variant:h?`neutral`:`primary`,onClick:()=>H(),children:`Start practice`})]})]}),!a&&!n&&(0,Z.jsx)($,{children:`Practice preview. Live matches are not available in this build.`})]}),C?.phase===`waiting`&&(0,Z.jsxs)(Nt,{children:[C.solo?(0,Z.jsx)(`p`,{children:`Setting up a bot duel…`}):(0,Z.jsx)(Z.Fragment,{children:(0,Z.jsxs)(zt,{children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`small`,{children:`Private room code`}),(0,Z.jsx)(`code`,{children:C.code})]}),(0,Z.jsx)(Q,{onClick:se,children:`Copy code`})]})}),(0,Z.jsxs)($,{role:`status`,children:[C.people.length||1,` connected · `,C.code.startsWith(`D`)?`Duel starts when both players are ready`:`Group · 2–6 friends`]}),(0,Z.jsx)(Bt,{"aria-label":`Connected players`,children:C.seats.map((e,t)=>(0,Z.jsxs)(Vt,{children:[(0,Z.jsx)(`span`,{"data-seat-avatar":!0,"aria-hidden":`true`,children:e.bot?`◆`:e.name.trim().slice(0,1).toUpperCase()||`•`}),(0,Z.jsx)(`span`,{children:e.self?`You`:e.name}),(0,Z.jsx)(`span`,{"data-seat-status":e.bot?`bot`:e.ready?`ready`:`waiting`,children:e.bot?`Bot`:e.ready?`Ready`:`Connected`})]},t))}),(0,Z.jsxs)(jt,{children:[C.creator&&C.code.startsWith(`G`)&&(0,Z.jsx)(Q,{$primary:!0,disabled:!C.canStart,onClick:()=>A.current.start(),children:`Start group`}),C.canAddBot&&(0,Z.jsx)(Q,{onClick:()=>A.current.addBot(),children:`Add a bot`}),n&&!C.solo&&C.people.length<=1&&(0,Z.jsx)(Q,{onClick:ae,children:`Play a bot instead`}),(0,Z.jsx)(Q,{onClick:W,children:`Leave room`})]})]}),C?.phase===`error`&&(0,Z.jsxs)(Nt,{children:[(0,Z.jsx)(`p`,{role:`alert`,children:C.error}),(0,Z.jsx)(Q,{onClick:W,children:`Back to Min It`})]}),z&&C.phase!==`error`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(an,{eventHaptics:r,seed:z.problem,balance:z.balance,score:z.score,objective:z.problem.objective,remaining:z.remaining,timeLeft:le,choices:L?null:z.choices,factory:z.factory,prepMs:Math.max(0,z.startAt-ce),waiting:!C.attemptConfirmed||ce<z.startAt,onTap:e=>A.current?.action(e)}),L&&G&&(0,Z.jsxs)(Nt,{children:[(0,Z.jsx)(`h3`,{tabIndex:-1,ref:j,children:ue}),(0,Z.jsx)(`ol`,{"aria-label":`Match results`,children:G.rows.map(e=>(0,Z.jsxs)(`li`,{children:[e.id===C.me?`You`:e.name,`: `,e.score==null?`Forfeit`:(0,Z.jsx)(`span`,{title:Zt(e.score,z.problem.objective),children:Xt(e.score,z.problem.objective.measure)})]},e.id))}),(0,Z.jsx)(Q,{$primary:!0,onClick:W,children:`Back to Min It`})]})]}),s&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(an,{eventHaptics:r,seed:s.problem.profile,balance:s.game.resources.base,score:s.score,objective:s.problem.objective,remaining:s.remaining,factory:Ae(s),prepMs:Math.max(0,s.startedAt-_),timeLeft:ke(s,_),choices:B?Pe(s):null,onTap:ie}),R&&(0,Z.jsxs)(Nt,{children:[(0,Z.jsx)($,{tabIndex:-1,ref:j,children:`Round complete`}),(0,Z.jsxs)(`p`,{children:[te?`Free round score:`:`Practice score:`,` `,(0,Z.jsx)(`strong`,{children:Xt(s.score,s.problem.objective.measure)})]}),(0,Z.jsx)(Q,{$primary:!0,onClick:W,children:`Back to Min It`})]})]}),(0,Z.jsx)($,{"aria-live":`polite`,role:`status`,children:D})]})})}function sn({game:e,allowBots:t,eventHaptics:n,onRoundChange:r}){return(0,Z.jsxs)(fe,{children:[(0,Z.jsx)(ee,{title:`Min It`}),(0,Z.jsx)(on,{allowFriends:!e.devModeActive,allowPractice:!1,allowBots:t,eventHaptics:n,onRoundActive:r},`${e.savesMeta?.activeSlotId}:${e.devModeActive}`)]})}export{sn as default};