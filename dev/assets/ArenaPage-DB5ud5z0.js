import{Ho as e,Pi as t,h as n,hs as r,n as i,o as a,ps as o,rc as s}from"./PageHeader-3XM0EYdl.js";import{RootDiv as c}from"./ChallengesPage-BWfWJ2wz.js";import{A as l,C as u,D as d,E as f,M as p,N as m,O as h,P as g,S as _,T as v,_ as y,b,c as x,j as S,k as C,s as w,v as T,w as E,x as D,y as ee}from"./index-DO3Z4GeA.js";import{t as O}from"./StatCard-DBziEcDL.js";import{i as k,t as A}from"./react-sySUN5R7.js";var j=`tens_sprints_opened`,M=()=>{try{let e=JSON.parse(localStorage.getItem(j)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},N=(e,t)=>{let n={...M(),[e]:t};try{localStorage.setItem(j,JSON.stringify(n))}catch{}return n},P=k(A(),1),F=n(),I=s.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,L=s.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,te=s.span`
  display: block;
`,R={won:[`✓`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},ne=s.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0;
  padding: 0;
`,re=s.li`
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border: 1px ${e=>e.$outlined?`dashed`:`solid`} ${e=>e.theme.color[e.$tone]};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 9%, ${e=>e.theme.color.surface});
`,ie=s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.3rem 0.55rem;
  margin: 0.45rem 0 0.65rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,z=s.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,ae=s(L).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,oe=e=>`${Math.round(e*100)}%`,se={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},B={"10m":`good`,"1h":`info`,"10h":`violet`},V=(e,t)=>e.color[B[t]]??e.color.accent,ce=s(O)`
  border-left: 3px solid ${e=>V(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,le=s.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ue=s.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,de=s.span`
  color: ${e=>V(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,H=s.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,fe=s(H)`
  margin-inline-start: auto;
  white-space: nowrap;
`,U=s.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,pe=s(U).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,me=s(H).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,W=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,he=s.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,ge=s.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,G=s.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,K=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,_e=s(K)`
  margin-inline-start: auto;
`,q=s(a)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,ve=s(a)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,J=s(a)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,ye=s.div`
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
`,Y=s.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,X=s.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Z=s(a)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,be=s.div`
  display: flex;
  flex-direction: column;
`,xe=s.section`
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
`,Se=s.h2`
  color: ${e=>V(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Ce=s.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,we=s.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,Te=s(a)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Ee=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},De=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Ee(e)},Oe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],ke=s.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Ae=s.button`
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
`,je=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Oe.map(e=>{let i=y.filter(t=>t.group===e.id);return(0,F.jsxs)(ke,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,F.jsx)(Y,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,F.jsxs)(Ae,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,F.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,F.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,F.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},Me=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Ne(e);return(0,F.jsxs)(F.Fragment,{children:[i.length>0&&(0,F.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,F.jsx)($,{children:`Conditions`}),(0,F.jsx)(W,{children:i.map(e=>(0,F.jsx)(he,{$tone:e.tone,children:e.text},e.text))})]}),(0,F.jsx)(je,{def:e,isOn:t,onToggle:n})]})},Ne=t=>[...(t.conditions??[]).map(e=>({text:e,tone:`rule`})),t.startBytes>0&&{text:`Start ${e(t.startBytes)} B`,tone:`start`},t.headStart?.scaleUps>0&&{text:`${t.headStart.scaleUps} Scale Up${t.headStart.scaleUps===1?``:`s`}`,tone:`start`},t.headStart?.overclock>0&&{text:`Overclock ${t.headStart.overclock}`,tone:`start`}].filter(Boolean),Pe={won:`✓ Won`,expired:`Expired`},Fe=s.dialog`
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
`,Ie=s.h2`
  color: ${e=>V(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=s.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=s(I).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Le=s(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Re=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:Pe[e.lastOutcome]??Pe.expired}),e.bestSeconds!=null&&` · best ${Ee(e.bestSeconds)}`]}),ze=e=>Ee(e.def.limitSeconds-e.simSeconds),Be=e=>Math.round(h(e)*100),Ve=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:u,onAutoPause:d,onClose:f,onStart:m,onRunAction:h,onToggle:g})=>{let _=(0,P.useRef)(null),v=(0,P.useRef)(null),y=(0,P.useRef)(null),b=(0,P.useRef)(null),[w,T]=(0,P.useState)(null),[D,ee]=(0,P.useState)(``),[O,k]=(0,P.useState)({}),A=!c&&r?C(n,e.id):{},j=e=>c?S(c.game,e):O[e]??A[e]??!1,M=(e,t)=>{c?g(e,t):k(n=>({...n,[e]:t}))},N=!!(w&&c?.startedAt===w.startedAt),I=w?.kind===`restart`,L=p(c,e.id,o),te=I?`Restart`:`Forfeit`;(0,P.useLayoutEffect)(()=>{let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),v.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,P.useLayoutEffect)(()=>{N&&y.current?.focus()},[N]),(0,P.useLayoutEffect)(()=>{D&&b.current?.focus()},[D]);let R=()=>{N?(T(null),v.current.focus()):f()};return(0,F.jsxs)(Fe,{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),R()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&R()},ref:_,role:`dialog`,children:[(0,F.jsxs)(X,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(Ie,{$formatId:e.id,ref:v,tabIndex:-1,children:l(t).title}),(0,F.jsxs)(H,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),(0,F.jsx)(Te,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Objective`}),(0,F.jsx)(U,{children:t.objective.label})]}),(r||c)&&(0,F.jsx)(Me,{def:t,formatId:e.id,isOn:j,onToggle:M}),(i||r&&c)&&(0,F.jsxs)(Q,{children:[i&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,F.jsxs)(H,{children:[`Resets in `,De(E(e.id,o)/1e3)]})]}),(0,F.jsx)(Q,{children:(0,F.jsxs)(z,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,F.jsx)($,{children:`Auto-pause`}),(0,F.jsx)(x,{$on:u,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":u,onClick:()=>d(!u)})]})}),c?(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`This run`}),(0,F.jsx)(G,{children:(0,F.jsxs)(`strong`,{children:[L?`Paused · `:``,Be(c),`% · `,ze(c),` left`]})}),!r&&(0,F.jsx)(H,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),D&&(0,F.jsx)(Y,{ref:b,role:`status`,tabIndex:-1,children:D}),N?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[te,` this Sprint?`]}),(0,F.jsxs)(H,{children:[`This run’s progress is lost`,I?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(K,{children:[(0,F.jsx)(q,{ref:y,onClick:R,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(q,{onClick:()=>{let e=h(w);T(null),e&&ee(e)},type:`button`,variant:I?`prestige`:`danger`,children:te})]})]}):(0,F.jsxs)(K,{children:[r&&(0,F.jsx)(J,{"aria-label":`restart sprint ${e.id}`,onClick:()=>T({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(J,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>T({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Result`}),(0,F.jsx)(G,{$won:s.lastOutcome===`won`,children:(0,F.jsx)(Re,{result:s})})]}),r&&(0,F.jsxs)(Le,{children:[(0,F.jsxs)(ge,{children:[(0,F.jsxs)(H,{children:[`Resets in `,De(E(e.id,o)/1e3)]}),(0,F.jsx)(q,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>m(O),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,F.jsxs)(H,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},He=({format:t,run:n,actions:r,onBack:i,onDetails:a})=>{let{setTrialViewing:o}=r,[s,c]=(0,P.useState)(!1),l=(0,P.useId)(),u=(0,P.useId)(),d=(0,P.useRef)(null),f=(0,P.useRef)(null),p=(0,P.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,P.useLayoutEffect)(()=>{s&&f.current?.focus({preventScroll:!0})},[s]),(0,P.useEffect)(()=>{if(!s)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,P.useLayoutEffect)(()=>(o(t.id,!0),()=>o(t.id,!1)),[t.id,o]);let h=(e,n)=>r.dailyPlay(t.id,e,n),g=Be(n),_=n.def.objective??{label:``,target:0},v=n.metrics?.[_.key]??0,y=ze(n),b=s?(0,F.jsxs)(xe,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,F.jsxs)(X,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(Se,{$formatId:t.id,id:u,ref:f,tabIndex:-1,children:[t.cadenceLabel,` Sprint controls`]}),(0,F.jsx)(H,{children:t.label})]}),(0,F.jsx)(Te,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Ce,{children:[(0,F.jsx)(U,{children:_.label}),(0,F.jsxs)(H,{children:[`Now `,e(v),` · `,y,` left`]})]}),(0,F.jsx)(Me,{def:n.def,formatId:t.id,isOn:e=>S(n.game,e),onToggle:(e,t)=>h(`automation`,{key:e,enabled:t})}),(0,F.jsx)(we,{children:(0,F.jsx)(ve,{"aria-label":`sprint ${t.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,x={state:n.game,goal:{percent:g,label:`${g}% · ${_.label}`,timeLeft:y,ariaLabel:`progress toward the sprint objective: ${_.label}`,panel:b,panelId:s?l:void 0,open:s,onToggle:()=>s?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:r.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(be,{"aria-label":`sprint run ${t.id}`,"data-guide-blocker":!0,children:[(0,F.jsx)(Z,{"aria-label":`back to sprints`,onClick:i,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,F.jsx)(w,{game:x})]})},Ue=(e,t,n)=>{let[r,i]=(0,P.useState)({});return(0,P.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/dev/assets/dailyChallenges-DXgUeqNC.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},We=({state:e,actions:n})=>{let[i,s]=(0,P.useState)(()=>Date.now()),[c,h]=(0,P.useState)(null),y=Ue(f(`10m`,i),f(`1h`,i),f(`10h`,i)),[x,S]=(0,P.useState)(null);(0,P.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let C=_(e,i),{streak:w,repair:O,forfeited:k,run:A}=C,j=u(e,i,C),I=t(e),z=I?v(e):[],B=e.daily.checkpoints??0,V=(t,n)=>{if(ee[t]===`checkpoint`)return`🎁 1 Checkpoint`;if(!I)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??d(e,t);return`🎁 1 ${o[r-1]}`},U=c?e.daily.runs[c]:null,W=T.find(e=>e.id===c),[he,K]=(0,P.useState)(M),[J,Y]=(0,P.useState)(null),X=e=>{n.dailyStart(e),h(e)},Z=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??f(t.id,Date.now());K(N(t.id,r)),S({format:t,period:r,def:n?.def})};return(0,F.jsxs)(`div`,{"aria-label":`sprints page`,children:[U?(0,F.jsx)(He,{actions:n,format:W,onBack:()=>h(null),onDetails:()=>Z(W),run:U}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(L,{children:[(0,F.jsxs)(`span`,{"aria-label":`sprint streak`,title:`${A} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 Streak `,w,w>0?` (+${oe(w*r)} speed)`:``,` · Next Checkpoint `,A,`/`,10]}),B>0&&(0,F.jsxs)(te,{"aria-label":`sprint checkpoint bonus`,children:[`📍 `,B,` `,B===1?`Checkpoint`:`Checkpoints`,` (+`,oe(B*.02),` speed)`]})]}),(0,F.jsx)(ne,{"aria-label":`Last 10 Daily Sprints`,children:j.map(({date:e,status:t})=>{let[n,r,i]=R[t],a=`${e}: ${r}`;return(0,F.jsx)(re,{$tone:i,$outlined:t===`repairable`,"aria-label":a,title:a,children:(0,F.jsx)(`span`,{"aria-hidden":`true`,children:n})},e)})}),O&&(0,F.jsxs)(ie,{"aria-label":`sprint checkpoints`,children:[(0,F.jsxs)(`span`,{children:[O.dates.length,` missed `,O.dates.length===1?`day`:`days`]}),(0,F.jsxs)(a,{"aria-label":`repair ${O.dates.length} missed days for ${O.cost}`,disabled:B<O.cost,onClick:()=>n.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · 📍 `,O.cost]}),B<O.cost&&(0,F.jsx)(`span`,{children:`Not enough Checkpoints`})]}),k&&(0,F.jsx)(ie,{children:`Streak ended after 10 consecutive misses. It can’t be repaired.`}),(0,F.jsx)(L,{children:`Choose your next Sprint`}),(0,F.jsx)(le,{children:T.map(t=>{let n=e.daily.runs[t.id],r=f(t.id,i),a=e.daily.results[r]?.[t.id],o=!n&&!a&&V(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=p(n,t.id,i),u=c?`Resume`:`Continue`,d=n?Be(n):0,m=!!(n||a),g=n?l(n.def):y[t.id]?.period===r?y[t.id]:null;return(0,F.jsxs)(ce,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,F.jsxs)(ue,{children:[(0,F.jsx)(de,{$formatId:t.id,children:t.cadenceLabel}),(0,F.jsxs)(H,{children:[`· `,se[t.id]]}),(0,F.jsxs)(fe,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,De(E(t.id,i)/1e3)]})]}),(0,F.jsx)(pe,{children:g?.title??`${t.cadenceLabel} Sprint`}),(0,F.jsx)(me,{children:g?.hook??t.style}),(0,F.jsxs)(ge,{children:[(n||a||o)&&(0,F.jsx)(G,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(H,{children:[`From `,n.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[c?`Paused · `:``,d,`% · `,ze(n),` left`]})]}):a?(0,F.jsx)(Re,{result:a}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:`Not started`}),(0,F.jsx)(`br`,{}),(0,F.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})]})}),!n&&!a&&!o&&(0,F.jsx)(G,{children:`Not started`}),(0,F.jsxs)(_e,{children:[m?(0,F.jsx)(ve,{"aria-label":`sprint ${t.id} details`,onClick:()=>Z(t),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(q,{$pulse:he[t.id]!==r,"aria-label":`open sprint ${t.id}`,onClick:()=>Z(t),type:`button`,variant:`prestige`,children:`Open`}),!n&&a&&(0,F.jsx)(q,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?Y(t):X(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,F.jsxs)(q,{"aria-label":`${u.toLowerCase()} sprint ${t.id}`,onClick:()=>h(t.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),n&&(0,F.jsx)(ye,{$formatId:t.id,$percent:d,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,F.jsx)(`span`,{})})]},t.id)})}),z.length>0&&(0,F.jsx)(ae,{"aria-label":`sprint rewards to claim`,children:z.map(e=>(0,F.jsxs)(P.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`🎁 1 `,o[e.tier-1]]}),(0,F.jsx)(a,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>n.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,F.jsx)(a,{"aria-label":`spend reward ${e.key}`,onClick:()=>n.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))})]}),(()=>{if(!x)return null;let{format:t,period:r}=x,a=e.daily.runs[t.id],o=a?.def.dateId===r?a:null,l=r===f(t.id,i)&&!o?.pauseLocked,u=e.daily.results[r]?.[t.id],d=()=>S(null);return(0,F.jsx)(Ve,{autoPause:m(e,t.id),current:l,def:o?.def??x.def??D(r,t.id),format:t,now:i,onAutoPause:e=>n.setTrialAutoPause(t.id,e),onClose:d,onRunAction:({kind:r,startedAt:i})=>!o||o.startedAt!==i?`This Sprint has already ended.`:r===`restart`&&!b(e,t.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(r===`restart`?n.dailyRestart(t.id):(n.dailyForfeit(t.id),c===t.id&&h(null)),d(),null),onToggle:(e,r)=>n.dailyPlay(t.id,`automation`,{key:e,enabled:r}),onStart:e=>{let i=f(t.id,Date.now());i===r?(Object.keys(e).length?n.dailyStart(t.id,{period:r,automations:e}):n.dailyStart(t.id),h(t.id),d()):(s(Date.now()),S({format:t,period:i}))},period:r,result:u,reward:V(t.id,r),rewarded:!!e.daily.rewarded?.[`${r}|${t.id}`],run:o},`${t.id}|${r}`)})(),(0,F.jsx)(g,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{X(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},Ge=({game:e})=>(0,F.jsxs)(c,{children:[(0,F.jsx)(i,{title:`Arena`}),(0,F.jsx)(We,{actions:e.actions,state:e.state})]});export{Ge as default};