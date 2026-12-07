import{Ho as e,Ni as t,ec as n,hs as r,n as i,oc as a,ps as o,uc as s}from"./PageHeader-CNmntQmx.js";import{RootDiv as c}from"./ChallengesPage-6kBxkDq9.js";import{C as l,E as u,S as d,T as f,_ as p,b as m,c as h,g,h as _,k as v,l as y,m as b,p as x,v as S,w as C,x as w,y as ee}from"./index-B3RIGcPD.js";import{t as T}from"./StatCard-DlcNbjYt.js";import{i as E,t as D}from"./react-sySUN5R7.js";var O=`tens_sprints_opened`,k=()=>{try{let e=JSON.parse(localStorage.getItem(O)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},te=(e,t)=>{let n={...k(),[e]:t};try{localStorage.setItem(O,JSON.stringify(n))}catch{}return n},A=E(D(),1),j=a(),M=s.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,N=s.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,ne=s.span`
  display: block;
`,P=s.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,re=s(N).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,F=e=>`${Math.round(e*100)}%`,I={"10m":`good`,"1h":`info`,"10h":`violet`},L=(e,t)=>e.color[I[t]]??e.color.accent,ie=s(T)`
  border-left: 3px solid ${e=>L(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ae=s.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,oe=s.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,se=s.span`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,R=s.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,ce=s(R)`
  margin-inline-start: auto;
  white-space: nowrap;
`,le=s.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,z=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,B=s.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,V=s(R)`
  display: block;
  margin-top: 0.35rem;
`,ue=s.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,H=s.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,U=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,de=s(U)`
  margin-inline-start: auto;
`,W=s(n)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,fe=s(n)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,G=s(n)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 1.75rem;
  padding: 0 0.7em;
`,pe=s.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>L(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,K=s.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,me=s.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 0.4rem;
  margin-top: 0.3rem;
  overflow: hidden;

  > span {
    background: ${e=>e.theme.color.good};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,q=s.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,J=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},he=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:J(e)},ge=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],_e=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=ge.map(e=>({group:e,missing:x.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},ve=s.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.4rem;
`,ye=s.button`
  background: ${e=>e.$on?e.theme.color.good:`transparent`};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.$on?e.theme.color.surface:e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-height: 1.75rem;
  padding: 0.1rem 0.6rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,be=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return ge.map(r=>{let i=x.filter(e=>e.group===r.id&&n.has(e.key));return i.length===0?null:(0,j.jsxs)(ve,{"aria-label":`${r.title} switches`,role:`group`,children:[(0,j.jsx)(K,{as:`span`,children:r.title}),i.map(n=>{let i=C(e.game,n.key),a=`${r.title} ${n.label}`;return(0,j.jsx)(ye,{"aria-label":`${a}: ${i?`on`:`paused`}`,"aria-pressed":i,onClick:()=>t(n.key,!i),title:`${a} is ${i?`on — tap to pause`:`paused — tap to resume`}`,type:`button`,$on:i,children:n.label},n.key)})]},r.id)})},xe=t=>[...(t.conditions??[]).map(e=>({text:e,tone:`rule`})),t.startBytes>0&&{text:`Start ${e(t.startBytes)} B`,tone:`start`},t.headStart?.scaleUps>0&&{text:`${t.headStart.scaleUps} Scale Up${t.headStart.scaleUps===1?``:`s`}`,tone:`start`},t.headStart?.overclock>0&&{text:`Overclock ${t.headStart.overclock}`,tone:`start`}].filter(Boolean),Se={won:`✓ Won`,expired:`Expired`},Ce=s.dialog`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  color: ${e=>e.theme.color.text};
  inset: auto 0 calc(${e=>e.theme.space.md} + env(safe-area-inset-bottom));
  margin: 0 auto;
  max-height: calc(100dvh - 2rem - env(safe-area-inset-top) - env(safe-area-inset-bottom));
  max-width: calc(100% - 2rem - env(safe-area-inset-left) - env(safe-area-inset-right));
  overflow: auto;
  overscroll-behavior: contain;
  padding: ${e=>e.theme.space.lg};
  width: 27rem;

  &::backdrop {
    background: color-mix(in srgb, ${e=>e.theme.color.page} 68%, transparent);
  }
`,we=s.h2`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Y=s.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,X=s(M).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Te=s(W)`
  margin-top: ${e=>e.theme.space.md};
  width: 100%;
`,Z=({result:e})=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`strong`,{children:Se[e.lastOutcome]??Se.expired}),e.bestSeconds!=null&&` · best ${J(e.bestSeconds)}`]}),Q=e=>J(e.def.limitSeconds-e.simSeconds),$=e=>Math.round(l(e)*100),Ee=({format:e,def:t,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:l,autoPause:u,onAutoPause:d,onClose:p,onStart:m,onRunAction:h})=>{let g=(0,A.useRef)(null),_=(0,A.useRef)(null),v=(0,A.useRef)(null),b=(0,A.useRef)(null),x=(0,A.useId)(),[S,C]=(0,A.useState)(null),[w,T]=(0,A.useState)(``),E=xe(t),D=_e(t),O=!!(S&&l?.startedAt===S.startedAt),k=S?.kind===`restart`,te=f(l,e.id,s),M=k?`Restart`:`Forfeit`;(0,A.useLayoutEffect)(()=>{let e=g.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),_.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,A.useLayoutEffect)(()=>{O&&v.current?.focus()},[O]),(0,A.useLayoutEffect)(()=>{w&&b.current?.focus()},[w]);let N=()=>{O?(C(null),_.current.focus()):p()};return(0,j.jsxs)(Ce,{"aria-labelledby":x,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),N()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&N()},ref:g,role:`dialog`,children:[(0,j.jsxs)(q,{children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(we,{$formatId:e.id,id:x,ref:_,tabIndex:-1,children:[e.cadenceLabel,` Sprint`]}),(0,j.jsxs)(R,{children:[e.label,!i&&` · from ${r}`]})]}),(0,j.jsx)(n,{"aria-label":`Close Sprint details`,onClick:p,type:`button`,variant:`ghost`,children:`Close`})]}),(0,j.jsxs)(Y,{children:[(0,j.jsx)(X,{children:`Objective`}),(0,j.jsx)(le,{children:t.objective.label})]}),(E.length>0||D)&&(0,j.jsxs)(Y,{"aria-label":`sprint ${e.id} conditions`,children:[(0,j.jsx)(X,{children:`Conditions`}),E.length>0&&(0,j.jsx)(z,{children:E.map(e=>(0,j.jsx)(B,{$tone:e.tone,children:e.text},e.text))}),D&&(0,j.jsx)(V,{children:D})]}),(a||i)&&(0,j.jsxs)(Y,{children:[a&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(X,{children:`Reward`}),(0,j.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&(0,j.jsxs)(R,{children:[`Resets in `,he(ee(e.id,s)/1e3)]})]}),(0,j.jsx)(Y,{children:(0,j.jsxs)(P,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,j.jsx)(X,{children:`Auto-pause`}),(0,j.jsx)(y,{$on:u,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":u,onClick:()=>d(!u)})]})}),l?(0,j.jsxs)(Y,{children:[(0,j.jsx)(X,{children:`This run`}),(0,j.jsx)(H,{children:(0,j.jsxs)(`strong`,{children:[te?`Paused · `:``,$(l),`% · `,Q(l),` left`]})}),!i&&(0,j.jsx)(R,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),w&&(0,j.jsx)(K,{ref:b,role:`status`,tabIndex:-1,children:w}),O?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`strong`,{children:[M,` this Sprint?`]}),(0,j.jsxs)(R,{children:[`This run’s progress is lost`,k?` and a fresh run starts.`:`.`]}),(0,j.jsxs)(U,{children:[(0,j.jsx)(W,{ref:v,onClick:N,type:`button`,variant:`neutral`,children:`Cancel`}),(0,j.jsx)(W,{onClick:()=>{let e=h(S);C(null),e&&T(e)},type:`button`,variant:k?`prestige`:`danger`,children:M})]})]}):(0,j.jsxs)(U,{children:[i&&(0,j.jsx)(G,{"aria-label":`restart sprint ${e.id}`,onClick:()=>C({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,j.jsx)(G,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>C({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,j.jsxs)(j.Fragment,{children:[c&&(0,j.jsxs)(Y,{children:[(0,j.jsx)(X,{children:`Result`}),(0,j.jsx)(H,{$won:c.lastOutcome===`won`,children:(0,j.jsx)(Z,{result:c})})]}),i&&(0,j.jsx)(Te,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,onClick:m,type:`button`,variant:`prestige`,children:c?`↻ Replay`:`🏁 Start`})]})]})},De=({format:t,run:r,actions:i,onBack:a,onDetails:o})=>{let{setTrialViewing:s}=i;(0,A.useLayoutEffect)(()=>(s(t.id,!0),()=>s(t.id,!1)),[t.id,s]);let c=(e,n)=>i.dailyPlay(t.id,e,n),l=$(r),u=r.def.objective??{label:``,target:0},d=r.metrics?.[u.key]??0,f={state:r.game,goal:{percent:l,label:`${l}% · ${u.label}`,ariaLabel:`progress toward the sprint objective: ${u.label}`},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{buyTierQuantity:e=>c(`buyTier`,e),buyTickspeedMultiplier:e=>c(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>c(`clockSpeed`),scaleUp:()=>c(`scaleUp`),overclock:()=>c(`overclock`),consumeXpForLastTierTickspeed:e=>c(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(T,{"aria-label":`sprint run ${t.id}`,"data-guide-blocker":!0,children:[(0,j.jsxs)(q,{children:[(0,j.jsxs)(M,{children:[t.cadenceLabel,` · `,t.label]}),(0,j.jsxs)(U,{children:[(0,j.jsx)(n,{"aria-label":`sprint ${t.id} details`,onClick:o,type:`button`,variant:`plain`,children:`Details`}),(0,j.jsx)(n,{"aria-label":`back to sprints`,onClick:a,type:`button`,variant:`prestige`,children:`Back`})]})]}),(0,j.jsxs)(K,{children:[u.label,` · now `,e(d),` · `,Q(r),` left`]}),(0,j.jsx)(me,{$percent:l,children:(0,j.jsx)(`span`,{})}),(0,j.jsx)(be,{onToggle:(e,t)=>c(`automation`,{key:e,enabled:t}),run:r})]}),(0,j.jsx)(h,{game:f})]})},Oe=({state:e,actions:i})=>{let[a,s]=(0,A.useState)(()=>Date.now()),[c,l]=(0,A.useState)(null),[h,y]=(0,A.useState)(null);(0,A.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:x,repair:C,run:T}=S(e,a),E=t(e),D=E?m(e):[],O=e.daily.checkpoints??0,M=(t,n)=>{if(_[t]===`checkpoint`)return`🎁 1 Checkpoint`;if(!E)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??d(e,t);return`🎁 1 ${o[r-1]}`},P=c?e.daily.runs[c]:null,I=b.find(e=>e.id===c),[L,le]=(0,A.useState)(k),[z,B]=(0,A.useState)(null),V=e=>{i.dailyStart(e),l(e)},U=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??w(t.id,Date.now());le(te(t.id,r)),y({format:t,period:r,def:n?.def})};return(0,j.jsxs)(`div`,{"aria-label":`sprints page`,children:[P?(0,j.jsx)(De,{actions:i,format:I,onBack:()=>l(null),onDetails:()=>U(I),run:P}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(N,{children:[(0,j.jsxs)(`span`,{"aria-label":`sprint streak`,title:`${T} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 Streak `,x,x>0?` (+${F(x*r)} speed)`:``,` · Next Checkpoint `,T,`/`,10]}),O>0&&(0,j.jsxs)(ne,{"aria-label":`sprint checkpoint bonus`,children:[`📍 `,O,` `,O===1?`Checkpoint`:`Checkpoints`,` (+`,F(O*.02),` speed)`]})]}),(0,j.jsx)(ae,{children:b.map(t=>{let n=e.daily.runs[t.id],r=w(t.id,a),i=e.daily.results[r]?.[t.id],o=!n&&!i&&M(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=f(n,t.id,a),u=c?`Resume`:`Continue`,d=n?$(n):0,p=!!(n||i);return(0,j.jsxs)(ie,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,j.jsxs)(oe,{children:[(0,j.jsx)(se,{$formatId:t.id,children:t.cadenceLabel}),(0,j.jsx)(R,{children:t.label}),(0,j.jsxs)(ce,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,he(ee(t.id,a)/1e3)]})]}),(0,j.jsxs)(ue,{children:[(n||i||o)&&(0,j.jsx)(H,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,j.jsxs)(j.Fragment,{children:[s&&(0,j.jsxs)(R,{children:[`From `,n.def.dateId,` · `]}),(0,j.jsxs)(`strong`,{children:[c?`Paused · `:``,d,`% · `,Q(n),` left`]})]}):i?(0,j.jsx)(Z,{result:i}):(0,j.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})}),(0,j.jsxs)(de,{children:[p?(0,j.jsx)(fe,{"aria-label":`sprint ${t.id} details`,onClick:()=>U(t),type:`button`,variant:`plain`,children:`Details`}):(0,j.jsx)(W,{$pulse:L[t.id]!==r,"aria-label":`open sprint ${t.id}`,onClick:()=>U(t),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,j.jsx)(W,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?B(t):V(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,j.jsxs)(W,{"aria-label":`${u.toLowerCase()} sprint ${t.id}`,onClick:()=>l(t.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),n&&(0,j.jsx)(pe,{$formatId:t.id,$percent:d,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,j.jsx)(`span`,{})})]},t.id)})}),D.length>0&&(0,j.jsx)(re,{"aria-label":`sprint rewards to claim`,children:D.map(e=>(0,j.jsxs)(A.Fragment,{children:[(0,j.jsxs)(`span`,{children:[`🎁 1 `,o[e.tier-1]]}),(0,j.jsx)(n,{"aria-label":`save reward ${e.key}`,disabled:e.full,onClick:()=>i.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Save`}),(0,j.jsx)(n,{"aria-label":`spend reward ${e.key}`,onClick:()=>i.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),C&&(0,j.jsxs)(re,{"aria-label":`sprint checkpoints`,children:[(0,j.jsxs)(`span`,{children:[C.dates.length,` missed `,C.dates.length===1?`day`:`days`]}),(0,j.jsxs)(n,{"aria-label":`repair ${C.dates.length} missed days for ${C.cost}`,disabled:O<C.cost,onClick:()=>i.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · 📍 `,C.cost]})]})]}),(()=>{if(!h)return null;let{format:t,period:n}=h,r=e.daily.runs[t.id],o=r?.def.dateId===n?r:null,d=n===w(t.id,a)&&!o?.pauseLocked,f=e.daily.results[n]?.[t.id],m=()=>y(null);return(0,j.jsx)(Ee,{autoPause:u(e,t.id),current:d,def:o?.def??h.def??p(n,t.id),format:t,now:a,onAutoPause:e=>i.setTrialAutoPause(t.id,e),onClose:m,onRunAction:({kind:n,startedAt:r})=>!o||o.startedAt!==r?`This Sprint has already ended.`:n===`restart`&&!g(e,t.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(n===`restart`?i.dailyRestart(t.id):(i.dailyForfeit(t.id),c===t.id&&l(null)),m(),null),onStart:()=>{let e=w(t.id,Date.now());e===n?(i.dailyStart(t.id),l(t.id),m()):(s(Date.now()),y({format:t,period:e}))},period:n,result:f,reward:M(t.id,n),rewarded:!!e.daily.rewarded?.[`${n}|${t.id}`],run:o})})(),(0,j.jsx)(v,{confirmLabel:`Replay`,onCancel:()=>B(null),onConfirm:()=>{V(z.id),B(null)},open:!!z,title:z?`Replay ${z.cadenceLabel} Sprint?`:``,children:z&&`Starts a new run lasting ${z.label}.`})]})},ke=({game:e})=>(0,j.jsxs)(c,{children:[(0,j.jsx)(i,{title:`Arena`}),(0,j.jsx)(Oe,{actions:e.actions,state:e.state})]});export{ke as default};