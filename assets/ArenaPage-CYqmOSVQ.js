import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{Cs as t,Ks as n,Li as r,Xo as i,fc as a,g as o,n as s,s as c,xs as l}from"./PageHeader-zA4-07s7.js";import{RootDiv as u}from"./ChallengesPage-BVyqhjOT.js";import{A as d,B as f,D as p,F as m,G as h,H as g,I as _,M as v,N as y,O as b,P as x,R as S,U as ee,V as te,W as C,a as w,j as ne,k as re,z as T}from"./index-wPsLySXY.js";import{t as E}from"./StatCard-BIQ3sbwM.js";import{t as D}from"./Switch-TB9l8Bsk.js";import{t as O}from"./react-DlmbjZJV.js";var k=`tens_sprints_opened`,A=()=>{try{let e=JSON.parse(localStorage.getItem(k)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},j=(e,t)=>{let n={...A(),[e]:t};try{localStorage.setItem(k,JSON.stringify(n))}catch{}return n},M=e(O(),1),N=o(),ie=a.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,P=a.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,F=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ae={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},oe=a.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,se=a.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ce=a.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,le=a.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,ue=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,de=a(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,I=a.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,fe=a(P).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,L=e=>`${Math.round(e*100)}%`,pe={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},R={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[R[t]]??e.color.accent,me=a(E)`
  border-left: 3px solid ${e=>z(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,he=a.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ge=a.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,_e=a.span`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,B=a.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,ve=a(B)`
  margin-inline-start: auto;
  white-space: nowrap;
`,V=a.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,ye=a(V).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,be=a(B).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,H=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,xe=a.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Se=a.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=a.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Ce=a(W)`
  margin-inline-start: auto;
`,G=a(c)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,we=a(c)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,K=a(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,Te=a.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>z(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,q=a.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,J=a.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Y=a(c)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Ee=a.div`
  display: flex;
  flex-direction: column;
`,De=a.section`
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
`,Oe=a.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,ke=a.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ae=a.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,je=a(c)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,X=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Z=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:X(e)},Me=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ne=a.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Pe=a.button`
  background: ${e=>e.$on?`color-mix(in srgb, ${e.theme.color.good} 18%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.$on?e.theme.color.good:e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-width: 0;
  min-height: 2.4rem;
  padding: 0.1rem 0.15rem;

  > svg {
    width: 0.64rem;
    height: 0.64rem;
    margin-inline-start: 0.13rem;
    vertical-align: -0.02rem;
  }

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
`,Fe=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Me.map(e=>{let i=p.filter(t=>t.group===e.id);return(0,N.jsxs)(Ne,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,N.jsx)(q,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,N.jsxs)(Pe,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,N.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,N.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,N.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},Ie=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Le(e);return(0,N.jsxs)(N.Fragment,{children:[i.length>0&&(0,N.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,N.jsx)($,{children:`Conditions`}),(0,N.jsx)(H,{children:i.map(e=>(0,N.jsx)(xe,{$tone:e.tone,children:e.text},e.text))})]}),(0,N.jsx)(Fe,{def:e,isOn:t,onToggle:n})]})},Le=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${i(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Re={won:`✓ Won`,expired:`Expired`},ze=a.dialog`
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
  padding: clamp(0.7rem, 4vw, ${e=>e.theme.space.lg});
  width: 27rem;

  &::backdrop {
    background: color-mix(in srgb, ${e=>e.theme.color.page} 68%, transparent);
  }
`,Be=a.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=a.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=a(ie).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ve=a(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,He=({result:e})=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:Re[e.lastOutcome]??Re.expired}),e.bestSeconds!=null&&` · best ${X(e.bestSeconds)}`]}),Ue=e=>X(e.def.limitSeconds-e.simSeconds),We=e=>Math.round(T(e)*100),Ge=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,onAutoPause:u,onClose:d,onStart:p,onRunAction:m,onToggle:h})=>{let _=(0,M.useRef)(null),v=(0,M.useRef)(null),y=(0,M.useRef)(null),b=(0,M.useRef)(null),[S,C]=(0,M.useState)(null),[w,ne]=(0,M.useState)(``),[re,T]=(0,M.useState)({}),E=!c&&r?f(n,e.id):{},O=e=>c?g(c.game,e):re[e]??E[e]??!1,k=(e,t)=>{c?h(e,t):T(n=>({...n,[e]:t}))},A=!!(S&&c?.startedAt===S.startedAt),j=S?.kind===`restart`,ie=ee(c,e.id,o),P=j?`Restart`:`Forfeit`;(0,M.useLayoutEffect)(()=>{let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),v.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,M.useLayoutEffect)(()=>{A&&y.current?.focus()},[A]),(0,M.useLayoutEffect)(()=>{w&&b.current?.focus()},[w]);let F=()=>{A?(C(null),v.current.focus()):d()};return(0,N.jsxs)(ze,{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),F()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&F()},ref:_,role:`dialog`,children:[(0,N.jsxs)(J,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(Be,{$formatId:e.id,ref:v,tabIndex:-1,children:te(t).title}),(0,N.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),(0,N.jsx)(je,{"aria-label":`Close Sprint details`,onClick:d,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Objective`}),(0,N.jsx)(V,{children:t.objective.label})]}),(r||c)&&(0,N.jsx)(Ie,{def:t,formatId:e.id,isOn:O,onToggle:k}),(i||r&&c)&&(0,N.jsxs)(Q,{children:[i&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)($,{children:`Reward`}),(0,N.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,N.jsxs)(B,{children:[`Resets in `,Z(x(e.id,o)/1e3)]})]}),(0,N.jsx)(Q,{children:(0,N.jsxs)(I,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,N.jsx)($,{children:`Auto-pause`}),(0,N.jsx)(D,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>u(!l)})]})}),c?(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`This run`}),(0,N.jsx)(U,{children:(0,N.jsxs)(`strong`,{children:[ie?`Paused · `:``,We(c),`% · `,Ue(c),` left`]})}),!r&&(0,N.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),w&&(0,N.jsx)(q,{ref:b,role:`status`,tabIndex:-1,children:w}),A?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`strong`,{children:[P,` this Sprint?`]}),(0,N.jsxs)(B,{children:[`This run’s progress is lost`,j?` and a fresh run starts.`:`.`]}),(0,N.jsxs)(W,{children:[(0,N.jsx)(G,{ref:y,onClick:F,type:`button`,variant:`neutral`,children:`Cancel`}),(0,N.jsx)(G,{onClick:()=>{let e=m(S);C(null),e&&ne(e)},type:`button`,variant:j?`prestige`:`danger`,children:P})]})]}):(0,N.jsxs)(W,{children:[r&&(0,N.jsx)(K,{"aria-label":`restart sprint ${e.id}`,onClick:()=>C({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,N.jsx)(K,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>C({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,N.jsxs)(N.Fragment,{children:[s&&(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Result`}),(0,N.jsx)(U,{$won:s.lastOutcome===`won`,children:(0,N.jsx)(He,{result:s})})]}),r&&(0,N.jsxs)(Ve,{children:[(0,N.jsxs)(Se,{children:[(0,N.jsxs)(B,{children:[`Resets in `,Z(x(e.id,o)/1e3)]}),(0,N.jsx)(G,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>p(re),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,N.jsxs)(B,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Ke=({format:e,run:t,actions:n,onBack:r,onDetails:a})=>{let{setTrialViewing:o}=n,[s,c]=(0,M.useState)(!1),l=(0,M.useId)(),u=(0,M.useId)(),d=(0,M.useRef)(null),f=(0,M.useRef)(null),p=(0,M.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,M.useLayoutEffect)(()=>{s&&f.current?.focus({preventScroll:!0})},[s]),(0,M.useEffect)(()=>{if(!s)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,M.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let h=(t,r)=>n.dailyPlay(e.id,t,r),_=We(t),v=t.def.objective??{label:``,target:0},y=t.metrics?.[v.key]??0,b=Ue(t),x=s?(0,N.jsxs)(De,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,N.jsxs)(J,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(Oe,{$formatId:e.id,id:u,ref:f,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,N.jsx)(B,{children:e.label})]}),(0,N.jsx)(je,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(ke,{children:[(0,N.jsx)(V,{children:v.label}),(0,N.jsxs)(B,{children:[`Now `,i(y),` · `,b,` left`]})]}),(0,N.jsx)(Ie,{def:t.def,formatId:e.id,isOn:e=>g(t.game,e),onToggle:(e,t)=>h(`automation`,{key:e,enabled:t})}),(0,N.jsx)(Ae,{children:(0,N.jsx)(we,{"aria-label":`sprint ${e.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:t.game,goal:{percent:_,label:`${_}% · ${v.label}`,timeLeft:b,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:x,panelId:s?l:void 0,open:s,onToggle:()=>s?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,N.jsxs)(Ee,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,N.jsx)(Y,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,N.jsx)(w,{game:S})]})},qe=(e,t,n)=>{let[r,i]=(0,M.useState)({});return(0,M.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-LyPaF19v.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Je=({state:e,actions:i,afterSprints:a})=>{let[o,s]=(0,M.useState)(()=>Date.now()),[u,f]=(0,M.useState)(null),p=qe(_(`10m`,o),_(`1h`,o),_(`10h`,o)),[g,w]=(0,M.useState)(null);(0,M.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let T=v(e,o),{streak:E,repair:D,run:O}=T,k=y(e,o,T),ie=e=>`${e} Checkpoint${e===1?``:`s`} received`,P=r(e),I=P?m(e):[],R=e.daily.checkpoints??0,z=(t,r)=>{if(re[t]===`monthlySpeed`)return e.daily.rewarded?.[`${r}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${L(n)} Factory speed`;if(!P)return null;let i=e.daily.rewardTiers?.[`${r}|${t}`]??S(e,t);return`🎁 1 ${l[i-1]}`},V=u?e.daily.runs[u]:null,H=b.find(e=>e.id===u),[xe,W]=(0,M.useState)(A),[K,q]=(0,M.useState)(null),J=e=>{i.dailyStart(e),f(e)},Y=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??_(t.id,Date.now());W(j(t.id,r)),w({format:t,period:r,def:n?.def})};return(0,N.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,N.jsx)(Ke,{actions:i,format:H,onBack:()=>f(null),onDetails:()=>Y(H),run:V}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(F,{children:[(0,N.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${O}/10 unbroken Dailies`,children:[`🔥 `,E,E>0?` (+${L(E*t)} speed)`:``]}),(R>0||D)&&(0,N.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${L(R*.02)} speed)`:``]})]}),(0,N.jsx)(oe,{"aria-label":`Last 10 Daily Sprints`,children:k.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ae[t],o=`${e}: ${i}${n>0?` · ${ie(n)}`:``}`;return(0,N.jsxs)(se,{$tone:a,"aria-label":o,title:o,children:[(0,N.jsx)(ce,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,N.jsx)(le,{"aria-hidden":`true`,children:`📍`})]},e)})}),D&&(0,N.jsx)(ue,{"aria-label":`sprint checkpoints`,children:(0,N.jsxs)(de,{"aria-label":`repair ${D.dates.length} missed ${D.dates.length===1?`day`:`days`} for ${D.cost}`,title:R<D.cost?`Not enough Checkpoints`:void 0,disabled:R<D.cost,$pulse:R>=D.cost,onClick:()=>i.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,D.cost]})}),(0,N.jsx)(he,{children:b.map(t=>{let n=e.daily.runs[t.id],r=_(t.id,o),i=e.daily.results[r]?.[t.id],a=!n&&!i&&z(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=ee(n,t.id,o),l=c?`Resume`:`Continue`,u=n?We(n):0,d=!!(n||i),m=n?te(n.def):p[t.id]?.period===r?p[t.id]:null;return(0,N.jsxs)(me,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,N.jsxs)(ge,{children:[(0,N.jsx)(_e,{$formatId:t.id,children:t.cadenceLabel}),(0,N.jsxs)(B,{children:[`· `,pe[t.id]]}),(0,N.jsxs)(ve,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Z(x(t.id,o)/1e3)]})]}),(0,N.jsx)(ye,{children:m?.title??`${t.cadenceLabel} Sprint`}),(0,N.jsx)(be,{children:m?.hook??t.style}),(0,N.jsxs)(Se,{children:[(n||i||a)&&(0,N.jsx)(U,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,N.jsxs)(N.Fragment,{children:[s&&(0,N.jsxs)(B,{children:[`From `,n.def.dateId,` · `]}),(0,N.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,Ue(n),` left`]})]}):i?(0,N.jsx)(He,{result:i}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:`Not started`}),(0,N.jsx)(`br`,{}),(0,N.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:a})]})}),!n&&!i&&!a&&(0,N.jsx)(U,{children:`Not started`}),(0,N.jsxs)(Ce,{children:[d?(0,N.jsx)(we,{"aria-label":`sprint ${t.id} details`,onClick:()=>Y(t),type:`button`,variant:`plain`,children:`Details`}):(0,N.jsx)(G,{$pulse:xe[t.id]!==r,"aria-label":`open sprint ${t.id}`,onClick:()=>Y(t),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,N.jsx)(G,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?q(t):J(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,N.jsxs)(G,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>f(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,N.jsx)(Te,{$formatId:t.id,$percent:u,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,N.jsx)(`span`,{})})]},t.id)})}),I.length>0&&(0,N.jsx)(fe,{"aria-label":`sprint rewards to claim`,children:I.map(e=>(0,N.jsxs)(M.Fragment,{children:[(0,N.jsxs)(`span`,{children:[`🎁 1 `,l[e.tier-1]]}),(0,N.jsx)(c,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>i.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,N.jsx)(c,{"aria-label":`spend reward ${e.key}`,onClick:()=>i.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),a]}),(()=>{if(!g)return null;let{format:t,period:n}=g,r=e.daily.runs[t.id],a=r?.def.dateId===n?r:null,c=n===_(t.id,o)&&!a?.pauseLocked,l=e.daily.results[n]?.[t.id],p=()=>w(null);return(0,N.jsx)(Ge,{autoPause:C(e,t.id),current:c,def:a?.def??g.def??ne(n,t.id),format:t,now:o,onAutoPause:e=>i.setTrialAutoPause(t.id,e),onClose:p,onRunAction:({kind:n,startedAt:r})=>!a||a.startedAt!==r?`This Sprint has already ended.`:n===`restart`&&!d(e,t.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(n===`restart`?i.dailyRestart(t.id):(i.dailyForfeit(t.id),u===t.id&&f(null)),p(),null),onToggle:(e,n)=>i.dailyPlay(t.id,`automation`,{key:e,enabled:n}),onStart:e=>{let r=_(t.id,Date.now());r===n?(Object.keys(e).length?i.dailyStart(t.id,{period:n,automations:e}):i.dailyStart(t.id),f(t.id),p()):(s(Date.now()),w({format:t,period:r}))},period:n,result:l,reward:z(t.id,n),rewarded:!!e.daily.rewarded?.[`${n}|${t.id}`],run:a},`${t.id}|${n}`)})(),(0,N.jsx)(h,{confirmLabel:`Replay`,onCancel:()=>q(null),onConfirm:()=>{J(K.id),q(null)},open:!!K,title:K?`Replay ${K.cadenceLabel} Sprint?`:``,children:K&&`Starts a new run lasting ${K.label}.`})]})},Ye=a.aside`
  margin-top: 0.85rem;
  padding-top: 0.7rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.5;

  & a {
    color: ${e=>e.theme.color.text};
    text-underline-offset: 0.15em;
  }
`,Xe=(0,N.jsxs)(Ye,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,N.jsx)(`a`,{href:`https://tens.mohanpednekar.com/beta`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · Android planned.`]}),Ze=({game:e})=>(0,N.jsxs)(u,{children:[(0,N.jsx)(s,{title:`Arena`}),(0,N.jsx)(Je,{actions:e.actions,state:e.state,afterSprints:Xe})]});export{Ze as default};