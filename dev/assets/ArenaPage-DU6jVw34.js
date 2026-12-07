import{ec as e,f as t,fs as n,ji as r,n as i,o as a,us as o,zo as s}from"./PageHeader-zROG6z0U.js";import{RootDiv as c}from"./ChallengesPage-DeR9aWv0.js";import{A as l,C as u,D as d,E as f,O as p,S as ee,T as m,_ as h,b as g,c as _,g as v,k as y,l as b,v as x,w as S,x as C,y as w}from"./index-Ce1TAQt1.js";import{t as T}from"./StatCard-BGjPMyOb.js";import{i as E,t as D}from"./react-sySUN5R7.js";var O=`tens_sprints_opened`,k=()=>{try{let e=JSON.parse(localStorage.getItem(O)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},A=(e,t)=>{let n={...k(),[e]:t};try{localStorage.setItem(O,JSON.stringify(n))}catch{}return n},j=E(D(),1),M=t(),N=e.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,P=e.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,te=e.span`
  display: block;
`,F=e.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,ne=e(P).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,I=e=>`${Math.round(e*100)}%`,L={"10m":`good`,"1h":`info`,"10h":`violet`},R=(e,t)=>e.color[L[t]]??e.color.accent,re=e(T)`
  border-left: 3px solid ${e=>R(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ie=e.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ae=e.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,oe=e.span`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,z=e.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,se=e(z)`
  margin-inline-start: auto;
  white-space: nowrap;
`,ce=e.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,B=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,V=e.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,H=e(z)`
  display: block;
  margin-top: 0.35rem;
`,le=e.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=e.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,ue=e(W)`
  margin-inline-start: auto;
`,G=e(a)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,de=e(a)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,K=e(a)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 1.75rem;
  padding: 0 0.7em;
`,fe=e.div`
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
`,q=e.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,pe=e.div`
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
`,me=e.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,J=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},he=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:J(e)},ge=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],_e=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=ge.map(e=>({group:e,missing:v.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},ve=e.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.4rem;
`,ye=e.button`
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
`,be=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return ge.map(r=>{let i=v.filter(e=>e.group===r.id&&n.has(e.key));return i.length===0?null:(0,M.jsxs)(ve,{"aria-label":`${r.title} switches`,role:`group`,children:[(0,M.jsx)(q,{as:`span`,children:r.title}),i.map(n=>{let i=d(e.game,n.key),a=`${r.title} ${n.label}`;return(0,M.jsx)(ye,{"aria-label":`${a}: ${i?`on`:`paused`}`,"aria-pressed":i,onClick:()=>t(n.key,!i),title:`${a} is ${i?`on — tap to pause`:`paused — tap to resume`}`,type:`button`,$on:i,children:n.label},n.key)})]},r.id)})},xe=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${s(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Se={won:`✓ Won`,expired:`Expired`},Ce=e.dialog`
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
`,we=e.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Y=e.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,X=e(N).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Te=e(G)`
  margin-top: ${e=>e.theme.space.md};
  width: 100%;
`,Z=({result:e})=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`strong`,{children:Se[e.lastOutcome]??Se.expired}),e.bestSeconds!=null&&` · best ${J(e.bestSeconds)}`]}),Q=e=>J(e.def.limitSeconds-e.simSeconds),$=e=>Math.round(f(e)*100),Ee=({format:e,def:t,period:n,current:r,reward:i,rewarded:o,now:s,result:c,run:l,autoPause:u,onAutoPause:d,onClose:f,onStart:m,onRunAction:h})=>{let g=(0,j.useRef)(null),_=(0,j.useRef)(null),v=(0,j.useRef)(null),y=(0,j.useRef)(null),x=(0,j.useId)(),[S,C]=(0,j.useState)(null),[w,T]=(0,j.useState)(``),E=xe(t),D=_e(t),O=!!(S&&l?.startedAt===S.startedAt),k=S?.kind===`restart`,A=p(l,e.id,s),N=k?`Restart`:`Forfeit`;(0,j.useLayoutEffect)(()=>{let e=g.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),_.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,j.useLayoutEffect)(()=>{O&&v.current?.focus()},[O]),(0,j.useLayoutEffect)(()=>{w&&y.current?.focus()},[w]);let P=()=>{O?(C(null),_.current.focus()):f()};return(0,M.jsxs)(Ce,{"aria-labelledby":x,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),P()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&P()},ref:g,role:`dialog`,children:[(0,M.jsxs)(me,{children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(we,{$formatId:e.id,id:x,ref:_,tabIndex:-1,children:[e.cadenceLabel,` Sprint`]}),(0,M.jsxs)(z,{children:[e.label,!r&&` · from ${n}`]})]}),(0,M.jsx)(a,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`Close`})]}),(0,M.jsxs)(Y,{children:[(0,M.jsx)(X,{children:`Objective`}),(0,M.jsx)(ce,{children:t.objective.label})]}),(E.length>0||D)&&(0,M.jsxs)(Y,{"aria-label":`sprint ${e.id} conditions`,children:[(0,M.jsx)(X,{children:`Conditions`}),E.length>0&&(0,M.jsx)(B,{children:E.map(e=>(0,M.jsx)(V,{$tone:e.tone,children:e.text},e.text))}),D&&(0,M.jsx)(H,{children:D})]}),(i||r)&&(0,M.jsxs)(Y,{children:[i&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(X,{children:`Reward`}),(0,M.jsxs)(`div`,{children:[o?`✓ `:``,i]})]}),r&&(0,M.jsxs)(z,{children:[`Resets in `,he(ee(e.id,s)/1e3)]})]}),(0,M.jsx)(Y,{children:(0,M.jsxs)(F,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,M.jsx)(X,{children:`Auto-pause`}),(0,M.jsx)(b,{$on:u,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":u,onClick:()=>d(!u)})]})}),l?(0,M.jsxs)(Y,{children:[(0,M.jsx)(X,{children:`This run`}),(0,M.jsx)(U,{children:(0,M.jsxs)(`strong`,{children:[A?`Paused · `:``,$(l),`% · `,Q(l),` left`]})}),!r&&(0,M.jsx)(z,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),w&&(0,M.jsx)(q,{ref:y,role:`status`,tabIndex:-1,children:w}),O?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`strong`,{children:[N,` this Sprint?`]}),(0,M.jsxs)(z,{children:[`This run’s progress is lost`,k?` and a fresh run starts.`:`.`]}),(0,M.jsxs)(W,{children:[(0,M.jsx)(G,{ref:v,onClick:P,type:`button`,variant:`neutral`,children:`Cancel`}),(0,M.jsx)(G,{onClick:()=>{let e=h(S);C(null),e&&T(e)},type:`button`,variant:k?`prestige`:`danger`,children:N})]})]}):(0,M.jsxs)(W,{children:[r&&(0,M.jsx)(K,{"aria-label":`restart sprint ${e.id}`,onClick:()=>C({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,M.jsx)(K,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>C({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,M.jsxs)(M.Fragment,{children:[c&&(0,M.jsxs)(Y,{children:[(0,M.jsx)(X,{children:`Result`}),(0,M.jsx)(U,{$won:c.lastOutcome===`won`,children:(0,M.jsx)(Z,{result:c})})]}),r&&(0,M.jsx)(Te,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,onClick:m,type:`button`,variant:`prestige`,children:c?`↻ Replay`:`🏁 Start`})]})]})},De=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:o}=n;(0,j.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let c=(t,r)=>n.dailyPlay(e.id,t,r),l=$(t),u=t.def.objective??{label:``,target:0},d=t.metrics?.[u.key]??0,f={state:t.game,goal:{percent:l,label:`${l}% · ${u.label}`,ariaLabel:`progress toward the sprint objective: ${u.label}`},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>c(`buyTier`,e),buyTickspeedMultiplier:e=>c(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>c(`clockSpeed`),scaleUp:()=>c(`scaleUp`),overclock:()=>c(`overclock`),consumeXpForLastTierTickspeed:e=>c(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(T,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,M.jsxs)(me,{children:[(0,M.jsxs)(N,{children:[e.cadenceLabel,` · `,e.label]}),(0,M.jsxs)(W,{children:[(0,M.jsx)(a,{"aria-label":`sprint ${e.id} details`,onClick:i,type:`button`,variant:`plain`,children:`Details`}),(0,M.jsx)(a,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`prestige`,children:`Back`})]})]}),(0,M.jsxs)(q,{children:[u.label,` · now `,s(d),` · `,Q(t),` left`]}),(0,M.jsx)(pe,{$percent:l,children:(0,M.jsx)(`span`,{})}),(0,M.jsx)(be,{onToggle:(e,t)=>c(`automation`,{key:e,enabled:t}),run:t})]}),(0,M.jsx)(_,{game:f})]})},Oe=({state:e,actions:t})=>{let[i,s]=(0,j.useState)(()=>Date.now()),[c,d]=(0,j.useState)(null),[f,_]=(0,j.useState)(null);(0,j.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:v,repair:b,run:T}=C(e,i),E=r(e),D=E?u(e):[],O=e.daily.checkpoints??0,N=(t,n)=>{if(x[t]===`checkpoint`)return`🎁 1 Checkpoint`;if(!E)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??m(e,t);return`🎁 1 ${o[r-1]}`},F=c?e.daily.runs[c]:null,L=h.find(e=>e.id===c),[R,ce]=(0,j.useState)(k),[B,V]=(0,j.useState)(null),H=e=>{t.dailyStart(e),d(e)},W=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??S(t.id,Date.now());ce(A(t.id,r)),_({format:t,period:r,def:n?.def})};return(0,M.jsxs)(`div`,{"aria-label":`sprints page`,children:[F?(0,M.jsx)(De,{actions:t,format:L,onBack:()=>d(null),onDetails:()=>W(L),run:F}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(P,{children:[(0,M.jsxs)(`span`,{"aria-label":`sprint streak`,title:`${T} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 Streak `,v,v>0?` (+${I(v*n)} speed)`:``,` · Next Checkpoint `,T,`/`,10]}),O>0&&(0,M.jsxs)(te,{"aria-label":`sprint checkpoint bonus`,children:[`📍 `,O,` `,O===1?`Checkpoint`:`Checkpoints`,` (+`,I(O*.02),` speed)`]})]}),(0,M.jsx)(ie,{children:h.map(t=>{let n=e.daily.runs[t.id],r=S(t.id,i),a=e.daily.results[r]?.[t.id],o=!n&&!a&&N(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=p(n,t.id,i),l=c?`Resume`:`Continue`,u=n?$(n):0,f=!!(n||a);return(0,M.jsxs)(re,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,M.jsxs)(ae,{children:[(0,M.jsx)(oe,{$formatId:t.id,children:t.cadenceLabel}),(0,M.jsx)(z,{children:t.label}),(0,M.jsxs)(se,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,he(ee(t.id,i)/1e3)]})]}),(0,M.jsxs)(le,{children:[(n||a||o)&&(0,M.jsx)(U,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,M.jsxs)(M.Fragment,{children:[s&&(0,M.jsxs)(z,{children:[`From `,n.def.dateId,` · `]}),(0,M.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,Q(n),` left`]})]}):a?(0,M.jsx)(Z,{result:a}):(0,M.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})}),(0,M.jsxs)(ue,{children:[f?(0,M.jsx)(de,{"aria-label":`sprint ${t.id} details`,onClick:()=>W(t),type:`button`,variant:`plain`,children:`Details`}):(0,M.jsx)(G,{$pulse:R[t.id]!==r,"aria-label":`open sprint ${t.id}`,onClick:()=>W(t),type:`button`,variant:`prestige`,children:`Open`}),!n&&a&&(0,M.jsx)(G,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?V(t):H(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,M.jsxs)(G,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>d(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,M.jsx)(fe,{$formatId:t.id,$percent:u,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,M.jsx)(`span`,{})})]},t.id)})}),D.length>0&&(0,M.jsx)(ne,{"aria-label":`sprint rewards to claim`,children:D.map(e=>(0,M.jsxs)(j.Fragment,{children:[(0,M.jsxs)(`span`,{children:[`🎁 1 `,o[e.tier-1]]}),(0,M.jsx)(a,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>t.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,M.jsx)(a,{"aria-label":`spend reward ${e.key}`,onClick:()=>t.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),b&&(0,M.jsxs)(ne,{"aria-label":`sprint checkpoints`,children:[(0,M.jsxs)(`span`,{children:[b.dates.length,` missed `,b.dates.length===1?`day`:`days`]}),(0,M.jsxs)(a,{"aria-label":`repair ${b.dates.length} missed days for ${b.cost}`,disabled:O<b.cost,onClick:()=>t.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · 📍 `,b.cost]})]})]}),(()=>{if(!f)return null;let{format:n,period:r}=f,a=e.daily.runs[n.id],o=a?.def.dateId===r?a:null,l=r===S(n.id,i)&&!o?.pauseLocked,u=e.daily.results[r]?.[n.id],p=()=>_(null);return(0,M.jsx)(Ee,{autoPause:y(e,n.id),current:l,def:o?.def??f.def??g(r,n.id),format:n,now:i,onAutoPause:e=>t.setTrialAutoPause(n.id,e),onClose:p,onRunAction:({kind:r,startedAt:i})=>!o||o.startedAt!==i?`This Sprint has already ended.`:r===`restart`&&!w(e,n.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(r===`restart`?t.dailyRestart(n.id):(t.dailyForfeit(n.id),c===n.id&&d(null)),p(),null),onStart:()=>{let e=S(n.id,Date.now());e===r?(t.dailyStart(n.id),d(n.id),p()):(s(Date.now()),_({format:n,period:e}))},period:r,result:u,reward:N(n.id,r),rewarded:!!e.daily.rewarded?.[`${r}|${n.id}`],run:o})})(),(0,M.jsx)(l,{confirmLabel:`Replay`,onCancel:()=>V(null),onConfirm:()=>{H(B.id),V(null)},open:!!B,title:B?`Replay ${B.cadenceLabel} Sprint?`:``,children:B&&`Starts a new run lasting ${B.label}.`})]})},ke=({game:e})=>(0,M.jsxs)(c,{children:[(0,M.jsx)(i,{title:`Arena`}),(0,M.jsx)(Oe,{actions:e.actions,state:e.state})]});export{ke as default};