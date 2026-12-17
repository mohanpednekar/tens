import{$i as e,$r as t,Br as n,C as r,Cr as i,Gi as a,Gr as o,Hn as s,Jn as c,Jr as l,K as u,Kr as ee,Mt as d,Nt as f,Or as p,Pt as m,S as h,X as g,_,a as v,b as y,c as te,ca as b,ci as x,d as S,dn as C,ei as w,en as T,f as E,fi as ne,g as D,h as O,hr as k,i as A,ia as j,l as M,li as N,ln as P,m as F,n as re,na as I,nr as L,o as R,oa as z,p as B,ra as V,s as H,sa as ie,si as U,tn as ae,u as W,ui as oe,un as se,v as ce,vn as le,x as ue,y as de,yn as fe}from"./index-DHAcTAac.js";import{RootDiv as G}from"./ChallengesPage-CbRG6A4f.js";var K=b(ie(),1),pe=1,me=1e4,q=6e4,he=864e5,ge=252e5,_e=e.slice(0,5),ve={id:`accelerate`,label:`Accelerate`,description:`Make every generator deliver faster.`,type:`clock`},ye=e=>{let t=_e.slice(0,e.profile.units.length),n=t.map(e=>({id:e.id,tier:e,type:`block`,label:`Buy ${e.symbol}`,description:`Buy the rest of this level.`})),r=t.map(e=>({id:`speed:${e.id}`,tier:e,type:`speed`,label:`${e.symbol} speed`,description:`Spend generators to speed up this tier.`})),i=t.map(e=>({id:`one:${e.id}`,tier:e,type:`single`,label:`+1 ${e.symbol}`,description:`Buy one generator instead of a full level.`}));return[...n,ve,...r,...i].slice(0,10)},be=[{name:`Chain reaction`,production:48,clockSpeedPower:1,costMultiplier:1,startBytes:22e5,units:[28,14,1],levels:[2,1,0],progress:[4,2,1],resets:2,clock:2},{name:`Clock rush`,production:32,clockSpeedPower:4,costMultiplier:1,startBytes:65e4,units:[48,15,0],levels:[2,1,0],progress:[3,5,0],resets:1,clock:3,overclock:5},{name:`Bulk order`,production:56,clockSpeedPower:2,costMultiplier:.125,startBytes:12e7,units:[40,16,6,0],levels:[3,1,0,0],progress:[4,5,6,0],resets:3,clock:3},{name:`Heavy output`,production:96,clockSpeedPower:1.5,costMultiplier:1,startBytes:35e8,units:[80,38,20,1,0],levels:[4,3,2,0,0],progress:[2,2,3,1,0],resets:4,clock:4,overclock:5}],xe=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>16,0x85ebca6b),(t^t>>>13)>>>0},Se=e=>{let t=Math.floor((e-ge)/he)*he+ge;return{day:new Date(t).toISOString().slice(0,10),startAt:t,endAt:t+he}},Ce=e=>{let t=xe(`minute-to-win-it:v${pe}:${e}`),n=be[t%be.length],r=90+(t>>>9)%21,i=_e.filter((e,t)=>n.units[t+1]>0),a=i[(t>>>3)%i.length],o=[{kind:`balance`,label:`Peak balance`,measure:`bytes`},{kind:`production`,label:`Most Bytes produced`,measure:`bytes`}];return a&&o.push({kind:`tier`,label:`Most ${a.symbol} generators`,measure:`count`,tierId:a.id}),{profile:{...n,startBytes:Math.round(n.startBytes*r/100),units:n.units.map((e,r)=>e+(r<n.units.length-1?(t>>>r*4+5)%Math.max(1,Math.ceil(e/7)):0)),progress:n.progress.map((e,r)=>r<n.progress.length-1?(e+(t>>>r*4+2)%3)%8:e)},objective:o[(t>>>16)%o.length]}},we=e=>{let t=Se(e);return{...t,id:`practice-${t.day}`,...Ce(t.day)}},Te=e=>({id:`match-v5-${e}`,...Ce(e)}),J=e=>e.resources[a],Ee=({profile:e})=>{let t=le();t.runLevers={production:e.production,costMultiplier:e.costMultiplier,clockSpeedPower:e.clockSpeedPower},t.resources[a]=e.startBytes*8,t.globalTickspeedMultiplier=e.clock,t.scaleUpCount=e.resets,t.scaleUpTargetTierIndex=Math.min(e.resets,e.units.length-1),e.overclock&&(t.overclockCount=1,t.overclockLastClaimCompletedLevels=e.overclock);for(let[n,r]of _e.slice(0,e.units.length).entries()){let i=k(t);t.purchased[r.id]=e.levels[n]*i+e.progress[n],t.owned[r.id]=Math.max(e.units[n],t.purchased[r.id]),t.resources[r.id]=t.owned[r.id],t.purchaseLevels[r.id]=e.levels[n]+1,t.purchaseLevelProgress[r.id]=e.progress[n],t.scaleUpTierCounts[r.id]=Math.max(0,e.resets-n),t.everUnlockedTierIds[r.id]=!0}if(e.units.at(-1)===0&&e.levels.at(-1)===0){let n=_e[e.units.length-2];t.purchaseLevels[n.id]<3&&(t.purchaseLevels[n.id]=3,t.purchased[n.id]=2*k(t)+t.purchaseLevelProgress[n.id],t.owned[n.id]=Math.max(t.owned[n.id],t.purchased[n.id]),t.resources[n.id]=t.owned[n.id])}return t},De=(e,t,n)=>{switch(e.kind){case`tier`:return t.owned[e.tierId]??0;case`production`:return n;default:return J(t)}},Oe=(e,t)=>{let n=Ee(e);return{problem:e,game:n,production:0,score:De(e.objective,n,0),startedAt:t,step:0,remaining:10,peak:J(n),finished:!1}},ke=(e,t)=>Math.max(0,Math.min(q,q-(t-e.startedAt))),Ae=(e,t)=>{if(e.finished)return e;let n=Math.floor((q-ke(e,t))/250);if(n<=e.step)return e;let{game:r,peak:i,step:a,score:o,production:s}=e;for(;a<n;){let t=J(r);r=ee(.25)(r),s+=Math.max(0,J(r)-t),o=Math.max(o,De(e.problem.objective,r,s)),i=Math.max(i,J(r)),a++}return{...e,game:r,peak:i,score:o,production:s,step:a,finished:a===q/250}},je=e=>({accelerateLevel:e.game.globalTickspeedMultiplier,balanceProgress:c(J(e.game),s(e.game)),tiers:_e.slice(0,e.problem.profile.units.length).map(t=>({id:t.id,owned:e.game.owned[t.id],levels:e.game.purchaseLevels[t.id]-1,progress:e.game.purchaseLevelProgress[t.id]/k(e.game)*100}))}),Me=(e,t)=>{if(t.type===`clock`)return L(e);let n=t.tier.id;return t.type===`speed`?p(e,n,(e.tickspeedLevels[n]??1)+1):i(l(e,n),e.purchaseLevels[n],k(e),e.purchaseLevelProgress[n],t.type===`single`?1:2**53-1)},Ne=(e,t)=>(t.type===`clock`?n(e):o(e)(t.tier))&&(t.type===`speed`?e.owned[t.tier.id]:J(e))>=Me(e,t),Pe=(e,t)=>t.type===`clock`?P(e):t.type===`speed`?se(t.tier.id)(e):C(t.tier.id,t.type===`single`?1:2**53-1)(e),Fe=e=>ye(e.problem).map(t=>({id:t.id,label:t.label,description:t.description,cost:Me(e.game,t),costUnit:t.type===`speed`?t.tier.symbol:null,affordable:Ne(e.game,t),enabled:!e.finished&&e.remaining>0})),Ie=(e,t,n)=>{let r=Ae(e,n),i=ye(r.problem).find(e=>e.id===t);if(n<e.startedAt||r.finished||r.remaining<=0||!i)return r;let a=r.game;if(!Ne(a,i))return r;let o=Pe(a,i);return o===a?r:{...r,game:o,remaining:r.remaining-1,score:Math.max(r.score,De(r.problem.objective,o,r.production)),peak:Math.max(r.peak,J(a),J(o))}},Le=e=>e.finished&&Number.isFinite(e.score)&&e.score>=0?e.score:null,Re=36e5,ze=`tens:minute:attempt-bank:v1`,Be=/^match-v[1-9]\d*-[0-9a-f]{32}$/,Ve=64,He=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>Ve||n.spent.some(e=>typeof e!=`string`||!Be.test(e)))throw Error(`Invalid attempt bank`);return n},Ue=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/Re);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*Re}},We=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(ze);return{record:Ue(He(n,t),t),raw:n}},Ge=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(ze,r)},Ke=(e,t)=>{try{let{record:n,raw:r}=We(e,t);return Ge(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+Re}}catch{return null}},qe=(e,t,n)=>{if(typeof t!=`string`||!Be.test(t))return!1;try{let{record:r,raw:i}=We(e,n);return r.spent.includes(t)?!0:r.balance?(Ge(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},Je=[{order:[`tier02`,`accelerate`,`tier01`,`tier03`],openMs:1250,repeatMs:4250,lastMs:38e3},{order:[`accelerate`,`tier03`,`tier01`,`tier02`],openMs:1750,repeatMs:3750,lastMs:34e3},{order:[`tier03`,`tier02`,`tier01`,`accelerate`],openMs:2500,repeatMs:4500,lastMs:48e3}],Ye=(e,t)=>({id:e,name:`Bot ${t+1}`,bot:!0,botStyle:t%Je.length}),Xe=e=>({style:e,nextAt:Je[e].openMs}),Ze=(e,t)=>{let{run:n,actions:r,seq:i,accepted:a,botState:o}=e,s=Je[o.style],c=o.nextAt,l=Math.min(t-n.startedAt,q);for(;c<=s.lastMs&&c<=l&&n.remaining>0;){n=Ae(n,n.startedAt+c);let e=Fe(n).filter(e=>e.enabled&&e.affordable),t=(n.problem.objective.kind===`tier`&&e.some(e=>e.id===n.problem.objective.tierId)?n.problem.objective.tierId:null)??s.order.find(t=>e.some(e=>e.id===t))??e[0]?.id;if(t){let e=Ie(n,t,n.startedAt+c);e.remaining<n.remaining&&(r=[...r,{id:t,at:c,seq:++i}],a++),n=e}c+=s.repeatMs}return{...e,run:Ae(n,t),actions:r,seq:i,accepted:a,botState:{...o,nextAt:c}}},Qe=me,$e=e=>e===`duel`?2:6,et=(e,t)=>(e===`duel`||e===`group`)&&Number.isInteger(t)&&t>=2&&t<=$e(e),tt=({kind:e,seed:t,startAt:n,players:r})=>{if(!et(e,r.length)||new Set(r.map(e=>e.id)).size!==r.length)return null;let i=Te(t);return{kind:e,seed:t,problem:i,startAt:n,endAt:n+q,finished:!1,players:new Map(r.map(({id:e,name:t,bot:r=!1,botStyle:a=0})=>[e,{id:e,name:t,bot:r,botState:r?Xe(a):null,accepted:0,seq:0,actions:[],left:!1,run:Oe(i,n)}]))}},nt=(e,t)=>{if(e.finished||t<e.startAt)return e;let n=t>=e.endAt,r=new Map;for(let[n,i]of e.players)r.set(n,i.left?i:i.bot?Ze(i,t):{...i,run:Ae(i.run,t)});return{...e,players:r,finished:n}},rt=(e,t,n,r)=>{let i=e.players.get(t);if(!i||i.left||i.bot||e.finished||r<e.startAt||r>=e.endAt||!Number.isSafeInteger(n?.seq)||n.seq<=i.seq||n.seq>1e3||typeof n?.id!=`string`)return e;let a=Math.floor(r-e.startAt),o=Ie(i.run,n.id,e.startAt+a),s=10-o.remaining,c=s>i.accepted?[...i.actions,{id:n.id,seq:n.seq,at:a}]:i.actions,l=new Map(e.players);return l.set(t,{...i,run:o,seq:n.seq,accepted:s,actions:c}),{...e,players:l}},it=(e,t)=>{let n=e.players.get(t);return e.finished||!n||n.left?e:{...e,players:new Map(e.players).set(t,{...n,left:!0})}},at=e=>{if(!e.finished)return null;let t=[...e.players.values()].map(e=>({id:e.id,name:e.name,bot:e.bot,score:e.left?null:Le(e.run),left:e.left,actions:e.actions})).sort((e,t)=>(t.score??-1)-(e.score??-1)),n=t.filter(e=>e.score!=null),r=n[0]?.score,i=n.length>=2?n.filter(e=>e.score===r).map(e=>e.id):[];return{seed:e.seed,rows:t,winners:i}},ot=(e,t,n,r)=>{if(!e||!/^[0-9a-f]{32}$/.test(e.seed)||!Array.isArray(e.rows)||!Array.isArray(e.winners)||e.rows.length<2||e.rows.length>6||new Set(e.rows.map(e=>e.id)).size!==e.rows.length||!e.rows.some(e=>e.id===n))return!1;let i=Te(e.seed);if(i.id!==t)return!1;let a=-1;for(let t of e.rows){if(!Array.isArray(t.actions)||t.actions.length>10||typeof t.left!=`boolean`)return!1;if(t.left){if(t.score!==null)return!1;continue}let e=Oe(i,0),o=-1,s=0;for(let i of t.actions){if(!Number.isInteger(i?.at)||i.at<0||i.at<o||i.at>=6e4||!Number.isSafeInteger(i.seq)||i.seq<=s||t.id===n&&r.get(i.seq)!==i.id)return!1;let a=Ie(e,i.id,i.at);if(a.remaining!==e.remaining-1)return!1;e=a,o=i.at,s=i.seq}let c=Le(Ae(e,q));if(c===null||t.score!==c)return!1;a=Math.max(a,c)}let o=e.rows.filter(e=>e.score!=null),s=o.length>=2?o.filter(e=>e.score===a).map(e=>e.id).sort():[];return JSON.stringify(s)===JSON.stringify([...e.winners].sort())},st=(e,t,n)=>{let r=e.players.get(t);return r?{hostNow:n,startAt:e.startAt,endAt:e.endAt,remaining:r.run.remaining,balance:r.run.game.resources[a],peak:r.run.peak,score:r.run.score,problem:{id:e.problem.id,name:e.problem.profile.name,production:e.problem.profile.production,objective:e.problem.objective,resets:e.problem.profile.resets,overclock:e.problem.profile.overclock},choices:Fe(r.run),factory:je(r.run),results:e.finished?at(e):null}:null},ct=5,lt=`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`,ut=/^[DG]-[2-9A-HJ-NP-Z]{8}$/,dt=8192,ft=1e4,pt=13e3,mt=18e4,ht=/^[0-9a-f]{32}$/,gt=()=>performance.timeOrigin+performance.now(),_t=e=>e===`D`?`duel`:`group`,vt=(e,t=crypto)=>`${e===`duel`?`D`:`G`}-${Array.from(t.getRandomValues(new Uint8Array(8)),e=>lt[e&31]).join(``)}`,yt=e=>{let t=e.trim().toUpperCase();return ut.test(t)?{code:t,kind:_t(t[0])}:null},bt=async e=>{let t=new TextEncoder().encode(`tens-private-minute-v${ct}:${e}`),n=await crypto.subtle.digest(`SHA-256`,t);return Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,`0`)).join(``)},xt=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),St=e=>typeof e==`number`&&Number.isFinite(e),Y=e=>Number.isFinite(e)&&e>=0,Ct=t=>{if(!t||!St(t.hostNow)||!St(t.startAt)||t.endAt-t.startAt!==6e4||!Number.isInteger(t.remaining)||t.remaining<0||t.remaining>10||!Y(t.balance)||!Y(t.peak)||!Y(t.score)||t.peak<t.balance||typeof t.problem?.id!=`string`||typeof t.problem?.name!=`string`||!St(t.problem?.production)||typeof t.problem?.objective?.label!=`string`||![`bytes`,`count`].includes(t.problem?.objective?.measure)||!Array.isArray(t.choices)||t.choices.length!==10||!Y(t.factory?.balanceProgress)||t.factory.balanceProgress>1||!Number.isInteger(t.factory?.accelerateLevel)||t.factory.accelerateLevel<0||!Array.isArray(t.factory?.tiers)||t.factory.tiers.length<3||t.factory.tiers.length>5||t.factory.tiers.some((t,n)=>t?.id!==e[n].id||!Y(t.owned)||!Number.isInteger(t.levels)||t.levels<0||!Y(t.progress)||t.progress>100)||t.choices.some(e=>typeof e?.id!=`string`||typeof e.label!=`string`||typeof e.description!=`string`||!St(e.cost)||typeof e.enabled!=`boolean`||typeof e.affordable!=`boolean`))return null;let{results:n}=t;return n&&(!Array.isArray(n.rows)||n.rows.length<2||n.rows.length>6||!Array.isArray(n.winners)||n.winners.some(e=>!ht.test(e))||n.rows.some(e=>!ht.test(e?.id)||typeof e.name!=`string`||e.score!==null&&!Y(e.score)))?null:t},wt=({transport:e,kind:t,code:n,creator:r,soloBots:i=0,onChange:a=()=>{},commitAttempt:o=()=>!1,now:s=gt,randomToken:c=xt,computeProof:l=bt,every:u=setInterval,stopEvery:ee=clearInterval})=>{let d=c(),f=!1,p={phase:`waiting`,creator:r,solo:i>0,attemptConfirmed:!1,canAddBot:!1,people:[],seats:[],ready:0,canStart:!1,frame:null,error:``,code:n,me:d,offset:null},m=null,h=new Map,g=null,_=null,v=null,y=Array.from({length:Math.max(0,Math.min(i,$e(t)-1))},(e,t)=>Ye(c(),t)),te=0,b=!1,x=new Map,S=null,C=null,w=!1,T=null,E=null,ne=null,D=null,O=new Set,k=e=>{f||(p={...p,...e},a(p))},A=()=>{T!==null&&ee(T),T=null},j=t=>{p.phase!==`finished`&&p.phase!==`error`&&(A(),k({phase:`error`,error:t}),Promise.resolve(e.leave()).catch(()=>{}))},M=(t,n={},r)=>{if(f)return;let i=JSON.stringify({v:ct,type:t,...n});i.length>dt||Promise.resolve(e.send({data:i,to:r})).catch(()=>{})},N=(e,t=!1)=>M(`hello`,{nonce:d,creator:r,reply:t,proof:E},e),P=()=>new Map((m?.players??[]).map(e=>[e.id,e.name])),F=()=>[...h.entries()].filter(([e])=>P().has(e)),re=()=>F().filter(([,e])=>e.ready),I=()=>m&&et(t,m.players.length+y.length+1)&&re().length===m.players.length,L=()=>{if(v||p.frame||p.phase===`error`)return;let e=[{name:m?.localName||`You`,bot:!1,self:!0,ready:!0},...[...P().entries()].map(([e,t])=>({name:t,bot:!1,ready:!!h.get(e)?.ready})),...y.map(e=>({name:e.name,bot:!0,ready:!0}))],n=e.map(e=>e.name);k({people:n,seats:e,ready:r?1+re().length+y.length:1,canStart:r&&I()&&!w,canAddBot:r&&t===`group`&&!!m&&n.length<$e(t)&&!w})},R=()=>{!p.canAddBot||f||v||w||(y=[...y,Ye(c(),y.length)],L())},z=(e,t)=>{_=e,k({phase:e.results?`finished`:`play`,frame:e,offset:t,attemptConfirmed:b})},B=()=>{let e=s();if(e>=v.startAt&&!b){if(!et(t,[...v.players.values()].filter(e=>!e.left).length)){j(`Not enough players reached the shared start. No attempt was used.`);return}if(e>=v.endAt||!o(v.problem.id)){j(`No attempt could be used. This match won’t start.`);return}b=!0}v=nt(v,e);let n=st(v,d,e);z(n,0);for(let[t,n]of F()){let r=st(v,n.nonce,e);!r||v.finished&&O.has(n.nonce)||M(`frame`,{frame:r},t)}v.finished&&(D??=e,(!F().some(([,e])=>v.players.has(e.nonce)&&!O.has(e.nonce))||e-D>=ft)&&A())},V=async()=>{if(!r||f||w||v||!I())return;w=!0;let n=re().map(([e,t])=>({id:t.nonce,name:P().get(e)})),i=n.map(e=>e.id).sort().join(`|`);L();try{let r=await e.seal();if(f)return;if(!r||!Array.isArray(r.players)){j(`Game Center couldn’t confirm who was in the room.`);return}U(r);let a=re().map(([,e])=>e.nonce).sort().join(`|`);if(!I()||a!==i){j(`The room changed before the round. Share a new code to try again.`);return}if(v=tt({kind:t,seed:c(),startAt:s()+Qe,players:[{id:d,name:m.localName||`Host`},...n,...y]}),!v){j(`Game Center couldn’t lock this room.`);return}B()}catch{j(`Game Center couldn’t start the match.`)}finally{w=!1,v||L()}},H=()=>{!g||C||S&&s()-S.sent<500||(S={nonce:c(),sent:s()},M(`ping`,{nonce:S.nonce},g))},ie=()=>{let e=F().filter(([,e])=>e.creator);e.length>+!r?j(`This code has more than one host. Create a new code.`):!r&&e.length&&(g=e[0][0],H())},U=e=>{if(f||p.phase===`finished`||p.phase===`error`||!e?.localPlayerId||!Array.isArray(e.players))return;let n=m;m=e,v||(y=y.slice(0,Math.max(0,$e(t)-1-e.players.length)));let i=P();(!n||n.players.length!==e.players.length||e.players.some(e=>!n.players.some(t=>t.id===e.id)))&&(ne=s()+mt);for(let[e,t]of h)i.has(e)||(h.delete(e),v&&=it(v,t.nonce));if(!r&&g&&!i.has(g))j(`The host disconnected. This round has no result.`);else{for(let e of i.keys())n?.players.some(t=>t.id===e)&&h.has(e)||N(e);L()}},ae=({from:n,data:i}={})=>{if(f||p.phase===`error`||typeof i!=`string`||i.length>dt||!P().has(n))return;let a;try{a=JSON.parse(i)}catch{return}if(!a||a.v!==ct||p.phase===`finished`&&a.type!==(r?`finished-ack`:`frame`))return;if(a.type===`hello`){if(!E||a.proof!==E||v||p.frame||typeof a.creator!=`boolean`||!ht.test(a.nonce)||a.nonce===d||[...h.entries()].some(([e,t])=>e!==n&&t.nonce===a.nonce))return;let e=h.get(n);if(e&&(e.nonce!==a.nonce||e.creator!==a.creator))return;e||h.set(n,{nonce:a.nonce,creator:a.creator,ready:!1}),a.reply||N(n,!0),ie(),L();return}let c=h.get(n);if(c){if(r){if(v?.finished&&a.type===`finished-ack`&&a.problem===v.problem.id){O.add(c.nonce);return}a.type===`ping`&&ht.test(a.nonce)&&M(`pong`,{nonce:a.nonce,time:s()},n),a.type===`ready`&&!v&&!c.creator&&(c.ready||(ne=s()+mt),c.ready=!0,L(),t===`duel`&&V()),a.type===`tap`&&v&&(v=rt(v,c.nonce,a,s()))}else if(n===g&&c.creator){if(a.type===`pong`&&S&&a.nonce===S.nonce&&St(a.time)){let e=s(),t=e-S.sent;t>=0&&t<=2e3&&(C=a.time-(S.sent+e)/2,M(`ready`,{},g))}if(a.type===`frame`&&C!==null){let t=Ct(a.frame);if(!t||_&&(_.startAt!==t.startAt||_.problem.id!==t.problem.id||_.hostNow>t.hostNow||_.peak>t.peak||_.score>t.score||_.remaining<t.remaining))return;if(t.results){if(_?.results){M(`finished-ack`,{problem:_.problem.id},g);return}if(!ot(t.results,t.problem.id,d,x)){j(`The final scores couldn’t be verified.`);return}}if(!b&&t.hostNow>=t.startAt){if(t.results||s()+C>=t.endAt||!o(t.problem.id)){j(`No attempt could be used. You did not enter this match.`);return}b=!0}_||Promise.resolve(e.seal()).catch(()=>{}),z(t,C),t.results&&(M(`finished-ack`,{problem:t.problem.id},g),A())}}}},W=()=>{if(!(f||p.phase===`error`)){if(v)B();else if(_&&!_.results&&C!==null&&s()+C>_.endAt+pt)j(`The final result didn’t arrive from the host.`);else if(!p.frame){if(ne!==null&&s()>=ne){j(`This room waited too long to start. Share a new code to try again.`);return}for(let e of P().keys())h.has(e)||N(e);H(),!r&&C!==null&&g&&M(`ready`,{},g)}}};return{connect:async()=>{k({});try{if(E=await l(n),f)return;let r=await e.connect({kind:t,partyCode:n,onRoster:U,onPacket:ae,onFailure:()=>j(`The Game Center match disconnected.`)});if(f)return;U(r),p.phase!==`error`&&(T=u(W,250)),i>0&&V()}catch{j(`Couldn’t connect to Game Center. Try the code again.`)}},close:()=>{f=!0,A(),Promise.resolve(e.leave()).catch(()=>{})},action:e=>{if(f||p.phase!==`play`||!b||!p.frame?.choices.some(t=>t.id===e&&t.enabled&&t.affordable))return;let t=s(),n=t+(r?0:C??0);n<p.frame.startAt||n>=p.frame.endAt||(r&&v?v=rt(v,d,{id:e,seq:++te},t):g&&te<1e3&&(x.set(++te,e),M(`tap`,{id:e,seq:te},g)))},start:V,addBot:R}},X=ne(),Tt=j.section`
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
    > .round-heading { display: flex; flex-wrap: wrap; gap: .35rem .65rem; align-items: center; justify-content: space-between; }
    .round-heading h1 { margin: 0; }
  `}
  h2, h3, p, dl, dd { margin: 0; }
  p { line-height: 1.45; }
  & > p:empty:not([aria-live]) { display: none; }
`,Et=j.header`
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
`,Dt=I`
  50% { box-shadow: inset 0 0 0 2px currentColor; }
`,Ot=j.section`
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
    animation: ${Dt} 1s ease-in-out infinite;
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
`,kt=j.progress`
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
`,At=j.div`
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
`;function jt({$remaining:e=0}){return(0,X.jsx)(At,{"aria-hidden":`true`,children:Array.from({length:10},(t,n)=>(0,X.jsx)(`span`,{"data-remaining":n<e},n))})}var Mt=j.div`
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
`,Nt=V`
  min-width: 0;
  min-height: 44px;
  border-radius: .62rem;
  color: var(--mt-text);
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,Z=j.button`
  ${e=>e.$quiet&&V`
    && { border-color: transparent; background: transparent; }
  `}

  ${Nt}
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
`,Pt=j.div`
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
`,Ft=j.input`
  ${Nt}
  width: 100%;
  padding: .46rem .6rem;
  border: 1px solid var(--mt-line);
  background: var(--mt-surface);
  font: 600 1rem/1.2 var(--mt-mono);
  text-transform: uppercase;
  letter-spacing: .025em;
  caret-color: var(--mt-accent);
  &::placeholder { color: var(--mt-muted); opacity: 1; }
`,Q=j.p`
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,It=j(Pt)`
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
`,Lt=j.section`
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
`,$=j(U)`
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
`,Rt=j.div`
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
`,zt=j.div`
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
`,Bt=j.ul`
  display: grid;
  list-style: none;
  gap: .36rem;
  margin: 0;
  padding: 0;
  min-width: 0;
`,Vt=j.li`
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
`,Ht=j.dialog`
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
`,Ut=j.header`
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

`,Wt=j.ul`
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
`,Gt=j.div`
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
`,Kt=()=>({wall:Date.now(),mono:performance.now(),last:0}),qt=e=>(e.last=Math.max(e.last,performance.now()-e.mono,Date.now()-e.wall),e.last),Jt=e=>{let t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`};function Yt({attempts:e}){if(!e)return(0,X.jsx)(Q,{children:`Checking your attempts…`});let{balance:t,nextAt:n,observedAt:r}=e,i=n===null?null:Math.max(0,n-r),a=i===null?0:Math.max(0,1-i/Re);return(0,X.jsxs)(Rt,{role:`group`,"aria-label":`Attempt bank`,children:[(0,X.jsxs)(`div`,{className:`attempt-line`,children:[(0,X.jsx)(`span`,{children:`Attempts`}),(0,X.jsxs)(`strong`,{children:[t,` of `,10]})]}),(0,X.jsx)(`div`,{className:`attempt-slots`,"aria-hidden":`true`,children:Array.from({length:10},(e,n)=>(0,X.jsx)(`span`,{"data-filled":n<t,style:{"--attempt-fill":`${n<t?100:n===t?a*100:0}%`}},n))}),i!==null&&(0,X.jsxs)(`p`,{children:[`Next attempt in `,(0,X.jsx)(`span`,{children:Jt(i)})]})]})}var Xt=(e,t)=>t===`bytes`?fe(e):new Intl.NumberFormat(void 0,{notation:e>=1e6?`compact`:`standard`,maximumFractionDigits:2}).format(e),Zt=(e,t)=>`${e.toLocaleString()}${t.measure===`bytes`?` bits`:``}`;function Qt({active:e,children:t}){let n=(0,K.useRef)(null);return(0,K.useLayoutEffect)(()=>{if(!e)return;let t=n.current;return t?.showModal(),()=>{t?.open&&t.close()}},[e]),e?(0,X.jsx)(Ht,{ref:n,"aria-label":`Active Min It round`,onCancel:e=>e.preventDefault(),children:t}):t}var $t=`tens_min_it_intro`,en=()=>{try{return window.localStorage.getItem($t)}catch{return null}};function tn({onPlay:e,onSkip:t}){return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Et,{children:[(0,X.jsx)(`h2`,{children:`Minute to Win It`}),(0,X.jsx)(`p`,{children:`One free solo round.`})]}),(0,X.jsxs)(Wt,{"aria-label":`Min It format`,children:[(0,X.jsxs)(`li`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,X.jsx)(`strong`,{children:`One goal`})]}),(0,X.jsxs)(`li`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`⏱`}),(0,X.jsx)(`strong`,{children:`60 seconds`})]}),(0,X.jsxs)(`li`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`✦`}),(0,X.jsx)(`strong`,{children:`10 taps`})]})]}),(0,X.jsxs)(Mt,{$intro:!0,children:[(0,X.jsx)(Z,{$primary:!0,onClick:e,children:`Play free round`}),(0,X.jsx)(Z,{$quiet:!0,onClick:t,children:`Not now`})]})]})}var nn=e=>e.costUnit?`${Xt(e.cost,`count`)} ${e.costUnit}`:fe(e.cost);function rn({choices:t,factory:n,locked:i,onTap:a}){let o=z(),s=new Map(t.map(e=>[e.id,e])),c=s.get(`accelerate`),l=e=>({"aria-label":e.label,"aria-description":`${e.description} Cost: ${nn(e)}.`,title:e.description,disabled:i||!e.enabled||!e.affordable,onClick:()=>a(e.id),type:`button`});return(0,X.jsxs)(Gt,{role:`group`,"aria-label":`Tournament actions`,children:[c&&(0,X.jsxs)(F,{children:[(0,X.jsxs)(E,{children:[(0,X.jsx)(`h2`,{children:`Accelerate`}),(0,X.jsxs)(S,{children:[`Level `,n.accelerateLevel]})]}),(0,X.jsxs)(U,{"data-minute-accelerate":!0,...l(c),color:c.affordable?`#3b82f6`:`darkgrey`,children:[(0,X.jsx)(N,{"aria-hidden":`true`,children:`🌐 `}),(0,X.jsx)(oe,{children:nn(c)})]})]}),(0,X.jsx)(de,{"aria-label":`Factory generators`,children:n.tiers.map((t,n)=>{let i=e[n],a=s.get(`speed:${t.id}`),c=s.get(t.id);return(0,X.jsxs)(ce,{$accent:o.tierAccents[n%o.tierAccents.length],"aria-label":`${i.name} layer`,children:[(0,X.jsxs)(h,{children:[(0,X.jsx)(y,{children:(0,X.jsx)(ue,{children:i.symbol})}),(0,X.jsx)(_,{title:`Owned`,children:Xt(t.owned,`count`)})]}),a&&(0,X.jsx)(r,{...l(a),variant:`success`,children:(0,X.jsxs)(x,{children:[`⚡ `,nn(a)]})}),c&&(0,X.jsxs)(v,{...l(c),variant:`plain`,$progress:t.progress,children:[(0,X.jsxs)(H,{children:[`🛒 `,t.levels]}),(0,X.jsx)(R,{children:nn(c)})]})]},t.id)})}),t.some(e=>e.id.startsWith(`one:`))&&(0,X.jsx)(Mt,{children:t.filter(e=>e.id.startsWith(`one:`)).map(e=>(0,X.jsxs)(U,{"data-minute-single":!0,...l(e),variant:`plain`,children:[(0,X.jsx)(N,{children:e.label}),(0,X.jsx)(oe,{children:nn(e)})]},e.id))})]})}function an({seed:e,balance:n,score:r,objective:i,remaining:a,choices:o,factory:s,timeLeft:c,prepMs:l=0,waiting:u,eventHaptics:ee,onTap:d,onExitPrep:f}){let p=l>0,m=Math.ceil(c/1e3),h=!!(o&&!p&&!u&&m>0),_=h&&m<=10,v=(0,K.useRef)(null);(0,K.useEffect)(()=>{h?v.current!==m&&(v.current=m,ee&&!document.hidden&&ae(T(m))):v.current=null},[h,m,ee]);let y=w(n),b=t(n);return(0,X.jsxs)(X.Fragment,{children:[p&&f?(0,X.jsxs)(`div`,{className:`round-heading`,children:[(0,X.jsx)(g,{children:`Min It`}),(0,X.jsx)(Z,{type:`button`,$quiet:!0,onClick:f,children:`Exit countdown`})]}):(0,X.jsx)(g,{children:`Min It`}),o&&(0,X.jsx)(X.Fragment,{children:(0,X.jsxs)(B,{$raised:!0,"aria-label":`Factory balance`,role:`group`,children:[(0,X.jsxs)(D,{children:[(0,X.jsx)(O,{children:y}),y!==b&&(0,X.jsx)(A,{"aria-label":`balance in bits: ${b}`,children:b})]}),(0,X.jsx)(W,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>(0,X.jsx)(te,{children:(0,X.jsx)(M,{$fraction:Math.min(1,Math.max(0,s.balanceProgress*8-t))})},t))})]})}),o?(0,X.jsxs)(Ot,{"aria-label":`Round status`,children:[(0,X.jsxs)(`div`,{"data-stat":`clock`,"data-urgent":_||void 0,children:[(0,X.jsx)(`span`,{className:`stat-label`,children:p?`Starts in`:`Time left`}),(0,X.jsx)(`strong`,{role:`timer`,"aria-label":p?`Preparation countdown`:`Time left`,children:p?Math.ceil(l/1e3):Jt(c)}),(0,X.jsx)(kt,{$urgent:_,value:p?Math.min(l,me):c,max:p?me:q,"aria-label":p?`Preparation time remaining`:`Round time remaining`})]}),(0,X.jsxs)(`div`,{"data-stat":`peak`,children:[(0,X.jsxs)(`h2`,{children:[`Goal: `,i.label]}),(0,X.jsxs)(`div`,{className:`score-line`,children:[(0,X.jsxs)(`span`,{className:`score-value`,children:[(0,X.jsx)(`span`,{className:`stat-label`,children:`Score`}),(0,X.jsx)(`strong`,{children:Xt(r,i.measure)})]}),(0,X.jsxs)(`span`,{className:`seed-multiplier`,"aria-label":`${e.name}: ${e.production} times production`,title:`${e.name}: ×${e.production} production`,children:[`×`,e.production]})]})]}),(0,X.jsxs)(`div`,{"data-stat":`taps`,children:[(0,X.jsxs)(`span`,{className:`tap-label`,children:[(0,X.jsx)(`strong`,{children:a}),` `,(0,X.jsx)(`span`,{children:`taps left`})]}),(0,X.jsx)(jt,{$remaining:a})]})]}):(0,X.jsx)(Ut,{children:(0,X.jsx)(`div`,{className:`round-objective`,children:(0,X.jsxs)(`h2`,{children:[`Goal: `,i.label]})})}),o&&(0,X.jsxs)(X.Fragment,{children:[u&&!p&&(0,X.jsx)(Q,{role:`status`,children:`Starting together…`}),(0,X.jsx)(rn,{choices:o,factory:s,locked:p||u||c===0,onTap:d})]})]})}function on({allowFriends:e=!1,allowPractice:t=!1,allowBots:n=!1,eventHaptics:r=!1,onRoundActive:i}){let a=e&&m,o=a||n,[s,c]=(0,K.useState)(null),[l,u]=(0,K.useState)(en),[ee,p]=(0,K.useState)(!1),h=(a||t||n)&&l!==`seen`&&l!==`played`,g=(a||t||n)&&l!==`played`,_=(0,K.useCallback)(e=>{u(e);try{window.localStorage.setItem($t,e)}catch{}},[]),[v,y]=(0,K.useState)(0),[te,b]=(0,K.useState)(0),[x,S]=(0,K.useState)(null),[C,w]=(0,K.useState)(null),[T,E]=(0,K.useState)(``),[ne,D]=(0,K.useState)(``),O=(0,K.useRef)(null),k=(0,K.useRef)(null),A=(0,K.useRef)(null),j=(0,K.useRef)(null),M=(0,K.useCallback)(()=>j.current?Math.round(j.current.wall+performance.now()-j.current.monotonic):NaN,[]),N=(0,K.useCallback)(()=>{let e=M(),t=Ke(window.localStorage,e);return S(n=>t?.nextAt===null&&n?.nextAt===null?n:t&&{...t,observedAt:e}),t},[M]),P=!C&&!s,F=P&&!h,I=C?.phase===`finished`,L=!!s?.finished,R=C?.frame,z=!(!s||s.finished),B=s?.startedAt,V=C?.phase===`play`,H=z||V||L||I;(0,K.useLayoutEffect)(()=>(i?.(H),()=>i?.(!1)),[H,i]),(0,K.useEffect)(()=>()=>k.current?.close(),[]),(0,K.useEffect)(()=>{if(!z)return;let e=()=>{let e=O.current;if(!e)return;let t=qt(e);e.freePending&&t>=B&&(e.freePending=!1,_(`played`)),y(t),c(e=>Ae(e,t))},t=setInterval(e,125);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[z,B,_]),(0,K.useEffect)(()=>{if(!V)return;let e=()=>b(performance.timeOrigin+performance.now());e();let t=setInterval(e,125);return()=>clearInterval(t)},[V]),(0,K.useEffect)(()=>{(L||I)&&A.current?.focus()},[L,I]),(0,K.useEffect)(()=>{if(!o)return;let e=!1,t=!1,n=async()=>{if(!t){t=!0;try{let t=await re();if(e||!t.ok)return;j.current={wall:t.serverNowMs,monotonic:performance.now()},N()}finally{t=!1}}};n();let r=setInterval(n,6e4),i=()=>{document.hidden||n()};return document.addEventListener(`visibilitychange`,i),()=>{e=!0,clearInterval(r),document.removeEventListener(`visibilitychange`,i)}},[o,N]),(0,K.useEffect)(()=>{if(!o||!F)return;let e=()=>{document.hidden||N()};e();let t=setInterval(e,1e3);return()=>clearInterval(t)},[o,F,N]);let ie=(e=!1)=>{if(e?!g:!t)return;let n=Oe(we(Date.now()),me);O.current={...Kt(),freePending:e},y(0),p(e),c(n)},U=e=>{let t=qt(O.current);y(t),c(n=>Ie(n,e,t))},ae=(e,t,r,i=!1)=>{if((i?!n:!a)||k.current)return;if(D(``),!N()?.balance){D(`No attempt is available right now.`);return}let o=wt({transport:i?d():f(),kind:e,code:t,creator:r,soloBots:+!!i,onChange:w,commitAttempt:e=>{let t=qe(window.localStorage,e,M());return N(),t}});k.current=o,o.connect()},W=()=>{k.current?.close(),k.current=null,w(null),O.current=null,c(null),D(``)},oe=()=>{O.current&&qt(O.current)<B&&W()},se=()=>{C?.solo&&R&&Math.max(R.hostNow,performance.timeOrigin+performance.now())<R.startAt&&W()},ce=()=>{k.current&&W(),ae(`duel`,vt(`duel`),!0,!0)},le=e=>{e.preventDefault();let t=yt(T);t?ae(t.kind,t.code,!1):D(`Enter the duel or group code your friend shared.`)},ue=async()=>{try{await navigator.clipboard.writeText(C.code),D(`Code copied.`)}catch{D(`Select and copy the code to share it.`)}},de=R?Math.max(R.hostNow,(te||performance.timeOrigin+performance.now())+(C.offset??0)):null,fe=R?Math.max(0,Math.min(q,R.endAt-de)):q,G=R?.results,pe=G?.winners.length?G.winners.length>1?G.winners.includes(C.me)?`You tied for first`:`Tie for first`:G.winners.includes(C.me)?`You won`:`${G.rows[0]?.name} wins`:`No winner`;return(0,X.jsx)(Qt,{active:H,children:(0,X.jsxs)(Tt,{"aria-label":`Min It`,$deck:F,$round:!!(s||R&&C.phase!==`error`),children:[P&&h&&(0,X.jsx)(tn,{onPlay:()=>ie(!0),onSkip:()=>_(`seen`)}),F&&(0,X.jsxs)(It,{children:[(0,X.jsxs)(Et,{$compact:!0,className:`deck-hud`,children:[(0,X.jsxs)(`div`,{className:`deck-heading`,children:[(0,X.jsx)(`h2`,{children:`Minute to Win It`}),(0,X.jsx)(`p`,{className:`rules`,children:`60s · 10 taps`})]}),o&&(0,X.jsx)(Yt,{attempts:x})]}),(a||n)&&(0,X.jsxs)(Lt,{"aria-label":`Match`,children:[(0,X.jsxs)(`h3`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`⚔`}),` Match`]}),(0,X.jsxs)(Mt,{children:[a&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)($,{variant:`info`,disabled:!x?.balance,onClick:()=>ae(`duel`,vt(`duel`),!0),children:(0,X.jsxs)(`span`,{className:`key-face`,children:[`Host a duel`,(0,X.jsx)(`small`,{"aria-hidden":`true`,children:`1 vs 1`})]})}),(0,X.jsx)($,{variant:`smart`,disabled:!x?.balance,onClick:()=>ae(`group`,vt(`group`),!0),children:(0,X.jsxs)(`span`,{className:`key-face`,children:[`Host a group`,(0,X.jsx)(`small`,{"aria-hidden":`true`,children:`2–6 players`})]})})]}),n&&(0,X.jsx)($,{variant:a?`neutral`:`primary`,disabled:!x?.balance,onClick:ce,children:`Play a bot`})]}),a?(0,X.jsxs)(`form`,{onSubmit:le,children:[(0,X.jsx)(`label`,{htmlFor:`minute-code`,children:`Friend’s room code`}),(0,X.jsx)(Ft,{id:`minute-code`,value:T,onChange:e=>E(e.target.value),maxLength:10,autoCorrect:`off`,autoCapitalize:`characters`,spellCheck:`false`,placeholder:`D-XXXXXXXX`}),(0,X.jsx)($,{variant:`primary`,type:`submit`,disabled:!x?.balance,children:`Join friends`})]}):(0,X.jsx)(Q,{children:`Friends matches need Game Center.`})]}),(g||t)&&(0,X.jsxs)(Lt,{$quiet:!0,"aria-label":`Solo`,children:[(0,X.jsxs)(`h3`,{children:[(0,X.jsx)(`span`,{"aria-hidden":`true`,children:`▷`}),` Solo`]}),(0,X.jsxs)(Mt,{children:[g&&(0,X.jsx)($,{variant:`primary`,onClick:()=>ie(!0),children:`Play free round`}),t&&(0,X.jsx)($,{variant:g?`neutral`:`primary`,onClick:()=>ie(),children:`Start practice`})]})]}),!a&&!n&&(0,X.jsx)(Q,{children:`Practice preview. Live matches are not available in this build.`})]}),C?.phase===`waiting`&&(0,X.jsxs)(Pt,{children:[C.solo?(0,X.jsx)(`p`,{children:`Setting up a bot duel…`}):(0,X.jsx)(X.Fragment,{children:(0,X.jsxs)(zt,{children:[(0,X.jsxs)(`div`,{children:[(0,X.jsx)(`small`,{children:`Private room code`}),(0,X.jsx)(`code`,{children:C.code})]}),(0,X.jsx)(Z,{onClick:ue,children:`Copy code`})]})}),(0,X.jsxs)(Q,{role:`status`,children:[C.people.length||1,` connected · `,C.code.startsWith(`D`)?`Duel starts when both players are ready`:`Group · 2–6 friends`]}),(0,X.jsx)(Bt,{"aria-label":`Connected players`,children:C.seats.map((e,t)=>(0,X.jsxs)(Vt,{children:[(0,X.jsx)(`span`,{"data-seat-avatar":!0,"aria-hidden":`true`,children:e.bot?`◆`:e.name.trim().slice(0,1).toUpperCase()||`•`}),(0,X.jsx)(`span`,{children:e.self?`You`:e.name}),(0,X.jsx)(`span`,{"data-seat-status":e.bot?`bot`:e.ready?`ready`:`waiting`,children:e.bot?`Bot`:e.ready?`Ready`:`Connected`})]},t))}),(0,X.jsxs)(Mt,{children:[C.creator&&C.code.startsWith(`G`)&&(0,X.jsx)(Z,{$primary:!0,disabled:!C.canStart,onClick:()=>k.current.start(),children:`Start group`}),C.canAddBot&&(0,X.jsx)(Z,{onClick:()=>k.current.addBot(),children:`Add a bot`}),n&&!C.solo&&C.people.length<=1&&(0,X.jsx)(Z,{onClick:ce,children:`Play a bot instead`}),(0,X.jsx)(Z,{onClick:W,children:`Leave room`})]})]}),C?.phase===`error`&&(0,X.jsxs)(Pt,{children:[(0,X.jsx)(`p`,{role:`alert`,children:C.error}),(0,X.jsx)(Z,{onClick:W,children:`Back to Min It`})]}),R&&C.phase!==`error`&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(an,{eventHaptics:r,seed:R.problem,balance:R.balance,score:R.score,objective:R.problem.objective,remaining:R.remaining,timeLeft:fe,choices:I?null:R.choices,factory:R.factory,prepMs:Math.max(0,R.startAt-de),waiting:!C.attemptConfirmed||de<R.startAt,onTap:e=>k.current?.action(e),onExitPrep:C.solo&&V?se:void 0}),I&&G&&(0,X.jsxs)(Pt,{children:[(0,X.jsx)(`h3`,{tabIndex:-1,ref:A,children:pe}),(0,X.jsx)(`ol`,{"aria-label":`Match results`,children:G.rows.map(e=>(0,X.jsxs)(`li`,{children:[e.id===C.me?`You`:e.name,`: `,e.score==null?`Forfeit`:(0,X.jsx)(`span`,{title:Zt(e.score,R.problem.objective),children:Xt(e.score,R.problem.objective.measure)})]},e.id))}),(0,X.jsx)(Z,{$primary:!0,onClick:W,children:`Back to Min It`})]})]}),s&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(an,{eventHaptics:r,seed:s.problem.profile,balance:s.game.resources.base,score:s.score,objective:s.problem.objective,remaining:s.remaining,factory:je(s),prepMs:Math.max(0,s.startedAt-v),timeLeft:ke(s,v),choices:z?Fe(s):null,onTap:U,onExitPrep:z?oe:void 0}),L&&(0,X.jsxs)(Pt,{children:[(0,X.jsx)(Q,{tabIndex:-1,ref:A,children:`Round complete`}),(0,X.jsxs)(`p`,{children:[ee?`Free round score:`:`Practice score:`,` `,(0,X.jsx)(`strong`,{children:Xt(s.score,s.problem.objective.measure)})]}),(0,X.jsx)(Z,{$primary:!0,onClick:W,children:`Back to Min It`})]})]}),(0,X.jsx)(Q,{"aria-live":`polite`,role:`status`,children:ne})]})})}function sn({game:e,allowBots:t,eventHaptics:n,onRoundChange:r}){return(0,X.jsxs)(G,{children:[(0,X.jsx)(u,{title:`Min It`}),(0,X.jsx)(on,{allowFriends:!e.devModeActive,allowPractice:!1,allowBots:t,eventHaptics:n,onRoundActive:r},`${e.savesMeta?.activeSlotId}:${e.devModeActive}`)]})}export{sn as default};