import{Bs as e,Fi as t,Wo as n,_s as r,h as i,hs as a,n as o,o as s,oc as c}from"./PageHeader-C8-4hcIp.js";import{RootDiv as l}from"./ChallengesPage-DwUPmyBU.js";import{A as u,C as d,D as f,E as p,F as m,I as h,M as g,N as _,O as v,P as y,S as b,T as x,b as S,c as C,j as w,k as T,s as ee,w as E,x as te,y as D}from"./index-BDD4F2Eu.js";import{t as O}from"./StatCard-Cnq_Jib3.js";import{i as k,t as A}from"./react-sySUN5R7.js";var j=`tens_sprints_opened`,M=()=>{try{let e=JSON.parse(localStorage.getItem(j)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},N=(e,t)=>{let n={...M(),[e]:t};try{localStorage.setItem(j,JSON.stringify(n))}catch{}return n},P=k(A(),1),F=i(),I=c.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,L=c.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,R=c.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ne={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},re=c.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ie=c.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ae=c.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,oe=c.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,se=c.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,ce=c(s)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,z=c.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,le=c(L).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,B=e=>`${Math.round(e*100)}%`,ue={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},V={"10m":`good`,"1h":`info`,"10h":`violet`},H=(e,t)=>e.color[V[t]]??e.color.accent,de=c(O)`
  border-left: 3px solid ${e=>H(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,fe=c.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,pe=c.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,me=c.span`
  color: ${e=>H(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,U=c.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,he=c(U)`
  margin-inline-start: auto;
  white-space: nowrap;
`,W=c.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,ge=c(W).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,_e=c(U).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,ve=c.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,ye=c.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,be=c.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,G=c.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,K=c.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,xe=c(K)`
  margin-inline-start: auto;
`,q=c(s)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Se=c(s)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,J=c(s)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,Ce=c.div`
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
`,Y=c.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,X=c.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,we=c(s)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Te=c.div`
  display: flex;
  flex-direction: column;
`,Ee=c.section`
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
`,De=c.h2`
  color: ${e=>H(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Oe=c.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,ke=c.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,Ae=c(s)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},je=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Me=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ne=c.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Pe=c.button`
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
`,Fe=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Me.map(e=>{let i=D.filter(t=>t.group===e.id);return(0,F.jsxs)(Ne,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,F.jsx)(Y,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,F.jsxs)(Pe,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,F.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,F.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,F.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},Ie=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Le(e);return(0,F.jsxs)(F.Fragment,{children:[i.length>0&&(0,F.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,F.jsx)($,{children:`Conditions`}),(0,F.jsx)(ve,{children:i.map(e=>(0,F.jsx)(ye,{$tone:e.tone,children:e.text},e.text))})]}),(0,F.jsx)(Fe,{def:e,isOn:t,onToggle:n})]})},Le=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${n(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Re={won:`✓ Won`,expired:`Expired`},ze=c.dialog`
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
`,Be=c.h2`
  color: ${e=>H(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=c.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=c(I).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ve=c(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,He=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:Re[e.lastOutcome]??Re.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),Ue=e=>Z(e.def.limitSeconds-e.simSeconds),We=e=>Math.round(u(e)*100),Ge=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,onAutoPause:u,onClose:d,onStart:f,onRunAction:m,onToggle:h})=>{let v=(0,P.useRef)(null),b=(0,P.useRef)(null),x=(0,P.useRef)(null),S=(0,P.useRef)(null),[C,T]=(0,P.useState)(null),[E,te]=(0,P.useState)(``),[D,O]=(0,P.useState)({}),k=!c&&r?w(n,e.id):{},A=e=>c?_(c.game,e):D[e]??k[e]??!1,j=(e,t)=>{c?h(e,t):O(n=>({...n,[e]:t}))},M=!!(C&&c?.startedAt===C.startedAt),N=C?.kind===`restart`,I=y(c,e.id,o),L=N?`Restart`:`Forfeit`;(0,P.useLayoutEffect)(()=>{let e=v.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,P.useLayoutEffect)(()=>{M&&x.current?.focus()},[M]),(0,P.useLayoutEffect)(()=>{E&&S.current?.focus()},[E]);let R=()=>{M?(T(null),b.current.focus()):d()};return(0,F.jsxs)(ze,{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),R()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&R()},ref:v,role:`dialog`,children:[(0,F.jsxs)(X,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(Be,{$formatId:e.id,ref:b,tabIndex:-1,children:g(t).title}),(0,F.jsxs)(U,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),(0,F.jsx)(Ae,{"aria-label":`Close Sprint details`,onClick:d,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Objective`}),(0,F.jsx)(W,{children:t.objective.label})]}),(r||c)&&(0,F.jsx)(Ie,{def:t,formatId:e.id,isOn:A,onToggle:j}),(i||r&&c)&&(0,F.jsxs)(Q,{children:[i&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,F.jsxs)(U,{children:[`Resets in `,je(p(e.id,o)/1e3)]})]}),(0,F.jsx)(Q,{children:(0,F.jsxs)(z,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,F.jsx)($,{children:`Auto-pause`}),(0,F.jsx)(ee,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>u(!l)})]})}),c?(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`This run`}),(0,F.jsx)(G,{children:(0,F.jsxs)(`strong`,{children:[I?`Paused · `:``,We(c),`% · `,Ue(c),` left`]})}),!r&&(0,F.jsx)(U,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),E&&(0,F.jsx)(Y,{ref:S,role:`status`,tabIndex:-1,children:E}),M?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[L,` this Sprint?`]}),(0,F.jsxs)(U,{children:[`This run’s progress is lost`,N?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(K,{children:[(0,F.jsx)(q,{ref:x,onClick:R,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(q,{onClick:()=>{let e=m(C);T(null),e&&te(e)},type:`button`,variant:N?`prestige`:`danger`,children:L})]})]}):(0,F.jsxs)(K,{children:[r&&(0,F.jsx)(J,{"aria-label":`restart sprint ${e.id}`,onClick:()=>T({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(J,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>T({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Result`}),(0,F.jsx)(G,{$won:s.lastOutcome===`won`,children:(0,F.jsx)(He,{result:s})})]}),r&&(0,F.jsxs)(Ve,{children:[(0,F.jsxs)(be,{children:[(0,F.jsxs)(U,{children:[`Resets in `,je(p(e.id,o)/1e3)]}),(0,F.jsx)(q,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>f(D),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,F.jsxs)(U,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Ke=({format:e,run:t,actions:r,onBack:i,onDetails:a})=>{let{setTrialViewing:o}=r,[s,c]=(0,P.useState)(!1),l=(0,P.useId)(),u=(0,P.useId)(),d=(0,P.useRef)(null),f=(0,P.useRef)(null),p=(0,P.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,P.useLayoutEffect)(()=>{s&&f.current?.focus({preventScroll:!0})},[s]),(0,P.useEffect)(()=>{if(!s)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,P.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let h=(t,n)=>r.dailyPlay(e.id,t,n),g=We(t),v=t.def.objective??{label:``,target:0},y=t.metrics?.[v.key]??0,b=Ue(t),x=s?(0,F.jsxs)(Ee,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,F.jsxs)(X,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(De,{$formatId:e.id,id:u,ref:f,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,F.jsx)(U,{children:e.label})]}),(0,F.jsx)(Ae,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Oe,{children:[(0,F.jsx)(W,{children:v.label}),(0,F.jsxs)(U,{children:[`Now `,n(y),` · `,b,` left`]})]}),(0,F.jsx)(Ie,{def:t.def,formatId:e.id,isOn:e=>_(t.game,e),onToggle:(e,t)=>h(`automation`,{key:e,enabled:t})}),(0,F.jsx)(ke,{children:(0,F.jsx)(Se,{"aria-label":`sprint ${e.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:t.game,goal:{percent:g,label:`${g}% · ${v.label}`,timeLeft:b,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:x,panelId:s?l:void 0,open:s,onToggle:()=>s?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:r.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(Te,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,F.jsx)(we,{"aria-label":`back to sprints`,onClick:i,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,F.jsx)(C,{game:S})]})},qe=(e,t,n)=>{let[r,i]=(0,P.useState)({});return(0,P.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-BNoeWB_J.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Je=({state:n,actions:i})=>{let[o,c]=(0,P.useState)(()=>Date.now()),[l,u]=(0,P.useState)(null),_=qe(v(`10m`,o),v(`1h`,o),v(`10h`,o)),[C,w]=(0,P.useState)(null);(0,P.useEffect)(()=>{let e=window.setInterval(()=>c(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let ee=E(n,o),{streak:D,repair:O,run:k}=ee,A=x(n,o,ee),j=e=>`${e} Checkpoint${e===1?``:`s`} received`,I=t(n),L=I?f(n):[],z=n.daily.checkpoints??0,V=(t,r)=>{if(te[t]===`monthlySpeed`)return n.daily.rewarded?.[`${r}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${B(e)} Factory speed`;if(!I)return null;let i=n.daily.rewardTiers?.[`${r}|${t}`]??T(n,t);return`🎁 1 ${a[i-1]}`},H=l?n.daily.runs[l]:null,W=S.find(e=>e.id===l),[ve,ye]=(0,P.useState)(M),[K,J]=(0,P.useState)(null),Y=e=>{i.dailyStart(e),u(e)},X=e=>{let t=n.daily.runs[e.id],r=t?.def.dateId??v(e.id,Date.now());ye(N(e.id,r)),w({format:e,period:r,def:t?.def})};return(0,F.jsxs)(`div`,{"aria-label":`sprints page`,children:[H?(0,F.jsx)(Ke,{actions:i,format:W,onBack:()=>u(null),onDetails:()=>X(W),run:H}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(R,{children:[(0,F.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${k}/10 unbroken Dailies`,children:[`🔥 `,D,D>0?` (+${B(D*r)} speed)`:``]}),(z>0||O)&&(0,F.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${z} ${z===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,z,z>0?` (+${B(z*.02)} speed)`:``]})]}),(0,F.jsx)(re,{"aria-label":`Last 10 Daily Sprints`,children:A.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ne[t],o=`${e}: ${i}${n>0?` · ${j(n)}`:``}`;return(0,F.jsxs)(ie,{$tone:a,"aria-label":o,title:o,children:[(0,F.jsx)(ae,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,F.jsx)(oe,{"aria-hidden":`true`,children:`📍`})]},e)})}),O&&(0,F.jsx)(se,{"aria-label":`sprint checkpoints`,children:(0,F.jsxs)(ce,{"aria-label":`repair ${O.dates.length} missed ${O.dates.length===1?`day`:`days`} for ${O.cost}`,title:z<O.cost?`Not enough Checkpoints`:void 0,disabled:z<O.cost,$pulse:z>=O.cost,onClick:()=>i.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,O.cost]})}),(0,F.jsx)(fe,{children:S.map(e=>{let t=n.daily.runs[e.id],r=v(e.id,o),i=n.daily.results[r]?.[e.id],a=!t&&!i&&V(e.id,r),s=t&&(t.pauseLocked||t.def.dateId!==r),c=y(t,e.id,o),l=c?`Resume`:`Continue`,d=t?We(t):0,f=!!(t||i),m=t?g(t.def):_[e.id]?.period===r?_[e.id]:null;return(0,F.jsxs)(de,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,F.jsxs)(pe,{children:[(0,F.jsx)(me,{$formatId:e.id,children:e.cadenceLabel}),(0,F.jsxs)(U,{children:[`· `,ue[e.id]]}),(0,F.jsxs)(he,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,je(p(e.id,o)/1e3)]})]}),(0,F.jsx)(ge,{children:m?.title??`${e.cadenceLabel} Sprint`}),(0,F.jsx)(_e,{children:m?.hook??e.style}),(0,F.jsxs)(be,{children:[(t||i||a)&&(0,F.jsx)(G,{$won:i?.lastOutcome===`won`&&!t,children:t?(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(U,{children:[`From `,t.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[c?`Paused · `:``,d,`% · `,Ue(t),` left`]})]}):i?(0,F.jsx)(He,{result:i}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:`Not started`}),(0,F.jsx)(`br`,{}),(0,F.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:a})]})}),!t&&!i&&!a&&(0,F.jsx)(G,{children:`Not started`}),(0,F.jsxs)(xe,{children:[f?(0,F.jsx)(Se,{"aria-label":`sprint ${e.id} details`,onClick:()=>X(e),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(q,{$pulse:ve[e.id]!==r,"aria-label":`open sprint ${e.id}`,onClick:()=>X(e),type:`button`,variant:`prestige`,children:`Open`}),!t&&i&&(0,F.jsx)(q,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?J(e):Y(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),t&&(0,F.jsxs)(q,{"aria-label":`${l.toLowerCase()} sprint ${e.id}`,onClick:()=>u(e.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),t&&(0,F.jsx)(Ce,{$formatId:e.id,$percent:d,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,F.jsx)(`span`,{})})]},e.id)})}),L.length>0&&(0,F.jsx)(le,{"aria-label":`sprint rewards to claim`,children:L.map(e=>(0,F.jsxs)(P.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`🎁 1 `,a[e.tier-1]]}),(0,F.jsx)(s,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>i.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,F.jsx)(s,{"aria-label":`spend reward ${e.key}`,onClick:()=>i.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))})]}),(()=>{if(!C)return null;let{format:e,period:t}=C,r=n.daily.runs[e.id],a=r?.def.dateId===t?r:null,s=t===v(e.id,o)&&!a?.pauseLocked,f=n.daily.results[t]?.[e.id],p=()=>w(null);return(0,F.jsx)(Ge,{autoPause:m(n,e.id),current:s,def:a?.def??C.def??d(t,e.id),format:e,now:o,onAutoPause:t=>i.setTrialAutoPause(e.id,t),onClose:p,onRunAction:({kind:t,startedAt:r})=>!a||a.startedAt!==r?`This Sprint has already ended.`:t===`restart`&&!b(n,e.id,Date.now())?(c(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?i.dailyRestart(e.id):(i.dailyForfeit(e.id),l===e.id&&u(null)),p(),null),onToggle:(t,n)=>i.dailyPlay(e.id,`automation`,{key:t,enabled:n}),onStart:n=>{let r=v(e.id,Date.now());r===t?(Object.keys(n).length?i.dailyStart(e.id,{period:t,automations:n}):i.dailyStart(e.id),u(e.id),p()):(c(Date.now()),w({format:e,period:r}))},period:t,result:f,reward:V(e.id,t),rewarded:!!n.daily.rewarded?.[`${t}|${e.id}`],run:a},`${e.id}|${t}`)})(),(0,F.jsx)(h,{confirmLabel:`Replay`,onCancel:()=>J(null),onConfirm:()=>{Y(K.id),J(null)},open:!!K,title:K?`Replay ${K.cadenceLabel} Sprint?`:``,children:K&&`Starts a new run lasting ${K.label}.`})]})},Ye=({game:e})=>(0,F.jsxs)(l,{children:[(0,F.jsx)(o,{title:`Arena`}),(0,F.jsx)(Je,{actions:e.actions,state:e.state})]});export{Ye as default};