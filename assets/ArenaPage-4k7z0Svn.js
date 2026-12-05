import{Li as e,Zs as t,hs as n,ot as r,ps as i,r as a,rc as o,sc as s,t as c}from"./StatCard-Ds-MqWjE.js";import{RootDiv as l}from"./ChallengesPage-CYfYGe0D.js";import{n as u}from"./ConfirmDialog-CHQnMnOW.js";import{C as d,E as f,S as p,g as m,h,i as g,m as ee,n as _,o as v,p as y,r as b,t as x,u as S,v as C,y as w}from"./Switch-CAAvvlAD.js";import{c as T}from"./index-BQfiwdZ_.js";import{r as E,t as D}from"./react-DvXU6kJ2.js";var O=`tens_sprints_opened`,k=()=>{try{let e=JSON.parse(localStorage.getItem(O)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},te=(e,t)=>{let n={...k(),[e]:t};try{localStorage.setItem(O,JSON.stringify(n))}catch{}return n},A=E(D(),1),j=o(),M=s.h2`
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
`,F=e=>`${Math.round(e*100)}%`,I={"10m":`good`,"1h":`info`,"10h":`violet`},L=(e,t)=>e.color[I[t]]??e.color.accent,ie=s(c)`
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
`,W=s(t)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,fe=s(t)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,G=s(t)`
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
`,J=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},he=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:J(e)},ge=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],_e=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=ge.map(e=>({group:e,missing:_.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},ve=s.div`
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
`,be=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return ge.map(r=>{let i=_.filter(e=>e.group===r.id&&n.has(e.key));return i.length===0?null:(0,j.jsxs)(ve,{"aria-label":`${r.title} switches`,role:`group`,children:[(0,j.jsx)(K,{as:`span`,children:r.title}),i.map(n=>{let i=p(e.game,n.key),a=`${r.title} ${n.label}`;return(0,j.jsx)(ye,{"aria-label":`${a}: ${i?`on`:`paused`}`,"aria-pressed":i,onClick:()=>t(n.key,!i),title:`${a} is ${i?`on — tap to pause`:`paused — tap to resume`}`,type:`button`,$on:i,children:n.label},n.key)})]},r.id)})},xe=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${r(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Se={won:`✓ Won`,expired:`Expired`},Ce=s.dialog`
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
`,Z=({result:e})=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`strong`,{children:Se[e.lastOutcome]??Se.expired}),e.bestSeconds!=null&&` · best ${J(e.bestSeconds)}`]}),Q=e=>J(e.def.limitSeconds-e.simSeconds),$=e=>Math.round(w(e)*100),Ee=({format:e,def:n,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:l,autoPause:u,onAutoPause:f,onClose:p,onStart:m,onRunAction:h})=>{let g=(0,A.useRef)(null),_=(0,A.useRef)(null),v=(0,A.useRef)(null),y=(0,A.useRef)(null),b=(0,A.useId)(),[S,C]=(0,A.useState)(null),[w,T]=(0,A.useState)(``),E=xe(n),D=_e(n),O=!!(S&&l?.startedAt===S.startedAt),k=S?.kind===`restart`,te=d(l,e.id,s),M=k?`Restart`:`Forfeit`;(0,A.useLayoutEffect)(()=>{let e=g.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),_.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,A.useLayoutEffect)(()=>{O&&v.current?.focus()},[O]),(0,A.useLayoutEffect)(()=>{w&&y.current?.focus()},[w]);let N=()=>{O?(C(null),_.current.focus()):p()};return(0,j.jsxs)(Ce,{"aria-labelledby":b,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),N()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&N()},ref:g,role:`dialog`,children:[(0,j.jsxs)(q,{children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(we,{$formatId:e.id,id:b,ref:_,tabIndex:-1,children:[e.cadenceLabel,` Sprint`]}),(0,j.jsxs)(R,{children:[e.label,!i&&` · from ${r}`]})]}),(0,j.jsx)(t,{"aria-label":`Close Sprint details`,onClick:p,type:`button`,variant:`ghost`,children:`Close`})]}),(0,j.jsxs)(Y,{children:[(0,j.jsx)(X,{children:`Objective`}),(0,j.jsx)(le,{children:n.objective.label})]}),(E.length>0||D)&&(0,j.jsxs)(Y,{"aria-label":`sprint ${e.id} conditions`,children:[(0,j.jsx)(X,{children:`Conditions`}),E.length>0&&(0,j.jsx)(z,{children:E.map(e=>(0,j.jsx)(B,{$tone:e.tone,children:e.text},e.text))}),D&&(0,j.jsx)(V,{children:D})]}),(a||i)&&(0,j.jsxs)(Y,{children:[a&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(X,{children:`Reward`}),(0,j.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&(0,j.jsxs)(R,{children:[`Resets in `,he(ee(e.id,s)/1e3)]})]}),(0,j.jsx)(Y,{children:(0,j.jsxs)(P,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,j.jsx)(X,{children:`Auto-pause`}),(0,j.jsx)(x,{$on:u,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":u,onClick:()=>f(!u)})]})}),l?(0,j.jsxs)(Y,{children:[(0,j.jsx)(X,{children:`This run`}),(0,j.jsx)(H,{children:(0,j.jsxs)(`strong`,{children:[te?`Paused · `:``,$(l),`% · `,Q(l),` left`]})}),!i&&(0,j.jsx)(R,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),w&&(0,j.jsx)(K,{ref:y,role:`status`,tabIndex:-1,children:w}),O?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`strong`,{children:[M,` this Sprint?`]}),(0,j.jsxs)(R,{children:[`This run’s progress is lost`,k?` and a fresh run starts.`:`.`]}),(0,j.jsxs)(U,{children:[(0,j.jsx)(W,{ref:v,onClick:N,type:`button`,variant:`neutral`,children:`Cancel`}),(0,j.jsx)(W,{onClick:()=>{let e=h(S);C(null),e&&T(e)},type:`button`,variant:k?`prestige`:`danger`,children:M})]})]}):(0,j.jsxs)(U,{children:[i&&(0,j.jsx)(G,{"aria-label":`restart sprint ${e.id}`,onClick:()=>C({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,j.jsx)(G,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>C({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,j.jsxs)(j.Fragment,{children:[c&&(0,j.jsxs)(Y,{children:[(0,j.jsx)(X,{children:`Result`}),(0,j.jsx)(H,{$won:c.lastOutcome===`won`,children:(0,j.jsx)(Z,{result:c})})]}),i&&(0,j.jsx)(Te,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,onClick:m,type:`button`,variant:`prestige`,children:c?`↻ Replay`:`🏁 Start`})]})]})},De=({format:e,run:n,actions:i,onBack:a,onDetails:o})=>{let{setTrialViewing:s}=i;(0,A.useLayoutEffect)(()=>(s(e.id,!0),()=>s(e.id,!1)),[e.id,s]);let l=(t,n)=>i.dailyPlay(e.id,t,n),u=$(n),d=n.def.objective??{label:``,target:0},f=n.metrics?.[d.key]??0,p={state:n.game,goal:{percent:u,label:`${u}% · ${d.label}`,ariaLabel:`progress toward the sprint objective: ${d.label}`},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{buyTierQuantity:e=>l(`buyTier`,e),buyTickspeedMultiplier:e=>l(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>l(`clockSpeed`),scaleUp:()=>l(`scaleUp`),overclock:()=>l(`overclock`),consumeXpForLastTierTickspeed:e=>l(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(c,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,j.jsxs)(q,{children:[(0,j.jsxs)(M,{children:[e.cadenceLabel,` · `,e.label]}),(0,j.jsxs)(U,{children:[(0,j.jsx)(t,{"aria-label":`sprint ${e.id} details`,onClick:o,type:`button`,variant:`plain`,children:`Details`}),(0,j.jsx)(t,{"aria-label":`back to sprints`,onClick:a,type:`button`,variant:`prestige`,children:`Back`})]})]}),(0,j.jsxs)(K,{children:[d.label,` · now `,r(f),` · `,Q(n),` left`]}),(0,j.jsx)(me,{$percent:u,children:(0,j.jsx)(`span`,{})}),(0,j.jsx)(be,{onToggle:(e,t)=>l(`automation`,{key:e,enabled:t}),run:n})]}),(0,j.jsx)(T,{game:p})]})},Oe=({state:r,actions:a})=>{let[o,s]=(0,A.useState)(()=>Date.now()),[c,l]=(0,A.useState)(null),[p,_]=(0,A.useState)(null);(0,A.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:x,repair:w,run:T}=y(r,o),E=e(r),D=E?h(r):[],O=r.daily.checkpoints??0,M=(e,t)=>{if(g[e]===`checkpoint`)return`🎁 1 Checkpoint`;if(!E)return null;let n=r.daily.rewardTiers?.[`${t}|${e}`]??C(r,e);return`🎁 1 ${i[n-1]}`},P=c?r.daily.runs[c]:null,I=b.find(e=>e.id===c),[L,le]=(0,A.useState)(k),[z,B]=(0,A.useState)(null),V=e=>{a.dailyStart(e),l(e)},U=e=>{let t=r.daily.runs[e.id],n=t?.def.dateId??m(e.id,Date.now());le(te(e.id,n)),_({format:e,period:n,def:t?.def})};return(0,j.jsxs)(`div`,{"aria-label":`sprints page`,children:[P?(0,j.jsx)(De,{actions:a,format:I,onBack:()=>l(null),onDetails:()=>U(I),run:P}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(N,{children:[(0,j.jsxs)(`span`,{"aria-label":`sprint streak`,title:`${T} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 Streak `,x,x>0?` (+${F(x*n)} speed)`:``,` · Next Checkpoint `,T,`/`,10]}),O>0&&(0,j.jsxs)(ne,{"aria-label":`sprint checkpoint bonus`,children:[`📍 `,O,` `,O===1?`Checkpoint`:`Checkpoints`,` (+`,F(O*.02),` speed)`]})]}),(0,j.jsx)(ae,{children:b.map(e=>{let t=r.daily.runs[e.id],n=m(e.id,o),i=r.daily.results[n]?.[e.id],a=!t&&!i&&M(e.id,n),s=t&&(t.pauseLocked||t.def.dateId!==n),c=d(t,e.id,o),u=c?`Resume`:`Continue`,f=t?$(t):0,p=!!(t||i);return(0,j.jsxs)(ie,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,j.jsxs)(oe,{children:[(0,j.jsx)(se,{$formatId:e.id,children:e.cadenceLabel}),(0,j.jsx)(R,{children:e.label}),(0,j.jsxs)(ce,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,he(ee(e.id,o)/1e3)]})]}),(0,j.jsxs)(ue,{children:[(t||i||a)&&(0,j.jsx)(H,{$won:i?.lastOutcome===`won`&&!t,children:t?(0,j.jsxs)(j.Fragment,{children:[s&&(0,j.jsxs)(R,{children:[`From `,t.def.dateId,` · `]}),(0,j.jsxs)(`strong`,{children:[c?`Paused · `:``,f,`% · `,Q(t),` left`]})]}):i?(0,j.jsx)(Z,{result:i}):(0,j.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:a})}),(0,j.jsxs)(de,{children:[p?(0,j.jsx)(fe,{"aria-label":`sprint ${e.id} details`,onClick:()=>U(e),type:`button`,variant:`plain`,children:`Details`}):(0,j.jsx)(W,{$pulse:L[e.id]!==n,"aria-label":`open sprint ${e.id}`,onClick:()=>U(e),type:`button`,variant:`prestige`,children:`Open`}),!t&&i&&(0,j.jsx)(W,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?B(e):V(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),t&&(0,j.jsxs)(W,{"aria-label":`${u.toLowerCase()} sprint ${e.id}`,onClick:()=>l(e.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),t&&(0,j.jsx)(pe,{$formatId:e.id,$percent:f,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":f,role:`progressbar`,children:(0,j.jsx)(`span`,{})})]},e.id)})}),D.length>0&&(0,j.jsx)(re,{"aria-label":`sprint rewards to claim`,children:D.map(e=>(0,j.jsxs)(A.Fragment,{children:[(0,j.jsxs)(`span`,{children:[`🎁 1 `,i[e.tier-1]]}),(0,j.jsx)(t,{"aria-label":`save reward ${e.key}`,disabled:e.full,onClick:()=>a.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Save`}),(0,j.jsx)(t,{"aria-label":`spend reward ${e.key}`,onClick:()=>a.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),w&&(0,j.jsxs)(re,{"aria-label":`sprint checkpoints`,children:[(0,j.jsxs)(`span`,{children:[w.dates.length,` missed `,w.dates.length===1?`day`:`days`]}),(0,j.jsxs)(t,{"aria-label":`repair ${w.dates.length} missed days for ${w.cost}`,disabled:O<w.cost,onClick:()=>a.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · 📍 `,w.cost]})]})]}),(()=>{if(!p)return null;let{format:e,period:t}=p,n=r.daily.runs[e.id],i=n?.def.dateId===t?n:null,u=t===m(e.id,o)&&!i?.pauseLocked,d=r.daily.results[t]?.[e.id],h=()=>_(null);return(0,j.jsx)(Ee,{autoPause:f(r,e.id),current:u,def:i?.def??p.def??S(t,e.id),format:e,now:o,onAutoPause:t=>a.setTrialAutoPause(e.id,t),onClose:h,onRunAction:({kind:t,startedAt:n})=>!i||i.startedAt!==n?`This Sprint has already ended.`:t===`restart`&&!v(r,e.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?a.dailyRestart(e.id):(a.dailyForfeit(e.id),c===e.id&&l(null)),h(),null),onStart:()=>{let n=m(e.id,Date.now());n===t?(a.dailyStart(e.id),l(e.id),h()):(s(Date.now()),_({format:e,period:n}))},period:t,result:d,reward:M(e.id,t),rewarded:!!r.daily.rewarded?.[`${t}|${e.id}`],run:i})})(),(0,j.jsx)(u,{confirmLabel:`Replay`,onCancel:()=>B(null),onConfirm:()=>{V(z.id),B(null)},open:!!z,title:z?`Replay ${z.cadenceLabel} Sprint?`:``,children:z&&`Starts a new run lasting ${z.label}.`})]})},ke=({game:e})=>(0,j.jsxs)(l,{children:[(0,j.jsx)(a,{title:`Arena`}),(0,j.jsx)(Oe,{actions:e.actions,state:e.state})]});export{ke as default};