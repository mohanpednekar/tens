import{r as e,s as t}from"./_virtual_tens-features-ClvTc8KC.js";import{C as n,S as r,_ as i,b as a,c as o,d as s,f as c,g as l,h as u,m as d,o as f,p,s as m,u as h,v as g,x as _,y as v}from"./index-BAgFEcDo.js";import{Fs as y,Is as b,Pi as x,Rs as S,Vs as C,Xo as w,an as T,as as E,ji as D,nt as O,t as k,zs as A}from"./StatCard-BCrcrpGj.js";import{r as j,t as ee}from"./react-DvXU6kJ2.js";import{n as te}from"./ConfirmDialog-D36lE8JB.js";var M=j(ee(),1),N=y(),P=A.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,F=A.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,ne=A.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
  margin-bottom: ${e=>e.theme.space.sm};
`,re=A.span`
  align-items: center;
  display: inline-flex;
  gap: ${e=>e.theme.space.sm};
`,I=A(F).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,ie={"10m":`good`,"1h":`info`,"10h":`violet`},L=(e,t)=>e.color[ie[t]]??e.color.accent,ae=A(k)`
  border-left: 3px solid ${e=>L(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,oe=A.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,se=A.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,ce=A.span`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,R=A.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,le=A(R)`
  margin-inline-start: auto;
  white-space: nowrap;
`,ue=A.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,de=A.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,fe=A.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,pe=A(R)`
  display: block;
  margin-top: 0.35rem;
`,me=A.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,z=A.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,B=A.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,he=A(B)`
  margin-inline-start: auto;
`,V=A(e)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,ge=A(e)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,H=A(e)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 1.75rem;
  padding: 0 0.7em;
`,_e=A.div`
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
`,U=A.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,ve=A.div`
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
`,W=A.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,G=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},K=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:G(e)},q=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],ye=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=q.map(e=>({group:e,missing:h.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},be=A.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.4rem;
`,xe=A.button`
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
`,Se=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return q.map(i=>{let a=h.filter(e=>e.group===i.id&&n.has(e.key));return a.length===0?null:(0,N.jsxs)(be,{"aria-label":`${i.title} switches`,role:`group`,children:[(0,N.jsx)(U,{as:`span`,children:i.title}),a.map(n=>{let a=r(e.game,n.key),o=`${i.title} ${n.label}`;return(0,N.jsx)(xe,{"aria-label":`${o}: ${a?`on`:`paused`}`,"aria-pressed":a,onClick:()=>t(n.key,!a),title:`${o} is ${a?`on — tap to pause`:`paused — tap to resume`}`,type:`button`,$on:a,children:n.label},n.key)})]},i.id)})},Ce=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${O(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),J={won:`✓ Won`,expired:`Expired`},we=A.dialog`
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
`,Te=A.h2`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Y=A.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,X=A(P).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ee=A(V)`
  margin-top: ${e=>e.theme.space.md};
  width: 100%;
`,Z=({result:e})=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:J[e.lastOutcome]??J.expired}),e.bestSeconds!=null&&` · best ${G(e.bestSeconds)}`]}),Q=e=>G(e.def.limitSeconds-e.simSeconds),$=e=>Math.round(_(e)*100),De=({format:t,def:r,period:a,current:o,reward:s,rewarded:c,now:l,result:u,run:d,onClose:f,onStart:p,onRunAction:m})=>{let h=(0,M.useRef)(null),g=(0,M.useRef)(null),_=(0,M.useRef)(null),v=(0,M.useRef)(null),y=(0,M.useId)(),[b,x]=(0,M.useState)(null),[S,C]=(0,M.useState)(``),w=Ce(r),T=ye(r),E=!!(b&&d?.startedAt===b.startedAt),D=b?.kind===`restart`,O=n(d,t.id,l),k=D?`Restart`:`Forfeit`;(0,M.useLayoutEffect)(()=>{let e=h.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),g.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,M.useLayoutEffect)(()=>{E&&_.current?.focus()},[E]),(0,M.useLayoutEffect)(()=>{S&&v.current?.focus()},[S]);let A=()=>{E?(x(null),g.current.focus()):f()};return(0,N.jsxs)(we,{"aria-labelledby":y,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),A()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&A()},ref:h,role:`dialog`,children:[(0,N.jsxs)(W,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(Te,{$formatId:t.id,id:y,ref:g,tabIndex:-1,children:[t.cadenceLabel,` Trial`]}),(0,N.jsxs)(R,{children:[t.label,!o&&` · from ${a}`]})]}),(0,N.jsx)(e,{"aria-label":`Close Trial details`,onClick:f,type:`button`,variant:`ghost`,children:`Close`})]}),(0,N.jsxs)(Y,{children:[(0,N.jsx)(X,{children:`Objective`}),(0,N.jsx)(ue,{children:r.objective.label})]}),(w.length>0||T)&&(0,N.jsxs)(Y,{"aria-label":`trial ${t.id} conditions`,children:[(0,N.jsx)(X,{children:`Conditions`}),w.length>0&&(0,N.jsx)(de,{children:w.map(e=>(0,N.jsx)(fe,{$tone:e.tone,children:e.text},e.text))}),T&&(0,N.jsx)(pe,{children:T})]}),(s||o)&&(0,N.jsxs)(Y,{children:[s&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(X,{children:`Reward`}),(0,N.jsxs)(`div`,{children:[c?`✓ `:``,s]})]}),o&&(0,N.jsxs)(R,{children:[`Resets in `,K(i(t.id,l)/1e3)]})]}),d?(0,N.jsxs)(Y,{children:[(0,N.jsx)(X,{children:`This run`}),(0,N.jsx)(z,{children:(0,N.jsxs)(`strong`,{children:[O?`Paused · `:``,$(d),`% · `,Q(d),` left`]})}),!o&&(0,N.jsx)(R,{children:`This Trial keeps running after reset. Finish or forfeit it to start the new Trial.`}),S&&(0,N.jsx)(U,{ref:v,role:`status`,tabIndex:-1,children:S}),E?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`strong`,{children:[k,` this Trial?`]}),(0,N.jsxs)(R,{children:[`This run’s progress is lost`,D?` and a fresh run starts.`:`.`]}),(0,N.jsxs)(B,{children:[(0,N.jsx)(V,{ref:_,onClick:A,type:`button`,variant:`neutral`,children:`Cancel`}),(0,N.jsx)(V,{onClick:()=>{let e=m(b);x(null),e&&C(e)},type:`button`,variant:D?`prestige`:`danger`,children:k})]})]}):(0,N.jsxs)(B,{children:[o&&(0,N.jsx)(H,{"aria-label":`restart trial ${t.id}`,onClick:()=>x({kind:`restart`,startedAt:d.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,N.jsx)(H,{"aria-label":`forfeit trial ${t.id}`,onClick:()=>x({kind:`forfeit`,startedAt:d.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,N.jsxs)(N.Fragment,{children:[u&&(0,N.jsxs)(Y,{children:[(0,N.jsx)(X,{children:`Result`}),(0,N.jsx)(z,{$won:u.lastOutcome===`won`,children:(0,N.jsx)(Z,{result:u})})]}),o&&(0,N.jsx)(Ee,{"aria-label":`${u?`replay`:`start`} trial ${t.id}`,onClick:p,type:`button`,variant:`prestige`,children:u?`↻ Replay`:`🏁 Start`})]})]})},Oe=({format:t,run:n,actions:r,onBack:i,onDetails:a})=>{let{setTrialViewing:s}=r;(0,M.useLayoutEffect)(()=>(s(t.id,!0),()=>s(t.id,!1)),[t.id,s]);let c=(e,n)=>r.dailyPlay(t.id,e,n),l=$(n),u=n.def.objective??{label:``,target:0},d=n.metrics?.[u.key]??0,f={state:n.game,goal:{percent:l,label:`${l}% · ${u.label}`,ariaLabel:`progress toward the trial objective: ${u.label}`},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{buyTierQuantity:e=>c(`buyTier`,e),buyTickspeedMultiplier:e=>c(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>c(`clockSpeed`),scaleUp:()=>c(`scaleUp`),overclock:()=>c(`overclock`),consumeXpForLastTierTickspeed:e=>c(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(k,{"aria-label":`trial run ${t.id}`,"data-guide-blocker":!0,children:[(0,N.jsxs)(W,{children:[(0,N.jsxs)(P,{children:[t.cadenceLabel,` · `,t.label]}),(0,N.jsxs)(B,{children:[(0,N.jsx)(e,{"aria-label":`trial ${t.id} details`,onClick:a,type:`button`,variant:`plain`,children:`Details`}),(0,N.jsx)(e,{"aria-label":`back to trials`,onClick:i,type:`button`,variant:`prestige`,children:`Back`})]})]}),(0,N.jsxs)(U,{children:[u.label,` · now `,O(d),` · `,Q(n),` left`]}),(0,N.jsx)(ve,{$percent:l,children:(0,N.jsx)(`span`,{})}),(0,N.jsx)(Se,{onToggle:(e,t)=>c(`automation`,{key:e,enabled:t}),run:n})]}),(0,N.jsx)(o,{game:f})]})},ke=({state:t,actions:r})=>{let[o,u]=(0,M.useState)(()=>Date.now()),[f,m]=(0,M.useState)(null),[h,_]=(0,M.useState)(null);(0,M.useEffect)(()=>{let e=window.setInterval(()=>u(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:y,repair:b,run:x}=l(t,o),S=D(t),C=S?g(t):[],w=t.daily.checkpoints??0,O=(e,n)=>{if(c[e]===`checkpoint`)return`+1 Checkpoint`;if(!S)return null;let r=t.daily.rewardTiers?.[`${n}|${e}`]??a(t,e);return`+1 ${E[r-1]}`},k=f?t.daily.runs[f]:null,A=s.find(e=>e.id===f),j=e=>{let n=t.daily.runs[e.id];_({format:e,period:n?.def.dateId??v(e.id,Date.now()),def:n?.def})};return(0,N.jsxs)(`div`,{"aria-label":`trials page`,children:[k?(0,N.jsx)(Oe,{actions:r,format:A,onBack:()=>m(null),onDetails:()=>j(A),run:k}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(ne,{children:[(0,N.jsx)(F,{children:(0,N.jsxs)(`span`,{"aria-label":`trial streak`,title:`${x} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 `,y,y>0||w>0?` (+${Math.round((T({daily:{streak:y,checkpoints:w}})-1)*100)}% speed)`:``,` · `,x,`/`,10]})}),(0,N.jsxs)(re,{title:`Pause when you leave a Trial. After reset, it keeps running.`,children:[(0,N.jsx)(R,{children:`Auto-pause`}),(0,N.jsx)(te,{$on:t.daily.autoPause===!0,"aria-label":`Auto-pause Trials`,"aria-pressed":t.daily.autoPause===!0,onClick:()=>r.setTrialAutoPause(!t.daily.autoPause)})]})]}),(0,N.jsx)(oe,{children:s.map(e=>{let r=t.daily.runs[e.id],a=v(e.id,o),s=t.daily.results[a]?.[e.id],c=!r&&!s&&O(e.id,a),l=r&&(r.pauseLocked||r.def.dateId!==a),u=n(r,e.id,o),d=u?`Resume`:`Continue`,f=r?$(r):0,p=!!(r||s);return(0,N.jsxs)(ae,{$formatId:e.id,"aria-label":`trial ${e.id}`,children:[(0,N.jsxs)(se,{children:[(0,N.jsx)(ce,{$formatId:e.id,children:e.cadenceLabel}),(0,N.jsx)(R,{children:e.label}),(0,N.jsxs)(le,{"aria-label":`trial ${e.id} reset`,children:[`Resets in `,K(i(e.id,o)/1e3)]})]}),(0,N.jsxs)(me,{children:[(r||s||c)&&(0,N.jsx)(z,{$won:s?.lastOutcome===`won`&&!r,children:r?(0,N.jsxs)(N.Fragment,{children:[l&&(0,N.jsxs)(R,{children:[`From `,r.def.dateId,` · `]}),(0,N.jsxs)(`strong`,{children:[u?`Paused · `:``,f,`% · `,Q(r),` left`]})]}):s?(0,N.jsx)(Z,{result:s}):(0,N.jsx)(`span`,{"aria-label":`trial ${e.id} reward`,children:c})}),(0,N.jsxs)(he,{children:[p?(0,N.jsx)(ge,{"aria-label":`trial ${e.id} details`,onClick:()=>j(e),type:`button`,variant:`plain`,children:`Details`}):(0,N.jsx)(V,{"aria-label":`open trial ${e.id}`,onClick:()=>j(e),type:`button`,variant:`prestige`,children:`Open`}),r&&(0,N.jsxs)(V,{"aria-label":`${d.toLowerCase()} trial ${e.id}`,onClick:()=>m(e.id),type:`button`,variant:`primary`,children:[`▶ `,d]})]})]}),r&&(0,N.jsx)(_e,{$formatId:e.id,$percent:f,"aria-label":`trial ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":f,role:`progressbar`,children:(0,N.jsx)(`span`,{})})]},e.id)})}),C.length>0&&(0,N.jsx)(I,{"aria-label":`trial rewards to claim`,children:C.map(t=>(0,N.jsxs)(M.Fragment,{children:[(0,N.jsxs)(`span`,{children:[`🎁 +1 `,E[t.tier-1]]}),(0,N.jsx)(e,{"aria-label":`save reward ${t.key}`,disabled:t.full,onClick:()=>r.dailyClaimReward(t.key,`save`),type:`button`,variant:`neutral`,children:`Save`}),(0,N.jsx)(e,{"aria-label":`spend reward ${t.key}`,onClick:()=>r.dailyClaimReward(t.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},t.key))}),(w>0||b)&&(0,N.jsxs)(I,{"aria-label":`trial checkpoints`,children:[(0,N.jsxs)(`span`,{children:[w,` `,w===1?`Checkpoint`:`Checkpoints`]}),b&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`span`,{children:[b.dates.length,` missed `,b.dates.length===1?`day`:`days`]}),(0,N.jsxs)(e,{"aria-label":`repair ${b.dates.length} missed days for ${b.cost}`,disabled:w<b.cost,onClick:()=>r.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · `,b.cost]})]})]})]}),(()=>{if(!h)return null;let{format:e,period:n}=h,i=t.daily.runs[e.id],a=i?.def.dateId===n?i:null,s=n===v(e.id,o)&&!a?.pauseLocked,c=t.daily.results[n]?.[e.id],l=()=>_(null);return(0,N.jsx)(De,{current:s,def:a?.def??h.def??d(n,e.id),format:e,now:o,onClose:l,onRunAction:({kind:n,startedAt:i})=>!a||a.startedAt!==i?`This Trial has already ended.`:n===`restart`&&!p(t,e.id,Date.now())?(u(Date.now()),`This period ended. You can finish the Trial or forfeit it.`):(n===`restart`?r.dailyRestart(e.id):(r.dailyForfeit(e.id),f===e.id&&m(null)),l(),null),onStart:()=>{let t=v(e.id,Date.now());t===n?(r.dailyStart(e.id),m(e.id),l()):(u(Date.now()),_({format:e,period:t}))},period:n,result:c,reward:O(e.id,n),rewarded:!!t.daily.rewarded?.[`${n}|${e.id}`],run:a})})()]})},Ae=A.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,je=A.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
    font-weight: 700;
  }
`,Me=A.div`
  display: flex;
  gap: 0.5rem;
`,Ne=b`
  50% { transform: scale(1.18); }
`,Pe=A.span`
  background: ${e=>e.theme.color[e.$high?`warn`:`accent`]};
  border-radius: 999px;
  color: ${e=>e.theme.color.surface};
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1;
  padding: 0.2em 0.5em;
  ${e=>e.$high&&S`animation: ${Ne} 1.6s ease-in-out infinite;`}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Fe=A(e)`
  flex: 1;
  font-size: 0.95rem;
  gap: 0.4rem;
`,Ie=[{id:`trials`,icon:`🏆`,label:`Trials`,ariaLabel:`open trials`,title:`Trials — Daily, Weekly and Monthly timed Factory challenges`},{id:`factory`,icon:`🏁`,label:`Factory`,ariaLabel:`open factory challenges`,title:`Factory — beat a nerfed run to unlock each automation's speed upgrades`}],Le=({game:e,ref:n})=>{let{state:r,actions:i}=e,a=C(),o=(0,M.useId)(),[s,c]=(0,M.useState)(null),[d,p]=(0,M.useState)(null),h=x(r),g=Ie.filter(e=>e.id!==`trials`||h),_=h?u(r,Date.now()):!1,v=h?l(r,Date.now()).streak:0,y=g.some(e=>e.id===s)?s:g[0].id;return(0,M.useImperativeHandle)(n,()=>({cycleTab(){g.length<2||c(e=>{let t=g.findIndex(t=>t.id===(e??g[0].id));return g[(Math.max(t,0)+1)%g.length].id})}})),(0,N.jsxs)(Ae,{children:[(0,N.jsx)(je,{children:(0,N.jsx)(`h1`,{children:`Challenges`})}),(0,N.jsx)(Me,{role:`tablist`,"aria-label":`challenge types`,children:g.map(e=>(0,N.jsxs)(Fe,{"aria-describedby":e.id===`trials`?o:void 0,"aria-label":e.ariaLabel,"aria-selected":y===e.id,color:y===e.id?a.color.text:a.color.textMuted,onClick:()=>c(e.id),role:`tab`,title:e.title,type:`button`,children:[(0,N.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),` `,e.label,e.id===`trials`&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Pe,{$high:_===`high`,"aria-hidden":`true`,children:_===`high`?`NEW`:`🔥${v}`}),(0,N.jsx)(t,{id:o,children:_===`high`?`New daily trial available`:`Trial streak ${v}`})]})]},e.id))}),y===`factory`&&(0,N.jsx)(m,{onExit:i.exitChallenge,onStart:p,state:r}),y===`trials`&&(0,N.jsx)(ke,{actions:i,state:r}),(0,N.jsx)(f,{def:d?w.find(e=>e.id===d):null,onCancel:()=>p(null),onConfirm:()=>{i.enterChallenge(d),p(null)},state:r})]})};export{Ie as CHALLENGE_TABS,Le as default};