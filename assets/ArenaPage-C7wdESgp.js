import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{Cs as t,Ks as n,Li as r,Xo as i,fc as a,g as o,n as s,s as c,xs as l}from"./PageHeader-zA4-07s7.js";import{RootDiv as u}from"./ChallengesPage-BwhEzRrE.js";import{S as d,t as f}from"./index-B5Ls1zjZ.js";import{t as p}from"./StatCard-BIQ3sbwM.js";import{t as m}from"./Switch-TB9l8Bsk.js";import{O as h,S as g,T as _,a as v,f as y,g as b,h as x,l as S,m as C,n as w,p as T,r as ee,t as E,v as te,w as D,x as O,y as k}from"./dailyChallenges-DyZhz-Ob.js";import{t as A}from"./react-DlmbjZJV.js";var j=`tens_sprints_opened`,M=()=>{try{let e=JSON.parse(localStorage.getItem(j)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},N=(e,t)=>{let n={...M(),[e]:t};try{localStorage.setItem(j,JSON.stringify(n))}catch{}return n},P=e(A(),1),F=o(),ne=a.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,I=a.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,L=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,re={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},ie=a.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ae=a.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,oe=a.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,se=a.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,ce=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,le=a(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,R=a.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,ue=a(I).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,z=e=>`${Math.round(e*100)}%`,de={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},B={"10m":`good`,"1h":`info`,"10h":`violet`},V=(e,t)=>e.color[B[t]]??e.color.accent,fe=a(p)`
  border-left: 3px solid ${e=>V(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,pe=a.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,me=a.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,he=a.span`
  color: ${e=>V(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,H=a.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,ge=a(H)`
  margin-inline-start: auto;
  white-space: nowrap;
`,U=a.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,_e=a(U).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,ve=a(H).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,W=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,ye=a.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,be=a.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,G=a.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,K=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,xe=a(K)`
  margin-inline-start: auto;
`,q=a(c)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Se=a(c)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,J=a(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,Ce=a.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>V(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,Y=a.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,X=a.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Z=a(c)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,we=a.div`
  display: flex;
  flex-direction: column;
`,Te=a.section`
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
`,Ee=a.h2`
  color: ${e=>V(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,De=a.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Oe=a.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,ke=a(c)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Ae=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},je=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Ae(e)},Me=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ne=a.div`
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
`,Fe=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Me.map(e=>{let i=E.filter(t=>t.group===e.id);return(0,F.jsxs)(Ne,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,F.jsx)(Y,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,F.jsxs)(Pe,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,F.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,F.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,F.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},Ie=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Le(e);return(0,F.jsxs)(F.Fragment,{children:[i.length>0&&(0,F.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,F.jsx)($,{children:`Conditions`}),(0,F.jsx)(W,{children:i.map(e=>(0,F.jsx)(ye,{$tone:e.tone,children:e.text},e.text))})]}),(0,F.jsx)(Fe,{def:e,isOn:t,onToggle:n})]})},Le=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${i(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Re={won:`✓ Won`,expired:`Expired`},ze=a.dialog`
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
  color: ${e=>V(e.theme,e.$formatId)};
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
`,$=a(ne).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ve=a(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,He=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:Re[e.lastOutcome]??Re.expired}),e.bestSeconds!=null&&` · best ${Ae(e.bestSeconds)}`]}),Ue=e=>Ae(e.def.limitSeconds-e.simSeconds),We=e=>Math.round(k(e)*100),Ge=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,onAutoPause:u,onClose:d,onStart:f,onRunAction:p,onToggle:h})=>{let v=(0,P.useRef)(null),y=(0,P.useRef)(null),b=(0,P.useRef)(null),x=(0,P.useRef)(null),[S,w]=(0,P.useState)(null),[T,ee]=(0,P.useState)(``),[E,te]=(0,P.useState)({}),k=!c&&r?O(n,e.id):{},A=e=>c?D(c.game,e):E[e]??k[e]??!1,j=(e,t)=>{c?h(e,t):te(n=>({...n,[e]:t}))},M=!!(S&&c?.startedAt===S.startedAt),N=S?.kind===`restart`,ne=_(c,e.id,o),I=N?`Restart`:`Forfeit`;(0,P.useLayoutEffect)(()=>{let e=v.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),y.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,P.useLayoutEffect)(()=>{M&&b.current?.focus()},[M]),(0,P.useLayoutEffect)(()=>{T&&x.current?.focus()},[T]);let L=()=>{M?(w(null),y.current.focus()):d()};return(0,F.jsxs)(ze,{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),L()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&L()},ref:v,role:`dialog`,children:[(0,F.jsxs)(X,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(Be,{$formatId:e.id,ref:y,tabIndex:-1,children:g(t).title}),(0,F.jsxs)(H,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),(0,F.jsx)(ke,{"aria-label":`Close Sprint details`,onClick:d,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Objective`}),(0,F.jsx)(U,{children:t.objective.label})]}),(r||c)&&(0,F.jsx)(Ie,{def:t,formatId:e.id,isOn:A,onToggle:j}),(i||r&&c)&&(0,F.jsxs)(Q,{children:[i&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,F.jsxs)(H,{children:[`Resets in `,je(C(e.id,o)/1e3)]})]}),(0,F.jsx)(Q,{children:(0,F.jsxs)(R,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,F.jsx)($,{children:`Auto-pause`}),(0,F.jsx)(m,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>u(!l)})]})}),c?(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`This run`}),(0,F.jsx)(G,{children:(0,F.jsxs)(`strong`,{children:[ne?`Paused · `:``,We(c),`% · `,Ue(c),` left`]})}),!r&&(0,F.jsx)(H,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,F.jsx)(Y,{ref:x,role:`status`,tabIndex:-1,children:T}),M?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[I,` this Sprint?`]}),(0,F.jsxs)(H,{children:[`This run’s progress is lost`,N?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(K,{children:[(0,F.jsx)(q,{ref:b,onClick:L,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(q,{onClick:()=>{let e=p(S);w(null),e&&ee(e)},type:`button`,variant:N?`prestige`:`danger`,children:I})]})]}):(0,F.jsxs)(K,{children:[r&&(0,F.jsx)(J,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(J,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Result`}),(0,F.jsx)(G,{$won:s.lastOutcome===`won`,children:(0,F.jsx)(He,{result:s})})]}),r&&(0,F.jsxs)(Ve,{children:[(0,F.jsxs)(be,{children:[(0,F.jsxs)(H,{children:[`Resets in `,je(C(e.id,o)/1e3)]}),(0,F.jsx)(q,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>f(E),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,F.jsxs)(H,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Ke=({format:e,run:t,actions:n,onBack:r,onDetails:a})=>{let{setTrialViewing:o}=n,[s,c]=(0,P.useState)(!1),l=(0,P.useId)(),u=(0,P.useId)(),d=(0,P.useRef)(null),p=(0,P.useRef)(null),m=(0,P.useRef)(null),h=()=>{d.current?.contains(document.activeElement)&&m.current?.focus({preventScroll:!0}),c(!1)};(0,P.useLayoutEffect)(()=>{s&&p.current?.focus({preventScroll:!0})},[s]),(0,P.useEffect)(()=>{if(!s)return;let e=e=>{d.current?.contains(e.target)||m.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&m.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||m.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),m.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,P.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let g=(t,r)=>n.dailyPlay(e.id,t,r),_=We(t),v=t.def.objective??{label:``,target:0},y=t.metrics?.[v.key]??0,b=Ue(t),x=s?(0,F.jsxs)(Te,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,F.jsxs)(X,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(Ee,{$formatId:e.id,id:u,ref:p,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,F.jsx)(H,{children:e.label})]}),(0,F.jsx)(ke,{"aria-label":`Close Sprint controls`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(De,{children:[(0,F.jsx)(U,{children:v.label}),(0,F.jsxs)(H,{children:[`Now `,i(y),` · `,b,` left`]})]}),(0,F.jsx)(Ie,{def:t.def,formatId:e.id,isOn:e=>D(t.game,e),onToggle:(e,t)=>g(`automation`,{key:e,enabled:t})}),(0,F.jsx)(Oe,{children:(0,F.jsx)(Se,{"aria-label":`sprint ${e.id} details`,onClick:()=>{m.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:t.game,goal:{percent:_,label:`${_}% · ${v.label}`,timeLeft:b,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:x,panelId:s?l:void 0,open:s,onToggle:()=>s?h():c(!0),triggerRef:m},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>g(`buyTier`,e),buyTickspeedMultiplier:e=>g(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>g(`clockSpeed`),scaleUp:()=>g(`scaleUp`),overclock:()=>g(`overclock`),consumeXpForLastTierTickspeed:e=>g(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(we,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,F.jsx)(Z,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,F.jsx)(f,{game:S})]})},qe=(e,t,n)=>{let[r,i]=(0,P.useState)({});return(0,P.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-LyPaF19v.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Je=({state:e,actions:i,afterSprints:a})=>{let[o,s]=(0,P.useState)(()=>Date.now()),[u,f]=(0,P.useState)(null),p=qe(b(`10m`,o),b(`1h`,o),b(`10h`,o)),[m,E]=(0,P.useState)(null);(0,P.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let D=y(e,o),{streak:O,repair:k,run:A}=D,j=T(e,o,D),ne=e=>`${e} Checkpoint${e===1?``:`s`} received`,I=r(e),R=I?x(e):[],B=e.daily.checkpoints??0,V=(t,r)=>{if(ee[t]===`monthlySpeed`)return e.daily.rewarded?.[`${r}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${z(n)} Factory speed`;if(!I)return null;let i=e.daily.rewardTiers?.[`${r}|${t}`]??te(e,t);return`🎁 1 ${l[i-1]}`},U=u?e.daily.runs[u]:null,W=w.find(e=>e.id===u),[ye,K]=(0,P.useState)(M),[J,Y]=(0,P.useState)(null),X=e=>{i.dailyStart(e),f(e)},Z=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??b(t.id,Date.now());K(N(t.id,r)),E({format:t,period:r,def:n?.def})};return(0,F.jsxs)(`div`,{"aria-label":`sprints page`,children:[U?(0,F.jsx)(Ke,{actions:i,format:W,onBack:()=>f(null),onDetails:()=>Z(W),run:U}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(L,{children:[(0,F.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${A}/10 unbroken Dailies`,children:[`🔥 `,O,O>0?` (+${z(O*t)} speed)`:``]}),(B>0||k)&&(0,F.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${B} ${B===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,B,B>0?` (+${z(B*.02)} speed)`:``]})]}),(0,F.jsx)(ie,{"aria-label":`Last 10 Daily Sprints`,children:j.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=re[t],o=`${e}: ${i}${n>0?` · ${ne(n)}`:``}`;return(0,F.jsxs)(ae,{$tone:a,"aria-label":o,title:o,children:[(0,F.jsx)(oe,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,F.jsx)(se,{"aria-hidden":`true`,children:`📍`})]},e)})}),k&&(0,F.jsx)(ce,{"aria-label":`sprint checkpoints`,children:(0,F.jsxs)(le,{"aria-label":`repair ${k.dates.length} missed ${k.dates.length===1?`day`:`days`} for ${k.cost}`,title:B<k.cost?`Not enough Checkpoints`:void 0,disabled:B<k.cost,$pulse:B>=k.cost,onClick:()=>i.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,k.cost]})}),(0,F.jsx)(pe,{children:w.map(t=>{let n=e.daily.runs[t.id],r=b(t.id,o),i=e.daily.results[r]?.[t.id],a=!n&&!i&&V(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=_(n,t.id,o),l=c?`Resume`:`Continue`,u=n?We(n):0,d=!!(n||i),m=n?g(n.def):p[t.id]?.period===r?p[t.id]:null;return(0,F.jsxs)(fe,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,F.jsxs)(me,{children:[(0,F.jsx)(he,{$formatId:t.id,children:t.cadenceLabel}),(0,F.jsxs)(H,{children:[`· `,de[t.id]]}),(0,F.jsxs)(ge,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,je(C(t.id,o)/1e3)]})]}),(0,F.jsx)(_e,{children:m?.title??`${t.cadenceLabel} Sprint`}),(0,F.jsx)(ve,{children:m?.hook??t.style}),(0,F.jsxs)(be,{children:[(n||i||a)&&(0,F.jsx)(G,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(H,{children:[`From `,n.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,Ue(n),` left`]})]}):i?(0,F.jsx)(He,{result:i}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:`Not started`}),(0,F.jsx)(`br`,{}),(0,F.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:a})]})}),!n&&!i&&!a&&(0,F.jsx)(G,{children:`Not started`}),(0,F.jsxs)(xe,{children:[d?(0,F.jsx)(Se,{"aria-label":`sprint ${t.id} details`,onClick:()=>Z(t),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(q,{$pulse:ye[t.id]!==r,"aria-label":`open sprint ${t.id}`,onClick:()=>Z(t),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,F.jsx)(q,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?Y(t):X(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,F.jsxs)(q,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>f(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,F.jsx)(Ce,{$formatId:t.id,$percent:u,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,F.jsx)(`span`,{})})]},t.id)})}),R.length>0&&(0,F.jsx)(ue,{"aria-label":`sprint rewards to claim`,children:R.map(e=>(0,F.jsxs)(P.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`🎁 1 `,l[e.tier-1]]}),(0,F.jsx)(c,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>i.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,F.jsx)(c,{"aria-label":`spend reward ${e.key}`,onClick:()=>i.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),a]}),(()=>{if(!m)return null;let{format:t,period:n}=m,r=e.daily.runs[t.id],a=r?.def.dateId===n?r:null,c=n===b(t.id,o)&&!a?.pauseLocked,l=e.daily.results[n]?.[t.id],d=()=>E(null);return(0,F.jsx)(Ge,{autoPause:h(e,t.id),current:c,def:a?.def??m.def??S(n,t.id),format:t,now:o,onAutoPause:e=>i.setTrialAutoPause(t.id,e),onClose:d,onRunAction:({kind:n,startedAt:r})=>!a||a.startedAt!==r?`This Sprint has already ended.`:n===`restart`&&!v(e,t.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(n===`restart`?i.dailyRestart(t.id):(i.dailyForfeit(t.id),u===t.id&&f(null)),d(),null),onToggle:(e,n)=>i.dailyPlay(t.id,`automation`,{key:e,enabled:n}),onStart:e=>{let r=b(t.id,Date.now());r===n?(Object.keys(e).length?i.dailyStart(t.id,{period:n,automations:e}):i.dailyStart(t.id),f(t.id),d()):(s(Date.now()),E({format:t,period:r}))},period:n,result:l,reward:V(t.id,n),rewarded:!!e.daily.rewarded?.[`${n}|${t.id}`],run:a},`${t.id}|${n}`)})(),(0,F.jsx)(d,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{X(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},Ye=a.aside`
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
`,Xe=(0,F.jsxs)(Ye,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/beta`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · Android planned.`]}),Ze=({game:e})=>(0,F.jsxs)(u,{children:[(0,F.jsx)(s,{title:`Arena`}),(0,F.jsx)(Je,{actions:e.actions,state:e.state,afterSprints:Xe})]});export{Ze as default};