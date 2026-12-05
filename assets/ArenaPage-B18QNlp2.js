import{Js as e,Li as t,ec as n,hs as r,ic as i,ot as a,ps as o,r as s,t as c}from"./StatCard-BH8m9eSS.js";import{RootDiv as l}from"./ChallengesPage-7C38LoYf.js";import{n as u}from"./ConfirmDialog-C8pgsBoH.js";import{a as d,b as f,c as p,d as m,f as h,g,h as _,i as v,n as y,p as b,r as x,t as S,u as C,v as w,y as ee}from"./Switch-Dum5PqDw.js";import{c as T}from"./index-DUbEyVrB.js";import{r as E,t as D}from"./react-DvXU6kJ2.js";var O=`tens_sprints_opened`,k=()=>{try{let e=JSON.parse(localStorage.getItem(O)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},te=(e,t)=>{let n={...k(),[e]:t};try{localStorage.setItem(O,JSON.stringify(n))}catch{}return n},A=E(D(),1),j=n(),M=i.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,N=i.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,ne=i.span`
  display: block;
`,P=i.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,re=i(N).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,F=e=>`${Math.round(e*100)}%`,I={"10m":`good`,"1h":`info`,"10h":`violet`},L=(e,t)=>e.color[I[t]]??e.color.accent,ie=i(c)`
  border-left: 3px solid ${e=>L(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ae=i.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,oe=i.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,se=i.span`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,R=i.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,ce=i(R)`
  margin-inline-start: auto;
  white-space: nowrap;
`,le=i.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,z=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,B=i.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,V=i(R)`
  display: block;
  margin-top: 0.35rem;
`,ue=i.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,H=i.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,U=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,de=i(U)`
  margin-inline-start: auto;
`,W=i(e)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,fe=i(e)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,G=i(e)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 1.75rem;
  padding: 0 0.7em;
`,pe=i.div`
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
`,K=i.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,me=i.div`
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
`,q=i.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,J=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},he=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:J(e)},ge=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],_e=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=ge.map(e=>({group:e,missing:y.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},ve=i.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.4rem;
`,ye=i.button`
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
`,be=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return ge.map(r=>{let i=y.filter(e=>e.group===r.id&&n.has(e.key));return i.length===0?null:(0,j.jsxs)(ve,{"aria-label":`${r.title} switches`,role:`group`,children:[(0,j.jsx)(K,{as:`span`,children:r.title}),i.map(n=>{let i=w(e.game,n.key),a=`${r.title} ${n.label}`;return(0,j.jsx)(ye,{"aria-label":`${a}: ${i?`on`:`paused`}`,"aria-pressed":i,onClick:()=>t(n.key,!i),title:`${a} is ${i?`on — tap to pause`:`paused — tap to resume`}`,type:`button`,$on:i,children:n.label},n.key)})]},r.id)})},xe=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${a(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Se={won:`✓ Won`,expired:`Expired`},Ce=i.dialog`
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
`,we=i.h2`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Y=i.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,X=i(M).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Te=i(W)`
  margin-top: ${e=>e.theme.space.md};
  width: 100%;
`,Z=({result:e})=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`strong`,{children:Se[e.lastOutcome]??Se.expired}),e.bestSeconds!=null&&` · best ${J(e.bestSeconds)}`]}),Q=e=>J(e.def.limitSeconds-e.simSeconds),$=e=>Math.round(g(e)*100),Ee=({format:t,def:n,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:l,autoPause:u,onAutoPause:d,onClose:f,onStart:p,onRunAction:h})=>{let g=(0,A.useRef)(null),_=(0,A.useRef)(null),v=(0,A.useRef)(null),y=(0,A.useRef)(null),b=(0,A.useId)(),[x,C]=(0,A.useState)(null),[w,T]=(0,A.useState)(``),E=xe(n),D=_e(n),O=!!(x&&l?.startedAt===x.startedAt),k=x?.kind===`restart`,te=ee(l,t.id,s),M=k?`Restart`:`Forfeit`;(0,A.useLayoutEffect)(()=>{let e=g.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),_.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,A.useLayoutEffect)(()=>{O&&v.current?.focus()},[O]),(0,A.useLayoutEffect)(()=>{w&&y.current?.focus()},[w]);let N=()=>{O?(C(null),_.current.focus()):f()};return(0,j.jsxs)(Ce,{"aria-labelledby":b,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),N()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&N()},ref:g,role:`dialog`,children:[(0,j.jsxs)(q,{children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(we,{$formatId:t.id,id:b,ref:_,tabIndex:-1,children:[t.cadenceLabel,` Sprint`]}),(0,j.jsxs)(R,{children:[t.label,!i&&` · from ${r}`]})]}),(0,j.jsx)(e,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`Close`})]}),(0,j.jsxs)(Y,{children:[(0,j.jsx)(X,{children:`Objective`}),(0,j.jsx)(le,{children:n.objective.label})]}),(E.length>0||D)&&(0,j.jsxs)(Y,{"aria-label":`sprint ${t.id} conditions`,children:[(0,j.jsx)(X,{children:`Conditions`}),E.length>0&&(0,j.jsx)(z,{children:E.map(e=>(0,j.jsx)(B,{$tone:e.tone,children:e.text},e.text))}),D&&(0,j.jsx)(V,{children:D})]}),(a||i)&&(0,j.jsxs)(Y,{children:[a&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(X,{children:`Reward`}),(0,j.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&(0,j.jsxs)(R,{children:[`Resets in `,he(m(t.id,s)/1e3)]})]}),(0,j.jsx)(Y,{children:(0,j.jsxs)(P,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,j.jsx)(X,{children:`Auto-pause`}),(0,j.jsx)(S,{$on:u,"aria-label":`Auto-pause sprint ${t.id}`,"aria-pressed":u,onClick:()=>d(!u)})]})}),l?(0,j.jsxs)(Y,{children:[(0,j.jsx)(X,{children:`This run`}),(0,j.jsx)(H,{children:(0,j.jsxs)(`strong`,{children:[te?`Paused · `:``,$(l),`% · `,Q(l),` left`]})}),!i&&(0,j.jsx)(R,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),w&&(0,j.jsx)(K,{ref:y,role:`status`,tabIndex:-1,children:w}),O?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`strong`,{children:[M,` this Sprint?`]}),(0,j.jsxs)(R,{children:[`This run’s progress is lost`,k?` and a fresh run starts.`:`.`]}),(0,j.jsxs)(U,{children:[(0,j.jsx)(W,{ref:v,onClick:N,type:`button`,variant:`neutral`,children:`Cancel`}),(0,j.jsx)(W,{onClick:()=>{let e=h(x);C(null),e&&T(e)},type:`button`,variant:k?`prestige`:`danger`,children:M})]})]}):(0,j.jsxs)(U,{children:[i&&(0,j.jsx)(G,{"aria-label":`restart sprint ${t.id}`,onClick:()=>C({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,j.jsx)(G,{"aria-label":`forfeit sprint ${t.id}`,onClick:()=>C({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,j.jsxs)(j.Fragment,{children:[c&&(0,j.jsxs)(Y,{children:[(0,j.jsx)(X,{children:`Result`}),(0,j.jsx)(H,{$won:c.lastOutcome===`won`,children:(0,j.jsx)(Z,{result:c})})]}),i&&(0,j.jsx)(Te,{"aria-label":`${c?`replay`:`start`} sprint ${t.id}`,onClick:p,type:`button`,variant:`prestige`,children:c?`↻ Replay`:`🏁 Start`})]})]})},De=({format:t,run:n,actions:r,onBack:i,onDetails:o})=>{let{setTrialViewing:s}=r;(0,A.useLayoutEffect)(()=>(s(t.id,!0),()=>s(t.id,!1)),[t.id,s]);let l=(e,n)=>r.dailyPlay(t.id,e,n),u=$(n),d=n.def.objective??{label:``,target:0},f=n.metrics?.[d.key]??0,p={state:n.game,goal:{percent:u,label:`${u}% · ${d.label}`,ariaLabel:`progress toward the sprint objective: ${d.label}`},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{buyTierQuantity:e=>l(`buyTier`,e),buyTickspeedMultiplier:e=>l(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>l(`clockSpeed`),scaleUp:()=>l(`scaleUp`),overclock:()=>l(`overclock`),consumeXpForLastTierTickspeed:e=>l(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(c,{"aria-label":`sprint run ${t.id}`,"data-guide-blocker":!0,children:[(0,j.jsxs)(q,{children:[(0,j.jsxs)(M,{children:[t.cadenceLabel,` · `,t.label]}),(0,j.jsxs)(U,{children:[(0,j.jsx)(e,{"aria-label":`sprint ${t.id} details`,onClick:o,type:`button`,variant:`plain`,children:`Details`}),(0,j.jsx)(e,{"aria-label":`back to sprints`,onClick:i,type:`button`,variant:`prestige`,children:`Back`})]})]}),(0,j.jsxs)(K,{children:[d.label,` · now `,a(f),` · `,Q(n),` left`]}),(0,j.jsx)(me,{$percent:u,children:(0,j.jsx)(`span`,{})}),(0,j.jsx)(be,{onToggle:(e,t)=>l(`automation`,{key:e,enabled:t}),run:n})]}),(0,j.jsx)(T,{game:p})]})},Oe=({state:n,actions:i})=>{let[a,s]=(0,A.useState)(()=>Date.now()),[c,l]=(0,A.useState)(null),[g,y]=(0,A.useState)(null);(0,A.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:S,repair:w,run:T}=C(n,a),E=t(n),D=E?h(n):[],O=n.daily.checkpoints??0,M=(e,t)=>{if(v[e]===`checkpoint`)return`🎁 1 Checkpoint`;if(!E)return null;let r=n.daily.rewardTiers?.[`${t}|${e}`]??_(n,e);return`🎁 1 ${o[r-1]}`},P=c?n.daily.runs[c]:null,I=x.find(e=>e.id===c),[L,le]=(0,A.useState)(k),[z,B]=(0,A.useState)(null),V=e=>{i.dailyStart(e),l(e)},U=e=>{let t=n.daily.runs[e.id],r=t?.def.dateId??b(e.id,Date.now());le(te(e.id,r)),y({format:e,period:r,def:t?.def})};return(0,j.jsxs)(`div`,{"aria-label":`sprints page`,children:[P?(0,j.jsx)(De,{actions:i,format:I,onBack:()=>l(null),onDetails:()=>U(I),run:P}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(N,{children:[(0,j.jsxs)(`span`,{"aria-label":`sprint streak`,title:`${T} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 Streak `,S,S>0?` (+${F(S*r)} speed)`:``,` · Next Checkpoint `,T,`/`,10]}),O>0&&(0,j.jsxs)(ne,{"aria-label":`sprint checkpoint bonus`,children:[`📍 `,O,` `,O===1?`Checkpoint`:`Checkpoints`,` (+`,F(O*.02),` speed)`]})]}),(0,j.jsx)(ae,{children:x.map(e=>{let t=n.daily.runs[e.id],r=b(e.id,a),i=n.daily.results[r]?.[e.id],o=!t&&!i&&M(e.id,r),s=t&&(t.pauseLocked||t.def.dateId!==r),c=ee(t,e.id,a),u=c?`Resume`:`Continue`,d=t?$(t):0,f=!!(t||i);return(0,j.jsxs)(ie,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,j.jsxs)(oe,{children:[(0,j.jsx)(se,{$formatId:e.id,children:e.cadenceLabel}),(0,j.jsx)(R,{children:e.label}),(0,j.jsxs)(ce,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,he(m(e.id,a)/1e3)]})]}),(0,j.jsxs)(ue,{children:[(t||i||o)&&(0,j.jsx)(H,{$won:i?.lastOutcome===`won`&&!t,children:t?(0,j.jsxs)(j.Fragment,{children:[s&&(0,j.jsxs)(R,{children:[`From `,t.def.dateId,` · `]}),(0,j.jsxs)(`strong`,{children:[c?`Paused · `:``,d,`% · `,Q(t),` left`]})]}):i?(0,j.jsx)(Z,{result:i}):(0,j.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:o})}),(0,j.jsxs)(de,{children:[f?(0,j.jsx)(fe,{"aria-label":`sprint ${e.id} details`,onClick:()=>U(e),type:`button`,variant:`plain`,children:`Details`}):(0,j.jsx)(W,{$pulse:L[e.id]!==r,"aria-label":`open sprint ${e.id}`,onClick:()=>U(e),type:`button`,variant:`prestige`,children:`Open`}),!t&&i&&(0,j.jsx)(W,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?B(e):V(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),t&&(0,j.jsxs)(W,{"aria-label":`${u.toLowerCase()} sprint ${e.id}`,onClick:()=>l(e.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),t&&(0,j.jsx)(pe,{$formatId:e.id,$percent:d,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,j.jsx)(`span`,{})})]},e.id)})}),D.length>0&&(0,j.jsx)(re,{"aria-label":`sprint rewards to claim`,children:D.map(t=>(0,j.jsxs)(A.Fragment,{children:[(0,j.jsxs)(`span`,{children:[`🎁 1 `,o[t.tier-1]]}),(0,j.jsx)(e,{"aria-label":`save reward ${t.key}`,disabled:t.full,onClick:()=>i.dailyClaimReward(t.key,`save`),type:`button`,variant:`neutral`,children:`Save`}),(0,j.jsx)(e,{"aria-label":`spend reward ${t.key}`,onClick:()=>i.dailyClaimReward(t.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},t.key))}),w&&(0,j.jsxs)(re,{"aria-label":`sprint checkpoints`,children:[(0,j.jsxs)(`span`,{children:[w.dates.length,` missed `,w.dates.length===1?`day`:`days`]}),(0,j.jsxs)(e,{"aria-label":`repair ${w.dates.length} missed days for ${w.cost}`,disabled:O<w.cost,onClick:()=>i.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · 📍 `,w.cost]})]})]}),(()=>{if(!g)return null;let{format:e,period:t}=g,r=n.daily.runs[e.id],o=r?.def.dateId===t?r:null,u=t===b(e.id,a)&&!o?.pauseLocked,m=n.daily.results[t]?.[e.id],h=()=>y(null);return(0,j.jsx)(Ee,{autoPause:f(n,e.id),current:u,def:o?.def??g.def??p(t,e.id),format:e,now:a,onAutoPause:t=>i.setTrialAutoPause(e.id,t),onClose:h,onRunAction:({kind:t,startedAt:r})=>!o||o.startedAt!==r?`This Sprint has already ended.`:t===`restart`&&!d(n,e.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?i.dailyRestart(e.id):(i.dailyForfeit(e.id),c===e.id&&l(null)),h(),null),onStart:()=>{let n=b(e.id,Date.now());n===t?(i.dailyStart(e.id),l(e.id),h()):(s(Date.now()),y({format:e,period:n}))},period:t,result:m,reward:M(e.id,t),rewarded:!!n.daily.rewarded?.[`${t}|${e.id}`],run:o})})(),(0,j.jsx)(u,{confirmLabel:`Replay`,onCancel:()=>B(null),onConfirm:()=>{V(z.id),B(null)},open:!!z,title:z?`Replay ${z.cadenceLabel} Sprint?`:``,children:z&&`Starts a new run lasting ${z.label}.`})]})},ke=({game:e})=>(0,j.jsxs)(l,{children:[(0,j.jsx)(s,{title:`Arena`}),(0,j.jsx)(Oe,{actions:e.actions,state:e.state})]});export{ke as default};