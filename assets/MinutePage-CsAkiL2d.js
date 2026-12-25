import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$r as t,Ar as n,C as r,Ci as i,D as a,E as o,Fr as s,Ir as c,It as l,Kn as u,Lt as ee,O as d,Rt as te,S as f,T as p,Vn as m,Z as h,Zn as g,_,_a as v,a as y,b,bi as x,d as S,dn as C,f as w,fn as T,g as ne,ga as E,gr as D,h as O,i as re,k,m as ie,ma as A,na as ae,nn as j,oi as M,p as N,pa as P,pn as oe,r as F,s as I,si as L,ti as R,tt as z,u as B,ua as V,v as se,va as H,vi as ce,vn as le,w as U,x as W,xi as G,xr as ue,y as de,yi as fe,yn as K}from"./index-B9KykWVQ.js";import{n as pe}from"./ChallengesPage-CvU_GCYw.js";var q=e(H(),1),me=e=>!Number.isInteger(e)||e<1||e>60?null:e===60?`start`:e>10?`tap`:e%2==0?`light`:`medium`,he=(e,t)=>e.winners.length?e.winners.includes(t)?e.winners.length>1?`tie`:`win`:`loss`:`none`,ge=e=>e===`none`?null:e===`loss`||e===`tie`?e:`win`,_e=1,ve=1e4,J=6e4,ye=864e5,be=252e5,Y=V.slice(0,5),xe={id:`accelerate`,label:`Accelerate`,description:`Make every generator deliver faster.`,type:`clock`},Se=e=>{let t=Y.slice(0,e.profile.units.length),n=t.map(e=>({id:e.id,tier:e,type:`block`,label:`Buy ${e.symbol}`,description:`Buy the rest of this level.`})),r=t.map(e=>({id:`speed:${e.id}`,tier:e,type:`speed`,label:`${e.symbol} speed`,description:`Spend generators to speed up this tier.`})),i=t.map(e=>({id:`one:${e.id}`,tier:e,type:`single`,label:`+1 ${e.symbol}`,description:`Buy one generator instead of a full level.`}));return[...n,xe,...r,...i].slice(0,10)},Ce=[{name:`Chain reaction`,production:48,clockSpeedPower:1,costMultiplier:1,startBytes:22e5,units:[28,14,1],levels:[2,1,0],progress:[4,2,1],resets:2,clock:2},{name:`Clock rush`,production:32,clockSpeedPower:4,costMultiplier:1,startBytes:65e4,units:[48,15,0],levels:[2,1,0],progress:[3,5,0],resets:1,clock:3,overclock:5},{name:`Bulk order`,production:56,clockSpeedPower:2,costMultiplier:.125,startBytes:12e7,units:[40,16,6,0],levels:[3,1,0,0],progress:[4,5,6,0],resets:3,clock:3},{name:`Heavy output`,production:96,clockSpeedPower:1.5,costMultiplier:1,startBytes:35e8,units:[80,38,20,1,0],levels:[4,3,2,0,0],progress:[2,2,3,1,0],resets:4,clock:4,overclock:5}],we=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>16,0x85ebca6b),(t^t>>>13)>>>0},Te=e=>{let t=Math.floor((e-be)/ye)*ye+be;return{day:new Date(t).toISOString().slice(0,10),startAt:t,endAt:t+ye}},Ee=e=>{let t=we(`minute-to-win-it:v${_e}:${e}`),n=Ce[t%Ce.length],r=90+(t>>>9)%21,i=Y.filter((e,t)=>n.units[t+1]>0),a=i[(t>>>3)%i.length],o=[{kind:`balance`,label:`Peak balance`,measure:`bytes`},{kind:`production`,label:`Most Bytes produced`,measure:`bytes`}];return a&&o.push({kind:`tier`,label:`Most ${a.symbol} generators`,measure:`count`,tierId:a.id}),{profile:{...n,startBytes:Math.round(n.startBytes*r/100),units:n.units.map((e,r)=>e+(r<n.units.length-1?(t>>>r*4+5)%Math.max(1,Math.ceil(e/7)):0)),progress:n.progress.map((e,r)=>r<n.progress.length-1?(e+(t>>>r*4+2)%3)%8:e)},objective:o[(t>>>16)%o.length]}},De=e=>{let t=Te(e);return{...t,id:`practice-${t.day}`,...Ee(t.day)}},Oe=e=>({id:`match-v5-${e}`,...Ee(e)}),X=e=>e.resources[ae],ke=({profile:e})=>{let n=le();n.runLevers={production:e.production,costMultiplier:e.costMultiplier,clockSpeedPower:e.clockSpeedPower},n.resources[ae]=e.startBytes*8,n.globalTickspeedMultiplier=e.clock,n.scaleUpCount=e.resets,n.scaleUpTargetTierIndex=Math.min(e.resets,e.units.length-1),e.overclock&&(n.overclockCount=1,n.overclockLastClaimCompletedLevels=e.overclock);for(let[r,i]of Y.slice(0,e.units.length).entries()){let a=t(n);n.purchased[i.id]=e.levels[r]*a+e.progress[r],n.owned[i.id]=Math.max(e.units[r],n.purchased[i.id]),n.resources[i.id]=n.owned[i.id],n.purchaseLevels[i.id]=e.levels[r]+1,n.purchaseLevelProgress[i.id]=e.progress[r],n.scaleUpTierCounts[i.id]=Math.max(0,e.resets-r),n.everUnlockedTierIds[i.id]=!0}if(e.units.at(-1)===0&&e.levels.at(-1)===0){let r=Y[e.units.length-2];n.purchaseLevels[r.id]<3&&(n.purchaseLevels[r.id]=3,n.purchased[r.id]=2*t(n)+n.purchaseLevelProgress[r.id],n.owned[r.id]=Math.max(n.owned[r.id],n.purchased[r.id]),n.resources[r.id]=n.owned[r.id])}return n},Ae=(e,t,n)=>{switch(e.kind){case`tier`:return t.owned[e.tierId]??0;case`production`:return n;default:return X(t)}},je=(e,t)=>{let n=ke(e);return{problem:e,game:n,production:0,score:Ae(e.objective,n,0),startedAt:t,step:0,remaining:10,peak:X(n),finished:!1}},Me=(e,t)=>Math.max(0,Math.min(J,J-(t-e.startedAt))),Ne=(e,t)=>{if(e.finished)return e;let n=Math.floor((J-Me(e,t))/250);if(n<=e.step)return e;let{game:r,peak:i,step:a,score:o,production:s}=e;for(;a<n;){let t=X(r);r=c(.25)(r),s+=Math.max(0,X(r)-t),o=Math.max(o,Ae(e.problem.objective,r,s)),i=Math.max(i,X(r)),a++}return{...e,game:r,peak:i,score:o,production:s,step:a,finished:a===J/250}},Pe=e=>({accelerateLevel:e.game.globalTickspeedMultiplier,balanceProgress:u(X(e.game),m(e.game)),tiers:Y.slice(0,e.problem.profile.units.length).map(n=>({id:n.id,owned:e.game.owned[n.id],levels:e.game.purchaseLevels[n.id]-1,progress:e.game.purchaseLevelProgress[n.id]/t(e.game)*100}))}),Fe=(e,n)=>{if(n.type===`clock`)return g(e);let r=n.tier.id;return n.type===`speed`?ue(e,r,(e.tickspeedLevels[r]??1)+1):D(R(e,r),e.purchaseLevels[r],t(e),e.purchaseLevelProgress[r],n.type===`single`?1:2**53-1)},Ie=(e,t)=>(t.type===`clock`?n(e):s(e)(t.tier))&&(t.type===`speed`?e.owned[t.tier.id]:X(e))>=Fe(e,t),Le=(e,t)=>t.type===`clock`?C(e):t.type===`speed`?T(t.tier.id)(e):oe(t.tier.id,t.type===`single`?1:2**53-1)(e),Re=e=>Se(e.problem).map(t=>({id:t.id,label:t.label,description:t.description,cost:Fe(e.game,t),costUnit:t.type===`speed`?t.tier.symbol:null,affordable:Ie(e.game,t),enabled:!e.finished&&e.remaining>0})),ze=(e,t,n)=>{let r=Ne(e,n),i=Se(r.problem).find(e=>e.id===t);if(n<e.startedAt||r.finished||r.remaining<=0||!i)return r;let a=r.game;if(!Ie(a,i))return r;let o=Le(a,i);return o===a?r:{...r,game:o,remaining:r.remaining-1,score:Math.max(r.score,Ae(r.problem.objective,o,r.production)),peak:Math.max(r.peak,X(a),X(o))}},Be=e=>e.finished&&Number.isFinite(e.score)&&e.score>=0?e.score:null,Ve=[{order:[`tier02`,`accelerate`,`tier01`,`tier03`],openMs:1250,repeatMs:4250,lastMs:38e3},{order:[`accelerate`,`tier03`,`tier01`,`tier02`],openMs:1750,repeatMs:3750,lastMs:34e3},{order:[`tier03`,`tier02`,`tier01`,`accelerate`],openMs:2500,repeatMs:4500,lastMs:48e3}],He=(e,t)=>({id:e,name:`Bot ${t+1}`,bot:!0,botStyle:t%Ve.length}),Ue=e=>({style:e,nextAt:Ve[e].openMs}),We=(e,t)=>{let{run:n,actions:r,seq:i,accepted:a,botState:o}=e,s=Ve[o.style],c=o.nextAt,l=Math.min(t-n.startedAt,J);for(;c<=s.lastMs&&c<=l&&n.remaining>0;){n=Ne(n,n.startedAt+c);let e=Re(n).filter(e=>e.enabled&&e.affordable),t=(n.problem.objective.kind===`tier`&&e.some(e=>e.id===n.problem.objective.tierId)?n.problem.objective.tierId:null)??s.order.find(t=>e.some(e=>e.id===t))??e[0]?.id;if(t){let e=ze(n,t,n.startedAt+c);e.remaining<n.remaining&&(r=[...r,{id:t,at:c,seq:++i}],a++),n=e}c+=s.repeatMs}return{...e,run:Ne(n,t),actions:r,seq:i,accepted:a,botState:{...o,nextAt:c}}},Ge=ve,Ke=e=>e===`duel`?2:6,qe=(e,t)=>(e===`duel`||e===`group`)&&Number.isInteger(t)&&t>=2&&t<=Ke(e),Je=({kind:e,seed:t,startAt:n,players:r})=>{if(!qe(e,r.length)||new Set(r.map(e=>e.id)).size!==r.length)return null;let i=Oe(t);return{kind:e,seed:t,problem:i,startAt:n,endAt:n+J,finished:!1,players:new Map(r.map(({id:e,name:t,bot:r=!1,botStyle:a=0})=>[e,{id:e,name:t,bot:r,botState:r?Ue(a):null,accepted:0,seq:0,actions:[],left:!1,run:je(i,n)}]))}},Ye=(e,t)=>{if(e.finished||t<e.startAt)return e;let n=t>=e.endAt,r=new Map;for(let[n,i]of e.players)r.set(n,i.left?i:i.bot?We(i,t):{...i,run:Ne(i.run,t)});return{...e,players:r,finished:n}},Xe=(e,t,n,r)=>{let i=e.players.get(t);if(!i||i.left||i.bot||e.finished||r<e.startAt||r>=e.endAt||!Number.isSafeInteger(n?.seq)||n.seq<=i.seq||n.seq>1e3||typeof n?.id!=`string`)return e;let a=Math.floor(r-e.startAt),o=ze(i.run,n.id,e.startAt+a),s=10-o.remaining,c=s>i.accepted?[...i.actions,{id:n.id,seq:n.seq,at:a}]:i.actions,l=new Map(e.players);return l.set(t,{...i,run:o,seq:n.seq,accepted:s,actions:c}),{...e,players:l}},Ze=(e,t)=>{let n=e.players.get(t);return e.finished||!n||n.left?e:{...e,players:new Map(e.players).set(t,{...n,left:!0})}},Qe=e=>{if(!e.finished)return null;let t=[...e.players.values()].map(e=>({id:e.id,name:e.name,bot:e.bot,score:e.left?null:Be(e.run),left:e.left,actions:e.actions})).sort((e,t)=>(t.score??-1)-(e.score??-1)),n=t.filter(e=>e.score!=null),r=n[0]?.score,i=n.length>=2?n.filter(e=>e.score===r).map(e=>e.id):[];return{seed:e.seed,rows:t,winners:i}},$e=(e,t,n,r)=>{if(!e||!/^[0-9a-f]{32}$/.test(e.seed)||!Array.isArray(e.rows)||!Array.isArray(e.winners)||e.rows.length<2||e.rows.length>6||new Set(e.rows.map(e=>e.id)).size!==e.rows.length||!e.rows.some(e=>e.id===n))return!1;let i=Oe(e.seed);if(i.id!==t)return!1;let a=-1;for(let t of e.rows){if(!Array.isArray(t.actions)||t.actions.length>10||typeof t.left!=`boolean`)return!1;if(t.left){if(t.score!==null)return!1;continue}let e=je(i,0),o=-1,s=0;for(let i of t.actions){if(!Number.isInteger(i?.at)||i.at<0||i.at<o||i.at>=6e4||!Number.isSafeInteger(i.seq)||i.seq<=s||t.id===n&&r.get(i.seq)!==i.id)return!1;let a=ze(e,i.id,i.at);if(a.remaining!==e.remaining-1)return!1;e=a,o=i.at,s=i.seq}let c=Be(Ne(e,J));if(c===null||t.score!==c)return!1;a=Math.max(a,c)}let o=e.rows.filter(e=>e.score!=null),s=o.length>=2?o.filter(e=>e.score===a).map(e=>e.id).sort():[];return JSON.stringify(s)===JSON.stringify([...e.winners].sort())},et=(e,t,n)=>{let r=e.players.get(t);if(!r)return null;let i=null,a=null;return!e.finished&&n>=e.startAt&&(a=[...e.players.values()].map((e,n)=>{let r=!e.left&&Number.isFinite(e.run.score)&&e.run.score>=0;return e.id!==t&&r&&(i=Math.max(i??0,e.run.score)),{seat:n,name:String(e.name??``).slice(0,48),self:e.id===t,score:r?e.run.score:null}})),{hostNow:n,startAt:e.startAt,endAt:e.endAt,remaining:r.run.remaining,balance:r.run.game.resources[ae],peak:r.run.peak,score:r.run.score,opponentScore:i,liveScores:a,problem:{id:e.problem.id,name:e.problem.profile.name,production:e.problem.profile.production,objective:e.problem.objective,resets:e.problem.profile.resets,overclock:e.problem.profile.overclock},choices:Re(r.run),factory:Pe(r.run),results:e.finished?Qe(e):null}},tt=5,nt=`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`,rt=/^[DG]-[2-9A-HJ-NP-Z]{8}$/,it=8192,at=1e4,ot=13e3,st=18e4,ct=3e4,lt=4e3,ut=8e3,dt=/^[0-9a-f]{32}$/,ft=()=>performance.timeOrigin+performance.now(),pt=e=>e===`D`?`duel`:`group`,mt=(e,t=crypto)=>`${e===`duel`?`D`:`G`}-${Array.from(t.getRandomValues(new Uint8Array(8)),e=>nt[e&31]).join(``)}`,ht=e=>{let t=e.trim().toUpperCase();return rt.test(t)?{code:t,kind:pt(t[0])}:null},gt=async e=>{let t=new TextEncoder().encode(`tens-private-minute-v${tt}:${e}`),n=await crypto.subtle.digest(`SHA-256`,t);return Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,`0`)).join(``)},_t=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),vt=e=>typeof e==`number`&&Number.isFinite(e),Z=e=>Number.isFinite(e)&&e>=0,yt=e=>{if(!e||!vt(e.hostNow)||!vt(e.startAt)||e.endAt-e.startAt!==6e4||!Number.isInteger(e.remaining)||e.remaining<0||e.remaining>10||!Z(e.balance)||!Z(e.peak)||!Z(e.score)||e.peak<e.balance||e.opponentScore!=null&&!Z(e.opponentScore)||typeof e.problem?.id!=`string`||typeof e.problem?.name!=`string`||!vt(e.problem?.production)||typeof e.problem?.objective?.label!=`string`||![`bytes`,`count`].includes(e.problem?.objective?.measure)||!Array.isArray(e.choices)||e.choices.length!==10||!Z(e.factory?.balanceProgress)||e.factory.balanceProgress>1||!Number.isInteger(e.factory?.accelerateLevel)||e.factory.accelerateLevel<0||!Array.isArray(e.factory?.tiers)||e.factory.tiers.length<3||e.factory.tiers.length>5||e.factory.tiers.some((e,t)=>e?.id!==V[t].id||!Z(e.owned)||!Number.isInteger(e.levels)||e.levels<0||!Z(e.progress)||e.progress>100)||e.choices.some(e=>typeof e?.id!=`string`||typeof e.label!=`string`||typeof e.description!=`string`||!vt(e.cost)||typeof e.enabled!=`boolean`||typeof e.affordable!=`boolean`))return null;let{liveScores:t,results:n}=e;if(t!=null){if(!Array.isArray(t)||t.length<2||t.length>6||t.some(e=>!Number.isInteger(e?.seat)||e.seat<0||e.seat>5||typeof e.name!=`string`||e.name.length>48||typeof e.self!=`boolean`||e.score!==null&&!Z(e.score))||new Set(t.map(e=>e.seat)).size!==t.length)return null;let n=t.filter(e=>e.self);if(n.length!==1||n[0].score!==e.score)return null}return n&&(!Array.isArray(n.rows)||n.rows.length<2||n.rows.length>6||!Array.isArray(n.winners)||n.winners.some(e=>!dt.test(e))||n.rows.some(e=>!dt.test(e?.id)||typeof e.name!=`string`||e.score!==null&&!Z(e.score)))?null:e},bt=({transport:e,kind:t,code:n,creator:r,soloBots:i=0,onChange:a=()=>{},commitAttempt:o=()=>!1,now:s=ft,randomToken:c=_t,computeProof:l=gt,every:u=setInterval,stopEvery:ee=clearInterval,commitAttemptAsync:d=null,canContinue:te=()=>!0,canonicalFriends:f=!1})=>{if(f&&(!d||i>0))throw Error(`Online friends require the canonical bank`);if(d&&!f&&(!r||i<=0))throw Error(`Online admission requires a local bot round`);let p=c(),m=!1,h={phase:`waiting`,creator:r,solo:i>0,attemptConfirmed:!1,canAddBot:!1,people:[],seats:[],ready:0,canStart:!1,frame:null,error:``,code:n,me:p,offset:null},g=null,_=new Map,v=null,y=null,b=null,x=Array.from({length:Math.max(0,Math.min(i,Ke(t)-1))},(e,t)=>He(c(),t)),S=0,C=!1,w=!1,T=null,ne=new Map,E=null,D=null,O=!1,re=null,k=null,ie=null,A=null,ae=new Set,j=e=>{m||(h={...h,...e},a(h))},M=()=>{re!==null&&ee(re),re=null},N=t=>{h.phase!==`finished`&&h.phase!==`error`&&(M(),j({phase:`error`,error:t}),Promise.resolve(e.leave()).catch(()=>{}))},P=(t,n={},r)=>{if(m)return;let i=JSON.stringify({v:tt,type:t,...n});i.length>it||Promise.resolve(e.send({data:i,to:r})).catch(()=>{})},oe=(e,t=!1)=>P(`hello`,{nonce:p,creator:r,reply:t,proof:k,...f?{canonical:!0}:{}},e),F=()=>new Map((g?.players??[]).map(e=>[e.id,e.name])),I=()=>[..._.entries()].filter(([e])=>F().has(e)),L=()=>I().filter(([,e])=>e.ready),R=()=>g&&qe(t,g.players.length+x.length+1)&&L().length===g.players.length,z=()=>{if(b||h.frame||h.phase===`error`)return;let e=[{name:g?.localName||`You`,bot:!1,self:!0,ready:!0},...[...F().entries()].map(([e,t])=>({name:t,bot:!1,ready:!!_.get(e)?.ready})),...x.map(e=>({name:e.name,bot:!0,ready:!0}))],n=e.map(e=>e.name);j({people:n,seats:e,ready:r?1+L().length+x.length:1,canStart:r&&R()&&!O,canAddBot:r&&t===`group`&&!!g&&n.length<Ke(t)&&!O})},B=()=>{!h.canAddBot||m||b||O||(x=[...x,He(c(),x.length)],z())},V=(e,t)=>{y=e,j({phase:e.results?`finished`:`play`,frame:e,offset:t,attemptConfirmed:C})},se=()=>[p,...I().map(([,e])=>e.nonce)].sort(),H=e=>{let t=se(),n=e.players.filter(e=>!e.bot).map(e=>e.id).sort();return g?.players.length+1===t.length&&JSON.stringify(t)===JSON.stringify(n)},ce=(e,t)=>e&&t&&e.id===t.id&&e.seed===t.seed&&e.prepAt===t.prepAt&&JSON.stringify(e.players)===JSON.stringify(t.players),le=e=>!e||!dt.test(e.seed)||!vt(e.prepAt)||!Array.isArray(e.players)||!qe(t,e.players.length)||e.players.some(e=>!dt.test(e?.id)||typeof e.bot!=`boolean`)||new Set(e.players.map(e=>e.id)).size!==e.players.length||!H(e)?null:Je({kind:t,seed:e.seed,startAt:e.prepAt,players:e.players.map(e=>({...e,name:``}))})?.problem.id===e.id?e:null,U=e=>I().every(([,t])=>e.has(t.nonce)),W=()=>N(T?.stage===`preparing`?`The room could not confirm the start. No attempt was used.`:`The shared start could not be confirmed. An admitted attempt may already have been used.`),G=()=>{try{return te()===!0}catch{return!1}},ue=()=>{if(w)return;w=!0,j({admissionPending:!0});let e=b;Promise.resolve().then(()=>m||h.phase===`error`||!G()?!1:d(e.problem.id)).then(n=>{m||h.phase===`error`||(n!==!0||!G()||g?.players.length!==0?N(`The online attempt could not be confirmed. Reconnect before starting another round.`):(b=Je({kind:t,seed:e.seed,startAt:s(),players:[...e.players.values()]}),C=!0,w=!1,j({admissionPending:!1}),K()))}).catch(()=>N(`The online attempt could not be confirmed. Reconnect before starting another round.`))},de=()=>{if(T.debitStarted)return;let e=T;e.debitStarted=!0,w=!0,j({admissionPending:!0}),Promise.resolve().then(()=>m||h.phase===`error`||!G()||!H(e.proposal)?!1:d(e.proposal.id)).then(t=>{m||h.phase===`error`||T!==e||(t!==!0||!G()||!H(e.proposal)?(!r&&v&&P(`admission-rejected`,{id:e.proposal.id},v),W()):(e.localPaid=!0,r?K():P(`admitted`,{id:e.proposal.id},v)))}).catch(W)},fe=e=>{let n=T;if(!n||!H(n.proposal)||n.stage!==`synchronizing`&&e>n.proposal.prepAt+ct)W();else{if(n.stage===`preparing`){let t=Math.min(e,n.proposal.prepAt-1);V(et(b,p,t),0);for(let[e,r]of I())P(`prepare-admission`,{proposal:n.proposal},e),P(`frame`,{frame:et(b,r.nonce,t)},e);if(e<n.proposal.prepAt||(w||(w=!0,j({admissionPending:!0})),!U(n.prepared)))return;n.stage=`admitting`,w=!0,j({admissionPending:!0}),de()}if(n.stage===`admitting`){for(let[e,t]of I())n.paid.has(t.nonce)||P(`admit`,{id:n.proposal.id},e);if(!n.localPaid||!U(n.paid))return;if(n.stage=`synchronizing`,n.finalStart=e+lt,b=Je({kind:t,seed:n.proposal.seed,startAt:n.finalStart,players:[...b.players.values()]}),!b){W();return}}if(n.stage===`synchronizing`){if(e>=n.finalStart){if(!U(n.goReady)||e-n.finalStart>750){W();return}n.stage=`playing`,C=!0,w=!1,j({admissionPending:!1,attemptConfirmed:!0}),K();return}V(et(b,p,e),0);for(let[t,r]of I())P(`go`,{id:n.proposal.id,startAt:n.finalStart},t),P(`frame`,{frame:et(b,r.nonce,e)},t)}}},K=()=>{if(!G()){N(`Online progress is unavailable. This round has no result.`);return}let e=s();if(f&&T?.stage!==`playing`){fe(e);return}if(e>=b.startAt&&!C){if(!qe(t,[...b.players.values()].filter(e=>!e.left).length)){N(`Not enough players reached the shared start. No attempt was used.`);return}if(d){if(g?.players.length!==0){N(`Online bot rounds cannot include remote players.`);return}ue();return}if(e>=b.endAt||o(b.problem.id)!==!0){N(`No attempt could be used. This match won’t start.`);return}C=!0}b=Ye(b,e);let n=et(b,p,e);V(n,0);for(let[t,n]of I()){let r=et(b,n.nonce,e);!r||b.finished&&ae.has(n.nonce)||P(`frame`,{frame:r},t)}b.finished&&(A??=e,(!I().some(([,e])=>b.players.has(e.nonce)&&!ae.has(e.nonce))||e-A>=at)&&M())},pe=async()=>{if(!r||m||O||b||!R())return;O=!0;let n=L().map(([e,t])=>({id:t.nonce,name:F().get(e)})),i=n.map(e=>e.id).sort().join(`|`);z();try{let r=await e.seal();if(m)return;if(!r||!Array.isArray(r.players)){N(`Game Center couldn’t confirm who was in the room.`);return}if(d&&!f&&r.players.length!==0){N(`Online bot rounds cannot include remote players.`);return}he(r);let a=L().map(([,e])=>e.nonce).sort().join(`|`);if(!R()||a!==i){N(`The room changed before the round. Share a new code to try again.`);return}if(b=Je({kind:t,seed:c(),startAt:s()+Ge,players:[{id:p,name:g.localName||`Host`},...n,...x]}),!b){N(`Game Center couldn’t lock this room.`);return}f&&(T={proposal:{id:b.problem.id,seed:b.seed,prepAt:b.startAt,players:[...b.players.values()].map(({id:e,bot:t})=>({id:e,bot:t}))},stage:`preparing`,prepared:new Set,paid:new Set,goReady:new Set,localPaid:!1}),K()}catch{N(`Game Center couldn’t start the match.`)}finally{O=!1,b||z()}},q=()=>{!v||D||E&&s()-E.sent<500||(E={nonce:c(),sent:s()},P(`ping`,{nonce:E.nonce},v))},me=()=>{let e=I().filter(([,e])=>e.creator);e.length>+!r?N(`This code has more than one host. Create a new code.`):!r&&e.length&&(v=e[0][0],q())},he=e=>{if(m||h.phase===`finished`||h.phase===`error`||!e?.localPlayerId||!Array.isArray(e.players))return;if(d&&!f&&e.players.length!==0){N(`Online bot rounds cannot include remote players.`);return}let n=g;g=e,b||(x=x.slice(0,Math.max(0,Ke(t)-1-e.players.length)));let i=F();(!n||n.players.length!==e.players.length||e.players.some(e=>!n.players.some(t=>t.id===e.id)))&&(ie=s()+st);for(let[e,t]of _)i.has(e)||(_.delete(e),b&&=Ze(b,t.nonce));if(f&&T&&T.stage!==`playing`&&!H(T.proposal))W();else if(!r&&v&&!i.has(v))N(`The host disconnected. This round has no result.`);else{for(let e of i.keys())n?.players.some(t=>t.id===e)&&_.has(e)||oe(e);z()}},ge=({from:n,data:i}={})=>{if(m||h.phase===`error`||typeof i!=`string`||i.length>it||!F().has(n))return;let a;try{a=JSON.parse(i)}catch{return}if(!a||a.v!==tt||h.phase===`finished`&&a.type!==(r?`finished-ack`:`frame`))return;if(!G()){N(`Online progress is unavailable. This round has no result.`);return}if(a.type===`hello`){if(a.canonical===!0!==f||!k||a.proof!==k||b||h.frame||typeof a.creator!=`boolean`||!dt.test(a.nonce)||a.nonce===p||[..._.entries()].some(([e,t])=>e!==n&&t.nonce===a.nonce))return;let e=_.get(n);if(e&&(e.nonce!==a.nonce||e.creator!==a.creator))return;e||_.set(n,{nonce:a.nonce,creator:a.creator,ready:!1}),a.reply||oe(n,!0),me(),z();return}let c=_.get(n);if(c){if(r){if(b?.finished&&a.type===`finished-ack`&&a.problem===b.problem.id){ae.add(c.nonce);return}a.type===`ping`&&dt.test(a.nonce)&&P(`pong`,{nonce:a.nonce,time:s()},n),a.type===`ready`&&!b&&!c.creator&&(c.ready||(ie=s()+st),c.ready=!0,z(),t===`duel`&&pe()),f&&T&&a.id===T.proposal.id&&!c.creator&&(a.type===`prepared`&&T.stage===`preparing`&&T.prepared.add(c.nonce),a.type===`admitted`&&T.stage===`admitting`&&T.prepared.has(c.nonce)&&(T.paid.add(c.nonce),K()),a.type===`admission-rejected`&&T.stage===`admitting`&&W(),a.type===`go-ready`&&T.stage===`synchronizing`&&a.startAt===T.finalStart&&s()<T.finalStart&&T.paid.has(c.nonce)&&T.goReady.add(c.nonce)),a.type===`tap`&&b&&C&&(b=Xe(b,c.nonce,a,s()))}else if(n===v&&c.creator){if(a.type===`pong`&&E&&a.nonce===E.nonce&&vt(a.time)){let e=s(),t=e-E.sent;t>=0&&t<=2e3&&(D=a.time-(E.sent+e)/2,P(`ready`,{},v))}if(f&&D!==null){if(a.type===`prepare-admission`){let e=le(a.proposal);if(!e||e.prepAt>s()+D+Ge+2e3||e.prepAt<s()+D-ct)return;if(T&&!ce(T.proposal,e)){W();return}T||={proposal:e,stage:`preparing`,localPaid:!1,prepared:!1,sealing:!1};return}if(a.type===`admit`){if(!T||a.id!==T.proposal.id||!T.prepared||!H(T.proposal)||s()+D<T.proposal.prepAt||s()+D>T.proposal.prepAt+ct)return;if(T.localPaid){P(`admitted`,{id:T.proposal.id},v);return}if(T.stage!==`preparing`&&T.stage!==`admitting`)return;T.stage=`admitting`,de();return}if(a.type===`go`){if(!T||!T.localPaid||a.id!==T.proposal.id||!vt(a.startAt)||!H(T.proposal)||a.startAt<T.proposal.prepAt||a.startAt>s()+D+lt+2e3)return;if(T.finalStart!=null&&T.finalStart!==a.startAt){W();return}if(T.stage===`playing`)return;if(T.finalStart==null){if(s()+D>=a.startAt){W();return}T.finalStart=a.startAt,T.stage=`synchronizing`,y=null}P(`go-ready`,{id:T.proposal.id,startAt:T.finalStart},v);return}}if(a.type===`frame`&&D!==null){let t=yt(a.frame);if(f){if(!t||!T||t.problem.id!==T.proposal.id)return;let n=T;if(n.stage===`preparing`||n.stage===`admitting`){if(t.startAt!==n.proposal.prepAt||t.hostNow>=t.startAt||t.results||t.remaining!==10)return;!n.prepared&&!n.sealing?(n.sealing=!0,Promise.resolve(e.seal()).then(e=>{m||h.phase===`error`||T!==n||(!e||!Array.isArray(e.players)?W():(he(e),h.phase===`error`||!H(n.proposal)||!G()?W():(n.prepared=!0,P(`prepared`,{id:n.proposal.id},v))))}).catch(W)):n.prepared&&n.stage===`preparing`&&P(`prepared`,{id:n.proposal.id},v)}else{if(t.startAt!==n.finalStart||!n.localPaid)return;if(n.stage===`synchronizing`&&t.hostNow>=t.startAt&&(t.results||s()+D>=t.endAt)){W();return}if(t.results&&(t.results.seed!==n.proposal.seed||JSON.stringify(t.results.rows.map(e=>e.id).sort())!==JSON.stringify(n.proposal.players.map(e=>e.id).sort()))){N(`The final scores couldn’t be verified.`);return}}}if(!t||y&&(y.startAt!==t.startAt||y.problem.id!==t.problem.id||y.hostNow>t.hostNow||y.peak>t.peak||y.score>t.score||y.remaining<t.remaining))return;if(t.results){if(y?.results){P(`finished-ack`,{problem:y.problem.id},v);return}if(!$e(t.results,t.problem.id,p,ne)){N(`The final scores couldn’t be verified.`);return}}if(f&&T.stage===`synchronizing`&&t.hostNow>=t.startAt&&(T.stage=`playing`,C=!0,w=!1,j({admissionPending:!1})),!f&&!C&&t.hostNow>=t.startAt){if(t.results||s()+D>=t.endAt||o(t.problem.id)!==!0){N(`No attempt could be used. You did not enter this match.`);return}C=!0}!f&&!y&&Promise.resolve(e.seal()).catch(()=>{}),V(t,D),t.results&&(P(`finished-ack`,{problem:t.problem.id},v),M())}}}},_e=()=>{if(!(m||h.phase===`error`)){if(!G())N(`Online progress is unavailable. This round has no result.`);else if(b)K();else if(f&&T&&T.stage===`preparing`&&s()+D>=T.proposal.prepAt&&!w)w=!0,j({admissionPending:!0});else if(f&&T&&T.stage!==`playing`&&(T.finalStart==null?s()+D>T.proposal.prepAt+ct:s()+D>T.finalStart+ut))W();else if(y&&!y.results&&D!==null&&s()+D>y.endAt+ot)N(`The final result didn’t arrive from the host.`);else if(!h.frame){if(ie!==null&&s()>=ie){N(`This room waited too long to start. Share a new code to try again.`);return}for(let e of F().keys())_.has(e)||oe(e);q(),!r&&D!==null&&v&&P(`ready`,{},v)}}};return{connect:async()=>{j({});try{if(k=await l(n),m)return;let r=await e.connect({kind:t,partyCode:n,onRoster:he,onPacket:ge,onFailure:()=>N(`The Game Center match disconnected.`)});if(m)return;he(r),h.phase!==`error`&&(re=u(_e,250)),i>0&&pe()}catch{N(`Couldn’t connect to Game Center. Try the code again.`)}},close:()=>{m=!0,M(),Promise.resolve(e.leave()).catch(()=>{})},action:e=>{if(m||!G()||h.phase!==`play`||!C||!h.frame?.choices.some(t=>t.id===e&&t.enabled&&t.affordable))return;let t=s(),n=t+(r?0:D??0);n<h.frame.startAt||n>=h.frame.endAt||(r&&b?b=Xe(b,p,{id:e,seq:++S},t):v&&S<1e3&&(ne.set(++S,e),P(`tap`,{id:e,seq:S},v)))},start:pe,addBot:B}},xt=(e,t,n)=>{let r=(0,q.useRef)(e);(0,q.useEffect)(()=>{let i=e&&!r.current;r.current=e,i&&n&&t&&!document.hidden&&j(t)},[e])},Q=i(),St=A.section`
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

  ${e=>e.$deck&&E`
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
  `}

  ${e=>e.$round&&E`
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
`,Ct=A.header`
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
`,wt=P`
  50% { box-shadow: inset 0 0 0 2px currentColor; }
`,Tt=A.section`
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
    animation: ${wt} 1s ease-in-out infinite;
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
`,Et=A.progress`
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
`,Dt=A.div`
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
`;function Ot({$remaining:e=0}){return(0,Q.jsx)(Dt,{"aria-hidden":`true`,children:Array.from({length:10},(t,n)=>(0,Q.jsx)(`span`,{"data-remaining":n<e},n))})}var kt=A.div`
  ${e=>e.$intro&&E`
    && { grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); }
  `}

  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr));
  gap: .48rem;
  min-width: 0;
  ${e=>e.$modes&&E`grid-template-columns: repeat(${e.$modes}, minmax(0, 1fr));`}
  &[data-variant='factory'] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  &[data-variant='factory'] > button { text-align: start; }
  @media (min-width: 680px) {
    &[data-variant='factory'] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
`,At=E`
  min-width: 0;
  min-height: 44px;
  border-radius: .62rem;
  color: var(--mt-text);
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,$=A.button`
  ${e=>e.$quiet&&E`
    && { border-color: transparent; background: transparent; }
  `}

  ${At}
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
`,jt=A.div`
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
`,Mt=A.input`
  ${At}
  width: 100%;
  padding: .46rem .6rem;
  border: 1px solid var(--mt-line);
  background: var(--mt-surface);
  font: 600 1rem/1.2 var(--mt-mono);
  text-transform: uppercase;
  letter-spacing: .025em;
  caret-color: var(--mt-accent);
  &::placeholder { color: var(--mt-muted); opacity: 1; }
`,Nt=A.p`
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,Pt=A(jt)`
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
`,Ft=A.section`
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
`,It=A(ce)`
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
`,Lt=A.div`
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
`,Rt=A.div`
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
`,zt=A.ul`
  display: grid;
  list-style: none;
  gap: .36rem;
  margin: 0;
  padding: 0;
  min-width: 0;
`,Bt=A.li`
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
`,Vt=A.dialog`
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
`,Ht=A.header`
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

`,Ut=A.ul`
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
`,Wt=A.div`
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
`,Gt=()=>({wall:Date.now(),mono:performance.now(),last:0}),Kt=e=>(e.last=Math.max(e.last,performance.now()-e.mono,Date.now()-e.wall),e.last),qt=e=>{let t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`};function Jt({attempts:e}){if(!e)return(0,Q.jsx)(Nt,{children:`Checking your attempts…`});let{balance:t,nextAt:n,observedAt:r}=e,i=n===null?null:Math.max(0,n-r),a=i===null?0:Math.max(0,1-i/F);return(0,Q.jsxs)(Lt,{role:`group`,"aria-label":`Attempt bank`,children:[(0,Q.jsxs)(`div`,{className:`attempt-line`,children:[(0,Q.jsx)(`span`,{children:`Attempts`}),(0,Q.jsxs)(`strong`,{children:[t,` of `,10]})]}),(0,Q.jsx)(`div`,{className:`attempt-slots`,"aria-hidden":`true`,children:Array.from({length:10},(e,n)=>(0,Q.jsx)(`span`,{"data-filled":n<t,style:{"--attempt-fill":`${n<t?100:n===t?a*100:0}%`}},n))}),i!==null&&(0,Q.jsxs)(`p`,{children:[`Next attempt in `,(0,Q.jsx)(`span`,{children:qt(i)})]})]})}var Yt=(e,t)=>t===`bytes`?K(e):new Intl.NumberFormat(void 0,{notation:e>=1e6?`compact`:`standard`,maximumFractionDigits:2}).format(e),Xt=(e,t)=>`${e.toLocaleString()}${t.measure===`bytes`?` bits`:``}`;function Zt({active:e,children:t}){let n=(0,q.useRef)(null);return(0,q.useLayoutEffect)(()=>{if(!e)return;let t=n.current;return typeof t?.showModal==`function`?t.showModal():t?.setAttribute(`open`,``),()=>{t?.open&&typeof t.close==`function`?t.close():t?.removeAttribute(`open`)}},[e]),e?(0,Q.jsx)(Vt,{ref:n,"aria-label":`Active Min It round`,onCancel:e=>e.preventDefault(),children:t}):t}var Qt=`tens_min_it_intro`,$t=()=>{try{return window.localStorage.getItem(Qt)}catch{return null}};function en({onPlay:e,onSkip:t}){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Ct,{children:[(0,Q.jsx)(`h2`,{children:`Minute to Win It`}),(0,Q.jsx)(`p`,{children:`One free solo round.`})]}),(0,Q.jsxs)(Ut,{"aria-label":`Min It format`,children:[(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,Q.jsx)(`strong`,{children:`One goal`})]}),(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,children:`⏱`}),(0,Q.jsx)(`strong`,{children:`60 seconds`})]}),(0,Q.jsxs)(`li`,{children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,children:`✦`}),(0,Q.jsx)(`strong`,{children:`10 taps`})]})]}),(0,Q.jsxs)(kt,{$intro:!0,children:[(0,Q.jsx)($,{$primary:!0,onClick:e,children:`Play free round`}),(0,Q.jsx)($,{$quiet:!0,onClick:t,children:`Not now`})]})]})}function tn({mode:e}){return(0,Q.jsx)(`svg`,{className:`mode-glyph`,"aria-hidden":`true`,viewBox:`0 0 36 28`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.55`,strokeLinecap:`round`,strokeLinejoin:`round`,children:e===`duel`?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`path`,{d:`m6 5 4 1 15 15-2 2L8 8 6 5Zm16 14 5-5m-2 7 4 4M30 5l-4 1-6 6m-5 5-4 4 2 2 4-4m-8-5 5 5m-3 2-4 4`}),(0,Q.jsx)(`path`,{d:`M17 5h2M5 13v2m26-2v2`,opacity:`.55`})]}):e===`group`?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`path`,{d:`m18 5-8 14m8-14 8 14M10 19h16`,opacity:`.55`}),(0,Q.jsx)(`circle`,{cx:`18`,cy:`6`,r:`4`}),(0,Q.jsx)(`circle`,{cx:`9`,cy:`20`,r:`4`}),(0,Q.jsx)(`circle`,{cx:`27`,cy:`20`,r:`4`})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`rect`,{x:`7`,y:`8`,width:`22`,height:`15`,rx:`4`}),(0,Q.jsx)(`path`,{d:`M18 3v5m-14 6v4m28-4v4m-20-3h2m8 0h2m-9 4h6`})]})})}var nn=e=>e.costUnit?`${Yt(e.cost,`count`)} ${e.costUnit}`:K(e.cost);function rn({choices:e,factory:t,locked:n,onTap:i}){let s=v(),c=new Map(e.map(e=>[e.id,e])),l=c.get(`accelerate`),u=e=>({"aria-label":e.label,"aria-description":`${e.description} Cost: ${nn(e)}.`,title:e.description,disabled:n||!e.enabled||!e.affordable,onClick:()=>i(e.id),type:`button`});return(0,Q.jsxs)(Wt,{role:`group`,"aria-label":`Tournament actions`,children:[l&&(0,Q.jsxs)(b,{children:[(0,Q.jsxs)(se,{children:[(0,Q.jsx)(`h2`,{children:`Accelerate`}),(0,Q.jsxs)(_,{children:[`Level `,t.accelerateLevel]})]}),(0,Q.jsxs)(ce,{"data-minute-accelerate":!0,...u(l),color:l.affordable?`#3b82f6`:`darkgrey`,children:[(0,Q.jsx)(x,{"aria-hidden":`true`,children:`🌐 `}),(0,Q.jsx)(G,{children:nn(l)})]})]}),(0,Q.jsx)(p,{"aria-label":`Factory generators`,children:t.tiers.map((e,t)=>{let n=V[t],i=c.get(`speed:${e.id}`),l=c.get(e.id);return(0,Q.jsxs)(U,{$accent:s.tierAccents[t%s.tierAccents.length],"aria-label":`${n.name} layer`,children:[(0,Q.jsxs)(d,{children:[(0,Q.jsx)(o,{children:(0,Q.jsx)(a,{children:n.symbol})}),(0,Q.jsx)(r,{title:`Owned`,children:Yt(e.owned,`count`)})]}),i&&(0,Q.jsx)(k,{...u(i),variant:`success`,children:(0,Q.jsxs)(fe,{children:[`⚡ `,nn(i)]})}),l&&(0,Q.jsxs)(S,{...u(l),variant:`plain`,$progress:e.progress,children:[(0,Q.jsxs)(N,{children:[`🛒 `,e.levels]}),(0,Q.jsx)(w,{children:nn(l)})]})]},e.id)})}),e.some(e=>e.id.startsWith(`one:`))&&(0,Q.jsx)(kt,{children:e.filter(e=>e.id.startsWith(`one:`)).map(e=>(0,Q.jsxs)(ce,{"data-minute-single":!0,...u(e),variant:`plain`,children:[(0,Q.jsx)(x,{children:e.label}),(0,Q.jsx)(G,{children:nn(e)})]},e.id))})]})}function an({rows:e,objective:t}){let n=[...e].sort((e,t)=>(t.score??-1)-(e.score??-1)||e.seat-t.seat);return(0,Q.jsx)(`ol`,{className:`live-scores`,role:`list`,"aria-label":`Live scores`,children:n.map(e=>{let r=e.score==null?null:Yt(e.score,t.measure),i=r==null?null:1+n.filter(t=>t.score!=null&&t.score>e.score).length,a=i!=null&&n.some(t=>t.seat!==e.seat&&t.score===e.score),o=r!=null&&n.some(n=>n.score!=null&&n.score!==e.score&&Yt(n.score,t.measure)===r),s=e.self?`You`:e.name||`Player ${e.seat+1}`;return(0,Q.jsxs)(`li`,{"data-self":e.self||void 0,children:[(0,Q.jsx)(`span`,{className:`live-place`,"aria-label":i==null?void 0:a?`Tied for place ${i}`:`Place ${i}`,children:i==null?`·`:a?`=${i}`:i}),(0,Q.jsx)(`span`,{className:`live-name`,title:s,children:s}),r==null?(0,Q.jsx)(`span`,{className:`live-left`,children:`Left match`}):(0,Q.jsxs)(`strong`,{title:Xt(e.score,t),children:[o?`≈`:``,r]})]},e.seat)})})}function on({seed:e,balance:t,score:n,objective:r,remaining:i,choices:a,factory:o,timeLeft:s,prepMs:c=0,waiting:l,eventHaptics:u,onTap:ee,onExitPrep:d,opponentScore:te,liveScores:p}){let m=c>0,h=Math.ceil(s/1e3),g=!!(a&&!m&&!l&&h>0),_=g&&h<=10,v=g?p??(Number.isFinite(te)?[{seat:0,self:!0,score:n},{seat:1,self:!1,name:`Best opponent`,score:te}]:null):null,y=Yt(n,r.measure),b=(0,Q.jsxs)(`span`,{className:`seed-multiplier`,"aria-label":`${e.name}: ${e.production} times production`,title:`${e.name}: ×${e.production} production`,children:[`×`,e.production]}),x=(0,q.useRef)(null);(0,q.useEffect)(()=>{g?x.current!==h&&(x.current=h,u&&!document.hidden&&j(me(h))):x.current=null},[g,h,u]);let S=L(t),C=M(t);return(0,Q.jsxs)(Q.Fragment,{children:[m&&d?(0,Q.jsxs)(`div`,{className:`round-heading`,children:[(0,Q.jsx)(z,{children:`Min It`}),(0,Q.jsx)($,{type:`button`,$quiet:!0,onClick:d,children:`Exit countdown`})]}):(0,Q.jsx)(z,{children:`Min It`}),a&&(0,Q.jsx)(Q.Fragment,{children:(0,Q.jsxs)(de,{$raised:!0,"aria-label":`Factory balance`,role:`group`,style:v?{"--minute-balance-size":`1.25rem`}:void 0,children:[(0,Q.jsxs)(f,{children:[(0,Q.jsx)(W,{style:v?{fontSize:`var(--minute-balance-size)`,lineHeight:1.2}:void 0,children:S}),S!==C&&(0,Q.jsx)(B,{"aria-label":`balance in bits: ${C}`,children:C})]}),(0,Q.jsx)(ne,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>(0,Q.jsx)(ie,{children:(0,Q.jsx)(O,{$fraction:Math.min(1,Math.max(0,o.balanceProgress*8-t))})},t))})]})}),a?(0,Q.jsxs)(Tt,{"aria-label":`Round status`,"data-preparing":m,"data-competing":v||void 0,children:[(0,Q.jsxs)(`div`,{"data-stat":`clock`,"data-urgent":_||void 0,children:[v?(0,Q.jsxs)(`h2`,{children:[`Goal: `,r.label]}):(0,Q.jsx)(`span`,{className:`stat-label`,children:m?`Starts in`:`Time left`}),(0,Q.jsx)(`strong`,{role:`timer`,"aria-label":m?`Preparation countdown`:`Time left`,children:m?Math.ceil(c/1e3):qt(s)}),(0,Q.jsx)(Et,{$urgent:_,value:m?Math.min(c,ve):s,max:m?ve:J,"aria-label":m?`Preparation time remaining`:`Round time remaining`})]}),(0,Q.jsx)(`div`,{"data-stat":`peak`,children:v?(0,Q.jsx)(an,{rows:v,objective:r}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`h2`,{children:[`Goal: `,r.label]}),(0,Q.jsxs)(`div`,{className:`score-line`,children:[(0,Q.jsxs)(`span`,{className:`score-value`,children:[(0,Q.jsx)(`span`,{className:`stat-label`,children:`Score`}),(0,Q.jsx)(`strong`,{children:y})]}),b]})]})}),(0,Q.jsxs)(`div`,{"data-stat":`taps`,children:[(0,Q.jsxs)(`span`,{className:`tap-label`,children:[(0,Q.jsx)(`strong`,{children:i}),` `,(0,Q.jsx)(`span`,{children:`taps left`})]}),(0,Q.jsx)(Ot,{$remaining:i})]})]}):(0,Q.jsx)(Ht,{children:(0,Q.jsx)(`div`,{className:`round-objective`,children:(0,Q.jsxs)(`h2`,{children:[`Goal: `,r.label]})})}),a&&(0,Q.jsxs)(Q.Fragment,{children:[l&&!m&&(0,Q.jsx)(Nt,{role:`status`,children:`Starting together…`}),(0,Q.jsx)(rn,{choices:a,factory:o,locked:m||l||s===0,onTap:ee})]})]})}function sn({allowFriends:e=!1,allowPractice:t=!1,allowBots:n=!1,eventHaptics:r=!1,onRoundActive:i,onlineAccount:a=null,onlineSession:o=null}){let s=!!a,c=e&&te,u=c||n,[d,f]=(0,q.useState)(null),[p,m]=(0,q.useState)(()=>s?null:$t()),[h,g]=(0,q.useState)(!1),_=!s&&(c||t||n)&&p!==`seen`&&p!==`played`,v=!s&&(c||t||n)&&p!==`played`,b=(0,q.useCallback)(e=>{m(e);try{window.localStorage.setItem(Qt,e)}catch{}},[]),[x,S]=(0,q.useState)(0),[C,w]=(0,q.useState)(0),[T,ne]=(0,q.useState)(null),E=s?T?.practiceUsed===!1:v,[D,O]=(0,q.useState)(!1),[k,ie]=(0,q.useState)(null),[A,ae]=(0,q.useState)(``),[j,M]=(0,q.useState)(``),N=(0,q.useRef)(null),P=(0,q.useRef)(null),oe=(0,q.useRef)(null),F=(0,q.useRef)(null),L=(0,q.useRef)(null),R=(0,q.useCallback)(()=>!s||navigator.onLine!==!1&&!document.hidden&&!!o?.scope(),[s,o]),z=(0,q.useCallback)(e=>{if(!R()||!e)return!1;let t=o?.scope();return!!(t&&e.accountToken===t.accountToken&&e.playerToken===t.playerToken&&e.writer===t.writer&&e.writerEpoch===t.writerEpoch)},[R,o]),B=(0,q.useCallback)(e=>{let t=e?.ok?e.status?.minute:null;return L.current=t??null,F.current=t?{wall:t.observedAt,monotonic:performance.now()}:null,ne(t??null),t},[]),V=(0,q.useCallback)(async()=>!a||!R()?B(null):B(await a.refresh()),[a,R,B]),se=(0,q.useCallback)(()=>F.current?Math.round(F.current.wall+performance.now()-F.current.monotonic):NaN,[]),H=(0,q.useCallback)(()=>{let e=se();if(s){let t=R()?L.current:null;return ne(t?{...t,observedAt:e}:null),t}let t=re(window.localStorage,e);return ne(n=>t?.nextAt===null&&n?.nextAt===null?n:t&&{...t,observedAt:e}),t},[se,s,R]),ce=!k&&!d,le=ce&&!_,U=k?.phase===`finished`,W=!!d?.finished,G=k?.frame,ue=!(!d||d.finished),de=d?.startedAt,fe=d?.problem,K=k?.phase===`play`,pe=ue||K||W||U;(0,q.useLayoutEffect)(()=>(i?.(pe),()=>i?.(!1)),[pe,i]),(0,q.useEffect)(()=>()=>{P.current?.close(),N.current=null},[]),(0,q.useEffect)(()=>{if(!ue)return;let e=()=>{let e=N.current;if(!e)return;let t=Kt(e);if(s){let n=()=>{N.current===e&&(N.current=null,f(null),O(!1),M(`The online free round could not continue. Reconnect to check your attempts.`),V())};if(!z(e.scope)){n();return}if(!e.confirmed&&t>=de){if(e.pending)return;e.pending=!0,S(de),O(!0),(async()=>{try{let t=await a.spendFreePractice(e.requestId);if(!t.ok&&t.reason===`commit_unconfirmed`&&z(e.scope)&&(t=await a.spendFreePractice(e.requestId)),N.current!==e)return;if(B(t),t.ok!==!0||t.accepted!==!0||!z(e.scope)){n();return}Object.assign(e,Gt(),{confirmed:!0,pending:!1}),S(0),f(je(fe,0)),O(!1)}catch{n()}})();return}if(!e.confirmed&&e.pending)return}else e.freePending&&t>=de&&(e.freePending=!1,b(`played`));S(t),f(e=>Ne(e,t))},t=setInterval(e,125);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[ue,de,fe,b,s,z,a,B,V]),(0,q.useEffect)(()=>{if(!K)return;let e=()=>w(performance.timeOrigin+performance.now());e();let t=setInterval(e,125);return()=>clearInterval(t)},[K]),(0,q.useEffect)(()=>{(W||U)&&oe.current?.focus()},[W,U]);let me=U&&G?.results?he(G.results,k.me):null;xt(W||U&&!!G?.results,ge(me),r),(0,q.useEffect)(()=>{if(!u)return;if(s){let e=()=>{document.hidden||P.current||N.current||V()};e();let t=setInterval(e,6e4);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}}let e=!1,t=!1,n=async()=>{if(!t){t=!0;try{let t=await I();if(e||!t.ok)return;F.current={wall:t.serverNowMs,monotonic:performance.now()},H()}finally{t=!1}}};n();let r=setInterval(n,6e4),i=()=>{document.hidden||n()};return document.addEventListener(`visibilitychange`,i),()=>{e=!0,clearInterval(r),document.removeEventListener(`visibilitychange`,i)}},[u,H,s,V]),(0,q.useEffect)(()=>{if(!u||!le)return;let e=()=>{document.hidden||H()};e();let t=setInterval(e,1e3);return()=>clearInterval(t)},[u,le,H]);let _e=(e=!1)=>{if(e?!E:!t)return;let n=s?o?.scope():null;if(s&&(!e||!n||!z(n)||!L.current||N.current))return;let r=je(De(s?L.current.observedAt:Date.now()),ve);N.current=s?{...Gt(),scope:n,requestId:crypto.randomUUID(),confirmed:!1,pending:!1}:{...Gt(),freePending:e},O(!1),S(0),g(e),f(r)},ye=e=>{if(!N.current||s&&(!N.current.confirmed||!z(N.current.scope)))return;let t=Kt(N.current);S(t),f(n=>ze(n,e,t))},be=(e,t,r,i=!1)=>{if((i?!n:!c)||P.current)return;if(M(``),!H()?.balance||s&&!R()){M(`No attempt is available right now.`);return}let u=s?crypto.randomUUID():null,d=s?o?.scope():null,te=()=>z(d),f=bt({...s?{canonicalFriends:!i,canContinue:te,commitAttemptAsync:async e=>{if(!te())return!1;let t=await a.spendMinuteAttempt(e,u);return!t.ok&&t.reason===`commit_unconfirmed`&&te()&&(t=await a.spendMinuteAttempt(e,u)),B(t),t.ok===!0&&t.accepted===!0&&te()}}:{},transport:i?l():ee({canonical:s}),kind:e,code:t,creator:r,soloBots:+!!i,onChange:ie,commitAttempt:e=>{if(s)return!1;let t=y(window.localStorage,e,se());return H(),t}});P.current=f,f.connect()},Y=()=>{P.current?.close(),P.current=null,ie(null),N.current=null,O(!1),f(null),M(``),s&&V()},xe=()=>{N.current&&!N.current.pending&&Kt(N.current)<de&&Y()},Se=()=>{k?.solo&&G&&Math.max(G.hostNow,performance.timeOrigin+performance.now())<G.startAt&&Y()},Ce=()=>{P.current&&Y(),be(`duel`,mt(`duel`),!0,!0)},we=e=>{e.preventDefault();let t=ht(A);t?be(t.kind,t.code,!1):M(`Enter the duel or group code your friend shared.`)},Te=async()=>{try{await navigator.clipboard.writeText(k.code),M(`Code copied.`)}catch{M(`Select and copy the code to share it.`)}},Ee=G?Math.max(G.hostNow,(C||performance.timeOrigin+performance.now())+(k.offset??0)):null,Oe=k?.admissionPending?J:G?Math.max(0,Math.min(J,G.endAt-Ee)):J,X=G?.results,ke=X?.winners.length?X.winners.length>1?X.winners.includes(k.me)?`You tied for first`:`Tie for first`:X.winners.includes(k.me)?`You won`:`${X.rows[0]?.name} wins`:`No winner`;return(0,Q.jsx)(Zt,{active:pe,children:(0,Q.jsxs)(St,{"aria-label":`Min It`,$deck:le,$round:!!(d||G&&k.phase!==`error`),children:[ce&&_&&(0,Q.jsx)(en,{onPlay:()=>_e(!0),onSkip:()=>b(`seen`)}),le&&(0,Q.jsxs)(Pt,{children:[(0,Q.jsxs)(Ct,{$compact:!0,className:`deck-hud`,children:[(0,Q.jsxs)(`div`,{className:`deck-heading`,children:[(0,Q.jsx)(`h2`,{children:`Minute to Win It`}),(0,Q.jsxs)(`p`,{className:`rules`,children:[(0,Q.jsx)(`span`,{children:`60s`}),(0,Q.jsx)(`span`,{children:`10 taps`})]})]}),u&&(0,Q.jsx)(Jt,{attempts:T})]}),(c||n)&&(0,Q.jsxs)(Ft,{"aria-label":`Match`,children:[(0,Q.jsxs)(`h3`,{children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,children:`⚔`}),` Match`]}),(0,Q.jsxs)(kt,{$modes:(c?2:0)+Number(n),children:[c&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(It,{"data-mode":`duel`,"aria-label":`Host a duel`,variant:`info`,disabled:!T?.balance,onClick:()=>be(`duel`,mt(`duel`),!0),children:[(0,Q.jsx)(tn,{mode:`duel`}),(0,Q.jsxs)(`span`,{className:`key-face`,children:[`Duel`,(0,Q.jsx)(`small`,{"aria-hidden":`true`,children:`1 vs 1`})]})]}),(0,Q.jsxs)(It,{"data-mode":`group`,"aria-label":`Host a group`,variant:`smart`,disabled:!T?.balance,onClick:()=>be(`group`,mt(`group`),!0),children:[(0,Q.jsx)(tn,{mode:`group`}),(0,Q.jsxs)(`span`,{className:`key-face`,children:[`Group`,(0,Q.jsx)(`small`,{"aria-hidden":`true`,children:`2–6 players`})]})]})]}),n&&(0,Q.jsxs)(It,{"data-mode":`bot`,"aria-label":`Play a bot`,variant:`primary`,disabled:!T?.balance,onClick:Ce,children:[(0,Q.jsx)(tn,{mode:`bot`}),(0,Q.jsxs)(`span`,{className:`key-face`,children:[`Bot`,(0,Q.jsx)(`small`,{"aria-hidden":`true`,children:`vs CPU`})]})]})]}),c?(0,Q.jsxs)(`form`,{onSubmit:we,children:[(0,Q.jsx)(`label`,{htmlFor:`minute-code`,children:`Friend’s room code`}),(0,Q.jsx)(Mt,{id:`minute-code`,value:A,onChange:e=>ae(e.target.value),maxLength:10,autoCorrect:`off`,autoCapitalize:`characters`,spellCheck:`false`,placeholder:`D-XXXXXXXX`}),(0,Q.jsx)(It,{variant:`primary`,type:`submit`,disabled:!T?.balance,children:`Join friends`})]}):(0,Q.jsx)(Nt,{children:`Friends matches need Game Center.`})]}),(E||t)&&(0,Q.jsxs)(Ft,{$quiet:!0,"aria-label":`Solo`,children:[(0,Q.jsxs)(`h3`,{children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,children:`▷`}),` Solo`]}),(0,Q.jsxs)(kt,{children:[E&&(0,Q.jsx)(It,{variant:`primary`,onClick:()=>_e(!0),children:`Play free round`}),t&&(0,Q.jsx)(It,{variant:E?`neutral`:`primary`,onClick:()=>_e(),children:`Start practice`})]})]}),!c&&!n&&(0,Q.jsx)(Nt,{children:`Practice preview. Live matches are not available in this build.`})]}),k?.phase===`waiting`&&(0,Q.jsxs)(jt,{children:[k.solo?(0,Q.jsx)(`p`,{children:`Setting up a bot duel…`}):(0,Q.jsx)(Q.Fragment,{children:(0,Q.jsxs)(Rt,{children:[(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`small`,{children:`Private room code`}),(0,Q.jsx)(`code`,{children:k.code})]}),(0,Q.jsx)($,{onClick:Te,children:`Copy code`})]})}),(0,Q.jsxs)(Nt,{role:`status`,children:[k.people.length||1,` connected · `,k.code.startsWith(`D`)?`Duel starts when both players are ready`:`Group · 2–6 friends`]}),(0,Q.jsx)(zt,{"aria-label":`Connected players`,children:k.seats.map((e,t)=>(0,Q.jsxs)(Bt,{children:[(0,Q.jsx)(`span`,{"data-seat-avatar":!0,"aria-hidden":`true`,children:e.bot?`◆`:e.name.trim().slice(0,1).toUpperCase()||`•`}),(0,Q.jsx)(`span`,{children:e.self?`You`:e.name}),(0,Q.jsx)(`span`,{"data-seat-status":e.bot?`bot`:e.ready?`ready`:`waiting`,children:e.bot?`Bot`:e.ready?`Ready`:`Connected`})]},t))}),(0,Q.jsxs)(kt,{children:[k.creator&&k.code.startsWith(`G`)&&(0,Q.jsx)($,{$primary:!0,disabled:!k.canStart,onClick:()=>P.current.start(),children:`Start group`}),k.canAddBot&&(0,Q.jsx)($,{onClick:()=>P.current.addBot(),children:`Add a bot`}),n&&!k.solo&&k.people.length<=1&&(0,Q.jsx)($,{onClick:Ce,children:`Play a bot instead`}),(0,Q.jsx)($,{onClick:Y,children:`Leave room`})]})]}),k?.phase===`error`&&(0,Q.jsxs)(jt,{children:[(0,Q.jsx)(`p`,{role:`alert`,children:k.error}),(0,Q.jsx)($,{onClick:Y,children:`Back to Min It`})]}),G&&k.phase!==`error`&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(on,{eventHaptics:r,seed:G.problem,balance:G.balance,score:G.score,objective:G.problem.objective,remaining:G.remaining,timeLeft:Oe,choices:U?null:G.choices,factory:G.factory,prepMs:k.admissionPending?0:Math.max(0,G.startAt-Ee),waiting:!k.attemptConfirmed||Ee<G.startAt,opponentScore:G.opponentScore,liveScores:G.liveScores,onTap:e=>P.current?.action(e),onExitPrep:k.solo&&K&&!k.admissionPending?Se:void 0}),s&&k.admissionPending&&(0,Q.jsx)(Nt,{role:`status`,children:k.solo?`Confirming attempt…`:`Confirming shared attempts…`}),U&&X&&(0,Q.jsxs)(jt,{children:[(0,Q.jsx)(`h3`,{tabIndex:-1,ref:oe,children:ke}),(0,Q.jsx)(`ol`,{"aria-label":`Match results`,children:X.rows.map(e=>(0,Q.jsxs)(`li`,{children:[e.id===k.me?`You`:e.name,`: `,e.score==null?`Forfeit`:(0,Q.jsx)(`span`,{title:Xt(e.score,G.problem.objective),children:Yt(e.score,G.problem.objective.measure)})]},e.id))}),(0,Q.jsx)($,{$primary:!0,onClick:Y,children:`Back to Min It`})]})]}),d&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(on,{eventHaptics:r,seed:d.problem.profile,balance:d.game.resources.base,score:d.score,objective:d.problem.objective,remaining:d.remaining,factory:Pe(d),prepMs:Math.max(0,d.startedAt-x),timeLeft:Me(d,x),waiting:s&&D,choices:ue?Re(d):null,onTap:ye,onExitPrep:ue&&!D?xe:void 0}),W&&(0,Q.jsxs)(jt,{children:[(0,Q.jsx)(Nt,{tabIndex:-1,ref:oe,children:`Round complete`}),(0,Q.jsxs)(`p`,{children:[h?`Free round score:`:`Practice score:`,` `,(0,Q.jsx)(`strong`,{children:Yt(d.score,d.problem.objective.measure)})]}),(0,Q.jsx)($,{$primary:!0,onClick:Y,children:`Back to Min It`})]})]}),(0,Q.jsx)(Nt,{"aria-live":`polite`,role:`status`,children:j})]})})}function cn({game:e,allowBots:t,eventHaptics:n,onRoundChange:r,onlineAccount:i,onlineSession:a}){return(0,Q.jsxs)(pe,{children:[(0,Q.jsx)(h,{title:`Min It`}),(0,Q.jsx)(sn,{allowFriends:!e.devModeActive,allowPractice:!e.onlineAuthoritative&&!1,onlineAccount:e.onlineAuthoritative?i:null,onlineSession:e.onlineAuthoritative?a:null,allowBots:t,eventHaptics:n,onRoundActive:r},`${e.savesMeta?.activeSlotId}:${e.devModeActive}`)]})}export{cn as default};