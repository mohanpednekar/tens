import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ai as t,B as n,Cr as r,Ct as i,Dt as a,Et as o,G as s,H as c,L as l,Oi as u,R as d,St as f,Tt as p,Wi as m,Yr as h,_t as g,aa as _,ai as v,bt as y,dt as b,ft as x,gt as S,ht as C,mt as w,pt as T,r as E,ta as D,ui as O,vt as ee,wt as te,xt as ne,yt as re,z as ie}from"./index-BV5t33C3.js";import{n as k}from"./ChallengesPage-BsIq8e8Q.js";import{t as ae}from"./Switch-BalhDc1k.js";var A=e(_(),1),j=`tens_sprints_opened`,oe=()=>{try{let e=JSON.parse(localStorage.getItem(j)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},M=(e,t)=>{let n={...oe(),[e]:t};try{localStorage.setItem(j,JSON.stringify(n))}catch{}return n},N=O(),P=D.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,F=D.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,I=D.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,se={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},ce=D.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,le=D.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ue=D.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,de=D.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,fe=D.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,pe=D(v)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,me=D.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,he=D(F).attrs({as:`div`})`
  display: grid;
  gap: 0.25rem;
  justify-items: start;
  margin: 0.6rem 0 0;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  line-height: 1.25;
  overflow-wrap: anywhere;
`,L=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},R={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[R[t]]??e.color.accent,_e=D(d)`
  border-left: 3px solid ${e=>z(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ve=D.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ye=D.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,be=D.span`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,B=D.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,xe=D(B)`
  margin-inline-start: auto;
  white-space: nowrap;
`,V=D.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Se=D(V).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Ce=D(B).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,we=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,H=D.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Te=D.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=D.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Ee=D(W)`
  margin-inline-start: auto;
`,G=D(v)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,De=D(v)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,K=D(v)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,Oe=D.div`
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
`,q=D.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,J=D.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Y=D(v)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,ke=D.div`
  display: flex;
  flex-direction: column;
`,Ae=D.section`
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
`,je=D.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Me=D.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ne=D.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=D(v)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=D.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=D.button`
  background: ${e=>e.$on?`color-mix(in srgb, ${e.theme.color.good} 18%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.$on?e.theme.color.good:e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-width: 0;
  min-height: 2.75rem;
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=b.filter(t=>t.group===e.id);return(0,N.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,N.jsx)(q,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,N.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,N.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,N.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,N.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,N.jsxs)(N.Fragment,{children:[i.length>0&&(0,N.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,N.jsx)($,{children:`Conditions`}),(0,N.jsx)(we,{children:i.map(e=>(0,N.jsx)(H,{$tone:e.tone,children:e.text},e.text))})]}),(0,N.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${h(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=D.dialog`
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
`,Ue=D.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=D.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=D.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=D(P).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=D(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(f(e)*100),Ye=({format:e,def:t,period:n,current:r,reward:a,rewarded:s,now:c,result:l,run:u,autoPause:d,inPanel:f=!1,onAutoPause:m,onClose:h,onStart:g,onRunAction:_,onToggle:v})=>{let y=(0,A.useRef)(null),b=(0,A.useRef)(null),x=(0,A.useRef)(null),S=(0,A.useRef)(null),[C,w]=(0,A.useState)(null),[T,E]=(0,A.useState)(``),[D,O]=(0,A.useState)({}),ne=!u&&r?i(n,e.id):{},re=e=>u?p(u.game,e):D[e]??ne[e]??!1,ie=(e,t)=>{u?v(e,t):O(n=>({...n,[e]:t}))},k=!!(C&&u?.startedAt===C.startedAt),j=C?.kind===`restart`,oe=o(u,e.id,c),M=j?`Restart`:`Forfeit`;(0,A.useLayoutEffect)(()=>{if(f)return;let e=y.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[f]),(0,A.useLayoutEffect)(()=>{k&&x.current?.focus()},[k]),(0,A.useLayoutEffect)(()=>{T&&S.current?.focus()},[T]);let P=()=>{k?(w(null),b.current.focus()):h()},F=()=>{let e=_(C);if(w(null),e)E(e);else if(f){b.current?.focus();let e=I.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},I=(0,A.useRef)(null);(0,A.useEffect)(()=>{let e=I.current;if(!f||!k||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),b.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[f,k]);let se=f?{ref:I}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),P()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&P()},ref:y,role:`dialog`};return(0,N.jsxs)(f?Ue:He,{...se,children:[(0,N.jsxs)(J,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(We,{$formatId:e.id,ref:b,tabIndex:-1,children:te(t).title}),(0,N.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),!f&&(0,N.jsx)(X,{"aria-label":`Close Sprint details`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Objective`}),(0,N.jsx)(V,{children:t.objective.label})]}),(r||u)&&(0,N.jsx)(ze,{def:t,formatId:e.id,isOn:re,onToggle:ie}),(a||r&&u)&&(0,N.jsxs)(Q,{children:[a&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)($,{children:`Reward`}),(0,N.jsxs)(`div`,{children:[s?`✓ `:``,a]})]}),r&&u&&(0,N.jsxs)(B,{children:[`Resets in `,Pe(ee(e.id,c)/1e3)]})]}),(0,N.jsx)(Q,{children:(0,N.jsxs)(me,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,N.jsx)($,{children:`Auto-pause`}),(0,N.jsx)(ae,{$on:d,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":d,onClick:()=>m(!d)})]})}),u?(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`This run`}),(0,N.jsx)(U,{children:(0,N.jsxs)(`strong`,{children:[oe?`Paused · `:``,Je(u),`% · `,qe(u),` left`]})}),!r&&(0,N.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,N.jsx)(q,{ref:S,role:`status`,tabIndex:-1,children:T}),k?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`strong`,{children:[M,` this Sprint?`]}),(0,N.jsxs)(B,{children:[`This run’s progress is lost`,j?` and a fresh run starts.`:`.`]}),(0,N.jsxs)(W,{children:[(0,N.jsx)(G,{ref:x,onClick:P,type:`button`,variant:`neutral`,children:`Cancel`}),(0,N.jsx)(G,{onClick:F,type:`button`,variant:j?`prestige`:`danger`,children:M})]})]}):(0,N.jsxs)(W,{children:[r&&(0,N.jsx)(K,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:u.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,N.jsx)(K,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:u.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,N.jsxs)(N.Fragment,{children:[l&&(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Result`}),(0,N.jsx)(U,{$won:l.lastOutcome===`won`,children:(0,N.jsx)(Ke,{result:l})})]}),r&&(0,N.jsxs)(Ge,{children:[(0,N.jsxs)(Te,{children:[(0,N.jsxs)(B,{children:[`Resets in `,Pe(ee(e.id,c)/1e3)]}),(0,N.jsx)(G,{"aria-label":`${l?`replay`:`start`} sprint ${e.id}`,onClick:()=>g(D),type:`button`,variant:`prestige`,children:l?`↻ Replay`:`Start`})]}),(0,N.jsxs)(B,{children:[`Your timer starts when you tap `,l?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,A.useState)(!1),c=(0,A.useId)(),l=(0,A.useId)(),u=(0,A.useRef)(null),d=(0,A.useRef)(null),f=(0,A.useRef)(null),m=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,A.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,A.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,A.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let g=(t,r)=>n.dailyPlay(e.id,t,r),_=Je(t),v=t.def.objective??{label:``,target:0},y=t.metrics?.[v.key]??0,b=qe(t),x=o?(0,N.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,N.jsxs)(J,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(je,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,N.jsx)(B,{children:e.label})]}),(0,N.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(Me,{children:[(0,N.jsx)(V,{children:v.label}),(0,N.jsxs)(B,{children:[`Now `,h(y),` · `,b,` left`]})]}),(0,N.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>p(t.game,e),onToggle:(e,t)=>g(`automation`,{key:e,enabled:t})}),(0,N.jsx)(Ne,{children:(0,N.jsx)(De,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:t.game,goal:{percent:_,label:`${_}% · ${v.label}`,timeLeft:b,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:x,panelId:o?c:void 0,open:o,onToggle:()=>o?m():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>g(`buyTier`,e),buyTickspeedMultiplier:e=>g(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>g(`clockSpeed`),scaleUp:()=>g(`scaleUp`),overclock:()=>g(`overclock`),consumeXpForLastTierTickspeed:e=>g(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,N.jsxs)(ke,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,N.jsx)(Y,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,N.jsx)(E,{game:S})]})},Ze=(e,t,n)=>{let[r,i]=(0,A.useState)({});return(0,A.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-pdlMPR3f.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,A.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:e,actions:n,afterSprints:i,onPick:s,onRunViewChange:d})=>{let[f,p]=(0,A.useState)(()=>Date.now()),[h,_]=(0,A.useState)(null),v=Ze(y(`10m`,f),y(`1h`,f),y(`10h`,f)),[b,E]=(0,A.useState)(null);(0,A.useEffect)(()=>{let e=window.setInterval(()=>p(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let D=S(e,f),{streak:O,repair:k,run:ae}=D,j=g(e,f,D),P=e=>`${e} Checkpoint${e===1?``:`s`} received`,F=r(e),me=F?re(e):[],R=e.daily.checkpoints??0,z=(t,n)=>{if(T[t]===`monthlySpeed`)return e.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${L(m)} Factory speed`;if(!F)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??ne(e,t);return`🎁 1 ${u[r-1]}`},V=h?e.daily.runs[h]:null,we=x.find(e=>e.id===h);(0,A.useLayoutEffect)(()=>{d?.(!!V)},[d,V]);let H=(0,A.useRef)(null),W=e=>{s?.(e),H.current=e,_(e)},[K,q]=(0,A.useState)(oe),[J,Y]=(0,A.useState)(null),ke=e=>{n.dailyStart(e),W(e)},Ae=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??y(t.id,Date.now());q(M(t.id,r)),E({format:t,period:r,def:n?.def}),s?.(t.id),H.current=t.id},je=(t,n,r)=>{if(!n.wide){Ae(t);return}let i=e.daily.runs[t.id];q(M(t.id,i?.def.dateId??y(t.id,Date.now()))),n.show(r)},Me=(0,A.useRef)({}),Ne=c(),X=(0,A.useRef)(b);X.current=b,(0,A.useEffect)(()=>{if(!Ne)return;let e=X.current?.format.id??H.current;H.current=null,e&&Me.current[e]?.show(),E(null)},[Ne]);let Z=(e,t)=>q(M(e,t)),Fe=()=>b&&Ie(b,{close:()=>E(null)}),Ie=(t,{close:r,inPanel:i=!1})=>{let{format:o,period:s}=t,c=e.daily.runs[o.id],l=c?.def.dateId===s?c:null,u=s===y(o.id,f)&&!l?.pauseLocked,d=e.daily.results[s]?.[o.id];return(0,N.jsx)(Ye,{inPanel:i,autoPause:a(e,o.id),current:u,def:l?.def??t.def??C(s,o.id),format:o,now:f,onAutoPause:e=>n.setTrialAutoPause(o.id,e),onClose:r,onRunAction:({kind:t,startedAt:i})=>!l||l.startedAt!==i?`This Sprint has already ended.`:t===`restart`&&!w(e,o.id,Date.now())?(p(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?n.dailyRestart(o.id):(n.dailyForfeit(o.id),h===o.id&&_(null)),r(),null),onToggle:(e,t)=>n.dailyPlay(o.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=y(o.id,Date.now());t===s?(Object.keys(e).length?n.dailyStart(o.id,{period:s,automations:e}):n.dailyStart(o.id),W(o.id),r()):(p(Date.now()),i||E({format:o,period:t}))},period:s,result:d,reward:z(o.id,s),rewarded:!!e.daily.rewarded?.[`${s}|${o.id}`],run:l},`${o.id}|${s}`)};return(0,N.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,N.jsx)(Xe,{actions:n,format:we,onBack:()=>_(null),onDetails:()=>Ae(we),run:V}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(I,{children:[(0,N.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${ae}/10 unbroken Dailies`,children:[`🔥 `,O,O>0?` (+${L(O*t)} speed)`:``]}),(R>0||k)&&(0,N.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${L(R*.02)} speed)`:``]})]}),(0,N.jsx)(ce,{"aria-label":`Last 10 Daily Sprints`,children:j.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=se[t],o=`${e}: ${i}${n>0?` · ${P(n)}`:``}`;return(0,N.jsxs)(le,{$tone:a,"aria-label":o,title:o,children:[(0,N.jsx)(ue,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,N.jsx)(de,{"aria-hidden":`true`,children:`📍`})]},e)})}),k&&(0,N.jsx)(fe,{"aria-label":`sprint checkpoints`,children:(0,N.jsxs)(pe,{"aria-label":`repair ${k.dates.length} missed ${k.dates.length===1?`day`:`days`} for ${k.cost}`,title:R<k.cost?`Not enough Checkpoints`:void 0,disabled:R<k.cost,$pulse:R>=k.cost,onClick:()=>n.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,k.cost]})}),(0,N.jsx)(ve,{children:x.map(t=>{let n=e.daily.runs[t.id],r=y(t.id,f),i=e.daily.results[r]?.[t.id],a=!n&&!i&&z(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=o(n,t.id,f),l=c?`Resume`:`Continue`,u=n?Je(n):0,d=!!(n||i),p=n?te(n.def):v[t.id]?.period===r?v[t.id]:null;return(0,N.jsx)(ie,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Me.current[t.id]=e,(0,N.jsxs)(_e,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,N.jsxs)(ye,{children:[(0,N.jsx)(be,{$formatId:t.id,children:t.cadenceLabel}),(0,N.jsxs)(B,{children:[`· `,ge[t.id]]}),(0,N.jsxs)(xe,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Pe(ee(t.id,f)/1e3)]})]}),(0,N.jsx)(Se,{children:p?.title??`${t.cadenceLabel} Sprint`}),(0,N.jsx)(Ce,{children:p?.hook??t.style}),(0,N.jsxs)(Te,{children:[(n||i||a)&&(0,N.jsx)(U,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,N.jsxs)(N.Fragment,{children:[s&&(0,N.jsxs)(B,{children:[`From `,n.def.dateId,` · `]}),(0,N.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,qe(n),` left`]})]}):i?(0,N.jsx)(Ke,{result:i}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:`Not started`}),(0,N.jsx)(`br`,{}),(0,N.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,style:{overflowWrap:`anywhere`},children:a})]})}),!n&&!i&&!a&&(0,N.jsx)(U,{children:`Not started`}),(0,N.jsxs)(Ee,{children:[d?(0,N.jsx)(De,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>je(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,N.jsx)(G,{$pulse:K[t.id]!==r,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>je(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,N.jsx)(G,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?Y(t):ke(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,N.jsxs)(G,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>W(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,N.jsx)(Oe,{$formatId:t.id,$percent:u,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,N.jsx)(`span`,{})}),e.wide&&e.render((0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Qe,{formatId:t.id,onOpened:Z,period:n?.def.dateId??r}),Ie({format:t,period:n?.def.dateId??r},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),me.length>0&&(0,N.jsxs)(he,{"aria-label":`pending Sprint rewards`,children:[(0,N.jsx)(`strong`,{children:`Rewards pending`}),(0,N.jsx)(`span`,{children:`Stored or used automatically when there’s room.`})]}),i]}),Fe(),(0,N.jsx)(l,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{ke(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=D.aside`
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
`,tt=(0,N.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,N.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,N.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[r,i]=(0,A.useState)(!1),[a,o]=(0,A.useState)(null),c=a??x.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,N.jsx)(n,{defaultId:c,enabled:t&&!r,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,N.jsxs)(k,{children:[(0,N.jsx)(s,{title:`Sprints`}),(0,N.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:o,onRunViewChange:i})]})})};export{nt as default};