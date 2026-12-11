import{Jo as e,Li as t,Ws as n,h as r,n as i,o as a,uc as o,xs as s,ys as c}from"./PageHeader-vXLI9eLS.js";import{RootDiv as l}from"./ChallengesPage-BrUh10Yw.js";import{A as u,C as d,D as f,E as p,F as m,I as h,M as g,N as _,O as v,P as y,S as b,T as x,b as S,c as C,j as w,k as T,s as ee,w as E,x as te,y as D}from"./index-BC27Pbso.js";import{t as O}from"./StatCard-BHMwonYL.js";import{i as k,t as A}from"./react-sySUN5R7.js";var j=`tens_sprints_opened`,M=()=>{try{let e=JSON.parse(localStorage.getItem(j)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},N=(e,t)=>{let n={...M(),[e]:t};try{localStorage.setItem(j,JSON.stringify(n))}catch{}return n},P=k(A(),1),F=r(),I=o.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,L=o.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,R=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ne={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},re=o.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ie=o.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ae=o.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,oe=o.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,se=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,ce=o(a)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,z=o.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,le=o(L).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,B=e=>`${Math.round(e*100)}%`,ue={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},V={"10m":`good`,"1h":`info`,"10h":`violet`},H=(e,t)=>e.color[V[t]]??e.color.accent,de=o(O)`
  border-left: 3px solid ${e=>H(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,fe=o.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,pe=o.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,me=o.span`
  color: ${e=>H(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,U=o.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,he=o(U)`
  margin-inline-start: auto;
  white-space: nowrap;
`,W=o.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,ge=o(W).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,_e=o(U).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,ve=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,ye=o.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,be=o.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,G=o.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,K=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,xe=o(K)`
  margin-inline-start: auto;
`,q=o(a)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Se=o(a)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,J=o(a)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,Ce=o.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>H(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,Y=o.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,X=o.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,we=o(a)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Te=o.div`
  display: flex;
  flex-direction: column;
`,Ee=o.section`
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
`,De=o.h2`
  color: ${e=>H(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Oe=o.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,ke=o.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,Ae=o(a)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},je=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Me=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ne=o.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Pe=o.button`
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
`,Fe=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Me.map(e=>{let i=D.filter(t=>t.group===e.id);return(0,F.jsxs)(Ne,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,F.jsx)(Y,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,F.jsxs)(Pe,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,F.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,F.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,F.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},Ie=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Le(e);return(0,F.jsxs)(F.Fragment,{children:[i.length>0&&(0,F.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,F.jsx)($,{children:`Conditions`}),(0,F.jsx)(ve,{children:i.map(e=>(0,F.jsx)(ye,{$tone:e.tone,children:e.text},e.text))})]}),(0,F.jsx)(Fe,{def:e,isOn:t,onToggle:n})]})},Le=t=>[...(t.conditions??[]).map(e=>({text:e,tone:`rule`})),t.startBytes>0&&{text:`Start ${e(t.startBytes)} B`,tone:`start`},t.headStart?.scaleUps>0&&{text:`${t.headStart.scaleUps} Scale Up${t.headStart.scaleUps===1?``:`s`}`,tone:`start`},t.headStart?.overclock>0&&{text:`Overclock ${t.headStart.overclock}`,tone:`start`}].filter(Boolean),Re={won:`✓ Won`,expired:`Expired`},ze=o.dialog`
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
`,Be=o.h2`
  color: ${e=>H(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=o.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=o(I).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ve=o(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,He=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:Re[e.lastOutcome]??Re.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),Ue=e=>Z(e.def.limitSeconds-e.simSeconds),We=e=>Math.round(u(e)*100),Ge=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,onAutoPause:u,onClose:d,onStart:f,onRunAction:m,onToggle:h})=>{let v=(0,P.useRef)(null),b=(0,P.useRef)(null),x=(0,P.useRef)(null),S=(0,P.useRef)(null),[C,T]=(0,P.useState)(null),[E,te]=(0,P.useState)(``),[D,O]=(0,P.useState)({}),k=!c&&r?w(n,e.id):{},A=e=>c?_(c.game,e):D[e]??k[e]??!1,j=(e,t)=>{c?h(e,t):O(n=>({...n,[e]:t}))},M=!!(C&&c?.startedAt===C.startedAt),N=C?.kind===`restart`,I=y(c,e.id,o),L=N?`Restart`:`Forfeit`;(0,P.useLayoutEffect)(()=>{let e=v.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,P.useLayoutEffect)(()=>{M&&x.current?.focus()},[M]),(0,P.useLayoutEffect)(()=>{E&&S.current?.focus()},[E]);let R=()=>{M?(T(null),b.current.focus()):d()};return(0,F.jsxs)(ze,{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),R()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&R()},ref:v,role:`dialog`,children:[(0,F.jsxs)(X,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(Be,{$formatId:e.id,ref:b,tabIndex:-1,children:g(t).title}),(0,F.jsxs)(U,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),(0,F.jsx)(Ae,{"aria-label":`Close Sprint details`,onClick:d,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Objective`}),(0,F.jsx)(W,{children:t.objective.label})]}),(r||c)&&(0,F.jsx)(Ie,{def:t,formatId:e.id,isOn:A,onToggle:j}),(i||r&&c)&&(0,F.jsxs)(Q,{children:[i&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,F.jsxs)(U,{children:[`Resets in `,je(p(e.id,o)/1e3)]})]}),(0,F.jsx)(Q,{children:(0,F.jsxs)(z,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,F.jsx)($,{children:`Auto-pause`}),(0,F.jsx)(ee,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>u(!l)})]})}),c?(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`This run`}),(0,F.jsx)(G,{children:(0,F.jsxs)(`strong`,{children:[I?`Paused · `:``,We(c),`% · `,Ue(c),` left`]})}),!r&&(0,F.jsx)(U,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),E&&(0,F.jsx)(Y,{ref:S,role:`status`,tabIndex:-1,children:E}),M?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[L,` this Sprint?`]}),(0,F.jsxs)(U,{children:[`This run’s progress is lost`,N?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(K,{children:[(0,F.jsx)(q,{ref:x,onClick:R,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(q,{onClick:()=>{let e=m(C);T(null),e&&te(e)},type:`button`,variant:N?`prestige`:`danger`,children:L})]})]}):(0,F.jsxs)(K,{children:[r&&(0,F.jsx)(J,{"aria-label":`restart sprint ${e.id}`,onClick:()=>T({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(J,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>T({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Result`}),(0,F.jsx)(G,{$won:s.lastOutcome===`won`,children:(0,F.jsx)(He,{result:s})})]}),r&&(0,F.jsxs)(Ve,{children:[(0,F.jsxs)(be,{children:[(0,F.jsxs)(U,{children:[`Resets in `,je(p(e.id,o)/1e3)]}),(0,F.jsx)(q,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>f(D),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,F.jsxs)(U,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Ke=({format:t,run:n,actions:r,onBack:i,onDetails:a})=>{let{setTrialViewing:o}=r,[s,c]=(0,P.useState)(!1),l=(0,P.useId)(),u=(0,P.useId)(),d=(0,P.useRef)(null),f=(0,P.useRef)(null),p=(0,P.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,P.useLayoutEffect)(()=>{s&&f.current?.focus({preventScroll:!0})},[s]),(0,P.useEffect)(()=>{if(!s)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,P.useLayoutEffect)(()=>(o(t.id,!0),()=>o(t.id,!1)),[t.id,o]);let h=(e,n)=>r.dailyPlay(t.id,e,n),g=We(n),v=n.def.objective??{label:``,target:0},y=n.metrics?.[v.key]??0,b=Ue(n),x=s?(0,F.jsxs)(Ee,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,F.jsxs)(X,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(De,{$formatId:t.id,id:u,ref:f,tabIndex:-1,children:[t.cadenceLabel,` Sprint controls`]}),(0,F.jsx)(U,{children:t.label})]}),(0,F.jsx)(Ae,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Oe,{children:[(0,F.jsx)(W,{children:v.label}),(0,F.jsxs)(U,{children:[`Now `,e(y),` · `,b,` left`]})]}),(0,F.jsx)(Ie,{def:n.def,formatId:t.id,isOn:e=>_(n.game,e),onToggle:(e,t)=>h(`automation`,{key:e,enabled:t})}),(0,F.jsx)(ke,{children:(0,F.jsx)(Se,{"aria-label":`sprint ${t.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:n.game,goal:{percent:g,label:`${g}% · ${v.label}`,timeLeft:b,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:x,panelId:s?l:void 0,open:s,onToggle:()=>s?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:r.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(Te,{"aria-label":`sprint run ${t.id}`,"data-guide-blocker":!0,children:[(0,F.jsx)(we,{"aria-label":`back to sprints`,onClick:i,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,F.jsx)(C,{game:S})]})},qe=(e,t,n)=>{let[r,i]=(0,P.useState)({});return(0,P.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-Ba_nxxbg.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Je=({state:e,actions:r})=>{let[i,o]=(0,P.useState)(()=>Date.now()),[l,u]=(0,P.useState)(null),_=qe(v(`10m`,i),v(`1h`,i),v(`10h`,i)),[C,w]=(0,P.useState)(null);(0,P.useEffect)(()=>{let e=window.setInterval(()=>o(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let ee=E(e,i),{streak:D,repair:O,run:k}=ee,A=x(e,i,ee),j=e=>`${e} Checkpoint${e===1?``:`s`} received`,I=t(e),L=I?f(e):[],z=e.daily.checkpoints??0,V=(t,r)=>{if(te[t]===`monthlySpeed`)return e.daily.rewarded?.[`${r}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${B(n)} Factory speed`;if(!I)return null;let i=e.daily.rewardTiers?.[`${r}|${t}`]??T(e,t);return`🎁 1 ${c[i-1]}`},H=l?e.daily.runs[l]:null,W=S.find(e=>e.id===l),[ve,ye]=(0,P.useState)(M),[K,J]=(0,P.useState)(null),Y=e=>{r.dailyStart(e),u(e)},X=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??v(t.id,Date.now());ye(N(t.id,r)),w({format:t,period:r,def:n?.def})};return(0,F.jsxs)(`div`,{"aria-label":`sprints page`,children:[H?(0,F.jsx)(Ke,{actions:r,format:W,onBack:()=>u(null),onDetails:()=>X(W),run:H}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(R,{children:[(0,F.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${k}/10 unbroken Dailies`,children:[`🔥 `,D,D>0?` (+${B(D*s)} speed)`:``]}),(z>0||O)&&(0,F.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${z} ${z===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,z,z>0?` (+${B(z*.02)} speed)`:``]})]}),(0,F.jsx)(re,{"aria-label":`Last 10 Daily Sprints`,children:A.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ne[t],o=`${e}: ${i}${n>0?` · ${j(n)}`:``}`;return(0,F.jsxs)(ie,{$tone:a,"aria-label":o,title:o,children:[(0,F.jsx)(ae,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,F.jsx)(oe,{"aria-hidden":`true`,children:`📍`})]},e)})}),O&&(0,F.jsx)(se,{"aria-label":`sprint checkpoints`,children:(0,F.jsxs)(ce,{"aria-label":`repair ${O.dates.length} missed ${O.dates.length===1?`day`:`days`} for ${O.cost}`,title:z<O.cost?`Not enough Checkpoints`:void 0,disabled:z<O.cost,$pulse:z>=O.cost,onClick:()=>r.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,O.cost]})}),(0,F.jsx)(fe,{children:S.map(t=>{let n=e.daily.runs[t.id],r=v(t.id,i),a=e.daily.results[r]?.[t.id],o=!n&&!a&&V(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=y(n,t.id,i),l=c?`Resume`:`Continue`,d=n?We(n):0,f=!!(n||a),m=n?g(n.def):_[t.id]?.period===r?_[t.id]:null;return(0,F.jsxs)(de,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,F.jsxs)(pe,{children:[(0,F.jsx)(me,{$formatId:t.id,children:t.cadenceLabel}),(0,F.jsxs)(U,{children:[`· `,ue[t.id]]}),(0,F.jsxs)(he,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,je(p(t.id,i)/1e3)]})]}),(0,F.jsx)(ge,{children:m?.title??`${t.cadenceLabel} Sprint`}),(0,F.jsx)(_e,{children:m?.hook??t.style}),(0,F.jsxs)(be,{children:[(n||a||o)&&(0,F.jsx)(G,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(U,{children:[`From `,n.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[c?`Paused · `:``,d,`% · `,Ue(n),` left`]})]}):a?(0,F.jsx)(He,{result:a}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:`Not started`}),(0,F.jsx)(`br`,{}),(0,F.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})]})}),!n&&!a&&!o&&(0,F.jsx)(G,{children:`Not started`}),(0,F.jsxs)(xe,{children:[f?(0,F.jsx)(Se,{"aria-label":`sprint ${t.id} details`,onClick:()=>X(t),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(q,{$pulse:ve[t.id]!==r,"aria-label":`open sprint ${t.id}`,onClick:()=>X(t),type:`button`,variant:`prestige`,children:`Open`}),!n&&a&&(0,F.jsx)(q,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?J(t):Y(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,F.jsxs)(q,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>u(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,F.jsx)(Ce,{$formatId:t.id,$percent:d,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,F.jsx)(`span`,{})})]},t.id)})}),L.length>0&&(0,F.jsx)(le,{"aria-label":`sprint rewards to claim`,children:L.map(e=>(0,F.jsxs)(P.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`🎁 1 `,c[e.tier-1]]}),(0,F.jsx)(a,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>r.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,F.jsx)(a,{"aria-label":`spend reward ${e.key}`,onClick:()=>r.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))})]}),(()=>{if(!C)return null;let{format:t,period:n}=C,a=e.daily.runs[t.id],s=a?.def.dateId===n?a:null,c=n===v(t.id,i)&&!s?.pauseLocked,f=e.daily.results[n]?.[t.id],p=()=>w(null);return(0,F.jsx)(Ge,{autoPause:m(e,t.id),current:c,def:s?.def??C.def??d(n,t.id),format:t,now:i,onAutoPause:e=>r.setTrialAutoPause(t.id,e),onClose:p,onRunAction:({kind:n,startedAt:i})=>!s||s.startedAt!==i?`This Sprint has already ended.`:n===`restart`&&!b(e,t.id,Date.now())?(o(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(n===`restart`?r.dailyRestart(t.id):(r.dailyForfeit(t.id),l===t.id&&u(null)),p(),null),onToggle:(e,n)=>r.dailyPlay(t.id,`automation`,{key:e,enabled:n}),onStart:e=>{let i=v(t.id,Date.now());i===n?(Object.keys(e).length?r.dailyStart(t.id,{period:n,automations:e}):r.dailyStart(t.id),u(t.id),p()):(o(Date.now()),w({format:t,period:i}))},period:n,result:f,reward:V(t.id,n),rewarded:!!e.daily.rewarded?.[`${n}|${t.id}`],run:s},`${t.id}|${n}`)})(),(0,F.jsx)(h,{confirmLabel:`Replay`,onCancel:()=>J(null),onConfirm:()=>{Y(K.id),J(null)},open:!!K,title:K?`Replay ${K.cadenceLabel} Sprint?`:``,children:K&&`Starts a new run lasting ${K.label}.`})]})},Ye=({game:e})=>(0,F.jsxs)(l,{children:[(0,F.jsx)(i,{title:`Arena`}),(0,F.jsx)(Je,{actions:e.actions,state:e.state})]});export{Ye as default};