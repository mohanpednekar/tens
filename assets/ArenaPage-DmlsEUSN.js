import{Mi as e,Qs as t,Vo as n,cc as r,fs as i,ic as a,ms as o,n as s}from"./PageHeader-C-TmBFH-.js";import{RootDiv as c}from"./ChallengesPage-xotuOrmq.js";import{C as l,D as u,S as d,_ as f,b as p,c as m,d as h,f as g,g as _,h as v,l as y,m as b,p as x,v as S,w as C,x as w,y as T}from"./index-Bc53zwZ-.js";import{t as E}from"./StatCard-B2VD9aVy.js";import{i as D,t as O}from"./react-sySUN5R7.js";var k=`tens_sprints_opened`,A=()=>{try{let e=JSON.parse(localStorage.getItem(k)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},ee=(e,t)=>{let n={...A(),[e]:t};try{localStorage.setItem(k,JSON.stringify(n))}catch{}return n},j=D(O(),1),M=a(),N=r.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,P=r.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,te=r.span`
  display: block;
`,F=r.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,ne=r(P).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,re=e=>`${Math.round(e*100)}%`,I={"10m":`good`,"1h":`info`,"10h":`violet`},L=(e,t)=>e.color[I[t]]??e.color.accent,ie=r(E)`
  border-left: 3px solid ${e=>L(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ae=r.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,oe=r.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,se=r.span`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,R=r.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,ce=r(R)`
  margin-inline-start: auto;
  white-space: nowrap;
`,le=r.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,z=r.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,B=r.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,V=r(R)`
  display: block;
  margin-top: 0.35rem;
`,ue=r.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,H=r.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,U=r.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,de=r(U)`
  margin-inline-start: auto;
`,W=r(t)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,fe=r(t)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,G=r(t)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 1.75rem;
  padding: 0 0.7em;
`,pe=r.div`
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
`,K=r.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,me=r.div`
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
`,q=r.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,J=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},he=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:J(e)},ge=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],_e=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=ge.map(e=>({group:e,missing:h.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},ve=r.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.4rem;
`,ye=r.button`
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
`,be=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return ge.map(r=>{let i=h.filter(e=>e.group===r.id&&n.has(e.key));return i.length===0?null:(0,M.jsxs)(ve,{"aria-label":`${r.title} switches`,role:`group`,children:[(0,M.jsx)(K,{as:`span`,children:r.title}),i.map(n=>{let i=d(e.game,n.key),a=`${r.title} ${n.label}`;return(0,M.jsx)(ye,{"aria-label":`${a}: ${i?`on`:`paused`}`,"aria-pressed":i,onClick:()=>t(n.key,!i),title:`${a} is ${i?`on — tap to pause`:`paused — tap to resume`}`,type:`button`,$on:i,children:n.label},n.key)})]},r.id)})},xe=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${n(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Se={won:`✓ Won`,expired:`Expired`},Ce=r.dialog`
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
`,we=r.h2`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Y=r.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,X=r(N).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Te=r(W)`
  margin-top: ${e=>e.theme.space.md};
  width: 100%;
`,Z=({result:e})=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`strong`,{children:Se[e.lastOutcome]??Se.expired}),e.bestSeconds!=null&&` · best ${J(e.bestSeconds)}`]}),Q=e=>J(e.def.limitSeconds-e.simSeconds),$=e=>Math.round(w(e)*100),Ee=({format:e,def:n,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:u,autoPause:d,onAutoPause:p,onClose:m,onStart:h,onRunAction:g})=>{let _=(0,j.useRef)(null),v=(0,j.useRef)(null),b=(0,j.useRef)(null),x=(0,j.useRef)(null),S=(0,j.useId)(),[C,w]=(0,j.useState)(null),[T,E]=(0,j.useState)(``),D=xe(n),O=_e(n),k=!!(C&&u?.startedAt===C.startedAt),A=C?.kind===`restart`,ee=l(u,e.id,s),N=A?`Restart`:`Forfeit`;(0,j.useLayoutEffect)(()=>{let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),v.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,j.useLayoutEffect)(()=>{k&&b.current?.focus()},[k]),(0,j.useLayoutEffect)(()=>{T&&x.current?.focus()},[T]);let P=()=>{k?(w(null),v.current.focus()):m()};return(0,M.jsxs)(Ce,{"aria-labelledby":S,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),P()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&P()},ref:_,role:`dialog`,children:[(0,M.jsxs)(q,{children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(we,{$formatId:e.id,id:S,ref:v,tabIndex:-1,children:[e.cadenceLabel,` Sprint`]}),(0,M.jsxs)(R,{children:[e.label,!i&&` · from ${r}`]})]}),(0,M.jsx)(t,{"aria-label":`Close Sprint details`,onClick:m,type:`button`,variant:`ghost`,children:`Close`})]}),(0,M.jsxs)(Y,{children:[(0,M.jsx)(X,{children:`Objective`}),(0,M.jsx)(le,{children:n.objective.label})]}),(D.length>0||O)&&(0,M.jsxs)(Y,{"aria-label":`sprint ${e.id} conditions`,children:[(0,M.jsx)(X,{children:`Conditions`}),D.length>0&&(0,M.jsx)(z,{children:D.map(e=>(0,M.jsx)(B,{$tone:e.tone,children:e.text},e.text))}),O&&(0,M.jsx)(V,{children:O})]}),(a||i)&&(0,M.jsxs)(Y,{children:[a&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(X,{children:`Reward`}),(0,M.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&(0,M.jsxs)(R,{children:[`Resets in `,he(f(e.id,s)/1e3)]})]}),(0,M.jsx)(Y,{children:(0,M.jsxs)(F,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,M.jsx)(X,{children:`Auto-pause`}),(0,M.jsx)(y,{$on:d,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":d,onClick:()=>p(!d)})]})}),u?(0,M.jsxs)(Y,{children:[(0,M.jsx)(X,{children:`This run`}),(0,M.jsx)(H,{children:(0,M.jsxs)(`strong`,{children:[ee?`Paused · `:``,$(u),`% · `,Q(u),` left`]})}),!i&&(0,M.jsx)(R,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,M.jsx)(K,{ref:x,role:`status`,tabIndex:-1,children:T}),k?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`strong`,{children:[N,` this Sprint?`]}),(0,M.jsxs)(R,{children:[`This run’s progress is lost`,A?` and a fresh run starts.`:`.`]}),(0,M.jsxs)(U,{children:[(0,M.jsx)(W,{ref:b,onClick:P,type:`button`,variant:`neutral`,children:`Cancel`}),(0,M.jsx)(W,{onClick:()=>{let e=g(C);w(null),e&&E(e)},type:`button`,variant:A?`prestige`:`danger`,children:N})]})]}):(0,M.jsxs)(U,{children:[i&&(0,M.jsx)(G,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:u.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,M.jsx)(G,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:u.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,M.jsxs)(M.Fragment,{children:[c&&(0,M.jsxs)(Y,{children:[(0,M.jsx)(X,{children:`Result`}),(0,M.jsx)(H,{$won:c.lastOutcome===`won`,children:(0,M.jsx)(Z,{result:c})})]}),i&&(0,M.jsx)(Te,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,onClick:h,type:`button`,variant:`prestige`,children:c?`↻ Replay`:`🏁 Start`})]})]})},De=({format:e,run:r,actions:i,onBack:a,onDetails:o})=>{let{setTrialViewing:s}=i;(0,j.useLayoutEffect)(()=>(s(e.id,!0),()=>s(e.id,!1)),[e.id,s]);let c=(t,n)=>i.dailyPlay(e.id,t,n),l=$(r),u=r.def.objective??{label:``,target:0},d=r.metrics?.[u.key]??0,f={state:r.game,goal:{percent:l,label:`${l}% · ${u.label}`,ariaLabel:`progress toward the sprint objective: ${u.label}`},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{buyTierQuantity:e=>c(`buyTier`,e),buyTickspeedMultiplier:e=>c(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>c(`clockSpeed`),scaleUp:()=>c(`scaleUp`),overclock:()=>c(`overclock`),consumeXpForLastTierTickspeed:e=>c(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(E,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,M.jsxs)(q,{children:[(0,M.jsxs)(N,{children:[e.cadenceLabel,` · `,e.label]}),(0,M.jsxs)(U,{children:[(0,M.jsx)(t,{"aria-label":`sprint ${e.id} details`,onClick:o,type:`button`,variant:`plain`,children:`Details`}),(0,M.jsx)(t,{"aria-label":`back to sprints`,onClick:a,type:`button`,variant:`prestige`,children:`Back`})]})]}),(0,M.jsxs)(K,{children:[u.label,` · now `,n(d),` · `,Q(r),` left`]}),(0,M.jsx)(me,{$percent:l,children:(0,M.jsx)(`span`,{})}),(0,M.jsx)(be,{onToggle:(e,t)=>c(`automation`,{key:e,enabled:t}),run:r})]}),(0,M.jsx)(m,{game:f})]})},Oe=({state:n,actions:r})=>{let[a,s]=(0,j.useState)(()=>Date.now()),[c,d]=(0,j.useState)(null),[m,h]=(0,j.useState)(null);(0,j.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:y,repair:w,run:E}=_(n,a),D=e(n),O=D?S(n):[],k=n.daily.checkpoints??0,N=(e,t)=>{if(x[e]===`checkpoint`)return`🎁 1 Checkpoint`;if(!D)return null;let r=n.daily.rewardTiers?.[`${t}|${e}`]??p(n,e);return`🎁 1 ${i[r-1]}`},F=c?n.daily.runs[c]:null,I=g.find(e=>e.id===c),[L,le]=(0,j.useState)(A),[z,B]=(0,j.useState)(null),V=e=>{r.dailyStart(e),d(e)},U=e=>{let t=n.daily.runs[e.id],r=t?.def.dateId??T(e.id,Date.now());le(ee(e.id,r)),h({format:e,period:r,def:t?.def})};return(0,M.jsxs)(`div`,{"aria-label":`sprints page`,children:[F?(0,M.jsx)(De,{actions:r,format:I,onBack:()=>d(null),onDetails:()=>U(I),run:F}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(P,{children:[(0,M.jsxs)(`span`,{"aria-label":`sprint streak`,title:`${E} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 Streak `,y,y>0?` (+${re(y*o)} speed)`:``,` · Next Checkpoint `,E,`/`,10]}),k>0&&(0,M.jsxs)(te,{"aria-label":`sprint checkpoint bonus`,children:[`📍 `,k,` `,k===1?`Checkpoint`:`Checkpoints`,` (+`,re(k*.02),` speed)`]})]}),(0,M.jsx)(ae,{children:g.map(e=>{let t=n.daily.runs[e.id],r=T(e.id,a),i=n.daily.results[r]?.[e.id],o=!t&&!i&&N(e.id,r),s=t&&(t.pauseLocked||t.def.dateId!==r),c=l(t,e.id,a),u=c?`Resume`:`Continue`,p=t?$(t):0,m=!!(t||i);return(0,M.jsxs)(ie,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,M.jsxs)(oe,{children:[(0,M.jsx)(se,{$formatId:e.id,children:e.cadenceLabel}),(0,M.jsx)(R,{children:e.label}),(0,M.jsxs)(ce,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,he(f(e.id,a)/1e3)]})]}),(0,M.jsxs)(ue,{children:[(t||i||o)&&(0,M.jsx)(H,{$won:i?.lastOutcome===`won`&&!t,children:t?(0,M.jsxs)(M.Fragment,{children:[s&&(0,M.jsxs)(R,{children:[`From `,t.def.dateId,` · `]}),(0,M.jsxs)(`strong`,{children:[c?`Paused · `:``,p,`% · `,Q(t),` left`]})]}):i?(0,M.jsx)(Z,{result:i}):(0,M.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:o})}),(0,M.jsxs)(de,{children:[m?(0,M.jsx)(fe,{"aria-label":`sprint ${e.id} details`,onClick:()=>U(e),type:`button`,variant:`plain`,children:`Details`}):(0,M.jsx)(W,{$pulse:L[e.id]!==r,"aria-label":`open sprint ${e.id}`,onClick:()=>U(e),type:`button`,variant:`prestige`,children:`Open`}),!t&&i&&(0,M.jsx)(W,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?B(e):V(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),t&&(0,M.jsxs)(W,{"aria-label":`${u.toLowerCase()} sprint ${e.id}`,onClick:()=>d(e.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),t&&(0,M.jsx)(pe,{$formatId:e.id,$percent:p,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":p,role:`progressbar`,children:(0,M.jsx)(`span`,{})})]},e.id)})}),O.length>0&&(0,M.jsx)(ne,{"aria-label":`sprint rewards to claim`,children:O.map(e=>(0,M.jsxs)(j.Fragment,{children:[(0,M.jsxs)(`span`,{children:[`🎁 1 `,i[e.tier-1]]}),(0,M.jsx)(t,{"aria-label":`save reward ${e.key}`,disabled:e.full,onClick:()=>r.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Save`}),(0,M.jsx)(t,{"aria-label":`spend reward ${e.key}`,onClick:()=>r.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),w&&(0,M.jsxs)(ne,{"aria-label":`sprint checkpoints`,children:[(0,M.jsxs)(`span`,{children:[w.dates.length,` missed `,w.dates.length===1?`day`:`days`]}),(0,M.jsxs)(t,{"aria-label":`repair ${w.dates.length} missed days for ${w.cost}`,disabled:k<w.cost,onClick:()=>r.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · 📍 `,w.cost]})]})]}),(()=>{if(!m)return null;let{format:e,period:t}=m,i=n.daily.runs[e.id],o=i?.def.dateId===t?i:null,l=t===T(e.id,a)&&!o?.pauseLocked,u=n.daily.results[t]?.[e.id],f=()=>h(null);return(0,M.jsx)(Ee,{autoPause:C(n,e.id),current:l,def:o?.def??m.def??v(t,e.id),format:e,now:a,onAutoPause:t=>r.setTrialAutoPause(e.id,t),onClose:f,onRunAction:({kind:t,startedAt:i})=>!o||o.startedAt!==i?`This Sprint has already ended.`:t===`restart`&&!b(n,e.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?r.dailyRestart(e.id):(r.dailyForfeit(e.id),c===e.id&&d(null)),f(),null),onStart:()=>{let n=T(e.id,Date.now());n===t?(r.dailyStart(e.id),d(e.id),f()):(s(Date.now()),h({format:e,period:n}))},period:t,result:u,reward:N(e.id,t),rewarded:!!n.daily.rewarded?.[`${t}|${e.id}`],run:o})})(),(0,M.jsx)(u,{confirmLabel:`Replay`,onCancel:()=>B(null),onConfirm:()=>{V(z.id),B(null)},open:!!z,title:z?`Replay ${z.cadenceLabel} Sprint?`:``,children:z&&`Starts a new run lasting ${z.label}.`})]})},ke=({game:e})=>(0,M.jsxs)(c,{children:[(0,M.jsx)(s,{title:`Arena`}),(0,M.jsx)(Oe,{actions:e.actions,state:e.state})]});export{ke as default};