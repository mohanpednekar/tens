import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$i as t,Ar as n,Bn as r,C as i,Fn as a,G as o,Gr as s,Hi as c,Mt as l,Nt as ee,S as te,Ur as u,Wn as d,Xi as f,Xr as p,Y as m,Zr as h,Zt as g,_,a as v,ai as y,an as b,b as x,c as S,d as C,ea as w,f as T,fn as E,g as ne,h as D,i as O,ia as k,ii as A,jt as j,kr as M,l as N,li as P,lr as F,m as I,mr as L,n as R,o as z,oi as B,on as V,p as H,pn as U,ra as re,s as ie,si as ae,sn as oe,ta as W,u as se,v as G,wr as ce,x as le,y as ue}from"./index-C6IlM0Ps.js";import{n as de}from"./ChallengesPage-Bnfsq9DK.js";var K=e(k(),1),fe=e=>!Number.isInteger(e)||e<1||e>60?null:e===60?`start`:e>10?`tap`:e%2==0?`light`:`medium`,pe=(e,t)=>e.winners.length?e.winners.includes(t)?e.winners.length>1?`tie`:`win`:`loss`:`none`,me=e=>e===`none`?null:e===`loss`||e===`tie`?e:`win`,he=1,ge=1e4,q=6e4,_e=864e5,J=252e5,ve=f.slice(0,5),ye={id:`accelerate`,label:`Accelerate`,description:`Make every generator deliver faster.`,type:`clock`},be=e=>{let t=ve.slice(0,e.profile.units.length),n=t.map(e=>({id:e.id,tier:e,type:`block`,label:`Buy ${e.symbol}`,description:`Buy the rest of this level.`})),r=t.map(e=>({id:`speed:${e.id}`,tier:e,type:`speed`,label:`${e.symbol} speed`,description:`Spend generators to speed up this tier.`})),i=t.map(e=>({id:`one:${e.id}`,tier:e,type:`single`,label:`+1 ${e.symbol}`,description:`Buy one generator instead of a full level.`}));return[...n,ye,...r,...i].slice(0,10)},xe=[{name:`Chain reaction`,production:48,clockSpeedPower:1,costMultiplier:1,startBytes:22e5,units:[28,14,1],levels:[2,1,0],progress:[4,2,1],resets:2,clock:2},{name:`Clock rush`,production:32,clockSpeedPower:4,costMultiplier:1,startBytes:65e4,units:[48,15,0],levels:[2,1,0],progress:[3,5,0],resets:1,clock:3,overclock:5},{name:`Bulk order`,production:56,clockSpeedPower:2,costMultiplier:.125,startBytes:12e7,units:[40,16,6,0],levels:[3,1,0,0],progress:[4,5,6,0],resets:3,clock:3},{name:`Heavy output`,production:96,clockSpeedPower:1.5,costMultiplier:1,startBytes:35e8,units:[80,38,20,1,0],levels:[4,3,2,0,0],progress:[2,2,3,1,0],resets:4,clock:4,overclock:5}],Se=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>16,0x85ebca6b),(t^t>>>13)>>>0},Ce=e=>{let t=Math.floor((e-J)/_e)*_e+J;return{day:new Date(t).toISOString().slice(0,10),startAt:t,endAt:t+_e}},we=e=>{let t=Se(`minute-to-win-it:v${he}:${e}`),n=xe[t%xe.length],r=90+(t>>>9)%21,i=ve.filter((e,t)=>n.units[t+1]>0),a=i[(t>>>3)%i.length],o=[{kind:`balance`,label:`Peak balance`,measure:`bytes`},{kind:`production`,label:`Most Bytes produced`,measure:`bytes`}];return a&&o.push({kind:`tier`,label:`Most ${a.symbol} generators`,measure:`count`,tierId:a.id}),{profile:{...n,startBytes:Math.round(n.startBytes*r/100),units:n.units.map((e,r)=>e+(r<n.units.length-1?(t>>>r*4+5)%Math.max(1,Math.ceil(e/7)):0)),progress:n.progress.map((e,r)=>r<n.progress.length-1?(e+(t>>>r*4+2)%3)%8:e)},objective:o[(t>>>16)%o.length]}},Te=e=>{let t=Ce(e);return{...t,id:`practice-${t.day}`,...we(t.day)}},Ee=e=>({id:`match-v5-${e}`,...we(e)}),Y=e=>e.resources[c],De=({profile:e})=>{let t=E();t.runLevers={production:e.production,costMultiplier:e.costMultiplier,clockSpeedPower:e.clockSpeedPower},t.resources[c]=e.startBytes*8,t.globalTickspeedMultiplier=e.clock,t.scaleUpCount=e.resets,t.scaleUpTargetTierIndex=Math.min(e.resets,e.units.length-1),e.overclock&&(t.overclockCount=1,t.overclockLastClaimCompletedLevels=e.overclock);for(let[n,r]of ve.slice(0,e.units.length).entries()){let i=u(t);t.purchased[r.id]=e.levels[n]*i+e.progress[n],t.owned[r.id]=Math.max(e.units[n],t.purchased[r.id]),t.resources[r.id]=t.owned[r.id],t.purchaseLevels[r.id]=e.levels[n]+1,t.purchaseLevelProgress[r.id]=e.progress[n],t.scaleUpTierCounts[r.id]=Math.max(0,e.resets-n),t.everUnlockedTierIds[r.id]=!0}if(e.units.at(-1)===0&&e.levels.at(-1)===0){let n=ve[e.units.length-2];t.purchaseLevels[n.id]<3&&(t.purchaseLevels[n.id]=3,t.purchased[n.id]=2*u(t)+t.purchaseLevelProgress[n.id],t.owned[n.id]=Math.max(t.owned[n.id],t.purchased[n.id]),t.resources[n.id]=t.owned[n.id])}return t},Oe=(e,t,n)=>{switch(e.kind){case`tier`:return t.owned[e.tierId]??0;case`production`:return n;default:return Y(t)}},ke=(e,t)=>{let n=De(e);return{problem:e,game:n,production:0,score:Oe(e.objective,n,0),startedAt:t,step:0,remaining:10,peak:Y(n),finished:!1}},Ae=(e,t)=>Math.max(0,Math.min(q,q-(t-e.startedAt))),je=(e,t)=>{if(e.finished)return e;let r=Math.floor((q-Ae(e,t))/250);if(r<=e.step)return e;let{game:i,peak:a,step:o,score:s,production:c}=e;for(;o<r;){let t=Y(i);i=n(.25)(i),c+=Math.max(0,Y(i)-t),s=Math.max(s,Oe(e.problem.objective,i,c)),a=Math.max(a,Y(i)),o++}return{...e,game:i,peak:a,score:s,production:c,step:o,finished:o===q/250}},Me=e=>({accelerateLevel:e.game.globalTickspeedMultiplier,balanceProgress:r(Y(e.game),a(e.game)),tiers:ve.slice(0,e.problem.profile.units.length).map(t=>({id:t.id,owned:e.game.owned[t.id],levels:e.game.purchaseLevels[t.id]-1,progress:e.game.purchaseLevelProgress[t.id]/u(e.game)*100}))}),Ne=(e,t)=>{if(t.type===`clock`)return d(e);let n=t.tier.id;return t.type===`speed`?L(e,n,(e.tickspeedLevels[n]??1)+1):F(s(e,n),e.purchaseLevels[n],u(e),e.purchaseLevelProgress[n],t.type===`single`?1:2**53-1)},Pe=(e,t)=>(t.type===`clock`?ce(e):M(e)(t.tier))&&(t.type===`speed`?e.owned[t.tier.id]:Y(e))>=Ne(e,t),Fe=(e,t)=>t.type===`clock`?b(e):t.type===`speed`?V(t.tier.id)(e):oe(t.tier.id,t.type===`single`?1:2**53-1)(e),Ie=e=>be(e.problem).map(t=>({id:t.id,label:t.label,description:t.description,cost:Ne(e.game,t),costUnit:t.type===`speed`?t.tier.symbol:null,affordable:Pe(e.game,t),enabled:!e.finished&&e.remaining>0})),Le=(e,t,n)=>{let r=je(e,n),i=be(r.problem).find(e=>e.id===t);if(n<e.startedAt||r.finished||r.remaining<=0||!i)return r;let a=r.game;if(!Pe(a,i))return r;let o=Fe(a,i);return o===a?r:{...r,game:o,remaining:r.remaining-1,score:Math.max(r.score,Oe(r.problem.objective,o,r.production)),peak:Math.max(r.peak,Y(a),Y(o))}},Re=e=>e.finished&&Number.isFinite(e.score)&&e.score>=0?e.score:null,ze=36e5,Be=`tens:minute:attempt-bank:v1`,Ve=/^match-v[1-9]\d*-[0-9a-f]{32}$/,He=64,Ue=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>He||n.spent.some(e=>typeof e!=`string`||!Ve.test(e)))throw Error(`Invalid attempt bank`);return n},We=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/ze);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*ze}},Ge=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(Be);return{record:We(Ue(n,t),t),raw:n}},Ke=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(Be,r)},qe=(e,t)=>{try{let{record:n,raw:r}=Ge(e,t);return Ke(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+ze}}catch{return null}},Je=(e,t,n)=>{if(typeof t!=`string`||!Ve.test(t))return!1;try{let{record:r,raw:i}=Ge(e,n);return r.spent.includes(t)?!0:r.balance?(Ke(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},Ye=[{order:[`tier02`,`accelerate`,`tier01`,`tier03`],openMs:1250,repeatMs:4250,lastMs:38e3},{order:[`accelerate`,`tier03`,`tier01`,`tier02`],openMs:1750,repeatMs:3750,lastMs:34e3},{order:[`tier03`,`tier02`,`tier01`,`accelerate`],openMs:2500,repeatMs:4500,lastMs:48e3}],Xe=(e,t)=>({id:e,name:`Bot ${t+1}`,bot:!0,botStyle:t%Ye.length}),Ze=e=>({style:e,nextAt:Ye[e].openMs}),Qe=(e,t)=>{let{run:n,actions:r,seq:i,accepted:a,botState:o}=e,s=Ye[o.style],c=o.nextAt,l=Math.min(t-n.startedAt,q);for(;c<=s.lastMs&&c<=l&&n.remaining>0;){n=je(n,n.startedAt+c);let e=Ie(n).filter(e=>e.enabled&&e.affordable),t=(n.problem.objective.kind===`tier`&&e.some(e=>e.id===n.problem.objective.tierId)?n.problem.objective.tierId:null)??s.order.find(t=>e.some(e=>e.id===t))??e[0]?.id;if(t){let e=Le(n,t,n.startedAt+c);e.remaining<n.remaining&&(r=[...r,{id:t,at:c,seq:++i}],a++),n=e}c+=s.repeatMs}return{...e,run:je(n,t),actions:r,seq:i,accepted:a,botState:{...o,nextAt:c}}},$e=ge,et=e=>e===`duel`?2:6,tt=(e,t)=>(e===`duel`||e===`group`)&&Number.isInteger(t)&&t>=2&&t<=et(e),nt=({kind:e,seed:t,startAt:n,players:r})=>{if(!tt(e,r.length)||new Set(r.map(e=>e.id)).size!==r.length)return null;let i=Ee(t);return{kind:e,seed:t,problem:i,startAt:n,endAt:n+q,finished:!1,players:new Map(r.map(({id:e,name:t,bot:r=!1,botStyle:a=0})=>[e,{id:e,name:t,bot:r,botState:r?Ze(a):null,accepted:0,seq:0,actions:[],left:!1,run:ke(i,n)}]))}},rt=(e,t)=>{if(e.finished||t<e.startAt)return e;let n=t>=e.endAt,r=new Map;for(let[n,i]of e.players)r.set(n,i.left?i:i.bot?Qe(i,t):{...i,run:je(i.run,t)});return{...e,players:r,finished:n}},it=(e,t,n,r)=>{let i=e.players.get(t);if(!i||i.left||i.bot||e.finished||r<e.startAt||r>=e.endAt||!Number.isSafeInteger(n?.seq)||n.seq<=i.seq||n.seq>1e3||typeof n?.id!=`string`)return e;let a=Math.floor(r-e.startAt),o=Le(i.run,n.id,e.startAt+a),s=10-o.remaining,c=s>i.accepted?[...i.actions,{id:n.id,seq:n.seq,at:a}]:i.actions,l=new Map(e.players);return l.set(t,{...i,run:o,seq:n.seq,accepted:s,actions:c}),{...e,players:l}},at=(e,t)=>{let n=e.players.get(t);return e.finished||!n||n.left?e:{...e,players:new Map(e.players).set(t,{...n,left:!0})}},ot=e=>{if(!e.finished)return null;let t=[...e.players.values()].map(e=>({id:e.id,name:e.name,bot:e.bot,score:e.left?null:Re(e.run),left:e.left,actions:e.actions})).sort((e,t)=>(t.score??-1)-(e.score??-1)),n=t.filter(e=>e.score!=null),r=n[0]?.score,i=n.length>=2?n.filter(e=>e.score===r).map(e=>e.id):[];return{seed:e.seed,rows:t,winners:i}},st=(e,t,n,r)=>{if(!e||!/^[0-9a-f]{32}$/.test(e.seed)||!Array.isArray(e.rows)||!Array.isArray(e.winners)||e.rows.length<2||e.rows.length>6||new Set(e.rows.map(e=>e.id)).size!==e.rows.length||!e.rows.some(e=>e.id===n))return!1;let i=Ee(e.seed);if(i.id!==t)return!1;let a=-1;for(let t of e.rows){if(!Array.isArray(t.actions)||t.actions.length>10||typeof t.left!=`boolean`)return!1;if(t.left){if(t.score!==null)return!1;continue}let e=ke(i,0),o=-1,s=0;for(let i of t.actions){if(!Number.isInteger(i?.at)||i.at<0||i.at<o||i.at>=6e4||!Number.isSafeInteger(i.seq)||i.seq<=s||t.id===n&&r.get(i.seq)!==i.id)return!1;let a=Le(e,i.id,i.at);if(a.remaining!==e.remaining-1)return!1;e=a,o=i.at,s=i.seq}let c=Re(je(e,q));if(c===null||t.score!==c)return!1;a=Math.max(a,c)}let o=e.rows.filter(e=>e.score!=null),s=o.length>=2?o.filter(e=>e.score===a).map(e=>e.id).sort():[];return JSON.stringify(s)===JSON.stringify([...e.winners].sort())},ct=(e,t,n)=>{let r=e.players.get(t);if(!r)return null;let i=null,a=null;return!e.finished&&n>=e.startAt&&(a=[...e.players.values()].map((e,n)=>{let r=!e.left&&Number.isFinite(e.run.score)&&e.run.score>=0;return e.id!==t&&r&&(i=Math.max(i??0,e.run.score)),{seat:n,name:String(e.name??``).slice(0,48),self:e.id===t,score:r?e.run.score:null}})),{hostNow:n,startAt:e.startAt,endAt:e.endAt,remaining:r.run.remaining,balance:r.run.game.resources[c],peak:r.run.peak,score:r.run.score,opponentScore:i,liveScores:a,problem:{id:e.problem.id,name:e.problem.profile.name,production:e.problem.profile.production,objective:e.problem.objective,resets:e.problem.profile.resets,overclock:e.problem.profile.overclock},choices:Ie(r.run),factory:Me(r.run),results:e.finished?ot(e):null}},lt=5,ut=`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`,dt=/^[DG]-[2-9A-HJ-NP-Z]{8}$/,ft=8192,pt=1e4,mt=13e3,ht=18e4,gt=/^[0-9a-f]{32}$/,_t=()=>performance.timeOrigin+performance.now(),vt=e=>e===`D`?`duel`:`group`,yt=(e,t=crypto)=>`${e===`duel`?`D`:`G`}-${Array.from(t.getRandomValues(new Uint8Array(8)),e=>ut[e&31]).join(``)}`,bt=e=>{let t=e.trim().toUpperCase();return dt.test(t)?{code:t,kind:vt(t[0])}:null},xt=async e=>{let t=new TextEncoder().encode(`tens-private-minute-v${lt}:${e}`),n=await crypto.subtle.digest(`SHA-256`,t);return Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,`0`)).join(``)},St=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),Ct=e=>typeof e==`number`&&Number.isFinite(e),X=e=>Number.isFinite(e)&&e>=0,wt=e=>{if(!e||!Ct(e.hostNow)||!Ct(e.startAt)||e.endAt-e.startAt!==6e4||!Number.isInteger(e.remaining)||e.remaining<0||e.remaining>10||!X(e.balance)||!X(e.peak)||!X(e.score)||e.peak<e.balance||e.opponentScore!=null&&!X(e.opponentScore)||typeof e.problem?.id!=`string`||typeof e.problem?.name!=`string`||!Ct(e.problem?.production)||typeof e.problem?.objective?.label!=`string`||![`bytes`,`count`].includes(e.problem?.objective?.measure)||!Array.isArray(e.choices)||e.choices.length!==10||!X(e.factory?.balanceProgress)||e.factory.balanceProgress>1||!Number.isInteger(e.factory?.accelerateLevel)||e.factory.accelerateLevel<0||!Array.isArray(e.factory?.tiers)||e.factory.tiers.length<3||e.factory.tiers.length>5||e.factory.tiers.some((e,t)=>e?.id!==f[t].id||!X(e.owned)||!Number.isInteger(e.levels)||e.levels<0||!X(e.progress)||e.progress>100)||e.choices.some(e=>typeof e?.id!=`string`||typeof e.label!=`string`||typeof e.description!=`string`||!Ct(e.cost)||typeof e.enabled!=`boolean`||typeof e.affordable!=`boolean`))return null;let{liveScores:t,results:n}=e;if(t!=null){if(!Array.isArray(t)||t.length<2||t.length>6||t.some(e=>!Number.isInteger(e?.seat)||e.seat<0||e.seat>5||typeof e.name!=`string`||e.name.length>48||typeof e.self!=`boolean`||e.score!==null&&!X(e.score))||new Set(t.map(e=>e.seat)).size!==t.length)return null;let n=t.filter(e=>e.self);if(n.length!==1||n[0].score!==e.score)return null}return n&&(!Array.isArray(n.rows)||n.rows.length<2||n.rows.length>6||!Array.isArray(n.winners)||n.winners.some(e=>!gt.test(e))||n.rows.some(e=>!gt.test(e?.id)||typeof e.name!=`string`||e.score!==null&&!X(e.score)))?null:e},Tt=({transport:e,kind:t,code:n,creator:r,soloBots:i=0,onChange:a=()=>{},commitAttempt:o=()=>!1,now:s=_t,randomToken:c=St,computeProof:l=xt,every:ee=setInterval,stopEvery:te=clearInterval})=>{let u=c(),d=!1,f={phase:`waiting`,creator:r,solo:i>0,attemptConfirmed:!1,canAddBot:!1,people:[],seats:[],ready:0,canStart:!1,frame:null,error:``,code:n,me:u,offset:null},p=null,m=new Map,h=null,g=null,_=null,v=Array.from({length:Math.max(0,Math.min(i,et(t)-1))},(e,t)=>Xe(c(),t)),y=0,b=!1,x=new Map,S=null,C=null,w=!1,T=null,E=null,ne=null,D=null,O=new Set,k=e=>{d||(f={...f,...e},a(f))},A=()=>{T!==null&&te(T),T=null},j=t=>{f.phase!==`finished`&&f.phase!==`error`&&(A(),k({phase:`error`,error:t}),Promise.resolve(e.leave()).catch(()=>{}))},M=(t,n={},r)=>{if(d)return;let i=JSON.stringify({v:lt,type:t,...n});i.length>ft||Promise.resolve(e.send({data:i,to:r})).catch(()=>{})},N=(e,t=!1)=>M(`hello`,{nonce:u,creator:r,reply:t,proof:E},e),P=()=>new Map((p?.players??[]).map(e=>[e.id,e.name])),F=()=>[...m.entries()].filter(([e])=>P().has(e)),I=()=>F().filter(([,e])=>e.ready),L=()=>p&&tt(t,p.players.length+v.length+1)&&I().length===p.players.length,R=()=>{if(_||f.frame||f.phase===`error`)return;let e=[{name:p?.localName||`You`,bot:!1,self:!0,ready:!0},...[...P().entries()].map(([e,t])=>({name:t,bot:!1,ready:!!m.get(e)?.ready})),...v.map(e=>({name:e.name,bot:!0,ready:!0}))],n=e.map(e=>e.name);k({people:n,seats:e,ready:r?1+I().length+v.length:1,canStart:r&&L()&&!w,canAddBot:r&&t===`group`&&!!p&&n.length<et(t)&&!w})},z=()=>{!f.canAddBot||d||_||w||(v=[...v,Xe(c(),v.length)],R())},B=(e,t)=>{g=e,k({phase:e.results?`finished`:`play`,frame:e,offset:t,attemptConfirmed:b})},V=()=>{let e=s();if(e>=_.startAt&&!b){if(!tt(t,[..._.players.values()].filter(e=>!e.left).length)){j(`Not enough players reached the shared start. No attempt was used.`);return}if(e>=_.endAt||!o(_.problem.id)){j(`No attempt could be used. This match won’t start.`);return}b=!0}_=rt(_,e);let n=ct(_,u,e);B(n,0);for(let[t,n]of F()){let r=ct(_,n.nonce,e);!r||_.finished&&O.has(n.nonce)||M(`frame`,{frame:r},t)}_.finished&&(D??=e,(!F().some(([,e])=>_.players.has(e.nonce)&&!O.has(e.nonce))||e-D>=pt)&&A())},H=async()=>{if(!r||d||w||_||!L())return;w=!0;let n=I().map(([e,t])=>({id:t.nonce,name:P().get(e)})),i=n.map(e=>e.id).sort().join(`|`);R();try{let r=await e.seal();if(d)return;if(!r||!Array.isArray(r.players)){j(`Game Center couldn’t confirm who was in the room.`);return}ie(r);let a=I().map(([,e])=>e.nonce).sort().join(`|`);if(!L()||a!==i){j(`The room changed before the round. Share a new code to try again.`);return}if(_=nt({kind:t,seed:c(),startAt:s()+$e,players:[{id:u,name:p.localName||`Host`},...n,...v]}),!_){j(`Game Center couldn’t lock this room.`);return}V()}catch{j(`Game Center couldn’t start the match.`)}finally{w=!1,_||R()}},U=()=>{!h||C||S&&s()-S.sent<500||(S={nonce:c(),sent:s()},M(`ping`,{nonce:S.nonce},h))},re=()=>{let e=F().filter(([,e])=>e.creator);e.length>+!r?j(`This code has more than one host. Create a new code.`):!r&&e.length&&(h=e[0][0],U())},ie=e=>{if(d||f.phase===`finished`||f.phase===`error`||!e?.localPlayerId||!Array.isArray(e.players))return;let n=p;p=e,_||(v=v.slice(0,Math.max(0,et(t)-1-e.players.length)));let i=P();(!n||n.players.length!==e.players.length||e.players.some(e=>!n.players.some(t=>t.id===e.id)))&&(ne=s()+ht);for(let[e,t]of m)i.has(e)||(m.delete(e),_&&=at(_,t.nonce));if(!r&&h&&!i.has(h))j(`The host disconnected. This round has no result.`);else{for(let e of i.keys())n?.players.some(t=>t.id===e)&&m.has(e)||N(e);R()}},ae=({from:n,data:i}={})=>{if(d||f.phase===`error`||typeof i!=`string`||i.length>ft||!P().has(n))return;let a;try{a=JSON.parse(i)}catch{return}if(!a||a.v!==lt||f.phase===`finished`&&a.type!==(r?`finished-ack`:`frame`))return;if(a.type===`hello`){if(!E||a.proof!==E||_||f.frame||typeof a.creator!=`boolean`||!gt.test(a.nonce)||a.nonce===u||[...m.entries()].some(([e,t])=>e!==n&&t.nonce===a.nonce))return;let e=m.get(n);if(e&&(e.nonce!==a.nonce||e.creator!==a.creator))return;e||m.set(n,{nonce:a.nonce,creator:a.creator,ready:!1}),a.reply||N(n,!0),re(),R();return}let c=m.get(n);if(c){if(r){if(_?.finished&&a.type===`finished-ack`&&a.problem===_.problem.id){O.add(c.nonce);return}a.type===`ping`&&gt.test(a.nonce)&&M(`pong`,{nonce:a.nonce,time:s()},n),a.type===`ready`&&!_&&!c.creator&&(c.ready||(ne=s()+ht),c.ready=!0,R(),t===`duel`&&H()),a.type===`tap`&&_&&(_=it(_,c.nonce,a,s()))}else if(n===h&&c.creator){if(a.type===`pong`&&S&&a.nonce===S.nonce&&Ct(a.time)){let e=s(),t=e-S.sent;t>=0&&t<=2e3&&(C=a.time-(S.sent+e)/2,M(`ready`,{},h))}if(a.type===`frame`&&C!==null){let t=wt(a.frame);if(!t||g&&(g.startAt!==t.startAt||g.problem.id!==t.problem.id||g.hostNow>t.hostNow||g.peak>t.peak||g.score>t.score||g.remaining<t.remaining))return;if(t.results){if(g?.results){M(`finished-ack`,{problem:g.problem.id},h);return}if(!st(t.results,t.problem.id,u,x)){j(`The final scores couldn’t be verified.`);return}}if(!b&&t.hostNow>=t.startAt){if(t.results||s()+C>=t.endAt||!o(t.problem.id)){j(`No attempt could be used. You did not enter this match.`);return}b=!0}g||Promise.resolve(e.seal()).catch(()=>{}),B(t,C),t.results&&(M(`finished-ack`,{problem:t.problem.id},h),A())}}}},oe=()=>{if(!(d||f.phase===`error`)){if(_)V();else if(g&&!g.results&&C!==null&&s()+C>g.endAt+mt)j(`The final result didn’t arrive from the host.`);else if(!f.frame){if(ne!==null&&s()>=ne){j(`This room waited too long to start. Share a new code to try again.`);return}for(let e of P().keys())m.has(e)||N(e);U(),!r&&C!==null&&h&&M(`ready`,{},h)}}};return{connect:async()=>{k({});try{if(E=await l(n),d)return;let r=await e.connect({kind:t,partyCode:n,onRoster:ie,onPacket:ae,onFailure:()=>j(`The Game Center match disconnected.`)});if(d)return;ie(r),f.phase!==`error`&&(T=ee(oe,250)),i>0&&H()}catch{j(`Couldn’t connect to Game Center. Try the code again.`)}},close:()=>{d=!0,A(),Promise.resolve(e.leave()).catch(()=>{})},action:e=>{if(d||f.phase!==`play`||!b||!f.frame?.choices.some(t=>t.id===e&&t.enabled&&t.affordable))return;let t=s(),n=t+(r?0:C??0);n<f.frame.startAt||n>=f.frame.endAt||(r&&_?_=it(_,u,{id:e,seq:++y},t):h&&y<1e3&&(x.set(++y,e),M(`tap`,{id:e,seq:y},h)))},start:H,addBot:z}},Z=P(),Et=W.section`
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

  ${e=>e.$deck&&w`
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
  `}

  ${e=>e.$round&&w`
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
`,Dt=W.header`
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
`,Ot=t`
  50% { box-shadow: inset 0 0 0 2px currentColor; }
`,kt=W.section`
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
`,At=W.progress`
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
`,jt=W.div`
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
`;function Mt({$remaining:e=0}){return(0,Z.jsx)(jt,{"aria-hidden":`true`,children:Array.from({length:10},(t,n)=>(0,Z.jsx)(`span`,{"data-remaining":n<e},n))})}var Nt=W.div`
  ${e=>e.$intro&&w`
    && { grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); }
  `}

  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr));
  gap: .48rem;
  min-width: 0;
  ${e=>e.$modes&&w`grid-template-columns: repeat(${e.$modes}, minmax(0, 1fr));`}
  &[data-variant='factory'] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  &[data-variant='factory'] > button { text-align: start; }
  @media (min-width: 680px) {
    &[data-variant='factory'] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
`,Pt=w`
  min-width: 0;
  min-height: 44px;
  border-radius: .62rem;
  color: var(--mt-text);
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,Q=W.button`
  ${e=>e.$quiet&&w`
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
`,Ft=W.div`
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
`,It=W.input`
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
`,$=W.p`
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,Lt=W(Ft)`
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
`,Rt=W.section`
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
`,zt=W(A)`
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
`,Bt=W.div`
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
`,Vt=W.div`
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
`,Ht=W.ul`
  display: grid;
  list-style: none;
  gap: .36rem;
  margin: 0;
  padding: 0;
  min-width: 0;
`,Ut=W.li`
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
`,Wt=W.dialog`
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
`,Gt=W.header`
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

`,Kt=W.ul`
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
`,qt=W.div`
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
`,Jt=()=>({wall:Date.now(),mono:performance.now(),last:0}),Yt=e=>(e.last=Math.max(e.last,performance.now()-e.mono,Date.now()-e.wall),e.last),Xt=e=>{let t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`};function Zt({attempts:e}){if(!e)return(0,Z.jsx)($,{children:`Checking your attempts…`});let{balance:t,nextAt:n,observedAt:r}=e,i=n===null?null:Math.max(0,n-r),a=i===null?0:Math.max(0,1-i/ze);return(0,Z.jsxs)(Bt,{role:`group`,"aria-label":`Attempt bank`,children:[(0,Z.jsxs)(`div`,{className:`attempt-line`,children:[(0,Z.jsx)(`span`,{children:`Attempts`}),(0,Z.jsxs)(`strong`,{children:[t,` of `,10]})]}),(0,Z.jsx)(`div`,{className:`attempt-slots`,"aria-hidden":`true`,children:Array.from({length:10},(e,n)=>(0,Z.jsx)(`span`,{"data-filled":n<t,style:{"--attempt-fill":`${n<t?100:n===t?a*100:0}%`}},n))}),i!==null&&(0,Z.jsxs)(`p`,{children:[`Next attempt in `,(0,Z.jsx)(`span`,{children:Xt(i)})]})]})}var Qt=(e,t)=>t===`bytes`?U(e):new Intl.NumberFormat(void 0,{notation:e>=1e6?`compact`:`standard`,maximumFractionDigits:2}).format(e),$t=(e,t)=>`${e.toLocaleString()}${t.measure===`bytes`?` bits`:``}`;function en({active:e,children:t}){let n=(0,K.useRef)(null);return(0,K.useLayoutEffect)(()=>{if(!e)return;let t=n.current;return t?.showModal(),()=>{t?.open&&t.close()}},[e]),e?(0,Z.jsx)(Wt,{ref:n,"aria-label":`Active Min It round`,onCancel:e=>e.preventDefault(),children:t}):t}var tn=`tens_min_it_intro`,nn=()=>{try{return window.localStorage.getItem(tn)}catch{return null}};function rn({onPlay:e,onSkip:t}){return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(Dt,{children:[(0,Z.jsx)(`h2`,{children:`Minute to Win It`}),(0,Z.jsx)(`p`,{children:`One free solo round.`})]}),(0,Z.jsxs)(Kt,{"aria-label":`Min It format`,children:[(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,Z.jsx)(`strong`,{children:`One goal`})]}),(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`⏱`}),(0,Z.jsx)(`strong`,{children:`60 seconds`})]}),(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`✦`}),(0,Z.jsx)(`strong`,{children:`10 taps`})]})]}),(0,Z.jsxs)(Nt,{$intro:!0,children:[(0,Z.jsx)(Q,{$primary:!0,onClick:e,children:`Play free round`}),(0,Z.jsx)(Q,{$quiet:!0,onClick:t,children:`Not now`})]})]})}function an({mode:e}){return(0,Z.jsx)(`svg`,{className:`mode-glyph`,"aria-hidden":`true`,viewBox:`0 0 36 28`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.55`,strokeLinecap:`round`,strokeLinejoin:`round`,children:e===`duel`?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`m6 5 4 1 15 15-2 2L8 8 6 5Zm16 14 5-5m-2 7 4 4M30 5l-4 1-6 6m-5 5-4 4 2 2 4-4m-8-5 5 5m-3 2-4 4`}),(0,Z.jsx)(`path`,{d:`M17 5h2M5 13v2m26-2v2`,opacity:`.55`})]}):e===`group`?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`m18 5-8 14m8-14 8 14M10 19h16`,opacity:`.55`}),(0,Z.jsx)(`circle`,{cx:`18`,cy:`6`,r:`4`}),(0,Z.jsx)(`circle`,{cx:`9`,cy:`20`,r:`4`}),(0,Z.jsx)(`circle`,{cx:`27`,cy:`20`,r:`4`})]}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`rect`,{x:`7`,y:`8`,width:`22`,height:`15`,rx:`4`}),(0,Z.jsx)(`path`,{d:`M18 3v5m-14 6v4m28-4v4m-20-3h2m8 0h2m-9 4h6`})]})})}var on=e=>e.costUnit?`${Qt(e.cost,`count`)} ${e.costUnit}`:U(e.cost);function sn({choices:e,factory:t,locked:n,onTap:r}){let a=re(),o=new Map(e.map(e=>[e.id,e])),s=o.get(`accelerate`),c=e=>({"aria-label":e.label,"aria-description":`${e.description} Cost: ${on(e)}.`,title:e.description,disabled:n||!e.enabled||!e.affordable,onClick:()=>r(e.id),type:`button`});return(0,Z.jsxs)(qt,{role:`group`,"aria-label":`Tournament actions`,children:[s&&(0,Z.jsxs)(I,{children:[(0,Z.jsxs)(T,{children:[(0,Z.jsx)(`h2`,{children:`Accelerate`}),(0,Z.jsxs)(C,{children:[`Level `,t.accelerateLevel]})]}),(0,Z.jsxs)(A,{"data-minute-accelerate":!0,...c(s),color:s.affordable?`#3b82f6`:`darkgrey`,children:[(0,Z.jsx)(B,{"aria-hidden":`true`,children:`🌐 `}),(0,Z.jsx)(ae,{children:on(s)})]})]}),(0,Z.jsx)(ue,{"aria-label":`Factory generators`,children:t.tiers.map((e,t)=>{let n=f[t],r=o.get(`speed:${e.id}`),s=o.get(e.id);return(0,Z.jsxs)(G,{$accent:a.tierAccents[t%a.tierAccents.length],"aria-label":`${n.name} layer`,children:[(0,Z.jsxs)(te,{children:[(0,Z.jsx)(x,{children:(0,Z.jsx)(le,{children:n.symbol})}),(0,Z.jsx)(_,{title:`Owned`,children:Qt(e.owned,`count`)})]}),r&&(0,Z.jsx)(i,{...c(r),variant:`success`,children:(0,Z.jsxs)(y,{children:[`⚡ `,on(r)]})}),s&&(0,Z.jsxs)(v,{...c(s),variant:`plain`,$progress:e.progress,children:[(0,Z.jsxs)(ie,{children:[`🛒 `,e.levels]}),(0,Z.jsx)(z,{children:on(s)})]})]},e.id)})}),e.some(e=>e.id.startsWith(`one:`))&&(0,Z.jsx)(Nt,{children:e.filter(e=>e.id.startsWith(`one:`)).map(e=>(0,Z.jsxs)(A,{"data-minute-single":!0,...c(e),variant:`plain`,children:[(0,Z.jsx)(B,{children:e.label}),(0,Z.jsx)(ae,{children:on(e)})]},e.id))})]})}function cn({rows:e,objective:t}){let n=[...e].sort((e,t)=>(t.score??-1)-(e.score??-1)||e.seat-t.seat);return(0,Z.jsx)(`ol`,{className:`live-scores`,role:`list`,"aria-label":`Live scores`,children:n.map(e=>{let r=e.score==null?null:Qt(e.score,t.measure),i=r==null?null:1+n.filter(t=>t.score!=null&&t.score>e.score).length,a=i!=null&&n.some(t=>t.seat!==e.seat&&t.score===e.score),o=r!=null&&n.some(n=>n.score!=null&&n.score!==e.score&&Qt(n.score,t.measure)===r),s=e.self?`You`:e.name||`Player ${e.seat+1}`;return(0,Z.jsxs)(`li`,{"data-self":e.self||void 0,children:[(0,Z.jsx)(`span`,{className:`live-place`,"aria-label":i==null?void 0:a?`Tied for place ${i}`:`Place ${i}`,children:i==null?`·`:a?`=${i}`:i}),(0,Z.jsx)(`span`,{className:`live-name`,title:s,children:s}),r==null?(0,Z.jsx)(`span`,{className:`live-left`,children:`Left match`}):(0,Z.jsxs)(`strong`,{title:$t(e.score,t),children:[o?`≈`:``,r]})]},e.seat)})})}function ln({seed:e,balance:t,score:n,objective:r,remaining:i,choices:a,factory:o,timeLeft:s,prepMs:c=0,waiting:l,eventHaptics:ee,onTap:te,onExitPrep:u,opponentScore:d,liveScores:f}){let _=c>0,v=Math.ceil(s/1e3),y=!!(a&&!_&&!l&&v>0),b=y&&v<=10,x=y?f??(Number.isFinite(d)?[{seat:0,self:!0,score:n},{seat:1,self:!1,name:`Best opponent`,score:d}]:null):null,C=Qt(n,r.measure),w=(0,Z.jsxs)(`span`,{className:`seed-multiplier`,"aria-label":`${e.name}: ${e.production} times production`,title:`${e.name}: ×${e.production} production`,children:[`×`,e.production]}),T=(0,K.useRef)(null);(0,K.useEffect)(()=>{y?T.current!==v&&(T.current=v,ee&&!document.hidden&&g(fe(v))):T.current=null},[y,v,ee]);let E=h(t),k=p(t);return(0,Z.jsxs)(Z.Fragment,{children:[_&&u?(0,Z.jsxs)(`div`,{className:`round-heading`,children:[(0,Z.jsx)(m,{children:`Min It`}),(0,Z.jsx)(Q,{type:`button`,$quiet:!0,onClick:u,children:`Exit countdown`})]}):(0,Z.jsx)(m,{children:`Min It`}),a&&(0,Z.jsx)(Z.Fragment,{children:(0,Z.jsxs)(H,{$raised:!0,"aria-label":`Factory balance`,role:`group`,style:x?{"--minute-balance-size":`1.25rem`}:void 0,children:[(0,Z.jsxs)(ne,{children:[(0,Z.jsx)(D,{style:x?{fontSize:`var(--minute-balance-size)`,lineHeight:1.2}:void 0,children:E}),E!==k&&(0,Z.jsx)(O,{"aria-label":`balance in bits: ${k}`,children:k})]}),(0,Z.jsx)(se,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>(0,Z.jsx)(S,{children:(0,Z.jsx)(N,{$fraction:Math.min(1,Math.max(0,o.balanceProgress*8-t))})},t))})]})}),a?(0,Z.jsxs)(kt,{"aria-label":`Round status`,"data-preparing":_,"data-competing":x||void 0,children:[(0,Z.jsxs)(`div`,{"data-stat":`clock`,"data-urgent":b||void 0,children:[x?(0,Z.jsxs)(`h2`,{children:[`Goal: `,r.label]}):(0,Z.jsx)(`span`,{className:`stat-label`,children:_?`Starts in`:`Time left`}),(0,Z.jsx)(`strong`,{role:`timer`,"aria-label":_?`Preparation countdown`:`Time left`,children:_?Math.ceil(c/1e3):Xt(s)}),(0,Z.jsx)(At,{$urgent:b,value:_?Math.min(c,ge):s,max:_?ge:q,"aria-label":_?`Preparation time remaining`:`Round time remaining`})]}),(0,Z.jsx)(`div`,{"data-stat":`peak`,children:x?(0,Z.jsx)(cn,{rows:x,objective:r}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`h2`,{children:[`Goal: `,r.label]}),(0,Z.jsxs)(`div`,{className:`score-line`,children:[(0,Z.jsxs)(`span`,{className:`score-value`,children:[(0,Z.jsx)(`span`,{className:`stat-label`,children:`Score`}),(0,Z.jsx)(`strong`,{children:C})]}),w]})]})}),(0,Z.jsxs)(`div`,{"data-stat":`taps`,children:[(0,Z.jsxs)(`span`,{className:`tap-label`,children:[(0,Z.jsx)(`strong`,{children:i}),` `,(0,Z.jsx)(`span`,{children:`taps left`})]}),(0,Z.jsx)(Mt,{$remaining:i})]})]}):(0,Z.jsx)(Gt,{children:(0,Z.jsx)(`div`,{className:`round-objective`,children:(0,Z.jsxs)(`h2`,{children:[`Goal: `,r.label]})})}),a&&(0,Z.jsxs)(Z.Fragment,{children:[l&&!_&&(0,Z.jsx)($,{role:`status`,children:`Starting together…`}),(0,Z.jsx)(sn,{choices:a,factory:o,locked:_||l||s===0,onTap:te})]})]})}function un({allowFriends:e=!1,allowPractice:t=!1,allowBots:n=!1,eventHaptics:r=!1,onRoundActive:i}){let a=e&&ee,o=a||n,[s,c]=(0,K.useState)(null),[te,u]=(0,K.useState)(nn),[d,f]=(0,K.useState)(!1),p=(a||t||n)&&te!==`seen`&&te!==`played`,m=(a||t||n)&&te!==`played`,h=(0,K.useCallback)(e=>{u(e);try{window.localStorage.setItem(tn,e)}catch{}},[]),[_,v]=(0,K.useState)(0),[y,b]=(0,K.useState)(0),[x,S]=(0,K.useState)(null),[C,w]=(0,K.useState)(null),[T,E]=(0,K.useState)(``),[ne,D]=(0,K.useState)(``),O=(0,K.useRef)(null),k=(0,K.useRef)(null),A=(0,K.useRef)(null),M=(0,K.useRef)(null),N=(0,K.useCallback)(()=>M.current?Math.round(M.current.wall+performance.now()-M.current.monotonic):NaN,[]),P=(0,K.useCallback)(()=>{let e=N(),t=qe(window.localStorage,e);return S(n=>t?.nextAt===null&&n?.nextAt===null?n:t&&{...t,observedAt:e}),t},[N]),F=!C&&!s,I=F&&!p,L=C?.phase===`finished`,z=!!s?.finished,B=C?.frame,V=!(!s||s.finished),H=s?.startedAt,U=C?.phase===`play`,re=V||U||z||L;(0,K.useLayoutEffect)(()=>(i?.(re),()=>i?.(!1)),[re,i]),(0,K.useEffect)(()=>()=>k.current?.close(),[]),(0,K.useEffect)(()=>{if(!V)return;let e=()=>{let e=O.current;if(!e)return;let t=Yt(e);e.freePending&&t>=H&&(e.freePending=!1,h(`played`)),v(t),c(e=>je(e,t))},t=setInterval(e,125);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[V,H,h]),(0,K.useEffect)(()=>{if(!U)return;let e=()=>b(performance.timeOrigin+performance.now());e();let t=setInterval(e,125);return()=>clearInterval(t)},[U]),(0,K.useEffect)(()=>{(z||L)&&A.current?.focus()},[z,L]);let ie=L&&B?.results?pe(B.results,C.me):null,ae=z||L&&!!B?.results;(0,K.useEffect)(()=>{ae&&r&&!document.hidden&&g(me(ie))},[ae]),(0,K.useEffect)(()=>{if(!o)return;let e=!1,t=!1,n=async()=>{if(!t){t=!0;try{let t=await R();if(e||!t.ok)return;M.current={wall:t.serverNowMs,monotonic:performance.now()},P()}finally{t=!1}}};n();let r=setInterval(n,6e4),i=()=>{document.hidden||n()};return document.addEventListener(`visibilitychange`,i),()=>{e=!0,clearInterval(r),document.removeEventListener(`visibilitychange`,i)}},[o,P]),(0,K.useEffect)(()=>{if(!o||!I)return;let e=()=>{document.hidden||P()};e();let t=setInterval(e,1e3);return()=>clearInterval(t)},[o,I,P]);let oe=(e=!1)=>{if(e?!m:!t)return;let n=ke(Te(Date.now()),ge);O.current={...Jt(),freePending:e},v(0),f(e),c(n)},W=e=>{let t=Yt(O.current);v(t),c(n=>Le(n,e,t))},se=(e,t,r,i=!1)=>{if((i?!n:!a)||k.current)return;if(D(``),!P()?.balance){D(`No attempt is available right now.`);return}let o=Tt({transport:i?j():l(),kind:e,code:t,creator:r,soloBots:+!!i,onChange:w,commitAttempt:e=>{let t=Je(window.localStorage,e,N());return P(),t}});k.current=o,o.connect()},G=()=>{k.current?.close(),k.current=null,w(null),O.current=null,c(null),D(``)},ce=()=>{O.current&&Yt(O.current)<H&&G()},le=()=>{C?.solo&&B&&Math.max(B.hostNow,performance.timeOrigin+performance.now())<B.startAt&&G()},ue=()=>{k.current&&G(),se(`duel`,yt(`duel`),!0,!0)},de=e=>{e.preventDefault();let t=bt(T);t?se(t.kind,t.code,!1):D(`Enter the duel or group code your friend shared.`)},fe=async()=>{try{await navigator.clipboard.writeText(C.code),D(`Code copied.`)}catch{D(`Select and copy the code to share it.`)}},he=B?Math.max(B.hostNow,(y||performance.timeOrigin+performance.now())+(C.offset??0)):null,_e=B?Math.max(0,Math.min(q,B.endAt-he)):q,J=B?.results,ve=J?.winners.length?J.winners.length>1?J.winners.includes(C.me)?`You tied for first`:`Tie for first`:J.winners.includes(C.me)?`You won`:`${J.rows[0]?.name} wins`:`No winner`;return(0,Z.jsx)(en,{active:re,children:(0,Z.jsxs)(Et,{"aria-label":`Min It`,$deck:I,$round:!!(s||B&&C.phase!==`error`),children:[F&&p&&(0,Z.jsx)(rn,{onPlay:()=>oe(!0),onSkip:()=>h(`seen`)}),I&&(0,Z.jsxs)(Lt,{children:[(0,Z.jsxs)(Dt,{$compact:!0,className:`deck-hud`,children:[(0,Z.jsxs)(`div`,{className:`deck-heading`,children:[(0,Z.jsx)(`h2`,{children:`Minute to Win It`}),(0,Z.jsxs)(`p`,{className:`rules`,children:[(0,Z.jsx)(`span`,{children:`60s`}),(0,Z.jsx)(`span`,{children:`10 taps`})]})]}),o&&(0,Z.jsx)(Zt,{attempts:x})]}),(a||n)&&(0,Z.jsxs)(Rt,{"aria-label":`Match`,children:[(0,Z.jsxs)(`h3`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`⚔`}),` Match`]}),(0,Z.jsxs)(Nt,{$modes:(a?2:0)+Number(n),children:[a&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(zt,{"data-mode":`duel`,"aria-label":`Host a duel`,variant:`info`,disabled:!x?.balance,onClick:()=>se(`duel`,yt(`duel`),!0),children:[(0,Z.jsx)(an,{mode:`duel`}),(0,Z.jsxs)(`span`,{className:`key-face`,children:[`Duel`,(0,Z.jsx)(`small`,{"aria-hidden":`true`,children:`1 vs 1`})]})]}),(0,Z.jsxs)(zt,{"data-mode":`group`,"aria-label":`Host a group`,variant:`smart`,disabled:!x?.balance,onClick:()=>se(`group`,yt(`group`),!0),children:[(0,Z.jsx)(an,{mode:`group`}),(0,Z.jsxs)(`span`,{className:`key-face`,children:[`Group`,(0,Z.jsx)(`small`,{"aria-hidden":`true`,children:`2–6 players`})]})]})]}),n&&(0,Z.jsxs)(zt,{"data-mode":`bot`,"aria-label":`Play a bot`,variant:`primary`,disabled:!x?.balance,onClick:ue,children:[(0,Z.jsx)(an,{mode:`bot`}),(0,Z.jsxs)(`span`,{className:`key-face`,children:[`Bot`,(0,Z.jsx)(`small`,{"aria-hidden":`true`,children:`vs CPU`})]})]})]}),a?(0,Z.jsxs)(`form`,{onSubmit:de,children:[(0,Z.jsx)(`label`,{htmlFor:`minute-code`,children:`Friend’s room code`}),(0,Z.jsx)(It,{id:`minute-code`,value:T,onChange:e=>E(e.target.value),maxLength:10,autoCorrect:`off`,autoCapitalize:`characters`,spellCheck:`false`,placeholder:`D-XXXXXXXX`}),(0,Z.jsx)(zt,{variant:`primary`,type:`submit`,disabled:!x?.balance,children:`Join friends`})]}):(0,Z.jsx)($,{children:`Friends matches need Game Center.`})]}),(m||t)&&(0,Z.jsxs)(Rt,{$quiet:!0,"aria-label":`Solo`,children:[(0,Z.jsxs)(`h3`,{children:[(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`▷`}),` Solo`]}),(0,Z.jsxs)(Nt,{children:[m&&(0,Z.jsx)(zt,{variant:`primary`,onClick:()=>oe(!0),children:`Play free round`}),t&&(0,Z.jsx)(zt,{variant:m?`neutral`:`primary`,onClick:()=>oe(),children:`Start practice`})]})]}),!a&&!n&&(0,Z.jsx)($,{children:`Practice preview. Live matches are not available in this build.`})]}),C?.phase===`waiting`&&(0,Z.jsxs)(Ft,{children:[C.solo?(0,Z.jsx)(`p`,{children:`Setting up a bot duel…`}):(0,Z.jsx)(Z.Fragment,{children:(0,Z.jsxs)(Vt,{children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`small`,{children:`Private room code`}),(0,Z.jsx)(`code`,{children:C.code})]}),(0,Z.jsx)(Q,{onClick:fe,children:`Copy code`})]})}),(0,Z.jsxs)($,{role:`status`,children:[C.people.length||1,` connected · `,C.code.startsWith(`D`)?`Duel starts when both players are ready`:`Group · 2–6 friends`]}),(0,Z.jsx)(Ht,{"aria-label":`Connected players`,children:C.seats.map((e,t)=>(0,Z.jsxs)(Ut,{children:[(0,Z.jsx)(`span`,{"data-seat-avatar":!0,"aria-hidden":`true`,children:e.bot?`◆`:e.name.trim().slice(0,1).toUpperCase()||`•`}),(0,Z.jsx)(`span`,{children:e.self?`You`:e.name}),(0,Z.jsx)(`span`,{"data-seat-status":e.bot?`bot`:e.ready?`ready`:`waiting`,children:e.bot?`Bot`:e.ready?`Ready`:`Connected`})]},t))}),(0,Z.jsxs)(Nt,{children:[C.creator&&C.code.startsWith(`G`)&&(0,Z.jsx)(Q,{$primary:!0,disabled:!C.canStart,onClick:()=>k.current.start(),children:`Start group`}),C.canAddBot&&(0,Z.jsx)(Q,{onClick:()=>k.current.addBot(),children:`Add a bot`}),n&&!C.solo&&C.people.length<=1&&(0,Z.jsx)(Q,{onClick:ue,children:`Play a bot instead`}),(0,Z.jsx)(Q,{onClick:G,children:`Leave room`})]})]}),C?.phase===`error`&&(0,Z.jsxs)(Ft,{children:[(0,Z.jsx)(`p`,{role:`alert`,children:C.error}),(0,Z.jsx)(Q,{onClick:G,children:`Back to Min It`})]}),B&&C.phase!==`error`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(ln,{eventHaptics:r,seed:B.problem,balance:B.balance,score:B.score,objective:B.problem.objective,remaining:B.remaining,timeLeft:_e,choices:L?null:B.choices,factory:B.factory,prepMs:Math.max(0,B.startAt-he),waiting:!C.attemptConfirmed||he<B.startAt,opponentScore:B.opponentScore,liveScores:B.liveScores,onTap:e=>k.current?.action(e),onExitPrep:C.solo&&U?le:void 0}),L&&J&&(0,Z.jsxs)(Ft,{children:[(0,Z.jsx)(`h3`,{tabIndex:-1,ref:A,children:ve}),(0,Z.jsx)(`ol`,{"aria-label":`Match results`,children:J.rows.map(e=>(0,Z.jsxs)(`li`,{children:[e.id===C.me?`You`:e.name,`: `,e.score==null?`Forfeit`:(0,Z.jsx)(`span`,{title:$t(e.score,B.problem.objective),children:Qt(e.score,B.problem.objective.measure)})]},e.id))}),(0,Z.jsx)(Q,{$primary:!0,onClick:G,children:`Back to Min It`})]})]}),s&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(ln,{eventHaptics:r,seed:s.problem.profile,balance:s.game.resources.base,score:s.score,objective:s.problem.objective,remaining:s.remaining,factory:Me(s),prepMs:Math.max(0,s.startedAt-_),timeLeft:Ae(s,_),choices:V?Ie(s):null,onTap:W,onExitPrep:V?ce:void 0}),z&&(0,Z.jsxs)(Ft,{children:[(0,Z.jsx)($,{tabIndex:-1,ref:A,children:`Round complete`}),(0,Z.jsxs)(`p`,{children:[d?`Free round score:`:`Practice score:`,` `,(0,Z.jsx)(`strong`,{children:Qt(s.score,s.problem.objective.measure)})]}),(0,Z.jsx)(Q,{$primary:!0,onClick:G,children:`Back to Min It`})]})]}),(0,Z.jsx)($,{"aria-live":`polite`,role:`status`,children:ne})]})})}function dn({game:e,allowBots:t,eventHaptics:n,onRoundChange:r}){return(0,Z.jsxs)(de,{children:[(0,Z.jsx)(o,{title:`Min It`}),(0,Z.jsx)(un,{allowFriends:!e.devModeActive,allowPractice:!1,allowBots:t,eventHaptics:n,onRoundActive:r},`${e.savesMeta?.activeSlotId}:${e.devModeActive}`)]})}export{dn as default};