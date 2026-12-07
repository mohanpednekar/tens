import{Mi as e,Vo as t,f as n,fs as r,ms as i,n as a,nc as o,o as s}from"./PageHeader-DnzcU0Dk.js";import{RootDiv as c}from"./ChallengesPage-fgB-ug7Y.js";import{A as l,C as u,D as d,E as f,O as p,S as ee,T as m,_ as h,b as g,c as _,g as v,k as y,l as b,v as x,w as S,x as C,y as w}from"./index-lcB3LBwd.js";import{t as T}from"./StatCard-B4J2rPl8.js";import{i as E,t as D}from"./react-sySUN5R7.js";var O=`tens_sprints_opened`,k=()=>{try{let e=JSON.parse(localStorage.getItem(O)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},A=(e,t)=>{let n={...k(),[e]:t};try{localStorage.setItem(O,JSON.stringify(n))}catch{}return n},j=E(D(),1),M=n(),N=o.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,P=o.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,te=o.span`
  display: block;
`,F=o.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,ne=o(P).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,I=e=>`${Math.round(e*100)}%`,L={"10m":`good`,"1h":`info`,"10h":`violet`},R=(e,t)=>e.color[L[t]]??e.color.accent,re=o(T)`
  border-left: 3px solid ${e=>R(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ie=o.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ae=o.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,oe=o.span`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,z=o.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,se=o(z)`
  margin-inline-start: auto;
  white-space: nowrap;
`,ce=o.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,B=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,V=o.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,H=o(z)`
  display: block;
  margin-top: 0.35rem;
`,le=o.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=o.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,ue=o(W)`
  margin-inline-start: auto;
`,G=o(s)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,de=o(s)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,K=o(s)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 1.75rem;
  padding: 0 0.7em;
`,fe=o.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>R(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,q=o.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,pe=o.div`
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
`,me=o.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,J=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},he=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:J(e)},ge=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],_e=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=ge.map(e=>({group:e,missing:v.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},ve=o.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.4rem;
`,ye=o.button`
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
`,be=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return ge.map(r=>{let i=v.filter(e=>e.group===r.id&&n.has(e.key));return i.length===0?null:(0,M.jsxs)(ve,{"aria-label":`${r.title} switches`,role:`group`,children:[(0,M.jsx)(q,{as:`span`,children:r.title}),i.map(n=>{let i=d(e.game,n.key),a=`${r.title} ${n.label}`;return(0,M.jsx)(ye,{"aria-label":`${a}: ${i?`on`:`paused`}`,"aria-pressed":i,onClick:()=>t(n.key,!i),title:`${a} is ${i?`on — tap to pause`:`paused — tap to resume`}`,type:`button`,$on:i,children:n.label},n.key)})]},r.id)})},xe=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${t(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Se={won:`✓ Won`,expired:`Expired`},Ce=o.dialog`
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
`,we=o.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Y=o.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,X=o(N).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Te=o(G)`
  margin-top: ${e=>e.theme.space.md};
  width: 100%;
`,Z=({result:e})=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`strong`,{children:Se[e.lastOutcome]??Se.expired}),e.bestSeconds!=null&&` · best ${J(e.bestSeconds)}`]}),Q=e=>J(e.def.limitSeconds-e.simSeconds),$=e=>Math.round(f(e)*100),Ee=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:c,run:l,autoPause:u,onAutoPause:d,onClose:f,onStart:m,onRunAction:h})=>{let g=(0,j.useRef)(null),_=(0,j.useRef)(null),v=(0,j.useRef)(null),y=(0,j.useRef)(null),x=(0,j.useId)(),[S,C]=(0,j.useState)(null),[w,T]=(0,j.useState)(``),E=xe(t),D=_e(t),O=!!(S&&l?.startedAt===S.startedAt),k=S?.kind===`restart`,A=p(l,e.id,o),N=k?`Restart`:`Forfeit`;(0,j.useLayoutEffect)(()=>{let e=g.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),_.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,j.useLayoutEffect)(()=>{O&&v.current?.focus()},[O]),(0,j.useLayoutEffect)(()=>{w&&y.current?.focus()},[w]);let P=()=>{O?(C(null),_.current.focus()):f()};return(0,M.jsxs)(Ce,{"aria-labelledby":x,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),P()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&P()},ref:g,role:`dialog`,children:[(0,M.jsxs)(me,{children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(we,{$formatId:e.id,id:x,ref:_,tabIndex:-1,children:[e.cadenceLabel,` Sprint`]}),(0,M.jsxs)(z,{children:[e.label,!r&&` · from ${n}`]})]}),(0,M.jsx)(s,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`Close`})]}),(0,M.jsxs)(Y,{children:[(0,M.jsx)(X,{children:`Objective`}),(0,M.jsx)(ce,{children:t.objective.label})]}),(E.length>0||D)&&(0,M.jsxs)(Y,{"aria-label":`sprint ${e.id} conditions`,children:[(0,M.jsx)(X,{children:`Conditions`}),E.length>0&&(0,M.jsx)(B,{children:E.map(e=>(0,M.jsx)(V,{$tone:e.tone,children:e.text},e.text))}),D&&(0,M.jsx)(H,{children:D})]}),(i||r)&&(0,M.jsxs)(Y,{children:[i&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(X,{children:`Reward`}),(0,M.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&(0,M.jsxs)(z,{children:[`Resets in `,he(ee(e.id,o)/1e3)]})]}),(0,M.jsx)(Y,{children:(0,M.jsxs)(F,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,M.jsx)(X,{children:`Auto-pause`}),(0,M.jsx)(b,{$on:u,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":u,onClick:()=>d(!u)})]})}),l?(0,M.jsxs)(Y,{children:[(0,M.jsx)(X,{children:`This run`}),(0,M.jsx)(U,{children:(0,M.jsxs)(`strong`,{children:[A?`Paused · `:``,$(l),`% · `,Q(l),` left`]})}),!r&&(0,M.jsx)(z,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),w&&(0,M.jsx)(q,{ref:y,role:`status`,tabIndex:-1,children:w}),O?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`strong`,{children:[N,` this Sprint?`]}),(0,M.jsxs)(z,{children:[`This run’s progress is lost`,k?` and a fresh run starts.`:`.`]}),(0,M.jsxs)(W,{children:[(0,M.jsx)(G,{ref:v,onClick:P,type:`button`,variant:`neutral`,children:`Cancel`}),(0,M.jsx)(G,{onClick:()=>{let e=h(S);C(null),e&&T(e)},type:`button`,variant:k?`prestige`:`danger`,children:N})]})]}):(0,M.jsxs)(W,{children:[r&&(0,M.jsx)(K,{"aria-label":`restart sprint ${e.id}`,onClick:()=>C({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,M.jsx)(K,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>C({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,M.jsxs)(M.Fragment,{children:[c&&(0,M.jsxs)(Y,{children:[(0,M.jsx)(X,{children:`Result`}),(0,M.jsx)(U,{$won:c.lastOutcome===`won`,children:(0,M.jsx)(Z,{result:c})})]}),r&&(0,M.jsx)(Te,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,onClick:m,type:`button`,variant:`prestige`,children:c?`↻ Replay`:`🏁 Start`})]})]})},De=({format:e,run:n,actions:r,onBack:i,onDetails:a})=>{let{setTrialViewing:o}=r;(0,j.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let c=(t,n)=>r.dailyPlay(e.id,t,n),l=$(n),u=n.def.objective??{label:``,target:0},d=n.metrics?.[u.key]??0,f={state:n.game,goal:{percent:l,label:`${l}% · ${u.label}`,ariaLabel:`progress toward the sprint objective: ${u.label}`},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:r.recordTitleDescriptionOpened,buyTierQuantity:e=>c(`buyTier`,e),buyTickspeedMultiplier:e=>c(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>c(`clockSpeed`),scaleUp:()=>c(`scaleUp`),overclock:()=>c(`overclock`),consumeXpForLastTierTickspeed:e=>c(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(T,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,M.jsxs)(me,{children:[(0,M.jsxs)(N,{children:[e.cadenceLabel,` · `,e.label]}),(0,M.jsxs)(W,{children:[(0,M.jsx)(s,{"aria-label":`sprint ${e.id} details`,onClick:a,type:`button`,variant:`plain`,children:`Details`}),(0,M.jsx)(s,{"aria-label":`back to sprints`,onClick:i,type:`button`,variant:`prestige`,children:`Back`})]})]}),(0,M.jsxs)(q,{children:[u.label,` · now `,t(d),` · `,Q(n),` left`]}),(0,M.jsx)(pe,{$percent:l,children:(0,M.jsx)(`span`,{})}),(0,M.jsx)(be,{onToggle:(e,t)=>c(`automation`,{key:e,enabled:t}),run:n})]}),(0,M.jsx)(_,{game:f})]})},Oe=({state:t,actions:n})=>{let[a,o]=(0,j.useState)(()=>Date.now()),[c,d]=(0,j.useState)(null),[f,_]=(0,j.useState)(null);(0,j.useEffect)(()=>{let e=window.setInterval(()=>o(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:v,repair:b,run:T}=C(t,a),E=e(t),D=E?u(t):[],O=t.daily.checkpoints??0,N=(e,n)=>{if(x[e]===`checkpoint`)return`🎁 1 Checkpoint`;if(!E)return null;let i=t.daily.rewardTiers?.[`${n}|${e}`]??m(t,e);return`🎁 1 ${r[i-1]}`},F=c?t.daily.runs[c]:null,L=h.find(e=>e.id===c),[R,ce]=(0,j.useState)(k),[B,V]=(0,j.useState)(null),H=e=>{n.dailyStart(e),d(e)},W=e=>{let n=t.daily.runs[e.id],r=n?.def.dateId??S(e.id,Date.now());ce(A(e.id,r)),_({format:e,period:r,def:n?.def})};return(0,M.jsxs)(`div`,{"aria-label":`sprints page`,children:[F?(0,M.jsx)(De,{actions:n,format:L,onBack:()=>d(null),onDetails:()=>W(L),run:F}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(P,{children:[(0,M.jsxs)(`span`,{"aria-label":`sprint streak`,title:`${T} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 Streak `,v,v>0?` (+${I(v*i)} speed)`:``,` · Next Checkpoint `,T,`/`,10]}),O>0&&(0,M.jsxs)(te,{"aria-label":`sprint checkpoint bonus`,children:[`📍 `,O,` `,O===1?`Checkpoint`:`Checkpoints`,` (+`,I(O*.02),` speed)`]})]}),(0,M.jsx)(ie,{children:h.map(e=>{let n=t.daily.runs[e.id],r=S(e.id,a),i=t.daily.results[r]?.[e.id],o=!n&&!i&&N(e.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=p(n,e.id,a),l=c?`Resume`:`Continue`,u=n?$(n):0,f=!!(n||i);return(0,M.jsxs)(re,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,M.jsxs)(ae,{children:[(0,M.jsx)(oe,{$formatId:e.id,children:e.cadenceLabel}),(0,M.jsx)(z,{children:e.label}),(0,M.jsxs)(se,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,he(ee(e.id,a)/1e3)]})]}),(0,M.jsxs)(le,{children:[(n||i||o)&&(0,M.jsx)(U,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,M.jsxs)(M.Fragment,{children:[s&&(0,M.jsxs)(z,{children:[`From `,n.def.dateId,` · `]}),(0,M.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,Q(n),` left`]})]}):i?(0,M.jsx)(Z,{result:i}):(0,M.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:o})}),(0,M.jsxs)(ue,{children:[f?(0,M.jsx)(de,{"aria-label":`sprint ${e.id} details`,onClick:()=>W(e),type:`button`,variant:`plain`,children:`Details`}):(0,M.jsx)(G,{$pulse:R[e.id]!==r,"aria-label":`open sprint ${e.id}`,onClick:()=>W(e),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,M.jsx)(G,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?V(e):H(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,M.jsxs)(G,{"aria-label":`${l.toLowerCase()} sprint ${e.id}`,onClick:()=>d(e.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,M.jsx)(fe,{$formatId:e.id,$percent:u,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,M.jsx)(`span`,{})})]},e.id)})}),D.length>0&&(0,M.jsx)(ne,{"aria-label":`sprint rewards to claim`,children:D.map(e=>(0,M.jsxs)(j.Fragment,{children:[(0,M.jsxs)(`span`,{children:[`🎁 1 `,r[e.tier-1]]}),(0,M.jsx)(s,{"aria-label":`save reward ${e.key}`,disabled:e.full,onClick:()=>n.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Save`}),(0,M.jsx)(s,{"aria-label":`spend reward ${e.key}`,onClick:()=>n.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),b&&(0,M.jsxs)(ne,{"aria-label":`sprint checkpoints`,children:[(0,M.jsxs)(`span`,{children:[b.dates.length,` missed `,b.dates.length===1?`day`:`days`]}),(0,M.jsxs)(s,{"aria-label":`repair ${b.dates.length} missed days for ${b.cost}`,disabled:O<b.cost,onClick:()=>n.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · 📍 `,b.cost]})]})]}),(()=>{if(!f)return null;let{format:e,period:r}=f,i=t.daily.runs[e.id],s=i?.def.dateId===r?i:null,l=r===S(e.id,a)&&!s?.pauseLocked,u=t.daily.results[r]?.[e.id],p=()=>_(null);return(0,M.jsx)(Ee,{autoPause:y(t,e.id),current:l,def:s?.def??f.def??g(r,e.id),format:e,now:a,onAutoPause:t=>n.setTrialAutoPause(e.id,t),onClose:p,onRunAction:({kind:r,startedAt:i})=>!s||s.startedAt!==i?`This Sprint has already ended.`:r===`restart`&&!w(t,e.id,Date.now())?(o(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(r===`restart`?n.dailyRestart(e.id):(n.dailyForfeit(e.id),c===e.id&&d(null)),p(),null),onStart:()=>{let t=S(e.id,Date.now());t===r?(n.dailyStart(e.id),d(e.id),p()):(o(Date.now()),_({format:e,period:t}))},period:r,result:u,reward:N(e.id,r),rewarded:!!t.daily.rewarded?.[`${r}|${e.id}`],run:s})})(),(0,M.jsx)(l,{confirmLabel:`Replay`,onCancel:()=>V(null),onConfirm:()=>{H(B.id),V(null)},open:!!B,title:B?`Replay ${B.cadenceLabel} Sprint?`:``,children:B&&`Starts a new run lasting ${B.label}.`})]})},ke=({game:e})=>(0,M.jsxs)(c,{children:[(0,M.jsx)(a,{title:`Arena`}),(0,M.jsx)(Oe,{actions:e.actions,state:e.state})]});export{ke as default};