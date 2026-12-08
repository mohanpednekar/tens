import{Ho as e,Pi as t,h as n,hs as r,n as i,o as a,ps as o,rc as s}from"./PageHeader-3XM0EYdl.js";import{RootDiv as c}from"./ChallengesPage-CgmblH4O.js";import{A as l,C as u,D as d,E as f,O as p,S as m,T as h,_ as g,b as _,c as v,j as y,k as b,s as x,v as S,w as C,x as w,y as T}from"./index-NW2Ana6Y.js";import{t as E}from"./StatCard-DBziEcDL.js";import{i as D,t as O}from"./react-sySUN5R7.js";var k=`tens_sprints_opened`,A=()=>{try{let e=JSON.parse(localStorage.getItem(k)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},j=(e,t)=>{let n={...A(),[e]:t};try{localStorage.setItem(k,JSON.stringify(n))}catch{}return n},M=D(O(),1),N=n(),P=s.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,F=s.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,ee=s.span`
  display: block;
`,I=s.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,L=s(F).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,R=e=>`${Math.round(e*100)}%`,z={"10m":`good`,"1h":`info`,"10h":`violet`},B=(e,t)=>e.color[z[t]]??e.color.accent,te=s(E)`
  border-left: 3px solid ${e=>B(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ne=s.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,re=s.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,ie=s.span`
  color: ${e=>B(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,V=s.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,ae=s(V)`
  margin-inline-start: auto;
  white-space: nowrap;
`,H=s.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,U=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,W=s.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,G=s(V)`
  display: block;
  margin-top: 0.35rem;
`,oe=s.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,K=s.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,q=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,se=s(q)`
  margin-inline-start: auto;
`,J=s(a)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,ce=s(a)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,le=s(a)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,ue=s.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>B(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,de=s.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,fe=s.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,pe=s(a)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,me=s.div`
  display: flex;
  flex-direction: column;
`,he=s.section`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  position: absolute;
  inset: auto 0 calc(100% + 0.4rem);
  width: min(27rem, calc(100% - 2rem));
  max-height: min(65dvh, calc(100dvh - 10rem - env(safe-area-inset-top) - env(safe-area-inset-bottom)));
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0 auto;
  padding: ${e=>e.theme.space.md};
`,ge=s.h2`
  color: ${e=>B(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,_e=s.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,ve=s.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,ye=s(a)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Y=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},be=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Y(e)},xe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Se=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=xe.map(e=>({group:e,missing:g.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},Ce=s.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.55rem;

  > span:first-child {
    flex-basis: 100%;
  }
`,we=s.button`
  background: ${e=>e.$on?`color-mix(in srgb, ${e.theme.color.good} 18%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.$on?e.theme.color.good:e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-height: 1.75rem;
  padding: 0.1rem 0.6rem;

  &:not(:disabled):hover {
    border-color: ${e=>e.theme.color.accent};
  }

  &:disabled {
    border-style: dashed;
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Te=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return xe.map(r=>{let i=g.filter(e=>e.group===r.id);return(0,N.jsxs)(Ce,{"aria-label":`${r.title} switches`,role:`group`,children:[(0,N.jsx)(de,{as:`span`,children:r.title}),i.map(i=>{let a=n.has(i.key),o=a&&p(e.game,i.key),s=`${r.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?` — tap to pause`:` — tap to resume`:``;return(0,N.jsx)(we,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,disabled:!a,onClick:a?()=>t(i.key,!o):void 0,title:`${s}: ${c}${l}`,type:`button`,$on:o,children:i.label},i.key)})]},r.id)})},Ee=t=>[...(t.conditions??[]).map(e=>({text:e,tone:`rule`})),t.startBytes>0&&{text:`Start ${e(t.startBytes)} B`,tone:`start`},t.headStart?.scaleUps>0&&{text:`${t.headStart.scaleUps} Scale Up${t.headStart.scaleUps===1?``:`s`}`,tone:`start`},t.headStart?.overclock>0&&{text:`Overclock ${t.headStart.overclock}`,tone:`start`}].filter(Boolean),De={won:`✓ Won`,expired:`Expired`},Oe=s.dialog`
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
`,ke=s.h2`
  color: ${e=>B(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,X=s.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,Z=s(P).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ae=s(J)`
  margin-top: ${e=>e.theme.space.md};
  width: 100%;
`,je=({result:e})=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:De[e.lastOutcome]??De.expired}),e.bestSeconds!=null&&` · best ${Y(e.bestSeconds)}`]}),Q=e=>Y(e.def.limitSeconds-e.simSeconds),$=e=>Math.round(d(e)*100),Me=({format:e,def:t,period:n,current:r,reward:i,rewarded:o,now:s,result:c,run:l,autoPause:d,onAutoPause:f,onClose:p,onStart:m,onRunAction:h})=>{let g=(0,M.useRef)(null),_=(0,M.useRef)(null),y=(0,M.useRef)(null),x=(0,M.useRef)(null),S=(0,M.useId)(),[C,w]=(0,M.useState)(null),[T,E]=(0,M.useState)(``),D=Ee(t),O=Se(t),k=!!(C&&l?.startedAt===C.startedAt),A=C?.kind===`restart`,j=b(l,e.id,s),P=A?`Restart`:`Forfeit`;(0,M.useLayoutEffect)(()=>{let e=g.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),_.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,M.useLayoutEffect)(()=>{k&&y.current?.focus()},[k]),(0,M.useLayoutEffect)(()=>{T&&x.current?.focus()},[T]);let F=()=>{k?(w(null),_.current.focus()):p()};return(0,N.jsxs)(Oe,{"aria-labelledby":S,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),F()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&F()},ref:g,role:`dialog`,children:[(0,N.jsxs)(fe,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(ke,{$formatId:e.id,id:S,ref:_,tabIndex:-1,children:[e.cadenceLabel,` Sprint`]}),(0,N.jsxs)(V,{children:[e.label,!r&&` · from ${n}`]})]}),(0,N.jsx)(a,{"aria-label":`Close Sprint details`,onClick:p,type:`button`,variant:`ghost`,children:`Close`})]}),(0,N.jsxs)(X,{children:[(0,N.jsx)(Z,{children:`Objective`}),(0,N.jsx)(H,{children:t.objective.label})]}),(D.length>0||O)&&(0,N.jsxs)(X,{"aria-label":`sprint ${e.id} conditions`,children:[(0,N.jsx)(Z,{children:`Conditions`}),D.length>0&&(0,N.jsx)(U,{children:D.map(e=>(0,N.jsx)(W,{$tone:e.tone,children:e.text},e.text))}),O&&(0,N.jsx)(G,{children:O})]}),(i||r)&&(0,N.jsxs)(X,{children:[i&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Z,{children:`Reward`}),(0,N.jsxs)(`div`,{children:[o?`✓ `:``,i]})]}),r&&(0,N.jsxs)(V,{children:[`Resets in `,be(u(e.id,s)/1e3)]})]}),(0,N.jsx)(X,{children:(0,N.jsxs)(I,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,N.jsx)(Z,{children:`Auto-pause`}),(0,N.jsx)(v,{$on:d,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":d,onClick:()=>f(!d)})]})}),l?(0,N.jsxs)(X,{children:[(0,N.jsx)(Z,{children:`This run`}),(0,N.jsx)(K,{children:(0,N.jsxs)(`strong`,{children:[j?`Paused · `:``,$(l),`% · `,Q(l),` left`]})}),!r&&(0,N.jsx)(V,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,N.jsx)(de,{ref:x,role:`status`,tabIndex:-1,children:T}),k?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`strong`,{children:[P,` this Sprint?`]}),(0,N.jsxs)(V,{children:[`This run’s progress is lost`,A?` and a fresh run starts.`:`.`]}),(0,N.jsxs)(q,{children:[(0,N.jsx)(J,{ref:y,onClick:F,type:`button`,variant:`neutral`,children:`Cancel`}),(0,N.jsx)(J,{onClick:()=>{let e=h(C);w(null),e&&E(e)},type:`button`,variant:A?`prestige`:`danger`,children:P})]})]}):(0,N.jsxs)(q,{children:[r&&(0,N.jsx)(le,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,N.jsx)(le,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,N.jsxs)(N.Fragment,{children:[c&&(0,N.jsxs)(X,{children:[(0,N.jsx)(Z,{children:`Result`}),(0,N.jsx)(K,{$won:c.lastOutcome===`won`,children:(0,N.jsx)(je,{result:c})})]}),r&&(0,N.jsx)(Ae,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,onClick:m,type:`button`,variant:`prestige`,children:c?`↻ Replay`:`🏁 Start`})]})]})},Ne=({format:t,run:n,actions:r,onBack:i,onDetails:a})=>{let{setTrialViewing:o}=r,[s,c]=(0,M.useState)(!1),l=(0,M.useId)(),u=(0,M.useId)(),d=(0,M.useRef)(null),f=(0,M.useRef)(null),p=(0,M.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,M.useLayoutEffect)(()=>{s&&f.current?.focus({preventScroll:!0})},[s]),(0,M.useEffect)(()=>{if(!s)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,M.useLayoutEffect)(()=>(o(t.id,!0),()=>o(t.id,!1)),[t.id,o]);let h=(e,n)=>r.dailyPlay(t.id,e,n),g=$(n),_=n.def.objective??{label:``,target:0},v=n.metrics?.[_.key]??0,y=Q(n),b=s?(0,N.jsxs)(he,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,N.jsxs)(fe,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(ge,{$formatId:t.id,id:u,ref:f,tabIndex:-1,children:[t.cadenceLabel,` Sprint controls`]}),(0,N.jsx)(V,{children:t.label})]}),(0,N.jsx)(ye,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(_e,{children:[(0,N.jsx)(H,{children:_.label}),(0,N.jsxs)(V,{children:[`Now `,e(v),` · `,y,` left`]})]}),(0,N.jsx)(Te,{onToggle:(e,t)=>h(`automation`,{key:e,enabled:t}),run:n}),(0,N.jsx)(ve,{children:(0,N.jsx)(ce,{"aria-label":`sprint ${t.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:n.game,goal:{percent:g,label:`${g}% · ${_.label}`,timeLeft:y,ariaLabel:`progress toward the sprint objective: ${_.label}`,panel:b,panelId:s?l:void 0,open:s,onToggle:()=>s?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:r.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,N.jsxs)(me,{"aria-label":`sprint run ${t.id}`,"data-guide-blocker":!0,children:[(0,N.jsx)(pe,{"aria-label":`back to sprints`,onClick:i,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,N.jsx)(x,{game:S})]})},Pe=({state:e,actions:n})=>{let[i,s]=(0,M.useState)(()=>Date.now()),[c,d]=(0,M.useState)(null),[p,g]=(0,M.useState)(null);(0,M.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:v,repair:x,run:E}=m(e,i),D=t(e),O=D?C(e):[],k=e.daily.checkpoints??0,P=(t,n)=>{if(T[t]===`checkpoint`)return`🎁 1 Checkpoint`;if(!D)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??f(e,t);return`🎁 1 ${o[r-1]}`},I=c?e.daily.runs[c]:null,z=S.find(e=>e.id===c),[B,H]=(0,M.useState)(A),[U,W]=(0,M.useState)(null),G=e=>{n.dailyStart(e),d(e)},q=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??h(t.id,Date.now());H(j(t.id,r)),g({format:t,period:r,def:n?.def})};return(0,N.jsxs)(`div`,{"aria-label":`sprints page`,children:[I?(0,N.jsx)(Ne,{actions:n,format:z,onBack:()=>d(null),onDetails:()=>q(z),run:I}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(F,{children:[(0,N.jsxs)(`span`,{"aria-label":`sprint streak`,title:`${E} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 Streak `,v,v>0?` (+${R(v*r)} speed)`:``,` · Next Checkpoint `,E,`/`,10]}),k>0&&(0,N.jsxs)(ee,{"aria-label":`sprint checkpoint bonus`,children:[`📍 `,k,` `,k===1?`Checkpoint`:`Checkpoints`,` (+`,R(k*.02),` speed)`]})]}),(0,N.jsx)(ne,{children:S.map(t=>{let n=e.daily.runs[t.id],r=h(t.id,i),a=e.daily.results[r]?.[t.id],o=!n&&!a&&P(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=b(n,t.id,i),l=c?`Resume`:`Continue`,f=n?$(n):0,p=!!(n||a);return(0,N.jsxs)(te,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,N.jsxs)(re,{children:[(0,N.jsx)(ie,{$formatId:t.id,children:t.cadenceLabel}),(0,N.jsx)(V,{children:t.label}),(0,N.jsxs)(ae,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,be(u(t.id,i)/1e3)]})]}),(0,N.jsxs)(oe,{children:[(n||a||o)&&(0,N.jsx)(K,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,N.jsxs)(N.Fragment,{children:[s&&(0,N.jsxs)(V,{children:[`From `,n.def.dateId,` · `]}),(0,N.jsxs)(`strong`,{children:[c?`Paused · `:``,f,`% · `,Q(n),` left`]})]}):a?(0,N.jsx)(je,{result:a}):(0,N.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})}),(0,N.jsxs)(se,{children:[p?(0,N.jsx)(ce,{"aria-label":`sprint ${t.id} details`,onClick:()=>q(t),type:`button`,variant:`plain`,children:`Details`}):(0,N.jsx)(J,{$pulse:B[t.id]!==r,"aria-label":`open sprint ${t.id}`,onClick:()=>q(t),type:`button`,variant:`prestige`,children:`Open`}),!n&&a&&(0,N.jsx)(J,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?W(t):G(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,N.jsxs)(J,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>d(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,N.jsx)(ue,{$formatId:t.id,$percent:f,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":f,role:`progressbar`,children:(0,N.jsx)(`span`,{})})]},t.id)})}),O.length>0&&(0,N.jsx)(L,{"aria-label":`sprint rewards to claim`,children:O.map(e=>(0,N.jsxs)(M.Fragment,{children:[(0,N.jsxs)(`span`,{children:[`🎁 1 `,o[e.tier-1]]}),(0,N.jsx)(a,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>n.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,N.jsx)(a,{"aria-label":`spend reward ${e.key}`,onClick:()=>n.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),x&&(0,N.jsxs)(L,{"aria-label":`sprint checkpoints`,children:[(0,N.jsxs)(`span`,{children:[x.dates.length,` missed `,x.dates.length===1?`day`:`days`]}),(0,N.jsxs)(a,{"aria-label":`repair ${x.dates.length} missed days for ${x.cost}`,disabled:k<x.cost,onClick:()=>n.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · 📍 `,x.cost]})]})]}),(()=>{if(!p)return null;let{format:t,period:r}=p,a=e.daily.runs[t.id],o=a?.def.dateId===r?a:null,u=r===h(t.id,i)&&!o?.pauseLocked,f=e.daily.results[r]?.[t.id],m=()=>g(null);return(0,N.jsx)(Me,{autoPause:l(e,t.id),current:u,def:o?.def??p.def??w(r,t.id),format:t,now:i,onAutoPause:e=>n.setTrialAutoPause(t.id,e),onClose:m,onRunAction:({kind:r,startedAt:i})=>!o||o.startedAt!==i?`This Sprint has already ended.`:r===`restart`&&!_(e,t.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(r===`restart`?n.dailyRestart(t.id):(n.dailyForfeit(t.id),c===t.id&&d(null)),m(),null),onStart:()=>{let e=h(t.id,Date.now());e===r?(n.dailyStart(t.id),d(t.id),m()):(s(Date.now()),g({format:t,period:e}))},period:r,result:f,reward:P(t.id,r),rewarded:!!e.daily.rewarded?.[`${r}|${t.id}`],run:o})})(),(0,N.jsx)(y,{confirmLabel:`Replay`,onCancel:()=>W(null),onConfirm:()=>{G(U.id),W(null)},open:!!U,title:U?`Replay ${U.cadenceLabel} Sprint?`:``,children:U&&`Starts a new run lasting ${U.label}.`})]})},Fe=({game:e})=>(0,N.jsxs)(c,{children:[(0,N.jsx)(i,{title:`Arena`}),(0,N.jsx)(Pe,{actions:e.actions,state:e.state})]});export{Fe as default};