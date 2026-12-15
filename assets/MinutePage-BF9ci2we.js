import{$n as e,C as t,Gn as n,Hr as r,Ht as i,Li as a,Mi as o,Mn as s,Ni as c,Ri as l,Sr as ee,Ut as te,Vt as u,Xt as d,Zt as f,ft as p,gr as m,ir as h,ki as g,mt as _,pt as v,t as y,wr as b,xi as x,xr as S}from"./index-D2rNaWAk.js";import{RootDiv as C}from"./ChallengesPage-Bop89OkB.js";var w=l(a(),1),T=1,E=6e4,D=864e5,O=252e5,k=g.slice(0,5),A={id:`accelerate`,label:`Accelerate`,description:`Make every generator deliver faster.`,type:`clock`},j=e=>{let t=k.slice(0,e.profile.units.length),n=t.map(e=>({id:e.id,tier:e,type:`block`,label:`Buy ${e.symbol}`,description:`Buy the rest of this level.`})),r=t.map(e=>({id:`speed:${e.id}`,tier:e,type:`speed`,label:`${e.symbol} speed`,description:`Spend generators to speed up this tier.`})),i=t.map(e=>({id:`one:${e.id}`,tier:e,type:`single`,label:`+1 ${e.symbol}`,description:`Buy one generator instead of a full level.`}));return[...n,A,...r,...i].slice(0,10)},M=[{name:`Chain reaction`,production:48,clockSpeedPower:1,costMultiplier:1,startBytes:22e5,units:[28,14,1],levels:[2,1,0],progress:[4,2,1],resets:2,clock:2},{name:`Clock rush`,production:32,clockSpeedPower:4,costMultiplier:1,startBytes:65e4,units:[48,15,0],levels:[2,1,0],progress:[3,5,0],resets:1,clock:3,overclock:5},{name:`Bulk order`,production:56,clockSpeedPower:2,costMultiplier:.125,startBytes:12e7,units:[40,16,6,0],levels:[3,1,0,0],progress:[4,5,6,0],resets:3,clock:3},{name:`Heavy output`,production:96,clockSpeedPower:1.5,costMultiplier:1,startBytes:35e8,units:[80,38,20,1,0],levels:[4,3,2,0,0],progress:[2,2,3,1,0],resets:4,clock:4,overclock:5}],N=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>16,0x85ebca6b),(t^t>>>13)>>>0},P=e=>{let t=Math.floor((e-O)/D)*D+O;return{day:new Date(t).toISOString().slice(0,10),startAt:t,endAt:t+D}},F=e=>{let t=N(`minute-to-win-it:v${T}:${e}`),n=M[t%M.length],r=90+(t>>>9)%21,i=k[(t>>>3)%(n.units.length-1)],a=[{kind:`balance`,label:`Peak balance`,measure:`bytes`},{kind:`tier`,label:`Most ${i.symbol} generators`,measure:`count`,tierId:i.id},{kind:`levels`,label:`Most levels completed`,measure:`count`},{kind:`clock`,label:`Highest Accelerate level`,measure:`count`},{kind:`production`,label:`Most Bytes produced`,measure:`bytes`},{kind:`buys`,label:`Most generators bought`,measure:`count`}];return{profile:{...n,startBytes:Math.round(n.startBytes*r/100),units:n.units.map((e,r)=>e+(r<n.units.length-1?(t>>>r*4+5)%Math.max(1,Math.ceil(e/7)):0)),progress:n.progress.map((e,r)=>r<n.progress.length-1?(e+(t>>>r*4+2)%3)%8:e)},objective:a[(t>>>16)%a.length]}},I=e=>{let t=P(e);return{...t,id:`practice-${t.day}`,...F(t.day)}},L=e=>({id:`match-v2-${e}`,...F(e)}),R=e=>e.resources[x],z=({profile:e})=>{let t=d();t.runLevers={production:e.production,costMultiplier:e.costMultiplier,clockSpeedPower:e.clockSpeedPower},t.resources[x]=e.startBytes*8,t.globalTickspeedMultiplier=e.clock,t.scaleUpCount=e.resets,t.scaleUpTargetTierIndex=Math.min(e.resets,e.units.length-1),e.overclock&&(t.overclockCount=1,t.overclockLastClaimCompletedLevels=e.overclock);for(let[r,i]of k.slice(0,e.units.length).entries()){let a=n(t);t.purchased[i.id]=e.levels[r]*a+e.progress[r],t.owned[i.id]=Math.max(e.units[r],t.purchased[i.id]),t.resources[i.id]=t.owned[i.id],t.purchaseLevels[i.id]=e.levels[r]+1,t.purchaseLevelProgress[i.id]=e.progress[r],t.scaleUpTierCounts[i.id]=Math.max(0,e.resets-r),t.everUnlockedTierIds[i.id]=!0}if(e.units.at(-1)===0&&e.levels.at(-1)===0){let r=k[e.units.length-2];t.purchaseLevels[r.id]<3&&(t.purchaseLevels[r.id]=3,t.purchased[r.id]=2*n(t)+t.purchaseLevelProgress[r.id],t.owned[r.id]=Math.max(t.owned[r.id],t.purchased[r.id]),t.resources[r.id]=t.owned[r.id])}return t},B=e=>Object.values(e).reduce((e,t)=>e+t,0),V=(e,t,n,r)=>{switch(e.kind){case`tier`:return t.owned[e.tierId]??0;case`clock`:return t.globalTickspeedMultiplier??0;case`levels`:return B(t.purchaseLevels)-n.levels;case`buys`:return B(t.purchased)-n.purchased;case`production`:return r;default:return R(t)}},H=(e,t)=>{let n=z(e),r={levels:B(n.purchaseLevels),purchased:B(n.purchased)};return{problem:e,game:n,baseline:r,production:0,score:V(e.objective,n,r,0),startedAt:t,step:0,remaining:10,peak:R(n),finished:!1}},U=(e,t)=>Math.max(0,Math.min(E,E-(t-e.startedAt))),W=(e,t)=>{if(e.finished)return e;let n=Math.floor((E-U(e,t))/250);if(n<=e.step)return e;let{game:r,peak:i,step:a,score:o,production:s}=e;for(;a<n;){let t=R(r);r=ee(.25)(r),s+=Math.max(0,R(r)-t),o=Math.max(o,V(e.problem.objective,r,e.baseline,s)),i=Math.max(i,R(r)),a++}return{...e,game:r,peak:i,score:o,production:s,step:a,finished:a===E/250}},ne=(t,r)=>{if(r.type===`clock`)return s(t);let i=r.tier.id;return r.type===`speed`?h(t,i,(t.tickspeedLevels[i]??1)+1):e(b(t,i),t.purchaseLevels[i],n(t),t.purchaseLevelProgress[i],r.type===`single`?1:2**53-1)},G=(e,t)=>(t.type===`clock`?m(e):S(e)(t.tier))&&(t.type===`speed`?e.owned[t.tier.id]:R(e))>=ne(e,t),re=(e,t)=>t.type===`clock`?u(e):t.type===`speed`?i(t.tier.id)(e):te(t.tier.id,t.type===`single`?1:2**53-1)(e),K=e=>j(e.problem).map(t=>({id:t.id,label:t.label,description:t.description,cost:ne(e.game,t),costUnit:t.type===`speed`?t.tier.symbol:null,affordable:G(e.game,t),enabled:!e.finished&&e.remaining>0})),q=(e,t,n)=>{let r=W(e,n),i=j(r.problem).find(e=>e.id===t);if(n<e.startedAt||r.finished||r.remaining<=0||!i)return r;let a=r.game;if(!G(a,i))return r;let o=re(a,i);return o===a?r:{...r,game:o,remaining:r.remaining-1,score:Math.max(r.score,V(r.problem.objective,o,r.baseline,r.production)),peak:Math.max(r.peak,R(a),R(o))}},ie=e=>e.finished&&Number.isFinite(e.score)&&e.score>=0?e.score:null,J=36e5,ae=`tens:minute:attempt-bank:v1`,oe=/^match-v[1-9]\d*-[0-9a-f]{32}$/,se=64,ce=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>se||n.spent.some(e=>typeof e!=`string`||!oe.test(e)))throw Error(`Invalid attempt bank`);return n},le=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/J);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*J}},ue=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(ae);return{record:le(ce(n,t),t),raw:n}},de=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(ae,r)},fe=(e,t)=>{try{let{record:n,raw:r}=ue(e,t);return de(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+J}}catch{return null}},pe=(e,t,n)=>{if(typeof t!=`string`||!oe.test(t))return!1;try{let{record:r,raw:i}=ue(e,n);return r.spent.includes(t)?!0:r.balance?(de(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},me=[{order:[`tier02`,`accelerate`,`tier01`,`tier03`],openMs:1250,repeatMs:4250,lastMs:38e3},{order:[`accelerate`,`tier03`,`tier01`,`tier02`],openMs:1750,repeatMs:3750,lastMs:34e3},{order:[`tier03`,`tier02`,`tier01`,`accelerate`],openMs:2500,repeatMs:4500,lastMs:48e3}],he=(e,t)=>({id:e,name:`Bot ${t+1}`,bot:!0,botStyle:t%me.length}),ge=e=>({style:e,nextAt:me[e].openMs}),_e=(e,t)=>{let{run:n,actions:r,seq:i,accepted:a,botState:o}=e,s=me[o.style],c=o.nextAt,l=Math.min(t-n.startedAt,E);for(;c<=s.lastMs&&c<=l&&n.remaining>0;){n=W(n,n.startedAt+c);let e=K(n).filter(e=>e.enabled&&e.affordable),t=(n.problem.objective.kind===`tier`&&e.some(e=>e.id===n.problem.objective.tierId)?n.problem.objective.tierId:null)??s.order.find(t=>e.some(e=>e.id===t))??e[0]?.id;if(t){let e=q(n,t,n.startedAt+c);e.remaining<n.remaining&&(r=[...r,{id:t,at:c,seq:++i}],a++),n=e}c+=s.repeatMs}return{...e,run:W(n,t),actions:r,seq:i,accepted:a,botState:{...o,nextAt:c}}},ve=1e3,ye=e=>e===`duel`?2:6,be=(e,t)=>(e===`duel`||e===`group`)&&Number.isInteger(t)&&t>=2&&t<=ye(e),xe=({kind:e,seed:t,startAt:n,players:r})=>{if(!be(e,r.length)||new Set(r.map(e=>e.id)).size!==r.length)return null;let i=L(t);return{kind:e,seed:t,problem:i,startAt:n,endAt:n+E,finished:!1,players:new Map(r.map(({id:e,name:t,bot:r=!1,botStyle:a=0})=>[e,{id:e,name:t,bot:r,botState:r?ge(a):null,accepted:0,seq:0,actions:[],left:!1,run:H(i,n)}]))}},Se=(e,t)=>{if(e.finished||t<e.startAt)return e;let n=t>=e.endAt,r=new Map;for(let[n,i]of e.players)r.set(n,i.left?i:i.bot?_e(i,t):{...i,run:W(i.run,t)});return{...e,players:r,finished:n}},Ce=(e,t,n,r)=>{let i=e.players.get(t);if(!i||i.left||i.bot||e.finished||r<e.startAt||r>=e.endAt||!Number.isSafeInteger(n?.seq)||n.seq<=i.seq||n.seq>1e3||typeof n?.id!=`string`)return e;let a=Math.floor(r-e.startAt),o=q(i.run,n.id,e.startAt+a),s=10-o.remaining,c=s>i.accepted?[...i.actions,{id:n.id,seq:n.seq,at:a}]:i.actions,l=new Map(e.players);return l.set(t,{...i,run:o,seq:n.seq,accepted:s,actions:c}),{...e,players:l}},we=(e,t)=>{let n=e.players.get(t);return e.finished||!n||n.left?e:{...e,players:new Map(e.players).set(t,{...n,left:!0})}},Te=e=>{if(!e.finished)return null;let t=[...e.players.values()].map(e=>({id:e.id,name:e.name,bot:e.bot,score:e.left?null:ie(e.run),left:e.left,actions:e.actions})).sort((e,t)=>(t.score??-1)-(e.score??-1)),n=t.filter(e=>e.score!=null),r=n[0]?.score,i=n.length>=2?n.filter(e=>e.score===r).map(e=>e.id):[];return{seed:e.seed,rows:t,winners:i}},Ee=(e,t,n,r)=>{if(!e||!/^[0-9a-f]{32}$/.test(e.seed)||!Array.isArray(e.rows)||!Array.isArray(e.winners)||e.rows.length<2||e.rows.length>6||new Set(e.rows.map(e=>e.id)).size!==e.rows.length||!e.rows.some(e=>e.id===n))return!1;let i=L(e.seed);if(i.id!==t)return!1;let a=-1;for(let t of e.rows){if(!Array.isArray(t.actions)||t.actions.length>10||typeof t.left!=`boolean`)return!1;if(t.left){if(t.score!==null)return!1;continue}let e=H(i,0),o=-1,s=0;for(let i of t.actions){if(!Number.isInteger(i?.at)||i.at<0||i.at<o||i.at>=6e4||!Number.isSafeInteger(i.seq)||i.seq<=s||t.id===n&&r.get(i.seq)!==i.id)return!1;let a=q(e,i.id,i.at);if(a.remaining!==e.remaining-1)return!1;e=a,o=i.at,s=i.seq}let c=ie(W(e,E));if(c===null||t.score!==c)return!1;a=Math.max(a,c)}let o=e.rows.filter(e=>e.score!=null),s=o.length>=2?o.filter(e=>e.score===a).map(e=>e.id).sort():[];return JSON.stringify(s)===JSON.stringify([...e.winners].sort())},De=(e,t,n)=>{let r=e.players.get(t);return r?{hostNow:n,startAt:e.startAt,endAt:e.endAt,remaining:r.run.remaining,balance:r.run.game.resources[x],peak:r.run.peak,score:r.run.score,problem:{id:e.problem.id,name:e.problem.profile.name,production:e.problem.profile.production,objective:e.problem.objective,resets:e.problem.profile.resets,overclock:e.problem.profile.overclock},choices:K(r.run),results:e.finished?Te(e):null}:null},Oe=2,ke=`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`,Ae=/^[DG]-[2-9A-HJ-NP-Z]{8}$/,je=8192,Me=1e4,Ne=13e3,Pe=18e4,Fe=/^[0-9a-f]{32}$/,Ie=()=>performance.timeOrigin+performance.now(),Le=e=>e===`D`?`duel`:`group`,Re=(e,t=crypto)=>`${e===`duel`?`D`:`G`}-${Array.from(t.getRandomValues(new Uint8Array(8)),e=>ke[e&31]).join(``)}`,ze=e=>{let t=e.trim().toUpperCase();return Ae.test(t)?{code:t,kind:Le(t[0])}:null},Be=async e=>{let t=new TextEncoder().encode(`tens-private-minute-v${Oe}:${e}`),n=await crypto.subtle.digest(`SHA-256`,t);return Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,`0`)).join(``)},Ve=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),Y=e=>typeof e==`number`&&Number.isFinite(e),He=e=>Number.isFinite(e)&&e>=0,Ue=e=>{if(!e||!Y(e.hostNow)||!Y(e.startAt)||e.endAt-e.startAt!==6e4||!Number.isInteger(e.remaining)||e.remaining<0||e.remaining>10||!He(e.balance)||!He(e.peak)||!He(e.score)||e.peak<e.balance||typeof e.problem?.id!=`string`||typeof e.problem?.name!=`string`||!Y(e.problem?.production)||typeof e.problem?.objective?.label!=`string`||![`bytes`,`count`].includes(e.problem?.objective?.measure)||!Array.isArray(e.choices)||e.choices.length!==10||e.choices.some(e=>typeof e?.id!=`string`||typeof e.label!=`string`||typeof e.description!=`string`||!Y(e.cost)||typeof e.enabled!=`boolean`||typeof e.affordable!=`boolean`))return null;let{results:t}=e;return t&&(!Array.isArray(t.rows)||t.rows.length<2||t.rows.length>6||!Array.isArray(t.winners)||t.winners.some(e=>!Fe.test(e))||t.rows.some(e=>!Fe.test(e?.id)||typeof e.name!=`string`||e.score!==null&&!He(e.score)))?null:e},We=({transport:e,kind:t,code:n,creator:r,soloBots:i=0,onChange:a=()=>{},commitAttempt:o=()=>!1,now:s=Ie,randomToken:c=Ve,computeProof:l=Be,every:ee=setInterval,stopEvery:te=clearInterval})=>{let u=c(),d=!1,f={phase:`waiting`,creator:r,solo:i>0,attemptConfirmed:!1,canAddBot:!1,people:[],seats:[],ready:0,canStart:!1,frame:null,error:``,code:n,me:u,offset:null},p=null,m=new Map,h=null,g=null,_=null,v=Array.from({length:Math.max(0,Math.min(i,ye(t)-1))},(e,t)=>he(c(),t)),y=0,b=!1,x=new Map,S=null,C=null,w=!1,T=null,E=null,D=null,O=null,k=new Set,A=e=>{d||(f={...f,...e},a(f))},j=()=>{T!==null&&te(T),T=null},M=t=>{f.phase!==`finished`&&f.phase!==`error`&&(j(),A({phase:`error`,error:t}),Promise.resolve(e.leave()).catch(()=>{}))},N=(t,n={},r)=>{if(d)return;let i=JSON.stringify({v:Oe,type:t,...n});i.length>je||Promise.resolve(e.send({data:i,to:r})).catch(()=>{})},P=(e,t=!1)=>N(`hello`,{nonce:u,creator:r,reply:t,proof:E},e),F=()=>new Map((p?.players??[]).map(e=>[e.id,e.name])),I=()=>[...m.entries()].filter(([e])=>F().has(e)),L=()=>I().filter(([,e])=>e.ready),R=()=>p&&be(t,p.players.length+v.length+1)&&L().length===p.players.length,z=()=>{if(_||f.frame||f.phase===`error`)return;let e=[{name:p?.localName||`You`,bot:!1,self:!0,ready:!0},...[...F().entries()].map(([e,t])=>({name:t,bot:!1,ready:!!m.get(e)?.ready})),...v.map(e=>({name:e.name,bot:!0,ready:!0}))],n=e.map(e=>e.name);A({people:n,seats:e,ready:r?1+L().length+v.length:1,canStart:r&&R()&&!w,canAddBot:r&&t===`group`&&!!p&&n.length<ye(t)&&!w})},B=()=>{!f.canAddBot||d||_||w||(v=[...v,he(c(),v.length)],z())},V=(e,t)=>{g=e,A({phase:e.results?`finished`:`play`,frame:e,offset:t,attemptConfirmed:b})},H=()=>{let e=s();if(e>=_.startAt&&!b){if(!be(t,[..._.players.values()].filter(e=>!e.left).length)){M(`Not enough players reached the shared start. No attempt was used.`);return}if(e>=_.endAt||!o(_.problem.id)){M(`No attempt could be used. This match won’t start.`);return}b=!0}_=Se(_,e);let n=De(_,u,e);V(n,0);for(let[t,n]of I()){let r=De(_,n.nonce,e);!r||_.finished&&k.has(n.nonce)||N(`frame`,{frame:r},t)}_.finished&&(O??=e,(!I().some(([,e])=>_.players.has(e.nonce)&&!k.has(e.nonce))||e-O>=Me)&&j())},U=async()=>{if(!r||d||w||_||!R())return;w=!0;let n=L().map(([e,t])=>({id:t.nonce,name:F().get(e)})),i=n.map(e=>e.id).sort().join(`|`);z();try{let r=await e.seal();if(d)return;if(!r||!Array.isArray(r.players)){M(`Game Center couldn’t confirm who was in the room.`);return}G(r);let a=L().map(([,e])=>e.nonce).sort().join(`|`);if(!R()||a!==i){M(`The room changed before the round. Share a new code to try again.`);return}if(_=xe({kind:t,seed:c(),startAt:s()+ve,players:[{id:u,name:p.localName||`Host`},...n,...v]}),!_){M(`Game Center couldn’t lock this room.`);return}H()}catch{M(`Game Center couldn’t start the match.`)}finally{w=!1,_||z()}},W=()=>{!h||C||S&&s()-S.sent<500||(S={nonce:c(),sent:s()},N(`ping`,{nonce:S.nonce},h))},ne=()=>{let e=I().filter(([,e])=>e.creator);e.length>+!r?M(`This code has more than one host. Create a new code.`):!r&&e.length&&(h=e[0][0],W())},G=e=>{if(d||f.phase===`finished`||f.phase===`error`||!e?.localPlayerId||!Array.isArray(e.players))return;let n=p;p=e,_||(v=v.slice(0,Math.max(0,ye(t)-1-e.players.length)));let i=F();(!n||n.players.length!==e.players.length||e.players.some(e=>!n.players.some(t=>t.id===e.id)))&&(D=s()+Pe);for(let[e,t]of m)i.has(e)||(m.delete(e),_&&=we(_,t.nonce));if(!r&&h&&!i.has(h))M(`The host disconnected. This round has no result.`);else{for(let e of i.keys())n?.players.some(t=>t.id===e)&&m.has(e)||P(e);z()}},re=({from:n,data:i}={})=>{if(d||f.phase===`error`||typeof i!=`string`||i.length>je||!F().has(n))return;let a;try{a=JSON.parse(i)}catch{return}if(!a||a.v!==Oe||f.phase===`finished`&&a.type!==(r?`finished-ack`:`frame`))return;if(a.type===`hello`){if(!E||a.proof!==E||_||f.frame||typeof a.creator!=`boolean`||!Fe.test(a.nonce)||a.nonce===u||[...m.entries()].some(([e,t])=>e!==n&&t.nonce===a.nonce))return;let e=m.get(n);if(e&&(e.nonce!==a.nonce||e.creator!==a.creator))return;e||m.set(n,{nonce:a.nonce,creator:a.creator,ready:!1}),a.reply||P(n,!0),ne(),z();return}let c=m.get(n);if(c){if(r){if(_?.finished&&a.type===`finished-ack`&&a.problem===_.problem.id){k.add(c.nonce);return}a.type===`ping`&&Fe.test(a.nonce)&&N(`pong`,{nonce:a.nonce,time:s()},n),a.type===`ready`&&!_&&!c.creator&&(c.ready||(D=s()+Pe),c.ready=!0,z(),t===`duel`&&U()),a.type===`tap`&&_&&(_=Ce(_,c.nonce,a,s()))}else if(n===h&&c.creator){if(a.type===`pong`&&S&&a.nonce===S.nonce&&Y(a.time)){let e=s(),t=e-S.sent;t>=0&&t<=2e3&&(C=a.time-(S.sent+e)/2,N(`ready`,{},h))}if(a.type===`frame`&&C!==null){let t=Ue(a.frame);if(!t||g&&(g.startAt!==t.startAt||g.problem.id!==t.problem.id||g.hostNow>t.hostNow||g.peak>t.peak||g.score>t.score||g.remaining<t.remaining))return;if(t.results){if(g?.results){N(`finished-ack`,{problem:g.problem.id},h);return}if(!Ee(t.results,t.problem.id,u,x)){M(`The final scores couldn’t be verified.`);return}}if(!b&&t.hostNow>=t.startAt){if(t.results||s()+C>=t.endAt||!o(t.problem.id)){M(`No attempt could be used. You did not enter this match.`);return}b=!0}g||Promise.resolve(e.seal()).catch(()=>{}),V(t,C),t.results&&(N(`finished-ack`,{problem:t.problem.id},h),j())}}}},K=()=>{if(!(d||f.phase===`error`)){if(_)H();else if(g&&!g.results&&C!==null&&s()+C>g.endAt+Ne)M(`The final result didn’t arrive from the host.`);else if(!f.frame){if(D!==null&&s()>=D){M(`This room waited too long to start. Share a new code to try again.`);return}for(let e of F().keys())m.has(e)||P(e);W(),!r&&C!==null&&h&&N(`ready`,{},h)}}};return{connect:async()=>{A({});try{if(E=await l(n),d)return;let r=await e.connect({kind:t,partyCode:n,onRoster:G,onPacket:re,onFailure:()=>M(`The Game Center match disconnected.`)});if(d)return;G(r),f.phase!==`error`&&(T=ee(K,250)),i>0&&U()}catch{M(`Couldn’t connect to Game Center. Try the code again.`)}},close:()=>{d=!0,j(),Promise.resolve(e.leave()).catch(()=>{})},action:e=>{if(d||f.phase!==`play`||!b||!f.frame?.choices.some(t=>t.id===e&&t.enabled&&t.affordable))return;let t=s(),n=t+(r?0:C??0);n<f.frame.startAt||n>=f.frame.endAt||(r&&_?_=Ce(_,u,{id:e,seq:++y},t):h&&y<1e3&&(x.set(++y,e),N(`tap`,{id:e,seq:y},h)))},start:U,addBot:B}},X=r(),Ge=c.section`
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

  h2, h3, p, dl, dd { margin: 0; }
  p { line-height: 1.45; }
  & > p:empty:not([aria-live]) { display: none; }
`,Ke=c.header`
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
`,qe=c.div`
  display: flex;
  flex-wrap: wrap;
  gap: .25rem .55rem;
  align-items: baseline;
  justify-content: space-between;
  min-width: 0;
  padding: .37rem .62rem;
  border-inline-start: 2px solid var(--mt-accent);
  border-radius: 0 .42rem .42rem 0;
  background: var(--mt-panel);
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.3;
  overflow-wrap: anywhere;

  strong { color: var(--mt-text); font: 650 .75rem/1.3 var(--mt-mono); }
`,Je=c.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  min-width: 0;
  border: 1px solid var(--mt-line);
  border-radius: .76rem;
  background: var(--mt-line);
  overflow: hidden;

  & > div { min-width: 0; padding: .49rem .61rem; background: var(--mt-surface); }
  dt { color: var(--mt-muted); font-size: ${e=>e.theme.type.scale.sm.size}; line-height: 1.2; overflow-wrap: anywhere; }
  dd {
    margin-block-start: .15rem;
    font: 650 clamp(1.02rem, 4.3vw, 1.24rem)/1.12 var(--mt-display);
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }

  [data-stat='clock'], [data-stat='peak'] { background: var(--mt-panel); }
  [data-stat='clock'] dd, [data-stat='peak'] dd { font-size: clamp(1.22rem, 5.2vw, 1.72rem); letter-spacing: -.035em; }
  [data-stat='clock'] dd { font-family: var(--mt-mono); font-weight: 700; }
  [data-stat='peak'] dd { color: var(--mt-peak); }

  @media (min-width: 680px) { grid-template-columns: repeat(4, minmax(0, 1fr)); }
`,Ye=c.progress`
  --mt-time: ${e=>e.$urgent?`var(--mt-peak)`:`var(--mt-accent)`};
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
`,Xe=c.div`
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
`;function Ze({$remaining:e=0}){return(0,X.jsx)(Xe,{"aria-hidden":`true`,children:Array.from({length:10},(t,n)=>(0,X.jsx)(`span`,{"data-remaining":n<e},n))})}var Qe=c.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr));
  gap: .48rem;
  min-width: 0;
  &[data-variant='factory'] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  &[data-variant='factory'] > button { text-align: start; }
  @media (min-width: 680px) {
    &[data-variant='factory'] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
`,$e=o`
  min-width: 0;
  min-height: 44px;
  border-radius: .62rem;
  color: var(--mt-text);
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,Z=c.button`
  ${$e}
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
`,Q=c.div`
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
`,et=c.input`
  ${$e}
  width: 100%;
  padding: .46rem .6rem;
  border: 1px solid var(--mt-line);
  background: var(--mt-surface);
  font: 600 1rem/1.2 var(--mt-mono);
  text-transform: uppercase;
  letter-spacing: .025em;
  caret-color: var(--mt-accent);
  &::placeholder { color: var(--mt-muted); opacity: 1; }
`,$=c.p`
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,tt=c.div`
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
`,nt=c.ul`
  display: grid;
  list-style: none;
  gap: .36rem;
  margin: 0;
  padding: 0;
  min-width: 0;
`,rt=c.li`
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
`,it=c.dialog`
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

  &[open] { display: grid; align-content: safe center; }
  &::backdrop { background: ${e=>e.theme.color.surface}; }
  & [data-variant="factory"] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    @media (min-width: 510px) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
`,at=()=>({wall:Date.now(),mono:performance.now(),last:0}),ot=e=>(e.last=Math.max(e.last,performance.now()-e.mono,Date.now()-e.wall),e.last),st=e=>{let t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},ct=(e,t)=>t===`bytes`?f(e):new Intl.NumberFormat(void 0,{notation:e>=1e6?`compact`:`standard`,maximumFractionDigits:2}).format(e),lt=(e,t)=>`${e.toLocaleString()}${t.measure===`bytes`?` bits`:``}`;function ut({active:e,children:t}){let n=(0,w.useRef)(null);return(0,w.useLayoutEffect)(()=>{if(!e)return;let t=n.current;return t?.showModal(),()=>{t?.open&&t.close()}},[e]),e?(0,X.jsx)(it,{ref:n,"aria-label":`Active Min It round`,onCancel:e=>e.preventDefault(),children:t}):t}function dt({balance:e,score:t,objective:n,remaining:r,choices:i,timeLeft:a,waiting:o,onTap:s}){return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Je,{children:[(0,X.jsxs)(`div`,{"data-stat":`clock`,children:[(0,X.jsx)(`dt`,{children:`Time left`}),(0,X.jsx)(`dd`,{children:st(a)})]}),(0,X.jsxs)(`div`,{"data-stat":`taps`,children:[(0,X.jsx)(`dt`,{children:`Taps left`}),(0,X.jsxs)(`dd`,{children:[r,(0,X.jsx)(Ze,{$remaining:r})]})]}),(0,X.jsxs)(`div`,{children:[(0,X.jsx)(`dt`,{children:`Balance`}),(0,X.jsx)(`dd`,{children:f(e)})]}),(0,X.jsxs)(`div`,{"data-stat":`peak`,children:[(0,X.jsx)(`dt`,{children:n.label}),(0,X.jsx)(`dd`,{children:ct(t,n.measure)})]})]}),i&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(Ye,{value:a,max:6e4,"aria-label":`Time remaining`}),o&&(0,X.jsx)($,{role:`status`,children:`Starting together…`}),r===0&&(0,X.jsx)($,{children:`All ten taps used. Your Factory keeps earning until time is up.`}),(0,X.jsx)(Qe,{"data-variant":`factory`,role:`group`,"aria-label":`Tournament actions`,children:i.map(e=>{let t=e.costUnit?`${ct(e.cost,`count`)} ${e.costUnit}`:f(e.cost);return(0,X.jsxs)(Z,{"aria-label":e.label,"aria-description":`${e.description} Cost: ${t}. ${e.affordable?``:`Not enough resources.`}`,title:e.description,"data-short":e.affordable?void 0:`true`,disabled:o||a===0||!e.enabled||!e.affordable,onClick:()=>s(e.id),children:[e.label,(0,X.jsx)(`small`,{children:t})]},e.id)})})]})]})}function ft({allowFriends:e=!1,allowPractice:t=!1,allowBots:n=!1,onRoundActive:r}){let i=e&&_,a=i||n,[o,s]=(0,w.useState)(null),[c,l]=(0,w.useState)(0),[ee,te]=(0,w.useState)(0),[u,d]=(0,w.useState)(null),[f,m]=(0,w.useState)(null),[h,g]=(0,w.useState)(``),[b,x]=(0,w.useState)(``),S=(0,w.useRef)(null),C=(0,w.useRef)(null),T=(0,w.useRef)(null),D=(0,w.useRef)(null),O=()=>D.current?Math.round(D.current.wall+performance.now()-D.current.monotonic):NaN,k=f?.phase===`finished`,A=!!o?.finished,j=f?.frame,M=!(!o||o.finished),N=f?.phase===`play`,P=M||N;(0,w.useLayoutEffect)(()=>(r?.(P),()=>r?.(!1)),[P,r]),(0,w.useEffect)(()=>()=>C.current?.close(),[]),(0,w.useEffect)(()=>{if(!M)return;let e=()=>{let e=ot(S.current);l(e),s(t=>W(t,e))},t=setInterval(e,125);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[M]),(0,w.useEffect)(()=>{if(!N)return;let e=()=>te(performance.timeOrigin+performance.now());e();let t=setInterval(e,125);return()=>clearInterval(t)},[N]),(0,w.useEffect)(()=>{(A||k)&&T.current?.focus()},[A,k]),(0,w.useEffect)(()=>{if(!a)return;let e=!1,t=!1,n=()=>d(fe(window.localStorage,O())),r=async()=>{if(!t){t=!0;try{let t=await y();if(e||!t.ok)return;D.current={wall:t.serverNowMs,monotonic:performance.now()},n()}finally{t=!1}}};r();let i=setInterval(n,15e3),o=setInterval(r,6e4),s=()=>{document.hidden||r()};return document.addEventListener(`visibilitychange`,s),()=>{e=!0,clearInterval(i),clearInterval(o),document.removeEventListener(`visibilitychange`,s)}},[a]);let F=()=>{S.current=at(),l(0),s(H(I(Date.now()),0))},L=e=>{let t=ot(S.current);l(t),s(n=>q(n,e,t))},R=(e,t,r,a=!1)=>{if((a?!n:!i)||C.current)return;x(``);let o=fe(window.localStorage,O());if(d(o),!o?.balance){x(`No attempt is available right now.`);return}let s=We({transport:a?p():v(),kind:e,code:t,creator:r,soloBots:+!!a,onChange:m,commitAttempt:e=>{let t=pe(window.localStorage,e,O());return d(fe(window.localStorage,O())),t}});C.current=s,s.connect()},z=()=>{C.current?.close(),C.current=null,m(null),s(null),x(``)},B=()=>{C.current&&z(),R(`duel`,Re(`duel`),!0,!0)},V=e=>{e.preventDefault();let t=ze(h);t?R(t.kind,t.code,!1):x(`Enter the duel or group code your friend shared.`)},ne=async()=>{try{await navigator.clipboard.writeText(f.code),x(`Code copied.`)}catch{x(`Select and copy the code to share it.`)}},G=j?Math.max(j.hostNow,ee+(f.offset??0)):null,re=j?Math.max(0,Math.min(E,j.endAt-G)):E,ie=!f&&!o,J=j?.results,ae=J?.winners.length?J.winners.length>1?J.winners.includes(f.me)?`You tied for first`:`Tie for first`:J.winners.includes(f.me)?`You won`:`${J.rows[0]?.name} wins`:`No winner`;return(0,X.jsx)(ut,{active:P,children:(0,X.jsxs)(Ge,{"aria-label":`Min It`,children:[ie&&(0,X.jsxs)(Ke,{children:[(0,X.jsx)(`h2`,{children:`Minute to Win It`}),(0,X.jsx)(`p`,{children:`60 seconds. Up to 10 moves. No autobuyers.`})]}),ie&&(0,X.jsxs)(Q,{children:[a&&(0,X.jsx)(X.Fragment,{children:(0,X.jsx)($,{children:u?`${u.balance} of 10 attempts available. +1 per hour.`:`Checking your attempts…`})}),i?(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Qe,{children:[(0,X.jsx)(Z,{$primary:!0,disabled:!u?.balance,onClick:()=>R(`duel`,Re(`duel`),!0),children:`Host a duel`}),(0,X.jsx)(Z,{$primary:!0,disabled:!u?.balance,onClick:()=>R(`group`,Re(`group`),!0),children:`Host a group`})]}),(0,X.jsxs)(`form`,{onSubmit:V,children:[(0,X.jsx)(`label`,{htmlFor:`minute-code`,children:`Friend’s room code`}),(0,X.jsx)(et,{id:`minute-code`,value:h,onChange:e=>g(e.target.value),maxLength:10,autoCorrect:`off`,autoCapitalize:`characters`,spellCheck:`false`,placeholder:`D-XXXXXXXX`}),(0,X.jsx)(Z,{type:`submit`,disabled:!u?.balance,children:`Join friends`})]})]}):(0,X.jsx)($,{children:n?`Friends matches need Game Center.`:`Practice preview. Live matches are not available in this build.`}),n&&(0,X.jsx)(Z,{$primary:!i,disabled:!u?.balance,onClick:B,children:`Play a bot`}),t&&(0,X.jsx)(Z,{$primary:!i,onClick:F,children:`Start practice`})]}),f?.phase===`waiting`&&(0,X.jsxs)(Q,{children:[f.solo?(0,X.jsx)(`p`,{children:`Setting up a bot duel…`}):(0,X.jsx)(X.Fragment,{children:(0,X.jsxs)(tt,{children:[(0,X.jsxs)(`div`,{children:[(0,X.jsx)(`small`,{children:`Private room code`}),(0,X.jsx)(`code`,{children:f.code})]}),(0,X.jsx)(Z,{onClick:ne,children:`Copy code`})]})}),(0,X.jsxs)($,{role:`status`,children:[f.people.length||1,` connected · `,f.code.startsWith(`D`)?`Duel starts when both players are ready`:`Group · 2–6 friends`]}),(0,X.jsx)(nt,{"aria-label":`Connected players`,children:f.seats.map((e,t)=>(0,X.jsxs)(rt,{children:[(0,X.jsx)(`span`,{"data-seat-avatar":!0,"aria-hidden":`true`,children:e.bot?`◆`:e.name.trim().slice(0,1).toUpperCase()||`•`}),(0,X.jsx)(`span`,{children:e.self?`You`:e.name}),(0,X.jsx)(`span`,{"data-seat-status":e.bot?`bot`:e.ready?`ready`:`waiting`,children:e.bot?`Bot`:e.ready?`Ready`:`Connected`})]},t))}),(0,X.jsxs)(Qe,{children:[f.creator&&f.code.startsWith(`G`)&&(0,X.jsx)(Z,{$primary:!0,disabled:!f.canStart,onClick:()=>C.current.start(),children:`Start group`}),f.canAddBot&&(0,X.jsx)(Z,{onClick:()=>C.current.addBot(),children:`Add a bot`}),n&&!f.solo&&f.people.length<=1&&(0,X.jsx)(Z,{onClick:B,children:`Play a bot instead`}),(0,X.jsx)(Z,{onClick:z,children:`Leave room`})]})]}),f?.phase===`error`&&(0,X.jsxs)(Q,{children:[(0,X.jsx)(`p`,{role:`alert`,children:f.error}),(0,X.jsx)(Z,{onClick:z,children:`Back to Min It`})]}),j&&f.phase!==`error`&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(qe,{children:[(0,X.jsx)(`span`,{children:j.problem.name}),(0,X.jsxs)(`strong`,{children:[`×`,j.problem.production,` production`]})]}),(0,X.jsx)(dt,{balance:j.balance,score:j.score,objective:j.problem.objective,remaining:j.remaining,timeLeft:re,choices:k?null:j.choices,waiting:!f.attemptConfirmed||G<j.startAt,onTap:e=>C.current?.action(e)}),k&&J&&(0,X.jsxs)(Q,{children:[(0,X.jsx)(`h3`,{tabIndex:-1,ref:T,children:ae}),(0,X.jsx)(`ol`,{"aria-label":`Match results`,children:J.rows.map(e=>(0,X.jsxs)(`li`,{children:[e.id===f.me?`You`:e.name,`: `,e.score==null?`Forfeit`:(0,X.jsx)(`span`,{title:lt(e.score,j.problem.objective),children:ct(e.score,j.problem.objective.measure)})]},e.id))}),(0,X.jsx)(Z,{$primary:!0,onClick:z,children:`Back to Min It`})]})]}),o&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(qe,{children:[(0,X.jsx)(`span`,{children:o.problem.profile.name}),(0,X.jsxs)(`strong`,{children:[`×`,o.problem.profile.production,` production`]})]}),(0,X.jsx)(dt,{balance:o.game.resources.base,score:o.score,objective:o.problem.objective,remaining:o.remaining,timeLeft:U(o,c),choices:M?K(o):null,onTap:L}),A&&(0,X.jsxs)(Q,{children:[(0,X.jsx)($,{tabIndex:-1,ref:T,children:`Round complete`}),(0,X.jsxs)(`p`,{children:[`Practice score: `,(0,X.jsx)(`strong`,{children:ct(o.score,o.problem.objective.measure)})]}),(0,X.jsx)(Z,{$primary:!0,onClick:z,children:`Back to Min It`})]})]}),(0,X.jsx)($,{"aria-live":`polite`,role:`status`,children:b})]})})}function pt({game:e,allowBots:n,onRoundChange:r}){return(0,X.jsxs)(C,{children:[(0,X.jsx)(t,{title:`Min It`}),(0,X.jsx)(ft,{allowFriends:!e.devModeActive,allowPractice:!1,allowBots:n,onRoundActive:r},`${e.savesMeta?.activeSlotId}:${e.devModeActive}`)]})}export{pt as default};