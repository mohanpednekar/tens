import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{Cs as t,Ks as n,Li as r,Xo as i,fc as a,g as o,n as s,s as c,xs as l}from"./PageHeader-yQY6gMhl.js";import{RootDiv as u}from"./ChallengesPage-fJ4CuuTw.js";import{B as d,F as f,G as p,H as m,I as h,J as g,K as _,L as v,P as y,R as b,U as x,V as S,X as ee,Y as C,Z as w,b as te,q as T,t as E,x as D,z as ne}from"./index-CIEH-n70.js";import{t as O}from"./Switch--VDMfdhw.js";import{t as k}from"./react-DlmbjZJV.js";var A=`tens_sprints_opened`,j=()=>{try{let e=JSON.parse(localStorage.getItem(A)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},M=(e,t)=>{let n={...j(),[e]:t};try{localStorage.setItem(A,JSON.stringify(n))}catch{}return n},N=e(k(),1),P=o(),re=a.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,F=a.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,I=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ie={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},ae=a.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,oe=a.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,se=a.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,ce=a.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,le=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,ue=a(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,L=a.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,de=a(F).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,R=e=>`${Math.round(e*100)}%`,fe={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},z={"10m":`good`,"1h":`info`,"10h":`violet`},B=(e,t)=>e.color[z[t]]??e.color.accent,pe=a(D)`
  border-left: 3px solid ${e=>B(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,me=a.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,he=a.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,ge=a.span`
  color: ${e=>B(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,V=a.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,_e=a(V)`
  margin-inline-start: auto;
  white-space: nowrap;
`,H=a.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,ve=a(H).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,ye=a(V).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,U=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,be=a.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,xe=a.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,W=a.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,G=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Se=a(G)`
  margin-inline-start: auto;
`,K=a(c)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Ce=a(c)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,q=a(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,we=a.div`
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
`,J=a.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,Y=a.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,X=a(c)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Te=a.div`
  display: flex;
  flex-direction: column;
`,Ee=a.section`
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
`,De=a.h2`
  color: ${e=>B(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Oe=a.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,ke=a.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,Ae=a(c)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},je=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Me=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ne=a.div`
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
`,Fe=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Me.map(e=>{let i=y.filter(t=>t.group===e.id);return(0,P.jsxs)(Ne,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,P.jsx)(J,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,P.jsxs)(Pe,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,P.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,P.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,P.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},Ie=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Le(e);return(0,P.jsxs)(P.Fragment,{children:[i.length>0&&(0,P.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,P.jsx)($,{children:`Conditions`}),(0,P.jsx)(U,{children:i.map(e=>(0,P.jsx)(be,{$tone:e.tone,children:e.text},e.text))})]}),(0,P.jsx)(Fe,{def:e,isOn:t,onToggle:n})]})},Le=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${i(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Re={won:`✓ Won`,expired:`Expired`},ze=a.dialog`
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
  color: ${e=>B(e.theme,e.$formatId)};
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
`,$=a(re).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ve=a(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,He=({result:e})=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:Re[e.lastOutcome]??Re.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),Ue=e=>Z(e.def.limitSeconds-e.simSeconds),We=e=>Math.round(_(e)*100),Ge=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,onAutoPause:u,onClose:d,onStart:f,onRunAction:p,onToggle:m})=>{let h=(0,N.useRef)(null),_=(0,N.useRef)(null),v=(0,N.useRef)(null),y=(0,N.useRef)(null),[b,x]=(0,N.useState)(null),[w,te]=(0,N.useState)(``),[E,D]=(0,N.useState)({}),ne=!c&&r?T(n,e.id):{},k=e=>c?C(c.game,e):E[e]??ne[e]??!1,A=(e,t)=>{c?m(e,t):D(n=>({...n,[e]:t}))},j=!!(b&&c?.startedAt===b.startedAt),M=b?.kind===`restart`,re=ee(c,e.id,o),F=M?`Restart`:`Forfeit`;(0,N.useLayoutEffect)(()=>{let e=h.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),_.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,N.useLayoutEffect)(()=>{j&&v.current?.focus()},[j]),(0,N.useLayoutEffect)(()=>{w&&y.current?.focus()},[w]);let I=()=>{j?(x(null),_.current.focus()):d()};return(0,P.jsxs)(ze,{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),I()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&I()},ref:h,role:`dialog`,children:[(0,P.jsxs)(Y,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(Be,{$formatId:e.id,ref:_,tabIndex:-1,children:g(t).title}),(0,P.jsxs)(V,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),(0,P.jsx)(Ae,{"aria-label":`Close Sprint details`,onClick:d,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Objective`}),(0,P.jsx)(H,{children:t.objective.label})]}),(r||c)&&(0,P.jsx)(Ie,{def:t,formatId:e.id,isOn:k,onToggle:A}),(i||r&&c)&&(0,P.jsxs)(Q,{children:[i&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)($,{children:`Reward`}),(0,P.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,P.jsxs)(V,{children:[`Resets in `,je(S(e.id,o)/1e3)]})]}),(0,P.jsx)(Q,{children:(0,P.jsxs)(L,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,P.jsx)($,{children:`Auto-pause`}),(0,P.jsx)(O,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>u(!l)})]})}),c?(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`This run`}),(0,P.jsx)(W,{children:(0,P.jsxs)(`strong`,{children:[re?`Paused · `:``,We(c),`% · `,Ue(c),` left`]})}),!r&&(0,P.jsx)(V,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),w&&(0,P.jsx)(J,{ref:y,role:`status`,tabIndex:-1,children:w}),j?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`strong`,{children:[F,` this Sprint?`]}),(0,P.jsxs)(V,{children:[`This run’s progress is lost`,M?` and a fresh run starts.`:`.`]}),(0,P.jsxs)(G,{children:[(0,P.jsx)(K,{ref:v,onClick:I,type:`button`,variant:`neutral`,children:`Cancel`}),(0,P.jsx)(K,{onClick:()=>{let e=p(b);x(null),e&&te(e)},type:`button`,variant:M?`prestige`:`danger`,children:F})]})]}):(0,P.jsxs)(G,{children:[r&&(0,P.jsx)(q,{"aria-label":`restart sprint ${e.id}`,onClick:()=>x({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,P.jsx)(q,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>x({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,P.jsxs)(P.Fragment,{children:[s&&(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Result`}),(0,P.jsx)(W,{$won:s.lastOutcome===`won`,children:(0,P.jsx)(He,{result:s})})]}),r&&(0,P.jsxs)(Ve,{children:[(0,P.jsxs)(xe,{children:[(0,P.jsxs)(V,{children:[`Resets in `,je(S(e.id,o)/1e3)]}),(0,P.jsx)(K,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>f(E),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,P.jsxs)(V,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Ke=({format:e,run:t,actions:n,onBack:r,onDetails:a})=>{let{setTrialViewing:o}=n,[s,c]=(0,N.useState)(!1),l=(0,N.useId)(),u=(0,N.useId)(),d=(0,N.useRef)(null),f=(0,N.useRef)(null),p=(0,N.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,N.useLayoutEffect)(()=>{s&&f.current?.focus({preventScroll:!0})},[s]),(0,N.useEffect)(()=>{if(!s)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,N.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let h=(t,r)=>n.dailyPlay(e.id,t,r),g=We(t),_=t.def.objective??{label:``,target:0},v=t.metrics?.[_.key]??0,y=Ue(t),b=s?(0,P.jsxs)(Ee,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,P.jsxs)(Y,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(De,{$formatId:e.id,id:u,ref:f,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,P.jsx)(V,{children:e.label})]}),(0,P.jsx)(Ae,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Oe,{children:[(0,P.jsx)(H,{children:_.label}),(0,P.jsxs)(V,{children:[`Now `,i(v),` · `,y,` left`]})]}),(0,P.jsx)(Ie,{def:t.def,formatId:e.id,isOn:e=>C(t.game,e),onToggle:(e,t)=>h(`automation`,{key:e,enabled:t})}),(0,P.jsx)(ke,{children:(0,P.jsx)(Ce,{"aria-label":`sprint ${e.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,x={state:t.game,goal:{percent:g,label:`${g}% · ${_.label}`,timeLeft:y,ariaLabel:`progress toward the sprint objective: ${_.label}`,panel:b,panelId:s?l:void 0,open:s,onToggle:()=>s?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,P.jsxs)(Te,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,P.jsx)(X,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,P.jsx)(E,{game:x})]})},qe=(e,t,n)=>{let[r,i]=(0,N.useState)({});return(0,N.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-CFTD-JjO.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Je=({state:e,actions:i,afterSprints:a})=>{let[o,s]=(0,N.useState)(()=>Date.now()),[u,_]=(0,N.useState)(null),y=qe(x(`10m`,o),x(`1h`,o),x(`10h`,o)),[C,T]=(0,N.useState)(null);(0,N.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let E=ne(e,o),{streak:D,repair:O,run:k}=E,A=d(e,o,E),re=e=>`${e} Checkpoint${e===1?``:`s`} received`,F=r(e),L=F?m(e):[],z=e.daily.checkpoints??0,B=(t,r)=>{if(h[t]===`monthlySpeed`)return e.daily.rewarded?.[`${r}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${R(n)} Factory speed`;if(!F)return null;let i=e.daily.rewardTiers?.[`${r}|${t}`]??p(e,t);return`🎁 1 ${l[i-1]}`},H=u?e.daily.runs[u]:null,U=f.find(e=>e.id===u),[be,G]=(0,N.useState)(j),[q,J]=(0,N.useState)(null),Y=e=>{i.dailyStart(e),_(e)},X=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??x(t.id,Date.now());G(M(t.id,r)),T({format:t,period:r,def:n?.def})};return(0,P.jsxs)(`div`,{"aria-label":`sprints page`,children:[H?(0,P.jsx)(Ke,{actions:i,format:U,onBack:()=>_(null),onDetails:()=>X(U),run:H}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(I,{children:[(0,P.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${k}/10 unbroken Dailies`,children:[`🔥 `,D,D>0?` (+${R(D*t)} speed)`:``]}),(z>0||O)&&(0,P.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${z} ${z===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,z,z>0?` (+${R(z*.02)} speed)`:``]})]}),(0,P.jsx)(ae,{"aria-label":`Last 10 Daily Sprints`,children:A.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ie[t],o=`${e}: ${i}${n>0?` · ${re(n)}`:``}`;return(0,P.jsxs)(oe,{$tone:a,"aria-label":o,title:o,children:[(0,P.jsx)(se,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,P.jsx)(ce,{"aria-hidden":`true`,children:`📍`})]},e)})}),O&&(0,P.jsx)(le,{"aria-label":`sprint checkpoints`,children:(0,P.jsxs)(ue,{"aria-label":`repair ${O.dates.length} missed ${O.dates.length===1?`day`:`days`} for ${O.cost}`,title:z<O.cost?`Not enough Checkpoints`:void 0,disabled:z<O.cost,$pulse:z>=O.cost,onClick:()=>i.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,O.cost]})}),(0,P.jsx)(me,{children:f.map(t=>{let n=e.daily.runs[t.id],r=x(t.id,o),i=e.daily.results[r]?.[t.id],a=!n&&!i&&B(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=ee(n,t.id,o),l=c?`Resume`:`Continue`,u=n?We(n):0,d=!!(n||i),f=n?g(n.def):y[t.id]?.period===r?y[t.id]:null;return(0,P.jsxs)(pe,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,P.jsxs)(he,{children:[(0,P.jsx)(ge,{$formatId:t.id,children:t.cadenceLabel}),(0,P.jsxs)(V,{children:[`· `,fe[t.id]]}),(0,P.jsxs)(_e,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,je(S(t.id,o)/1e3)]})]}),(0,P.jsx)(ve,{children:f?.title??`${t.cadenceLabel} Sprint`}),(0,P.jsx)(ye,{children:f?.hook??t.style}),(0,P.jsxs)(xe,{children:[(n||i||a)&&(0,P.jsx)(W,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,P.jsxs)(P.Fragment,{children:[s&&(0,P.jsxs)(V,{children:[`From `,n.def.dateId,` · `]}),(0,P.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,Ue(n),` left`]})]}):i?(0,P.jsx)(He,{result:i}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:`Not started`}),(0,P.jsx)(`br`,{}),(0,P.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:a})]})}),!n&&!i&&!a&&(0,P.jsx)(W,{children:`Not started`}),(0,P.jsxs)(Se,{children:[d?(0,P.jsx)(Ce,{"aria-label":`sprint ${t.id} details`,onClick:()=>X(t),type:`button`,variant:`plain`,children:`Details`}):(0,P.jsx)(K,{$pulse:be[t.id]!==r,"aria-label":`open sprint ${t.id}`,onClick:()=>X(t),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,P.jsx)(K,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?J(t):Y(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,P.jsxs)(K,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>_(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,P.jsx)(we,{$formatId:t.id,$percent:u,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,P.jsx)(`span`,{})})]},t.id)})}),L.length>0&&(0,P.jsx)(de,{"aria-label":`sprint rewards to claim`,children:L.map(e=>(0,P.jsxs)(N.Fragment,{children:[(0,P.jsxs)(`span`,{children:[`🎁 1 `,l[e.tier-1]]}),(0,P.jsx)(c,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>i.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,P.jsx)(c,{"aria-label":`spend reward ${e.key}`,onClick:()=>i.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),a]}),(()=>{if(!C)return null;let{format:t,period:n}=C,r=e.daily.runs[t.id],a=r?.def.dateId===n?r:null,c=n===x(t.id,o)&&!a?.pauseLocked,l=e.daily.results[n]?.[t.id],d=()=>T(null);return(0,P.jsx)(Ge,{autoPause:w(e,t.id),current:c,def:a?.def??C.def??b(n,t.id),format:t,now:o,onAutoPause:e=>i.setTrialAutoPause(t.id,e),onClose:d,onRunAction:({kind:n,startedAt:r})=>!a||a.startedAt!==r?`This Sprint has already ended.`:n===`restart`&&!v(e,t.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(n===`restart`?i.dailyRestart(t.id):(i.dailyForfeit(t.id),u===t.id&&_(null)),d(),null),onToggle:(e,n)=>i.dailyPlay(t.id,`automation`,{key:e,enabled:n}),onStart:e=>{let r=x(t.id,Date.now());r===n?(Object.keys(e).length?i.dailyStart(t.id,{period:n,automations:e}):i.dailyStart(t.id),_(t.id),d()):(s(Date.now()),T({format:t,period:r}))},period:n,result:l,reward:B(t.id,n),rewarded:!!e.daily.rewarded?.[`${n}|${t.id}`],run:a},`${t.id}|${n}`)})(),(0,P.jsx)(te,{confirmLabel:`Replay`,onCancel:()=>J(null),onConfirm:()=>{Y(q.id),J(null)},open:!!q,title:q?`Replay ${q.cadenceLabel} Sprint?`:``,children:q&&`Starts a new run lasting ${q.label}.`})]})},Ye=a.aside`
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
`,Xe=(0,P.jsxs)(Ye,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/beta`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · Android planned.`]}),Ze=({game:e})=>(0,P.jsxs)(u,{children:[(0,P.jsx)(s,{title:`Arena`}),(0,P.jsx)(Je,{actions:e.actions,state:e.state,afterSprints:Xe})]});export{Ze as default};